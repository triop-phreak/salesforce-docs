---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1eae188243fa9759461e8bcca606b27da86cb7adc72b6141fcf2396dbfa9c3f6
title: Process a Payment That Includes Level 2 and Level 3 Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_send_l2_l3_data_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_send_l2_l3_data_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5fb2c6ecb54d6f1b2a981cd47120da391553072d315b9b6cd13f89d61d24d5d2
description: Send a payment through a native or third-party payment gateways with enhanced data attached, and verify the Level 2 and Level 3 fields in the payment gateway logs.
products:
  - Revenue Cloud
release: "264"
---
# Process a Payment That Includes Level 2 and Level 3 Data

Send a payment through a native or third-party payment gateways with enhanced data attached, and verify the Level 2 and Level 3 fields in the payment gateway logs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Billing license</a>. Contact your Salesforce account executive for more information.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d43653e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d43653e73 ">To process payments and review payment gateway logs:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d43653e73 ">
              <p>Payment Admin permission set</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Payment Operations User permission
                set</p>
            </td>

          </tr>
        </tbody>
      </table>

Turn on Level 2 and Level 3 data support on the Billing Settings page, and confirm that you have a posted invoice with line-level detail. Each invoice line needs a product description, unit price, quantity, and line amount, because these fields form the Level 3 data that Billing sends to the gateway.

When you process a payment on a native gateway, Billing attaches Level 2 and Level 3 data automatically from the invoice and invoice lines.

1. Create a payment schedule for the invoice.
2. Create a payment schedule item, and link it to the saved payment method of your third-party or native payment gateway, such as Stripe or Adyen.
3. Set the payment schedule item status to Ready for Processing.
4. Run a payment batch run.
5. After the payment batch run completes, open the payment gateway logs and confirm that the payment transaction has succeeded.
    
    The gateway log shows that Level 2 and Level 3 fields, such as quantity, unit price, and tax amount, have been passed to the payment gateway during the payment transaction.