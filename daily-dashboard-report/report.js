const { chromium } = require("playwright");
const ExcelJS = require("exceljs");

(async () => {
    const browser = await chromium.launch({
        headless: true
    });

    const page = await browser.newPage();

    try {
        console.log("Opening dashboard...");

        await page.goto(process.env.DASHBOARD_URL, {
            waitUntil: "networkidle"
        });

        console.log("Logging in...");

        await page.fill("#username", process.env.DASHBOARD_USERNAME);
        await page.fill("#password", process.env.DASHBOARD_PASSWORD);

        await page.click("#login");

        await page.waitForLoadState("networkidle");

        console.log("Dashboard loaded.");

        // Temporary test
        await page.screenshot({
            path: "dashboard.png",
            fullPage: true
        });

        // Example:
        // const rows = await page.locator("#myTable tbody tr").evaluateAll(...)

        const workbook = new ExcelJS.Workbook();

        const sheet = workbook.addWorksheet("Dashboard");

        sheet.addRow(["Test", "Value"]);
        sheet.addRow(["Generated", new Date().toISOString()]);

        await workbook.xlsx.writeFile("Daily Dashboard Report.xlsx");

        console.log("Excel created.");

    } catch (error) {
        console.error(error);

        await page.screenshot({
            path: "error.png",
            fullPage: true
        });

        process.exit(1);

    } finally {
        await browser.close();
    }
})();
