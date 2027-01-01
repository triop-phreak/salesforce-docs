---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 733e1e1e74e39329cefbd91098792d36c7a308a5de2ab2d2ca5e533bcfd57f46
title: Create a Sales Transaction Type
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_order_management_sales_transaction_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_sales_transaction_type.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1f7b9719fcf31530104755f42f36aa736cfd10c07f1bd9265de439a6d9d55669
description: Sales transaction type controls which pricing procedure is applied when pricing for a quoted order is calculated. During pricing calculation, the pricing procedure defined in the Sales Transaction Type record gets priority over the one selected in the admin console. When a field rep creates a quoted order from their iPad, Salesforce autopopulates the sales transaction type on the quote. This makes sure that the quote uses the correct pricing procedure without manual input from a field rep.
products:
  - Life Sciences
release: "264"
---
# Create a Sales Transaction Type

Sales transaction type controls which pricing procedure is applied when pricing for a quoted order is calculated. During pricing calculation, the pricing procedure defined in the Sales Transaction Type record gets priority over the one selected in the admin console. When a field rep creates a quoted order from their iPad, Salesforce autopopulates the sales transaction type on the quote. This makes sure that the quote uses the correct pricing procedure without manual input from a field rep.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d192329e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d192329e66 ">To create a sales transaction type:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d192329e66 ">Life Sciences Commercial Admin</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Sales Transaction Type**.
2. Click **New**.
3. Enter a name.
4. In the Pricing Procedure field, select a pricing procedure.
5. Save your changes.

Define a default pricing procedure in the admin console. See [Quotes and Pricing Admin Console Configurations](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_admin_console_configurations.htm&release=264.0.0&type=5 "Help your field reps quickly find recommended products when creating quoted orders, and make sure that the appropriate pricing logic gets applied when field reps create quoted orders.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note If you're using Revenue Lifecycle Management in your org alongside Life Sciences Cloud, define the default pricing procedure in Setup for pricing calculations outside Life Sciences Cloud.