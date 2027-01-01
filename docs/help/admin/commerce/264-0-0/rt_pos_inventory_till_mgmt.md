---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1a9b9c408a0e383ce913bbd3c289500c6df76c600275159aa192f7183489fff8
title: Managing Tills in Point of Sale
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_pos_inventory_till_mgmt.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_pos_inventory_till_mgmt.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2d9149e5f83ba984755eb333b244b764bebaa5cf878004262c8af97ba8c04e08
description: Use the Point of Sale (POS) app to manage tills in-store and reconcile all tills at the same time.
products:
  - Commerce
release: "264"
---
# Managing Tills in Point of Sale

Use the Point of Sale (POS) app to manage tills in-store and reconcile all tills at the same time.

Till management is the recording of the cash balance details of a store's sales. Retail Cloud’s Till Management feature allows store managers and associates to manage their tills in-store on their POS app. This includes the ability to create, update, and see past tills.

## Set Up Point of Sale CMS for Till Management

Configure Till Management settings in CMS for use in the Point of Sale (POS) app.

### Turn on Till Management

1. Go to **Store Management > Store Settings > Store Register**.
2. Under **Till Management**, set to one of the following:
    1. **AUTO**: The associate won't be prompted to create a till. Logging in takes care of the creation of the till and records its activity.
    2. **MANUAL**: The associates are prompted to create a till if an active till isn't present.
    3. **NONE**: The app won't prompt to create or reconcile tills.

### Active Tills Deep Link

1. Edit a layout or a hamburger menu.
2. Access the deep link picker.
3. Go to **Store Associate > Store Manager Till Summary**.
4. Save your changes.

### Reconcile a Till Deep Link

1. Edit a layout or a hamburger menu.
2. Access the deep link picker.
3. Go to **Cash Register** and select **Current Cash Drawer**.
4. Save your changes.

### Reconcile all Tills Deep Link

Reconcile all tills at the same time. Only users with a manager role can do this.

1. Set **Till Management** to **Auto**.
2. Edit a layout or a hamburger menu.
3. Access the deep link picker.
4. Go to **Cash Register** and select Reconcile mPOS Tills. "**Reconcile Till**" is solely used for [Voice Command](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_settings_speech_recognition_beta.htm&release=264.0.0&type=5 "Turn on speech recognition in the POS app to streamline workflows. With voice commands, users can efficiently access features, turning on hands-free operation, and enhancing accessibility. Configure custom voice commands and deep links in CMS to tailor the experience for different languages and actions within the app."). Don’t use it as a deep link.
5. Set and save your changes. ![The reconclie mPOS Tills option highlighted in the Select a Deep Link page in Retail Cloud CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_operations_reconcile_tills_deep_link.png)

### Configure Default Till Range

Set minimum and maximum cash alert limits if creating a new till on the POS app.

1. Go to **Store Management > Store Settings > Store Register**.
2. Under **Default Till Range for Starting Till Amount (StartingTillRange)**, select the pencil icon to edit this setting.
3. Set the minimum and maximum amounts. This is an optional setting. If no amounts are set, the app won't check against the entered starting cash amount.
4. Set and save your changes.![The Default Till Range for Starting Cash in Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_operations_till_mgmt_starting_amount.png)

## Access Till Management in the POS App

Access and manage till settings in the Point of Sale (POS) app.

### Accessing a Till

To access a till first select the **Store Manager** tab at the bottom of the screen. Then, tap **Active Tills**.

![The POS app home screen with the Activate Tills tile at the midle left.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_inventory_safe_mgmt_create_till.png)

On the next screen, a list of all tills appears. You can select one of these tills to show its details.

