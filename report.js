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

       // await page.fill("#username", "POC.Isaac");
       // await page.fill("#password", "Issac..100");

       // await page.click("#login");

 await page.locator('#ext-comp-1009').fill('POC.Isaac'); 
	 	 	
     await page.locator('#ext-comp-1011').fill('Issac..100');
	 //await page.getByText('Verify you are human').click();
     await page.locator('#btLogin').click();
	
	
	
       // await page.waitForLoadState("networkidle");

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
		
		
		
		
		
		
		


const exportButton = page.locator("#ext-gen58");

console.log(await exportButton.evaluate(el => el.outerHTML));

await exportButton.click();

console.log("Clicked export button");





const downloadPromise = page.waitForEvent("download");

await page.locator("#ext-gen58").click();

const download = await downloadPromise;

const fileName = download.suggestedFilename();
const savePath = path.join(process.cwd(), fileName);

await download.saveAs(savePath);

console.log(`File saved to: ${savePath}`);




		
		
		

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