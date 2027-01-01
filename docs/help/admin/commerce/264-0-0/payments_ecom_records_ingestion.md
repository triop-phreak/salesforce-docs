---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2121f06d29d6ff5e303f47c8e3bf83f94117bd4673da2d50f4387beedb839a91
title: Generate B2C Payment Records in the Payments Workspace
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/payments_ecom_records_ingestion.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.payments_ecom_records_ingestion.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 361e7618100259f616b6449303e6a50bcb62f8b7ac17dc9faf96addca38765b9
description: Centralize all payment activity, including payments from B2C storefronts, in the Payments Workspace. To make B2C payments accessible, create a merchant account in the Payments app that is linked to an existing B2C merchant account associated with Stripe. This account consumes payment data from Stripe and generates payment intents listed in the Payments Workspace. You can distinguish B2C, B2B, or D2C payment intents based on the associated merchant account.
products:
  - Salesforce Payments
  - Commerce
release: "264"
---
# Generate B2C Payment Records in the Payments Workspace

Centralize all payment activity, including payments from B2C storefronts, in the Payments Workspace. To make B2C payments accessible, create a merchant account in the Payments app that is linked to an existing B2C merchant account associated with Stripe. This account consumes payment data from Stripe and generates payment intents listed in the Payments Workspace. You can distinguish B2C, B2B, or D2C payment intents based on the associated merchant account.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.payments_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d5287e57">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5287e57 ">To change digital experience settings: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5287e57 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

To ingest B2C payment data, you create a Salesforce Payments merchant account, then modify a few B2C Payments settings in Business Manager.

1. In the Payments app, go to **Settings** and click **Add Account**.
2. Select **Use an Existing Payments Merchant Account** | **Next** | **Go to Stripe**.
3. Log in to Stripe using the credentials for the linked B2C merchant account, then select the proper account from the list.
4. Complete the Stripe account setup.
5. After the Stripe setup is complete, return to the Payments App **Settings**, and verify that you see the new Salesforce Payments Merchant Account in the list view.
6. Go to Business Manager for your B2C org, and select **Administration** | **Salesforce Payments**.
7. Click **Configure** and enter the Salesforce Org ID for the org where you created the Salesforce Payments merchant account.
    
    To find your org ID, go back to the org with the Salesforce Payments merchant account, and select **Setup** | **Company Information.**
8. Select the Merchant Account ID for the account linked to the Salesforce Payments merchant account.
9. From the Merchant Account page, click **Configure** and enter the **Salesforce Merchant Account ID** and the **Salesforce Payment Gateway ID** of the Salesforce Payments merchant account.
    
    To find these IDs, return to the Payments app and view the Salesforce Payments merchant account and its related Payment Gateway record.

After a payment transaction occurs at a B2C storefront, confirm that you can see B2C payment intent in the Workspace. To determine the right payment intent records, look for the merchant account associated with the B2C org.

#### See Also

- [Salesforce Payments Monitoring](https://help.salesforce.com/s/articleView?id=commerce.payments_reports_intro.htm&language=en_US)