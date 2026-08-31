const { chromium } = require("playwright");
const ExcelJS = require("exceljs");
const path = require("path");
const nodemailer = require("nodemailer");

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

const nodemailer = require("nodemailer");

console.log("Nodemailer loaded!");

const transporter = nodemailer.createTransport({
    host: "smtp.office365.com",
    port: 587,
    secure: false,
    requireTLS: true,

    auth: {
         user: "technical@poc-system.com",
        pass: "Kor71686"
    },

    connectionTimeout: 15000,
    greetingTimeout: 15000,
    socketTimeout: 30000,

    logger: true,
    debug: true
});



console.log(` Trying to send email`);
await transporter.verify();

console.log("SMTP connection successful.");

await transporter.sendMail({
    from: '"P.O.C Property1" <technical@poc-system.com>',
    to: [
        "chovav@poc-system.com",
        "Isaac@poc-system.com",
        "Tamar@poc-system.com",
		"David@poc-system.com",
		"offir@poc-system.com",
		"OphirW@poc-system.com"

    ],
    subject: "Daily Property1 Dashboard Report",
    text: "The daily Property1 dashboard report is attached.",
    attachments: [
        {
            filename: fileName,
            path: savePath
        }
    ]
});

console.log("Email sent successfully.");



		
		
		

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