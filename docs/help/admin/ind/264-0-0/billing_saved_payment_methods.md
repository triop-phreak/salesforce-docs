---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: da58e6d3545dde7c6c5994fc60c093ef79f0221a3137e65ad625dde1b344b343
title: Configure Saved Payment Methods for Revenue Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_saved_payment_methods.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_saved_payment_methods.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5887447cd67459705cb7e8eaec751ade0da3b6a612b1f85a48f093ff68c3869d
description: Collect one-time or scheduled recurring payments by securely saving the payment methods of your customers, rather than manually entering payment method details each time a payment is processed. Save various payment methods from native or third-party payment gateways, and set a default saved payment method for each account.
products:
  - Revenue Cloud
release: "264"
---
# Configure Saved Payment Methods for Revenue Cloud

Collect one-time or scheduled recurring payments by securely saving the payment methods of your customers, rather than manually entering payment method details each time a payment is processed. Save various payment methods from native or third-party payment gateways, and set a default saved payment method for each account.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Revenue Cloud</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">To integrate a native payment gateway, you have two options. Use Salesforce Payments, which runs on Stripe and is available with the <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Billing license</a> on a cost-per-transaction basis. Or, connect your own Adyen account, contracted directly with Adyen.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d30086e89">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d30086e89 ">To create saved payment methods:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d30086e89 ">Payment Operations User permission set</td>

          </tr>
        </tbody>
      </table>

## Prerequisites

Before saving payment methods for accounts, complete these steps.

1. Complete the [setup steps](https://help.salesforce.com/s/articleView?id=ind.billing_setup_salesforce_payments_features.htm&release=264.0.0&type=5 "Set up Payments to streamline the management of the entire payment lifecycle. By establishing a secure connection with native and third-party payment providers, you can directly process payments for customer transactions within your Salesforce environment.").
2. To enable standard users to create saved payment methods by using the Merchant Account records created by your Payment admins, select the [default internal access of the Merchant Account object to Public Read Only](https://help.salesforce.com/s/articleView?id=platform.admin_sharing.htm&language=en_US).
3. [Add the Dynamic Related List–Single component](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_create_dynamic_related_list.htm&language=en_US) to the Saved Payment Method tab of Account records, and select Saved Payment Methods as the related list.

## Create Saved Payment Methods

You can save multiple payment methods for a single account or save the same payment method for different customer accounts. You can also choose to set a default payment method for an account.

1. From the App Launcher, find and select **Billing**, and then click **Accounts**.
2. Open the Account record for which you want to create a saved payment method.
3. On the Saved Payment Methods tab, select the merchant account that you want to use for receiving payments from the account.
    
    You can save payment methods for different customer accounts with the same merchant account.
4. Select the payment method that you want to add such as a credit card, bank account, or any other third-party payment method, and then enter the required details.
    
    The combination of merchant account and payment method for an account must be unique.
5. Optionally, set a payment method on your native payment gateway as the default payment method for the account.
6. Save your work.

The saved payment method appears in the Saved Payment Methods related list of the Saved Payment Methods tab.

If the saved payment method you’re creating has the same merchant account and payment method details as an existing record, but contains changes to other details, such as the name on the card, the details of the existing Saved Payment Method record is updated.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note You can create saved payment methods for MOTO payments in native payment gateways only.