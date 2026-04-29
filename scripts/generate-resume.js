const puppeteer = require("puppeteer");
const fs = require("fs");

(async () => {
  const url = process.env.RESUME_URL || "http://localhost:3000/resume";
  const outPath = "public/HimanshuPandey_Resume.pdf";

  console.log(`Rendering ${url} → ${outPath}`);

  const browser = await puppeteer.launch({
    headless: "new",
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });
  try {
    const page = await browser.newPage();
    await page.setViewport({ width: 1200, height: 900 });
    await page.goto(url, { waitUntil: "domcontentloaded", timeout: 60000 });
    await page.waitForSelector("main", { timeout: 30000 });
    await page.evaluate(() => {
      document.documentElement.style.scrollBehavior = "auto";
      document.body.style.overflow = "hidden";
    });
    await page.emulateMediaType("screen");
    await page.waitForTimeout(1000);

    await page.pdf({ path: outPath, format: "A4", printBackground: true });
    const stats = fs.statSync(outPath);
    console.log(`Saved PDF (${(stats.size / 1024).toFixed(1)} KB)`);
  } catch (err) {
    console.error("Error generating PDF:", err);
    process.exitCode = 1;
  } finally {
    await browser.close();
  }
})();
