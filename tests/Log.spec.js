import{test,expect} from "@playwright/test"
 test("Log", async({page})=>{
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/")
    await page.locator('[id="username"]').fill("rahulshettyacademy")
    await page.locator('[id="password"]').fill("Learning@830$3mK2")
    await page.locator('//span[text()=" User"]').click()
    await page.locator('[id="okayBtn"]');
    await page.locator('select[data-style="btn-info"]').selectOption({value:"stud"})
    await page.waitForTimeout(3000)

 })