![A list of tills from which to select in the POS app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_operations_reconcile_tills.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note A till with the status of "**Closed**" can be reopened and reconciled, while a "**Reconciled**" till can never be reopened. Open a new till to use the register again.

### Creating a Till

Tap the "**Create Till**" deep link in the app. If there's an active till, you'll need to reconcile it before creating a new one.

![The POS app home screen with the Create Till tile at the top left.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_inventory_safe_mgmt_create_till.png)

For app builds before 10.2.1, enter the starting cash for the till and tap "**Create Till.**" You'll then be prompted to open the till after entering the starting amount. This action is recorded in the Electronic Journal as "**Create till**."

![The POS App showing the till's starting cash amount, with the Create Till option at the bottom.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_operations_create_till.png)

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_tip.png)

Tip Tapping the calculator icon allows you to enter the specific amount of rolls and counts of each currency in the drawer. The total amount is automatically calculated. This feature isn't configurable in Point of Sale CMS and can only be enabled by the Salesforce Backend. Reach out to your Customer Success Manager to turn this on in your app.

For app builds 10.2.1 and earlier, you have the option to open the drawer and count the money before creating a till. If the drawer is opened, it'll be recorded in the Electronic Journal as "**No Sale**" with a system-generated reason code of "**Till Creation**." The store associate can access ‌the cash in the drawer. The till won't be created until the starting amount is entered and "**Create Till**" is selected.

![The POS App showing the till's starting cash amount, with the Create Till and Open Drawer options at the bottom.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_operations_till_mgmt_create_till_before_1021.png)

For app builds 10.3.1 and later, if a default till range is configured and the starting cash amount is outside the range, the user is prompted with a warning. Users can accept the entered amount, or reenter it. After a till is created, it'll be recorded in the Electronic Journal as "Create till."

![The POS app showing the Amount Outside Default Range window for the till. Select Accept or Re-enter.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_operations_create_till_after_1031.png)

### Reconciling a Till

There are two ways to access the till reconciliation screen, either logging in or using a deep link. If the till wasn't closed the previous day, after you log in, you'll be prompted with the options to **Reconcile a Till** or **Keep**. Selecting **Keep** allows you to reuse the old till, and it'll be recorded in the Electronic Journal as "**Reuse Old Till**" along with details such as store ID, register ID, date and time, transaction number, associate ID, manager approval (if applicable), and notes specifying the till’s business date and reused till number.

To reconcile a till via deep link, tap the **Current Cash Drawer** deep link and tap **Go To Reconcile**. You'll be prompted to open the cash drawer or not. This allows you to count the cash within the drawer before entering the amounts/bills for the reconciliation of the till.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_important.png)

Important The prompt won't show if reconciling through active tills.

![The Reconcile Till window in the POS App, where you select ether you want to open the till.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_operations_till_mgmt_reconcile_till.png)

Enter the amount of money you have in your till in the **Actual in Drawer** field. This amount matches the amount displayed for **Expected in Till**. For a list of descriptions of all the fields, refer to **Till Fields**.

![The POS App showing the Still screen, with Expected in Till and Net Sales highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_operations_reconciled_till.png)

### Cash Calculator

You can tap the cash calculator icon next to **Actual in Drawer** to enter the exact amount of rolls and counts of each currency in the drawer. The total amount is automatically calculated.

![The Cash Calculator in the POS app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_operations_cash_calculator.png)

After you've entered your **Actual in Drawer** amount, tap **Reconcile**. You’ll see all tills as **Reconciled**.

![The POS App showing the option to close the store at the bottom.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_operations_close_store.png)

If there is either a surplus or deficient amount entered in **Actual in Drawer**, you'll see the **Variance** screen pop up after you tap **Reconcile**. You'll need to select or enter a reason for the variance and reconcile again.

![The variance window in the POS app, where you can select a reason for the variance in the till and then select Reconcile.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_operations_variance_reconcile.png)

## View Till Fields

View a list of all the fields with their descriptions that you’ll see on the till detail screen in the Point of Sale (POS) app.

### Till Fields

 
| Start of Till | Date and time till was created |
| --- | --- |
| Starting Cash | Total amounts till started with |
| Cash Sales | Total amount of cash sales processed by till |
| Cash Refunds | Total amount of cash refunds processed by till |
| Pickups | Total amount of cash for pickups |
| Paid In | Total amount of cash paid in. 10-digit values are not supported and can cause a till reset |
| Paid Out | Total amount of cash paid out. 10-digit values are not supported and can cause a till reset |
| Expected in Till | Total amount expected to be in cash drawer |
| Credit Card Sales | Total amount of credit card sales processed by till |
| Gift Card Sales | Total amount of gift card sales processed by till |
| Other Sales | Total amount of sales processed by the till that aren't from cash, credit cards, or gift cards |
| Credit Card / Gift Card / Other Refunds | Total amount of noncash refunds processed by till |
| Net Sales | Gross sales excluding refunds |
| Online Sales (ecommerce orders) | Total sales amount of Omni-Channel orders placed through the POS |
| Offline Sales (ecommerce orders) | Total sales amount of Omni-Channel orders placed through the POS while offline |
| Actual in Drawer | Total amount in the cash drawer |

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_tip.png)

Tip Tap on the cash calculator icon to enter the specific amount of rolls and counts of each dollar/cent in the drawer. For a comprehensive list of sales terms and their definitions, refer to this [glossary](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_reports_sales_reporting_glossary.htm&release=264.0.0&type=5 "To understand sales data, use this glossary of terms commonly seen in sales and app reports in Point of Sale.").

## Troubleshooting Till Management in Point of Sale

View common issues with Till Management and how to fix them.

### Prompted for Till Despite "NONE" Till Management Setting

If Till Management has been set to "NONE" at the store level, but you are still prompted for a till, check the register-level flag and set it to "NONE" or "AUTO" to align with the ‌behavior of the store setting.

### No Cash Tender Configured Yet App Prompts to Close Out or Keep Tills Open

This issue occurs if there's no cash tender configured at the register or store level, but the app prompts to either close out or keep tills open. To address this situation, set the Till Management Mode to “NONE” at either the store or register level, as expected.

### "Store XXX was not opened on XXX" Error Message

If you see an error message after closing a store, at least one register is still open. Make sure all registers are closed to fix this. If the issue continues after closing all registers, you can manually close the store in [Point of Sale CMS](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_settings_store_creation.htm&release=264.0.0&type=5 "Create stores and edit store details in Point of Sale CMS"). This issue happens if a different time zone opens a register in that store.

### "Till already exists. Please log in to get the till details" Error Message

If you log out while offline, your till will be set to a "close" state. The next time you log in online, the app will prevent creating a duplicate till because the offline till hasn't synced yet. If you try to create a till if one exists, you'll see the error message. This occurs because an active till in the "CLOSE" status exists. If you're logged out automatically after seeing this message, simply log back in, and you can proceed without creating a new till.

### "Till xxx was reconciled earlier but the status didn’t update due to a network error. The status is now 'Reconciled'" Error Message

If a reconciliation attempt is made on a locked till before entering the expected amount, the app checks the cloud for the till's status. If the till is reconciled, the app displays the error message.

This measure prevents duplicate reconciliations if a manager reconciles a till, and the cloud successfully updates the status, but the app doesn’t receive the response due to a timeout or offline mode. In such cases, the till remains in a "Not Reconciled" status on the app, which leads to another reconciliation attempt.