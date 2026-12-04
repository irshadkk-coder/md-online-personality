# Google Apps Script Setup Guide (Razorpay -> Google Sheets)

This guide sets up a simple script inside your Google Sheet that checks Razorpay every 10 minutes and copies new paid registrations into a tab named **Payments**. No server or webhook is needed.

---

## Step 1: Prepare the Google Sheet

1. Create a new Google Sheet (or open your existing one).
2. Rename the first tab to **`Payments`** (exact spelling, capital `P`).
3. Leave the sheet empty — the script will add the header row automatically on its first run.

---

## Step 2: Add `Code.gs`

1. In your Google Sheet, click **Extensions -> Apps Script**.
2. Delete any starter code in `Code.gs`.
3. Copy and paste the entire contents of `Code.gs` into the editor.
4. Click the **Save** icon (or `Ctrl+S`).

---

## Step 3: Add Your Razorpay API Keys (Script Properties)

1. In the Apps Script editor, click the **Project Settings** (gear icon) on the left sidebar.
2. Scroll down to **Script Properties** and click **Add script property**.
3. Add two properties:
   - Property: `RAZORPAY_KEY_ID` -> Value: your Razorpay Key ID
   - Property: `RAZORPAY_KEY_SECRET` -> Value: your Razorpay Key Secret
4. Click **Save script properties**.

> **Tip:** Start with **Test Mode** keys (`rzp_test_...`) from your Razorpay Dashboard (**Account & Settings -> API Keys**), and switch to **Live Mode** keys (`rzp_live_...`) once you finish testing.

---

## Step 4: Test Connection & Check Custom Field Names

1. Return to the **Editor** (`</>` icon on the left).
2. In the function dropdown at the top, select **`testConnection`** and click **Run**.
   - First time only: Google will ask you to authorize the script. Click **Review permissions -> Choose your Google account -> Advanced -> Go to ... (unsafe) -> Allow**.
   - Check the **Execution log** at the bottom. You should see `OK (HTTP 200)`.
3. Next, select **`logSampleNotes`** in the dropdown and click **Run** (after making at least one test payment).
   - Check the **Execution log** to see the exact field names in `Notes: {...}` (for example, `full_name` or `whatsapp_number`).
   - By default, `Code.gs` searches note keys case-insensitively for `name` and for `whatsapp` / `phone` / `mobile`. If your Payment Page uses a different field name, update the keywords in `formatPaymentRow_` inside `Code.gs` and save.

---

## Step 5: Enable Automatic Sync Every 10 Minutes

1. In the function dropdown, select **`setupTrigger`** and click **Run**.
2. Authorize if prompted.
3. You can verify the trigger under **Triggers** (clock icon on the left sidebar) — you should see `syncRazorpayPayments` running every 10 minutes.
4. To test immediately without waiting 10 minutes, select **`syncRazorpayPayments`** and click **Run**, then check your **Payments** tab.

---

## Step 6: Keep Your Sheet & Keys Private (Important!)

- **Share ONLY with the owner:** Anyone who has **Editor** access to the Google Sheet can open **Extensions -> Apps Script** and read your `RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET` in Script Properties. Keep the sheet private.
- **Do not publish the `Payments` tab:** Never use **File -> Share -> Publish to web** on the `Payments` tab, as it contains student names, emails, and WhatsApp numbers.
- This script has no `doGet` or `doPost` functions, so it cannot be accessed as a public web app.

---

## Step 7: Switching from Test Keys to Live Keys

1. In your Razorpay Dashboard, switch the toggle from **Test Mode** to **Live Mode**.
2. Go to **Account & Settings -> API Keys** and generate/copy your **Live Key ID** and **Live Key Secret**.
3. In Apps Script **Project Settings -> Script Properties**, replace `RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET` with your live values and click **Save script properties**.
4. Run **`testConnection`** once to confirm `OK (HTTP 200)`.

---

## Troubleshooting

- **No rows appearing:**
  - Make sure the tab is named **`Payments`** (exact spelling).
  - Check that the payment status in Razorpay is **`captured`** (not `created` or `failed`).
  - Check `LOOKBACK_HOURS` (default `48` hours) — older payments won't be fetched unless you increase it temporarily.
  - Check **Executions** (left sidebar in Apps Script) for any error messages.
- **Duplicate rows:**
  - The script checks column 8 (`Razorpay Payment ID`) to skip duplicates. Do not delete or edit the Payment ID column.
  - If you ran `setupTrigger` manually on an older version, open **Triggers** and make sure there is only one trigger for `syncRazorpayPayments`.
- **Wrong amount filter:**
  - `EXPECTED_AMOUNT_PAISE` is set to `88500` (₹885). If your fee changes or you offer discounts/multiple amounts, update `EXPECTED_AMOUNT_PAISE` or set it to `null` in `Code.gs` to disable amount filtering.
- **Authorization errors:**
  - If you see `Authorization is required`, run `testConnection` or `setupTrigger` manually from the Apps Script editor and complete the Google consent prompt.
  - If you see `HTTP 401`, double-check `RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET` in **Project Settings -> Script Properties** (no extra spaces).
