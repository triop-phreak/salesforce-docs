---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6be2dfe0349e24751f3a0f2238236156a5ddfcd046660784fa5ad07b41159c6b
title: Create Collection Plans and Collection Plan Items
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_collection_plans_and_plan_items_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_collection_plans_and_plan_items_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 12f76673c766228e98ad9bb7930fbddcc5e2e36d4d6f92f49b8e06dc238a609a
description: Create collection plans for accounts to help your collections reps track and resolve unpaid invoices. Create collection plan items for unpaid invoices that are related to the collection plan's account, enabling your collections rep to focus on the payment collection for individual invoices.
products:
  - Revenue Cloud
release: "264"
---
# Create Collection Plans and Collection Plan Items

Create collection plans for accounts to help your collections reps track and resolve unpaid invoices. Create collection plan items for unpaid invoices that are related to the collection plan's account, enabling your collections rep to focus on the payment collection for individual invoices.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Billing license</a>. Contact your Salesforce account executive for more information.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d47321e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d47321e73 ">To create collection plans and collection plan items:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d47321e73 ">Billing Collections and Recovery Specialist permission set</td>

          </tr>
        </tbody>
      </table>

## Create Collection Plans

A collection plan stores information about the related account, the related collection plan items, the total invoice balance, and the collection timeline. It also includes the payment promises obtained by the collections reps.

You can create Collection Plan records either from the Collections app or directly from the Collection Plans page.

1. From the App Launcher, find and select **Collection Plans**.
2. Click **New**.
3. Select the account for which you creating the collection plan.
4. Select a contact of the account for which you creating the collection plan.
5. Select a collection plan reason.
6. Select the usage type as **Billing**.
7. If required, specify the due date, closed date, total tax amount, and days past due.
    
    The days past due value isn’t calculated automatically because a collection plan can include one or more invoices with different invoice due dates. We recommend that you provide a value based on your business requirements.
    
    The payment batch run requests payments based on the target payment processing date on the payment schedule item. So, the due date or days past due values specified in the collection plan aren't considered during the collections or payment batch run process.
8. Save your work.

## Create Collection Plan Items

Each collection plan item stores information about the related invoice and its outstanding balance.

You can create Collection Plan Item records either from the Collection Plan Items page or from the Collection Plan records. When you create Collection Plan Item records from a Collection Plan record page, the Create Collection Plan Items For Invoices flow is run. To use a customized version of this flow, [save it as a new flow, make your changes, and then save and activate it](https://help.salesforce.com/s/articleView?id=platform.flow_build.htm&language=en_US).

1. From the App launcher, find and select **Collection Plans**.
2. Open the Collection Plan record that you want to generate the collection plan items for.
3. From the Invoices tab, select the invoices that you want to create collection plan items for. You can select up to 10 invoices.
    
    When you go to Invoices tab, the Create Collection Plan Items For Invoices flow is run to display invoices. These invoices are related to the collection plan's account, aren't fully settled, and aren't related to the existing collection plan items.
4. Click **Create**.

The collection plan items that you create appear in Collection Plan Items related list.

When you select multiple invoices, if collection plan items aren't created for a few invoices, check the Revenue Transaction Error Logs related list on those Invoice records. The Error Message field of the logs show the reason for the failure.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note

On the Invoices tab, the Balance value is the same as the invoice balance, but it appears in your personal currency. For example, if the balance of an invoice is 100 Canadian dollars, it appears as US$100 if your personal currency is U.S. Dollars. To avoid this confusion, [change your personal currency to the transactional currency of the invoices](https://help.salesforce.com/s/articleView?id=xcloud.admin_currency_set_personal.htm&language=en_US).