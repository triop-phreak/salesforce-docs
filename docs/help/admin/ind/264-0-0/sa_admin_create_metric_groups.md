---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a5ce4a784a5d75ea38ff1206d3c80d2054bdefa4f32035593f9931bc4ebc98dd
title: Manage Metrics for Sales Agreements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sa_admin_create_metric_groups.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sa_admin_create_metric_groups.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cbc5d3c0d486d7792e2dab66a83744749467378e4d4f7475986fbfc2cd5b20bb
description: Select the metrics that you want to show for sales agreements and group similar metrics. Select the quantity and revenue metrics that you want your key account managers to view in the sales agreements table for a sales agreement. Create metric groups to group similar metrics and help account managers view agreement terms for metrics in a group based on their business needs. Each group can contain up to 10 metrics.
products:
  - Manufacturing
release: "264"
---
# Manage Metrics for Sales Agreements

Select the metrics that you want to show for sales agreements and group similar metrics. Select the quantity and revenue metrics that you want your key account managers to view in the sales agreements table for a sales agreement. Create metric groups to group similar metrics and help account managers view agreement terms for metrics in a group based on their business needs. Each group can contain up to 10 metrics.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d76762e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d76762e72 ">To modify metrics:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d76762e72 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

The data that key account managers see in the sales agreement table of a sales agreement record depends on the selected metric group. Users can switch between metric groups to view various metrics.

You can select standard and custom metrics to be shown. The standard metrics available for selection are:

- Planned Amount
- Planned Quantity
- Forecasted Quantity
- Forecasted Amount
- Actual Quantity
- Actual Amount
- Sales Price
- Cost Price
- Discount Percentage
- Derived Planned Amount
- Planned Margin Amount
- Planned Margin Percentage
- Planned Shipment Quantity
- Actual Shipment Quantity
- Unallocated Order Quantity
- Unallocated Order Revenue
- Planned Cost Amount
- Actual Margin Amount
- Actual Margin Percentage

1. From Setup, in the Quick Find box, enter Sales Agreements, and then select **Sales Agreements**.
2. If you implemented Sales Agreements before Spring ’23, in the Metric Groups section, enable metric groups.
    
    ![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_warning.png)
    
    Warning After you enable metric groups in your org, you can’t disable them.
    
    A metric group called Preset Group is created. Preset Group contains these standard metrics:
    
    - Planned Quantity
    - Actual Quantity
    - Sales Price
    - Discount Percentage
    - Planned Amount
3. To create a metric group, click **New**.
    
    You can have up to 100 metric groups in an org. Each metric group can have up to 10 metrics.
    
    ![Create sales agreement metric group](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/sa_new_metric_group.png)
4. Specify a name for the metric group.
5. Specify whether the metric group is the default group.
    
    You can specify only one metric group as the default group.
6. From the Available Metrics list, select the metrics that you want to add to the metric group, and move them to the Selected Metrics list.
    
    All standard and custom metrics are listed in the Available Metrics list.
7. Save your work.

#### See Also

- [Create Custom Metrics for Sales Agreements](https://help.salesforce.com/s/articleView?id=ind.sa_admin_custommetriccreate_task.htm&release=264.0.0&type=5 "Account managers can use custom metrics to track performance indicators such as territory-based revenue, inventory levels, and average price. To create a custom metric, first create a custom number, currency, or formula field on the Sales Agreement Product and the Sales Agreement Product Schedule objects each. If the metric needs to be aggregated, use a Roll-Up Summary field on the Sales Agreement Product to summarize values from the corresponding field on the Sales Agreement Product Schedule. Then, map the custom field in the Sales Agreement Product to the custom field in the Sales Agreement Product Schedule. To help users view and use the custom metric in sales agreements, add the custom fields to the required page layouts.")
- [View Agreement Terms Data in the Sales Agreements Table](https://help.salesforce.com/s/articleView?id=ind.mfg_sa_view_filter.htm&release=264.0.0&type=5 "The sales agreement table shows the metric values for products or categories across various schedules in the sales agreement. Track specific sales agreement term values by viewing the terms for a metric group or for all schedules. Easily compare metrics for products across various schedules with minimum scrolls. Filter sales agreement data by products or categories, or by time period. Use keyboard shortcuts to quickly navigate through your data and perform key actions.")
- [Sales Agreement Metrics](https://help.salesforce.com/s/articleView?id=ind.sa_user_prodmetric_concept.htm&release=264.0.0&type=5 "Track the key quantity and revenue metrics for long-term business negotiations that matter to your company in sales agreements. You can view metrics for products and categories across all schedules on the Agreement Terms tab of a sales agreement. While some metrics are auto-calculated based on orders and contracts, you can specify values for others.")