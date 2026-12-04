# Static Setup Guide (No Backend Required)

This site runs completely static (e.g. on Netlify, Vercel, Cloudflare Pages, or GitHub Pages). Payments, the 130-seat cap, the private WhatsApp group invite, and Google Sheets logging are all handled by **Razorpay Payment Pages** + no-code automation.

## 1. Create the Razorpay Payment Page (130-Seat Limit)

1. Log in to the **Razorpay Dashboard** -> **Payment Pages** -> **+ Create Payment Page**.
2. Add your program title (e.g., *Personality Development – Batch 1*), description, and fee (**₹885**).
3. Under **Price / Quantity** settings, **use an item with quantity/stock = `130`** (do **not** use "Fixed Amount" alone, as that limits each customer to one unit but does not set a total seat cap across all buyers).
   - Set max quantity per order to `1` so each student buys one seat.
4. Add required customer fields: **Full Name**, **Email**, and **Phone / WhatsApp Number**.
5. Publish the page and copy its public URL — it will look like `https://pages.razorpay.com/YOUR_SUFFIX`.

## 2. Put the WhatsApp Group Link in the Thank-You Message

**Never put the private WhatsApp group invite link in the website source code.** Instead:
1. In your Razorpay Payment Page under **Page Settings -> Post-Payment / Thank-You Message** (and/or **Payment Receipt Email**):
   - Paste your private WhatsApp group invite link in the **Thank-You Message**.
   - Example: *"Thank you for registering! Join the official Batch 1 WhatsApp group here: https://chat.whatsapp.com/..."*
2. Only students who complete a verified payment will see this link.

## 3. Connect Payment to Google Sheets (Zapier or Make)

1. Create a Google Sheet with columns: `Timestamp`, `Name`, `Email`, `Phone`, `Batch`, `Amount`, `Payment ID`.
2. In **Zapier** or **Make (Integromat)**:
   - **Trigger:** *Razorpay – Payment Captured*.
   - **Filter (optional):** Ensure payment status is `captured`.
   - **Action:** *Google Sheets – Create Spreadsheet Row*, mapping the customer's name, email, phone, amount, and payment ID to your sheet columns.
3. Turn on the Zap / Scenario.

## 4. Update `src/data/site.js`

1. Replace `"https://pages.razorpay.com/REPLACE_ME"` on each class in `src/data/site.js` with your live Razorpay Payment Page URL (`https://pages.razorpay.com/YOUR_SUFFIX`).
2. Update `institute` contact details (`phone`, `email`, `whatsapp`) as needed.
3. Update `booked` in `src/data/site.js` whenever you want to refresh the displayed seat count on the site (when `booked >= capacity`, the button automatically disables and shows **Seats Full**).
