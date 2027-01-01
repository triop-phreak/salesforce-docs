---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 805d1f9a6e4816f1031bc388c00212de8d524bbcca025510eef41900d97b01e1
title: Set Up Native Payment Gateways by Using Salesforce Payments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_setup_payments_merchant_accounts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_setup_payments_merchant_accounts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0409798f9ab28c9df0448cf6176797ba0a025f950866fb425c6499956d76a55b
description: Accept electronic payments from your customers on Stripe and Adyen payment gateways by using the Salesforce Payments native payment service. Create new Stripe merchant accounts or connect your existing Adyen merchant accounts by using Salesforce Payments.
products:
  - Revenue Cloud
release: "264"
---
# Set Up Native Payment Gateways by Using Salesforce Payments

Accept electronic payments from your customers on Stripe and Adyen payment gateways by using the Salesforce Payments native payment service. Create new Stripe merchant accounts or connect your existing Adyen merchant accounts by using Salesforce Payments.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Revenue Cloud</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">To integrate a native payment gateway, you have two options. Use Salesforce Payments, which runs on Stripe and is available with the <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Billing license</a> on a cost-per-transaction basis. Or, connect your own Adyen account, contracted directly with Adyen.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d201994e84">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d201994e84 ">To enable and configure Payments features:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d201994e84 ">Payment Admin permission set</td>

          </tr>
        </tbody>
      </table>

To connect to existing merchant accounts with Adyen, contact your Salesforce account executive for provisioning details.

1. From Setup, in the Quick Find box, enter Billing, and then select **Step 7: Payment Configurations** in the Guided Setup.
2. Expand the **Configure Native Payment Gateways** step, and click **Configure Merchant Payment Accounts**.
3. Click **Add Account** and follow the guided setup to create a new merchant account for Stripe or connect to an existing merchant account with Adyen.

#### See Also

- [Salesforce Payments](https://help.salesforce.com/s/articleView?id=commerce.payments_product_intro.htm&language=en_US)