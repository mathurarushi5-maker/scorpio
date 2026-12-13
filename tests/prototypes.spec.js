const { test, expect } = require('@playwright/test');

const rooms = {
  oracles: ['tarot', 'oracle', 'seer'],
  understanding: ['shadow', 'bonds', 'moon', 'whispers'],
  games: ['p-cipher', 'p-stars', 'p-riddle', 'p-weave'],
  rituals: ['rituals', 'burn'],
};

async function enter(page, room) {
  await page.locator(`nav [data-room="${room}"]`).click();
  await expect(page.locator(`#room-${room}`)).toBeVisible();
}

async function panel(page, id) {
  await page.locator(`[role="tab"][aria-controls="${id}"]`).click();
  await expect(page.locator(`#${id}`)).toBeVisible();
}

async function noOverflow(page) {
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
}

test('all fourteen screens render without errors or horizontal overflow', async ({ page }, testInfo) => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('/');
  await expect(page.locator('#const .cstar')).toHaveCount(17);
  await expect(page.locator('.door')).toHaveCount(4);
  await noOverflow(page);
  for (const selector of ['.hero .tag', '.hero .dates']) {
    const text = page.locator(selector);
    if (await text.isVisible()) {
      const bounds = await text.boundingBox();
      expect(bounds.x).toBeGreaterThanOrEqual(0);
      expect(bounds.x + bounds.width).toBeLessThanOrEqual(page.viewportSize().width);
    }
  }
  await page.screenshot({ path: testInfo.outputPath('home.png'), fullPage: true, animations: 'disabled' });
  let screens = 1;
  for (const [room, panels] of Object.entries(rooms)) {
    await page.locator(`nav [data-room="home"]`).click();
    await expect(page.locator('#room-home')).toBeVisible();
    await page.locator(`.door[data-go="${room}"]`).click();
    await expect(page.locator(`#room-${room}`)).toBeVisible();
    await expect(page.locator('.room:visible')).toHaveCount(1);
    for (const id of panels) {
      await panel(page, id);
      await expect(page.locator(`#room-${room} [role="tabpanel"]:visible`)).toHaveCount(1);
      await noOverflow(page);
      await page.screenshot({ path: testInfo.outputPath(`${id}.png`), fullPage: true, animations: 'disabled' });
      screens++;
    }
  }
  expect(screens).toBe(14);
  expect(errors).toEqual([]);
});

test('room hashes and keyboard tabs work with reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/#oracles');
  await expect(page.locator('#room-oracles')).toBeVisible();
  await page.locator('#t-tarot').focus();
  await page.keyboard.press('ArrowRight');
  await expect(page.locator('#oracle')).toBeVisible();
  await expect(page.locator('#t-oracle')).toBeFocused();
  await page.keyboard.press('ArrowLeft');
  await expect(page.locator('#tarot')).toBeVisible();
  await page.goto('/#unknown');
  await expect(page.locator('#room-home')).toBeVisible();
});

test('daily tarot and both spreads produce readings', async ({ page }) => {
  await page.goto('/#oracles');
  await page.locator('#dailyBtn').click();
  await expect(page.locator('#dailyText strong')).toBeVisible();
  await page.locator('#spread .tcard').first().click();
  await expect(page.locator('#spread .tcard.flipped')).toHaveCount(1);
  await page.locator('#revealAll').click();
  await expect(page.locator('#reading')).toBeVisible();
  await expect(page.locator('#reading h3')).toHaveCount(3);
  await page.locator('[data-m="celtic"]').click();
  await expect(page.locator('#spread .tcard')).toHaveCount(10);
  await page.locator('#slot1 .tcard').focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('#tstatus')).toContainText('Turn the Heart first');
  await expect(page.locator('#slot1 .tcard')).not.toHaveClass(/flipped/);
  await page.locator('#slot0 .tcard').click();
  await expect(page.locator('#slot0 .tcard')).toHaveClass(/flipped/);
  await page.locator('#slot1 .tcard').click();
  await expect(page.locator('#slot1 .tcard')).toHaveClass(/flipped/);
  await page.locator('#revealAll').click();
  await expect(page.locator('#reading h3')).toHaveCount(10);
});

test('pearl validates questions and the seer honestly falls back to cards', async ({ page }) => {
  await page.goto('/#oracles');
  await panel(page, 'oracle');
  await page.locator('#ask').click();
  await expect(page.locator('#omsg')).toContainText('Ask something first');
  await page.locator('#oq').fill('Will the stars align?');
  await page.locator('#ask').click();
  await expect(page.locator('#win')).not.toHaveText('8');
  await panel(page, 'seer');
  await expect(page.locator('#seerNote')).toContainText('cards instead');
  await page.locator('#seerIn').fill('What comes next?');
  await page.locator('#seerSend').click();
  await expect(page.locator('#chat .seer').last()).toContainText('rises for you');
  await expect(page.locator('#seerNote')).toContainText('cards instead');
  await expect(page.locator('#seerHear')).toBeHidden();
});

