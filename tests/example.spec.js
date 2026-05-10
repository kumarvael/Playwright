import {test,expect} from '@playwright/test';


// test("iframe",async({page})=>{
//   await page.goto('https://xqa.io/practice/shadow-dom-in-iframe');
//   const fr=page.frameLocator('#pact1');
//   // console.log(fr);
//   page.on('dialog',async(dialog)=>{
//     console.log(dialog.message());
//     await page.waitForTimeout(5000);
//     await dialog.accept();
//   })
//   await fr.getByText('Click Destiny').click();
//   await page.waitForTimeout(2000);
// })

test("windows",async({page,context})=>{
  await page.goto('https://xqa.io/practice/browser-windows');
  expect.soft(await page).toHaveTitle('Browser Windows - Automation Testing Practice | XQA');
  await page.waitForTimeout(2000);
  const pagepromise=context.waitForEvent('page');
  await page.click('//*[@id="tabButton"]');
  const newtab=await pagepromise;
  console.log(await newtab.locator('//title').textContent());
  await newtab.waitForTimeout(2000);
  await newtab.close();
  await page.bringToFront();
  const windowpromise=context.waitForEvent('page');
  await page.click('//*[@id="windowButton"]');
  const newwindow=await windowpromise;
  console.log(await newwindow.locator('//title').textContent());
  await newwindow.waitForTimeout(2000);
  await page.bringToFront();
})
