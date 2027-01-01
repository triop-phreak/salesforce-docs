---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 04698cdea1d4a5e453eecce21bb902d152213dba701def843cdc638763005755
title: Create Debit Memos and Related Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_debit_memo_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_debit_memo_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 78596304d434d1a97aee69013d4682e6a54148aa29333b836ad34316705b3945
description: After you identify the additional charges to be paid by your buyer, create debit memos and their related records to make the required adjustments.
products:
  - Revenue Cloud
release: "264"
---
# Create Debit Memos and Related Records

After you identify the additional charges to be paid by your buyer, create debit memos and their related records to make the required adjustments.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Billing license</a>. Contact your Salesforce account executive for more information.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d249002e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d249002e75 ">To create debit memos:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d249002e75 ">
              <p>You must have one of these permission sets:</p>
              <ul>
                <li>Billing Admin permission set</li>

                <li>Billing Operations User permission set</li>

                <li>Payment Admin permission set</li>

                <li>Payment Operations User permission set</li>

                <li>Credit Memo Operations User permission set</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note

For Salesforce orgs that are created in Winter ’26, the Debit Memos and Debit Memo Lines tabs are available by default. For Salesforce orgs that are created before Winter ’26, [change the tab settings for these objects to Default On](https://help.salesforce.com/s/articleView?id=platform.users_tab_visibility.htm&language=en_US).

## Create Debit Memos

Create a Debit Memo record for an account that's undercharged.

Before you create debit memos, go to the Object Manager and [add all the required values to the Reason Code picklist field](https://help.salesforce.com/s/articleView?id=platform.fields_picklist_add_values.htm&language=en_US&type=5) on the Debit Memo object. Add values such as LP for late payment charges.

1. From the App Launcher, find and select **Debit Memo**.
2. Click **New**.
3. Select the account that you are creating the debit memo for.
4. Select **Draft** as the status.
    
    A Debit Memo record can be created only in the Draft status.
5. Select the reason code for the debit memo.
6. If necessary, enter a description.
7. Select the legal entity.
8. Select the next billing date.
    
    On the target date of the invoice batch run, the invoice batch run picks up all the debit memos that have the next billing date on or before the target date.
9. Enter an invoice matching reference key or invoice matching reference name.
    
    The specified value along with the default matching group of the debit memo is used to identify an invoice with the same details. The default matching group includes the account, currency, and legal entity of the debit memo.
    
    |  |  |
    | --- | --- |
    | Matching invoice reference key is specified | The specified matching invoice reference key is considered along with the default matching group. |
    | Matching invoice reference name is specified | The specified matching invoice reference name is considered along with the default matching group. |
    | Both fields are specified | The specified matching invoice reference key is considered along with the default matching group. |
    | Neither of the fields is specified | The default matching group is considered. |
10. Save your work.

Create the required debit memo lines for the debit memo.

## Create Debit Memo Addresses

Create a debit memo address to specify the billing address and shipping address for the debit memo lines.

1. Open the debit memo that you want to create the debit memo address for.
2. Go to the debit memo address related list, and click **New**.
3. Enter the address.
4. Save your work.

## Create Debit Memo Lines

Create Debit Memo Line records for an asset, contract, invoice line, or refund. Create the debit memo line from the related list of the Debit Memo record or from the Debit Memo tab.

1. Open the debit memo.
2. Go to the debit memo lines related list, and click **New**.
3. Enter a name.
4. Enter the product that you're creating the debit memo line for.
5. If necessary, enter a description.
6. Select the start date and end date.
    
    When you don't select a date in these fields, the date when the record is created is used as the default date for the fields.
7. Enter the charge amount.
    
    This amount appears as the charge amount of the invoice lines, when the debit memo line gets converted into an invoice line.
8. Select a tax treatment.
    
    If no tax treatment is selected, then the tax treatment of the related product is considered. If the tax treatment isn't found on the product, then the default tax treatment of your Salesforce org is used.
9. Select the legal entity.
    
    If you don't select a legal entity, then the legal entity of the related debit memo or the default legal entity of your Salesforce org is used.
10. Select the legal entity accounting period.
11. Select the reference record.
    
    You can manually enter the ID of an asset, contract, invoice line, or refund that the debit memo line is created for.
12. Select the debit memo address as the shipping address and billing address.
13. Save your work.

Go back to the parent debit memo and change the status to Posted. The invoice generation status then automatically changes to Ready for Invoice Generation.

If you manually convert debit memo lines to invoice lines, then post the related invoice and select the Manually Processed check box on the related Debit Memo record. You can also use [Invoice Ingestion API](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/connect_resources_invoices_ingestion.htm) to convert them manually.

When you click the [Generate Invoices](https://help.salesforce.com/s/articleView?id=ind.billing_invoice_generation_for_accounts_orders.htm&language=en_US) button or schedule an [invoice batch run](https://help.salesforce.com/s/articleView?id=ind.billing_automate_invoice_generation.htm&type=5&language=en_US), after all valid billing schedule groups are converted to invoice lines, all valid debit memo lines are converted to invoice lines.