test('shadow quiz, bonds, moon dates and saved whispers work', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/#understanding');
  for (let i = 0; i < 8; i++) await page.locator('#qzBox .qopt').first().click();
  await expect(page.locator('#qzBox .qres')).toBeVisible();
  await panel(page, 'bonds');
  await page.locator('#signs button').first().click();
  await expect(page.locator('#gtitle')).not.toHaveText('Waiting for a sign');
  await page.locator('#dpGo').click();
  await expect(page.locator('#dpMsg')).toContainText('both birth dates');
  await page.locator('#dpA').fill('1995-11-01');
  await page.locator('#dpB').fill('1994-06-12');
  await page.locator('#dpGo').click();
  await expect(page.locator('#dpOut')).toBeVisible();
  await expect(page.locator('#dpOut')).not.toContainText('undefined');
  await panel(page, 'moon');
  await page.locator('#mDate').fill('2000-01-06');
  await expect(page.locator('#mPhase')).toHaveText('New moon');
  await expect(page.locator('#mIll')).toHaveText('0%');
  await page.locator('#mToday').click();
  await expect(page.locator('#mAge')).not.toHaveText('NaN days');
  await panel(page, 'whispers');
  const whisper = await page.locator('#quote').textContent();
  await page.locator('#qkeep').click();
  await expect(page.locator('#keptList li')).toHaveCount(1);
  await page.reload();
  await panel(page, 'whispers');
  await expect(page.locator('#keptList')).toContainText(whisper.replace(/(?:Desire|Power|Shadow|Rebirth)$/, '').trim());
  await page.locator('#keptList button').click();
  await expect(page.locator('#kept')).toBeHidden();
});

test('games respond and cipher seals can be completed', async ({ page }) => {
  await page.goto('/#games');
  await page.locator('#cgo').click();
  await expect(page.locator('#cmsg')).toContainText('Type your answer');
  for (const answer of ['the moon keeps secrets', 'antares burns red', 'only the brave descend', 'ash becomes starlight', 'she rises from the deep']) {
    await page.locator('#cin').fill(answer);
    await page.locator('#cgo').click();
  }
  await expect(page.locator('#ctext')).toHaveText('THE SEALS ARE BROKEN');
  await page.locator('#cgo').click();
  await expect(page.locator('#cin')).toBeVisible();
  await panel(page, 'p-stars');
  await page.locator('#starbox .sbtn').first().focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('#smid')).toHaveText('Press Begin to start');
  await page.locator('#sgo').click();
  await expect(page.locator('#smid')).toHaveText('Your turn');
  await expect(page.locator('#sround')).toHaveText('1');
  await panel(page, 'p-riddle');
  await page.locator('#rhint').click();
  await expect(page.locator('#rmsg')).not.toBeEmpty();
  await page.locator('#rreveal').click();
  await expect(page.locator('#rmsg')).not.toBeEmpty();
  await panel(page, 'p-weave');
  await page.locator('#wHint').click();
  await expect(page.locator('#weaveSvg .pulse')).toHaveCount(2);
  await page.locator('#weaveSvg .pulse').first().click();
  await page.locator('#weaveSvg .pulse:not(.sel)').click();
  await expect(page.locator('#weaveSvg .wl')).toHaveCount(1);
  await expect(page.locator('#wMsg')).toContainText('Lines found: 1');
  await page.locator('#wNext').click();
  await expect(page.locator('#weaveSvg .wl')).toHaveCount(0);
});

test('candle, sigil and private burning work without viewer services', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const requests = [];
  page.on('request', request => {
    if (!['GET', 'HEAD'].includes(request.method())) requests.push(request.url());
  });
  await page.goto('/#rituals');
  await page.locator('#cdBtn').click();
  await expect(page.locator('#cdStage .flame')).toHaveCount(1);
  await page.locator('#cdBtn').click();
  await expect(page.locator('#cdStage .flame')).toHaveCount(0);
  await page.locator('#sgGo').click();
  await expect(page.locator('#sgMsg')).toContainText('more letters');
  await page.locator('#sgIn').fill('I walk unafraid');
  await page.locator('#sgGo').click();
  await expect(page.locator('#sgOut svg')).toHaveCount(1);
  await expect(page.locator('#sgDl')).toBeHidden();
  await panel(page, 'burn');
  await page.locator('#burnBtn').click();
  await expect(page.locator('#bmsg')).toContainText('Write something first');
  await page.locator('#secret').fill('A private test secret');
  await page.locator('#burnBtn').click();
  await expect(page.locator('#secret')).toHaveValue('');
  await expect(page.locator('#bmsg')).toContainText('ash now');
  expect(await page.evaluate(() => JSON.stringify(localStorage))).not.toContain('private test secret');
  expect(requests).toEqual([]);
});

test('all six supplied hero explorations render and replay', async ({ page }, testInfo) => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('/explorations/hero-mocks.html');
  await expect(page.locator('.card')).toHaveCount(6);
  await expect(page.locator('.card .stage > svg')).toHaveCount(6);
  await noOverflow(page);
  await page.locator('#replay').click();
  await expect(page.locator('#svgA')).toHaveClass('play');
  await page.screenshot({ path: testInfo.outputPath('hero-mocks.png'), fullPage: true, animations: 'disabled' });
  expect(errors).toEqual([]);
});
