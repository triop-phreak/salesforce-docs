---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 66c486867929ac7c77548174f9e27534a52e88a0d40d115a9e01f8f2ff682f7d
title: Create Custom Metrics for Sales Agreements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sa_admin_custommetriccreate_task.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sa_admin_custommetriccreate_task.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8cfb59c79f8638b117dba042d7393e7c5fbc5ebae6b9559e5f7ba494868cce8c
description: Account managers can use custom metrics to track performance indicators such as territory-based revenue, inventory levels, and average price. To create a custom metric, first create a custom number, currency, or formula field on the Sales Agreement Product and the Sales Agreement Product Schedule objects each. If the metric needs to be aggregated, use a Roll-Up Summary field on the Sales Agreement Product to summarize values from the corresponding field on the Sales Agreement Product Schedule. Then, map the custom field in the Sales Agreement Product to the custom field in the Sales Agreement Product Schedule. To help users view and use the custom metric in sales agreements, add the custom fields to the required page layouts.
products:
  - Manufacturing
release: "264"
---
# Create Custom Metrics for Sales Agreements

Account managers can use custom metrics to track performance indicators such as territory-based revenue, inventory levels, and average price. To create a custom metric, first create a custom number, currency, or formula field on the Sales Agreement Product and the Sales Agreement Product Schedule objects each. If the metric needs to be aggregated, use a Roll-Up Summary field on the Sales Agreement Product to summarize values from the corresponding field on the Sales Agreement Product Schedule. Then, map the custom field in the Sales Agreement Product to the custom field in the Sales Agreement Product Schedule. To help users view and use the custom metric in sales agreements, add the custom fields to the required page layouts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d116416e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d116416e72 ">To create custom metrics:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d116416e72 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)

Note A custom metric can store values with up to five decimal places. To store custom and revenue metric values with up to five decimal places, ask Salesforce Customer Support to enable the More Decimals on Price option for your org.

1. Create a custom field on the Sales Agreement Product object.
    
    1. In Object Manager, select **Sales Agreement Product**.
    2. In Fields & Relationships, click **New**.
    3. Select **Number**, **Currency**, **Formula**, or **Roll-Up Summary** (for aggregated metrics only) as the data type for the new custom field, and then click **Next**.
    4. Enter the field label and other details, and then click **Next**.
    5. Assign the necessary field-level access to your key account managers, and then click **Next**.
    6. Add the field to the page layout.
    7. Save your changes.
    
    For aggregated metrics, use a Roll-Up Summary field on the Sales Agreement Product to summarize a custom Number or Currency field from the related Sales Agreement Product Schedule records.
2. Create a custom field on the Sales Agreement Product Schedule object.
    1. In Object Manager, select **Sales Agreement Product Schedule**.
    2. In Fields & Relationships, click **New**.
    3. Select **Number**, **Currency**, or **Formula** as the data type for the new custom field, and then click **Next**.
    4. Enter the field label and other details, and then click **Next**.
    5. Assign the necessary field-level access to your key account managers, and then click **Next**.
    6. Add the field to the page layout.
    7. Save your changes.
3. Map the custom fields in the Sales Agreement Product object to the custom fields in the Sales Agreement Product Schedule object.
    1. In Setup, in the Quick Find box, enter Sales Agreements, and then select **Sales Agreements**.
    2. In the Field Mappings for Custom Metrics section, select the required product field for each product schedule field.
        
        The custom fields of the Sales Agreement Product Schedule object are listed under Sales Agreement Product Schedule Field. Custom fields with data type other than number, currency, or formula aren’t available in these lists. If the Sales Agreement Product field is a Roll-Up Summary field, values are aggregated from the mapped custom field on the Sales Agreement Product Schedule object.
    3. Save your changes.
4. To let users view the metric in the sales agreement terms table, add the metric to a metric group.
    
    See [Manage Metrics for Sales Agreements](https://help.salesforce.com/s/articleView?id=ind.sa_admin_create_metric_groups.htm&release=264.0.0&type=5 "Select the metrics that you want to show for sales agreements and group similar metrics. Select the quantity and revenue metrics that you want your key account managers to view in the sales agreements table for a sales agreement. Create metric groups to group similar metrics and help account managers view agreement terms for metrics in a group based on their business needs. Each group can contain up to 10 metrics.").
5. To let users specify the value of the metric for a product in the Edit Selected Sales Agreement Products window, add the custom field to the multi-line layout for the Sales Agreement Product object.
    
    See [Edit Multi-Line Layouts for Sales Agreement Products](https://help.salesforce.com/s/articleView?id=ind.mfg_admin_multiline_layout_task.htm&release=264.0.0&type=5 "When an account manager adds a product to a sales agreement from a price book, they specify the quantities and prices for the product in the Edit Selected Sales Agreement Products window. In this window, each sales agreement metric is shown as a column. Salesforce admins can add, remove, and reposition the columns that are shown on the Edit Selected Sales Agreement Products window by customizing the multi-line layout of the Sales Agreement Product object. Admins can also add custom metrics to the multi-line layout.").

#### See Also

- [Manage Metrics for Sales Agreements](https://help.salesforce.com/s/articleView?id=ind.sa_admin_create_metric_groups.htm&release=264.0.0&type=5 "Select the metrics that you want to show for sales agreements and group similar metrics. Select the quantity and revenue metrics that you want your key account managers to view in the sales agreements table for a sales agreement. Create metric groups to group similar metrics and help account managers view agreement terms for metrics in a group based on their business needs. Each group can contain up to 10 metrics.")
- [View Agreement Terms Data in the Sales Agreements Table](https://help.salesforce.com/s/articleView?id=ind.mfg_sa_view_filter.htm&release=264.0.0&type=5 "The sales agreement table shows the metric values for products or categories across various schedules in the sales agreement. Track specific sales agreement term values by viewing the terms for a metric group or for all schedules. Easily compare metrics for products across various schedules with minimum scrolls. Filter sales agreement data by products or categories, or by time period. Use keyboard shortcuts to quickly navigate through your data and perform key actions.")
- [Create Custom Fields](https://help.salesforce.com/s/articleView?id=platform.adding_fields.htm&type=5&language=en_US)
- [Sales Agreement Metrics](https://help.salesforce.com/s/articleView?id=ind.sa_user_prodmetric_concept.htm&release=264.0.0&type=5 "Track the key quantity and revenue metrics for long-term business negotiations that matter to your company in sales agreements. You can view metrics for products and categories across all schedules on the Agreement Terms tab of a sales agreement. While some metrics are auto-calculated based on orders and contracts, you can specify values for others.")