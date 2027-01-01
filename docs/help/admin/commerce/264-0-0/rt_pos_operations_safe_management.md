---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e59708b541815c5988e82d1649256f96f16797d4c0288e622d7c032c38ad804f
title: Manage Safe Funds in Point of Sale
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_pos_operations_safe_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_pos_operations_safe_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5aee9844f4605f9d23559b76c4a886e1d1a8cc2a7f2b0cc14890e4e1f6082271
description: View safe funds within a store, check the safe balance at any time, and create a suggested bank deposit each day.
products:
  - Commerce
release: "264"
---
# Manage Safe Funds in Point of Sale

View safe funds within a store, check the safe balance at any time, and create a suggested bank deposit each day.

The Point of Sale (POS) app features a Safe Management tool designed for managers to view and manage safe funds within the store. Managers can create a safe fund that includes allocations for Safe Float, Till Float, Expenses, and Miscellaneous funds. It dynamically moves cash in and out of the safe funds based on transactions such as Till creation, Pickups, Till Reconciliation, Pay-ins, and Payouts.

The Safe maintains a Net Cash bucket and create a suggested Bank Deposit for the end of the day. The tool also records any changes made by managers in the Electronic Journal for all transactions related to Till Float, Expenses, and other entries.

## Prerequisites

- Modern POS App Build: 5.5.1 and later
- Platform Support: iPhone & iPad
- Offline Support: no

## Set up Point of Sale CMS for Safe Management

Configure approval policies for users to view and make float adjustments.

### View Safe Management

1. Go to **Store Management > Associates > Approval Policies Configuration**.
2. Select **Create**.
3. Under **Policy Feature**, select "**View Safe Management**".
4. Under **Approving Roles**, select the roles allowed to view the safe management.
5. Save your changes. ![Configuring the View Safe Management feature in Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_operations_view_safe_mgmt.png)

### Edit Safe Management

1. Go to **Store Management > Associates > Approval Policies Configuration**.
2. Select **Create**.
3. Under **Policy Feature**, select "**Edit Safe Management**".
4. Under **Approving Roles**, select the roles allowed to edit the floats in the safe management.
5. Configure the rest of the fields by referring to this [article](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_store_associate_approval_policies.htm&release=264.0.0&type=5 "Control which features and roles in Point of Sale CMS require approval.").
6. Save your changes. ![Configuring the Edit Safe Management feature in Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_operations_edit_safmgmt.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note This approval feature is only available for app builds 10.8.1 and later.

### Setting Reason Codes

Configure reason codes for safe management adjustments on the Point of Sale (POS) app.

1. Go to **Store Management > Reason Codes**.
2. For adjusting safe floats, go to **Safe Float Update**.
3. For adjusting till floats, go to **Cash Register Float Update**.
4. For adjusting expenses, go to **Expense Update**.
5. Configure reason codes by referring to this [article](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_settings_reason_codes.htm&release=264.0.0&type=5 "Configure reason codes in Point of Sale (POS) to track the reasons behind actions, such as discounts or inventory adjustments.").
6. Save your changes. ![The Reason Codes section of Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_operations_safe_mgmt_reason_codes.png)

### Setting Deep Link

Configure a deep link to access Safe Management on the POS app.

1. Edit a layout or hamburger menu.
2. Using the deep link picker, go to **Cash Register > Safe Management**.
3. Set and save your changes. ![The Safe Management part of the Select a Deep Link section in Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_inventory_deep_link_safe_mgmt.png)

## Access Safe Management in the POS App

Use the Point of Sale (POS) app to view and manage store safe activity.

### Opening a Store

After opening a store for the date, verify the previous day was closed before opening. More details can be found in [Opening and Closing a Store](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_operations_open_close_store.htm&release=264.0.0&type=5 "Streamline both the opening and closing processes of stores directly through the Retail Cloud Point of Sale (POS) app.").

![The POS app home screen with the Safe Management tile at the bottom right.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_inventory_safe_mgmt_create_till.png)

Tap the **Safe Management deep link**.

If an approval policy has been configured to view the safe management and the logged-in user isn't assigned one of the approval roles, a window appears prompting the user to enter the approval role credentials. The credentials are recorded in the Electronic Journal under "**Approver ID**".

![The Policy Approval window in the POS app, where the store manager enters their credentials.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_operations_safe_mgmt_policy_approved.png)

### Cash Counting

You'll be directed to a screen where you'll be able to review the safe's financial details, including safe funds, safe balances, and safe floats. All figures below the expense line have to read $0.00. Verify these amounts by counting the cash in the safe to verify the displayed safe amount is accurate. If the amount has a variance, verify the previous day was closed before opening.

More details can be found in [Opening and Closing a Store](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_operations_open_close_store.htm&release=264.0.0&type=5 "Streamline both the opening and closing processes of stores directly through the Retail Cloud Point of Sale (POS) app.").

To learn more about each field, including their descriptions, go to [Safe Management Field Descriptions](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_operations_safe_management.htm&release=264.0.0&type=5 "View safe funds within a store, check the safe balance at any time, and create a suggested bank deposit each day.").

![The screen that shows the safe's financial details in the POS app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_operations_safe_mgmt_cash_counting.png)

### Adding or Removing Funds

You can add or remove funds for safe management. This function is used if you start a new store, add more registers, add more money to the till, or add money to the safe fund or expenses. Select + or - on the fund you want to add or remove funds from. If an approval policy has been configured to edit the safe management and the logged-in user isn't assigned one of the approval roles, a window appears prompting the user to enter the approval role credentials. The credentials are recorded in the [Electronic Journal](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_reports_electronic_journal_overview.htm&release=264.0.0&type=5 "Customize filters for transaction research and record store transactions in Retail Cloud.") under "**Approver ID**".

![The Policy Approval window in the POS app, where the store manager enters their credentials.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_operations_safe_mgmt_policy_approved.png)

After you edit a fund, a window appears that allows you to enter the amount. A reason code must be selected for any adjustments. Tap **Adjust** to confirm the amount.

![The Add to Safe Float window in the POS app, where you can select how to adjust a find and enter an amount.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_operations_safe_mgmt_float.png)

Adjustments are recorded in the [Electronic Journal](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_reports_electronic_journal_overview.htm&release=264.0.0&type=5 "Customize filters for transaction research and record store transactions in Retail Cloud."), along with their corresponding reason codes.

## View Safe Management Field Descriptions

View descriptions of each field featured in the Safe Management screen.

 
| Field | Description |
| --- | --- |
| Safe Fund | Date and time funds were added to the safe. |
| Safe Balance | Current total amount of cash in the safe. |
| Safe Float | Cash reserved in the safe for pay-ins to the register from returns or payouts. Use the + or - to adjust the Safe Float. A reason code is required for changes. |
| Till Float | Initial cash provided to each register, calculated as the Starting Cash multiplied by the number of registers in the store. Adjust using + or -. A reason code is needed. |
| Expenses | Cash allocated to the store for expenses, coins, and so on Adjustments can be made with + or -, and a reason code is necessary. |
| Till Reconciliation | Process where cash exceeding the Starting Cash in a till is accounted for during the day. |
| Pick Up | Total cash collected from all registers throughout the day. |
| Pay Out | Cash dispensed for expenses, reducing the expenses upon reconciliation. |
| Pay In | Additional cash supplied to a till if running low, reducing the Safe Float. |
| Cash Net Sales | Total net cash sales from all tills for the day. |
| Bank Deposit | Estimated total cash amount to be deposited at the bank at the end of the day. |
| Deposit Ticket Number | Tracking number for the bank deposit. |