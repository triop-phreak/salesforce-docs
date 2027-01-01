---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 42803b690d3699d53a7453b054903706909d1eb0ddbc1ba3b669db0576df13ed
title: Enable Negative Quantities for Order Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/customize_order_enable_neg_quantity.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.customize_order_enable_neg_quantity.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0385a5f08ba5e5c245b7c8dd77d2e1d834c9b38e0949f71fd7c16e1991664bd1
description: To let your sales team add order products with quantities of less than zero, enable negative quantities.
products:
  - Sales Cloud
release: "264"
---
# Enable Negative Quantities for Order Products

To let your sales team add order products with quantities of less than zero, enable negative quantities.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d69884e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d69884e75 ">To modify order settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d69884e75 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, enter Order Settings in the Quick Find box, then select **Order Settings**.
2. Make sure that **Enable Orders** is selected.
3. Select **Enable Negative Quantity**.
4. Save your changes.

If Enable Negative Quantity is disabled, your sales team can’t add order products with negative quantities or activate orders that have order products with negative quantities. But your sales team can still view and edit order products that have negative quantities.

#### See Also

- [Set Up Orders](https://help.salesforce.com/s/articleView?id=sales.customize_order.htm&release=264.0.0&type=5 "Customize Salesforce to handle your internal order management process.")
- [Order Products](https://help.salesforce.com/s/articleView?id=sales.orderproduct_overview.htm&release=264.0.0&type=5 "An order product is a product or service that’s provided to a customer according to an associated order.")