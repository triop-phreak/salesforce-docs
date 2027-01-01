---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 980177976f953534d5f0df5b52be31d0ba76bd5c150045a69a8eab70dd7df5f3
title: Sync Visit Expenses to Concur
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_sync_visit_expenses_to_concur.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_sync_visit_expenses_to_concur.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a7821d0d22e25f653c40a79ce5bbe88ecfbcbe4d918b8257fd5150dd6ab0b034
description: Synchronize visit expenses to SAP Concur by linking them to an expense report.
products:
  - Life Sciences
release: "264"
---
# Sync Visit Expenses to Concur

Synchronize visit expenses to SAP Concur by linking them to an expense report.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

Concur Expense Sync automatically pulls any unsubmitted, or rejected expense reports from SAP Concur to Life Sciences Cloud. After you sync the Life Sciences Cloud mobile app, the assigned expense reports appear in the dropdown menu when you create a visit expense. To link an expense to a new report, create the expense report on the desktop site, sync the Life Sciences Cloud mobile app, and then link the expense to the report.

#### See Also

- [Concur Expense Sync Setup](https://help.salesforce.com/s/articleView?id=ind.lsc_concur_expense_sync.htm&release=264.0.0&type=5 "Concur Expense Sync helps organizations to effectively and efficiently manage expense reporting for field operations by synchronizing visit-related expense data between SAP Concur and Life Sciences Cloud using a dedicated MuleSoft integration. This process ensures that field representatives can capture and manage expenses directly from the mobile app, providing them with a unified experience that maintains data accuracy.")

## Create an Expense Report

Create an expense report so you can associate it with visit expenses. Your admin can also create expense reports on your behalf and transfer ownership to you before syncing.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note

- You can’t create expense reports from the Life Sciences Cloud mobile app.
- Linking expenses to a report is required to automatically sync the records with SAP Concur.

1. From the App Launcher, find and select **Expense Reports**.
2. Click **New**.
    1. Enter a name and description for the expense report.
    2. Save your changes.

## Create an Expense and Link it to the Report

To ensure that your expense automatically syncs to SAP Concur, create an expense record and link it to an expense report.

1. From the Expenses tab on a visit record, click **New**.
2. Select your reporting preference.
    
    1. To create an expense without the receipt, select **Expense Only**.
    2. To create an expense with the receipt, select **Expense & Receipt**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note Capture or upload the image of the receipt before filling out the expense details.
3. Enter the expense details.
    1. Select an expense type.
    2. Select an expense report.
        
        Expenses that aren't linked to a report won't sync to SAP Concur.
    3. Select a currency.
    4. Enter the expense amount.
    5. Optionally, enter a description.
4. Save your changes.