const { chromium } = require("playwright");
const ExcelJS = require("exceljs");
const path = require("path");
const nodemailer = require("nodemailer");
const { Resend } = require("resend");
const resend = new Resend(process.env.RESEND_KEY); // safe
const fs = require("fs");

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

 await page.locator('#ext-comp-1009').fill(process.env.DASHBOARD_USERNAME); 
	 	 	
     await page.locator('#ext-comp-1011').fill(process.env.DASHBOARD_PASSWORD);
	 //await page.getByText('Verify you are human').click();
     await page.locator('#btLogin').click();
	
	await page.waitForTimeout(9000);
	
         await page.goto("https://awsproperty.poc-system.com/pocreport.aspx", {
             waitUntil: "domcontentloaded",    timeout: 600000
        });


await page.waitForTimeout(10000);


        console.log("Dashboard loaded.");

        // Temporary test
        await page.screenshot({
            path: "dashboard.png",
            fullPage: true
        });
		
		const downloadPromise = page.waitForEvent("download");

await page.locator("#tbExportLogToExcel button").click();

console.log("Export clicked.");

const download = await downloadPromise;

const fileName = download.suggestedFilename();
const savePath = path.join(process.cwd(), fileName);

await download.saveAs(savePath);

console.log(`File XXX saved to: ${savePath}`);
			
console.log("========== EMAIL SECTION START ==========");
console.log("Node version:", process.version);
console.log("Current directory:", process.cwd());
console.log("Email code reached!");
const { data, error } = await resend.emails.send({
    from: "onboarding@resend.dev",
    to: [
       
        "isaac@poc-system.com"
		
    ],
    subject: "Daily Property1 Dashboard Report",
    text: "The daily Property1 dashboard report is attached.",
    attachments: [
        {
            filename: fileName,
            content: fs.readFileSync(savePath).toString("base64")
        }
    ]
});

if (error) {
    console.error("Email failed:", error);
    throw new Error(error.message);
}

console.log("Email sent:", data);

		
		
		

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