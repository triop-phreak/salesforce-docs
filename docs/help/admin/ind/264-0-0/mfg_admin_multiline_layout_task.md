---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 48f2dbabb4d1c8917a7a6d22b94a580e042a3422eb07a880f7fd1ecdb276827f
title: Edit Multi-Line Layouts for Sales Agreement Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_admin_multiline_layout_task.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_admin_multiline_layout_task.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 326ad31cd67001549919e4ccc986efe3724053702cc80bc06827717589f51686
description: When an account manager adds a product to a sales agreement from a price book, they specify the quantities and prices for the product in the Edit Selected Sales Agreement Products window. In this window, each sales agreement metric is shown as a column. Salesforce admins can add, remove, and reposition the columns that are shown on the Edit Selected Sales Agreement Products window by customizing the multi-line layout of the Sales Agreement Product object. Admins can also add custom metrics to the multi-line layout.
products:
  - Manufacturing
release: "264"
---
# Edit Multi-Line Layouts for Sales Agreement Products

When an account manager adds a product to a sales agreement from a price book, they specify the quantities and prices for the product in the Edit Selected Sales Agreement Products window. In this window, each sales agreement metric is shown as a column. Salesforce admins can add, remove, and reposition the columns that are shown on the Edit Selected Sales Agreement Products window by customizing the multi-line layout of the Sales Agreement Product object. Admins can also add custom metrics to the multi-line layout.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d74014e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d74014e72 ">To edit multi-line layouts for sales agreement products:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d74014e72 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)

Note While some fields are added to the Sales Agreement Product multi-line layout by default, you may need to add other fields based on the implementation of Sales Agreements in your org. If you use an older implementation of Sales Agreements and want use decimal-supporting metrics in sales agreements, you must add the decimal-supporting metrics to the Sales Agreement Product multi-line layout.

Ensure that you add the Product, List Price, and Sales Price fields to the Sales Agreement Product multi-line layout. To help key account managers specify display names for products that appear in the sales agreement table, add the Display Name field to the multi-line layout. To help key account managers specify initial planned quantities with decimal values, add the required fields to the multi-line layout.

To add custom metrics to the multi-line layout, ensure that you've created custom metrics for sales agreements. See [Create Custom Metrics for Sales Agreements](https://help.salesforce.com/s/articleView?id=ind.sa_admin_custommetriccreate_task.htm&release=264.0.0&type=5 "Account managers can use custom metrics to track performance indicators such as territory-based revenue, inventory levels, and average price. To create a custom metric, first create a custom number, currency, or formula field on the Sales Agreement Product and the Sales Agreement Product Schedule objects each. If the metric needs to be aggregated, use a Roll-Up Summary field on the Sales Agreement Product to summarize values from the corresponding field on the Sales Agreement Product Schedule. Then, map the custom field in the Sales Agreement Product to the custom field in the Sales Agreement Product Schedule. To help users view and use the custom metric in sales agreements, add the custom fields to the required page layouts.").

1. From the object management settings for Sales Agreement Product object, go to Page Layouts.
2. Next to the name of a sales agreement product page layout, click **Edit**.
3. Click **Edit Multi-Line Layout**.
4. To add fields to the multi-line layout, move fields from the Available Fields list to the Selected Fields list.
    
    ![Edit multi-line layout sales agreement product](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/sales_agreement_product_multi_line.png)
5. Reposition the fields in the Selected Fields list as necessary.
6. Save your changes.