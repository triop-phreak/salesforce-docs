---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 95521b883dbc35669fce77b36f59236a941d47830ace122eace944adf6ab98eb
title: Enable Orders
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/customize_order_enable.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.customize_order_enable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ad35610b0604f409b82785fb069f0c2d788de17f48d47803c48e7c7492ed0e6e
description: To let your sales team track and manage customer requests for products or services, enable orders.
products:
  - Sales Cloud
release: "264"
---
# Enable Orders

To let your sales team track and manage customer requests for products or services, enable orders.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d9053e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9053e75 ">To modify order settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9053e75 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, enter Order Settings in the Quick Find box, then select **Order Settings**.
2. Make sure that **Enable Orders** is selected.
3. Save your changes.
4. Select which page layouts have an Orders related list, and then save your changes.
5. Use profiles or permission sets to assign user and object permissions to the appropriate users.
6. Create field sets (Salesforce Classic only) on orders and order products to control what fields appear on Visualforce pages.

If you disable orders, your order-related data is hidden. To access that data, re-enable orders.

#### See Also

- [Permission Sets Overview](https://help.salesforce.com/s/articleView?id=platform.perm_sets_overview.htm&type=5&language=en_US)
- [Working in the Enhanced Profile User Interface Overview Page](https://help.salesforce.com/s/articleView?id=platform.users_profiles_using_enhanced_ui.htm&type=5&language=en_US)
- [Set Up Orders](https://help.salesforce.com/s/articleView?id=sales.customize_order.htm&release=264.0.0&type=5 "Customize Salesforce to handle your internal order management process.")
- [Enable Reduction Orders](https://help.salesforce.com/s/articleView?id=sales.customize_order_enable_ro.htm&release=264.0.0&type=5 "To let your sales team process returns or reductions on activated orders (Salesforce Classic only), enable reduction orders in Salesforce.")
- [Orders](https://help.salesforce.com/s/articleView?id=sales.order_overview.htm&release=264.0.0&type=5 "Use orders to track your customers’ requests for products and services.")
- [About Field Sets](https://help.salesforce.com/s/articleView?id=platform.fields_about_field_sets.htm&type=5&language=en_US)