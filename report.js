const { chromium } = require("playwright");
const ExcelJS = require("exceljs");

(async () => {
    const browser = await chromium.launch({
        headless: true
    });

    const page = await browser.newPage();

    try {
        console.log("Opening dashboard...");

        await page.goto("https://awsproperty.poc-system.com/pocreport.aspx", {
             waitUntil: "domcontentloaded",
    timeout: 600000
        });

        console.log("Logging in...");
//await page.waitForTimeout(30000);

       // await page.fill("#username", "POC.Isaac");
       // await page.fill("#password", "Issac..100");

       // await page.click("#login");

 await page.locator('#ext-comp-1009').fill('POC.Isaac'); 
	 	 	
     await page.locator('#ext-comp-1011').fill('Issac..100');
	 //await page.getByText('Verify you are human').click();
     await page.locator('#btLogin').click();
	
	await page.waitForTimeout(9000);

	
         await page.goto("https://awsproperty.poc-system.com/pocreport.aspx", {
             waitUntil: "domcontentloaded",
    timeout: 600000
        });


await page.waitForTimeout(90000);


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
		
		
		
		
		
		
		

const exportButton = page.locator("#ext-comp-1006");

console.log("Export button count:", await exportButton.count());

console.log(
    "Export HTML:",
    await exportButton.evaluate(el => el.innerHTML)
);

page.on("request", request => {
    console.log("REQUEST:", request.method(), request.url());
});

page.on("response", response => {
    console.log(
        "RESPONSE:",
        response.status(),
        response.url(),
        response.headers()["content-type"]
    );
});




console.log("Clicking export...");

await exportButton.click();

console.log("Export clicked.");

await page.waitForTimeout(5000);

console.log("Current URL:", page.url());




		
		
		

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