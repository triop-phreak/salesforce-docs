---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a68a3b97542d522dc63ef01d11dc53c8ce2128a5c4d7dcb8d120b6d0758ab5b7
title: Workflow to Set Up Sales Agreement Foundations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_sa_foundations_workflow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_sa_foundations_workflow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9469862b63ab328ac56077bca45a7bd78da571696285232bcbc646435da84cd6
description: Set up and configure Sales Agreement Foundations to help key account managers add products and categories to sales agreements, track planned and actual metrics, and manage the sales agreements lifecycle. Assign the required permissions, and configure metrics, approvals, page layouts, and other settings.
products:
  - Manufacturing
release: "264"
---
# Workflow to Set Up Sales Agreement Foundations

Set up and configure Sales Agreement Foundations to help key account managers add products and categories to sales agreements, track planned and actual metrics, and manage the sales agreements lifecycle. Assign the required permissions, and configure metrics, approvals, page layouts, and other settings.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## Assign Users Permissions

Assign [permissions for Sales Agreements](https://help.salesforce.com/s/articleView?id=ind.mfg_sa_permissions.htm&release=264.0.0&type=5 "Salesforce admins, key account managers, and other users require specific permissions to set up, create, and manage sales agreements.") based on users' roles.

## Enable the Required Features

To use the foundational features for sales agreements, turn on these features in Setup.

- Sales Agreement Foundations from the Sales Agreements page in Setup to give users the ability to manage their run-rate business by using sales agreements.
- Orders from the Order Settings in Setup to give users access to create and manage orders. Also, turn on the Enable Negative Quantity, Enable Zero Quantity, and Enable Enhanced Commerce Orders settings.

## Manage Metrics

Metrics give key insights into the performance of your sales agreements and track various aspects of the agreement, such as quantities, revenue, and prices. Key account managers can view metrics in the sales agreement table.

Sales Agreements comes with some [standard metrics](https://help.salesforce.com/s/articleView?id=ind.sa_user_prodmetric_concept.htm&release=264.0.0&type=5 "Track the key quantity and revenue metrics for long-term business negotiations that matter to your company in sales agreements. You can view metrics for products and categories across all schedules on the Agreement Terms tab of a sales agreement. While some metrics are auto-calculated based on orders and contracts, you can specify values for others."), such as planned quantity, actual amount, and sales price. [Create custom metrics](https://help.salesforce.com/s/articleView?id=ind.sa_admin_custommetriccreate_task.htm&release=264.0.0&type=5 "Account managers can use custom metrics to track performance indicators such as territory-based revenue, inventory levels, and average price. To create a custom metric, first create a custom number, currency, or formula field on the Sales Agreement Product and the Sales Agreement Product Schedule objects each. If the metric needs to be aggregated, use a Roll-Up Summary field on the Sales Agreement Product to summarize values from the corresponding field on the Sales Agreement Product Schedule. Then, map the custom field in the Sales Agreement Product to the custom field in the Sales Agreement Product Schedule. To help users view and use the custom metric in sales agreements, add the custom fields to the required page layouts.") to track specific key performance indicators that are relevant to your business.

Metric groups organize and display similar metrics together in the sales agreements table. Select the metrics you want to show together for sales agreements by [adding metrics to metric groups](https://help.salesforce.com/s/articleView?id=ind.sa_admin_create_metric_groups.htm&release=264.0.0&type=5 "Select the metrics that you want to show for sales agreements and group similar metrics. Select the quantity and revenue metrics that you want your key account managers to view in the sales agreements table for a sales agreement. Create metric groups to group similar metrics and help account managers view agreement terms for metrics in a group based on their business needs. Each group can contain up to 10 metrics.").

You can [specify the default number of decimal places](https://help.salesforce.com/s/articleView?id=ind.sa_admin_define_decimal_scale.htm&release=264.0.0&type=5 "Specify the default number of decimal places for quantity metrics for all sales agreements in your Salesforce org. All quantity metric fields in the Sales Agreements table reflect the number of decimal places specified as the decimal scale. You can order the precise quantity of products you want using decimal values.") supported for quantity metrics in sales agreements.

## Manage Planned and Actual Values

Sales agreements are used to track planned and actual metrics. Planned metrics represent initial sales and revenue commitments. When key account managers create sales agreements and add products or categories to the agreements, they specify planned metrics.

Actual metrics, or actuals, reflect the actual performance of the agreements. Actuals can be automatically derived from orders or orders associated with contracts, automatically calculated by using Data Processing Engine, imported from external systems, or specified manually.

You can [specify the default actuals calculation mode](https://help.salesforce.com/s/articleView?id=ind.sa_admin_actualscalc_task.htm&release=264.0.0&type=5 "Define how actuals are calculated and updated by default in all sales agreements in your Salesforce org. Sales agreements actuals can be derived from orders, from orders associated with contracts, or from data imported from external systems. You can also give users the permission to change how the actuals of specific sales agreements are calculated. Users can also manually update the actual quantities of products for every schedule when a sales agreement is active.") for all sales agreements. You can [specify the default number of schedules in the future](https://help.salesforce.com/s/articleView?id=ind.sa_admin_define_future_actuals_calc_schedules.htm&release=264.0.0&type=5 "Specify how many future schedules for sales agreements in your Salesforce org must be included in the actuals calculations. You can include a maximum of 24 schedules. When you create a sales agreement, you can change the number of future schedules for that agreement.") for which actuals must be calculated for all sales agreements.

## Manage the Sales Agreements Lifecycle

The stage of a sales agreement determines if key account managers can add and delete products to the sales agreement and what metrics they can update. Control the stages of sales agreements by [adding, renaming, reordering, and deleting the status values for sales agreements](https://help.salesforce.com/s/articleView?id=ind.mfg_sa_status.htm&release=264.0.0&type=5 "The Status and Status Code fields on a sales agreement record determine the stages of the sales agreement. The predefined status code values help you maintain a consistent classification to manage the standard lifecycle of sales agreements. Add stages to the lifecycle by creating statuses and mapping the new statuses to the predefined status codes. To customize the sales agreement lifecycle further, rename, reorder, and delete statuses.").

Key account managers can renew sales agreements during their renewal periods to create new sales agreements with the same products. [Specify the start of the renewal period of all sales agreements.](https://help.salesforce.com/s/articleView?id=ind.admin_sales_agreements_renewal.htm&release=264.0.0&type=5 "Determine the start of the renewal period for all sales agreements in your Salesforce org. Specify how many days before a sales agreement’s end date the renewal period should start. The renewal period ends on the agreement’s end date. Users can renew a sales agreement only during its renewal period.")

To control whether key account managers can self-approve sales agreements or need to use an approval process, [configure the approval process settings for sales agreements](https://help.salesforce.com/s/articleView?id=ind.sa_admin_approvalprocess_task.htm&release=264.0.0&type=5 "Key account managers can self-approve sales agreements, submit sales agreements to be approved through an approval process, or both. To prevent key account managers from self-approving sales agreements, enable Approval Process in the Sales Agreement settings in Setup.").

## Manage Page Layouts

Control the sales agreement details that key account managers can access by customizing [sales agreement page layouts](https://help.salesforce.com/s/articleView?id=ind.sa_admin_pagelay_task.htm&release=264.0.0&type=5 "Give users the visibility into key information about sales agreements and help them submit sales agreements for approval by customizing the Sales Agreement and Sales Agreement Product record pages. A page layout controls the placement and organization of buttons, fields, s-controls, Visualforce, custom links, and related lists on an object record page. The page layout also determines which fields are visible, read only, and required.") and [the sales agreement product multi-line layout](https://help.salesforce.com/s/articleView?id=ind.mfg_admin_multiline_layout_task.htm&release=264.0.0&type=5 "When an account manager adds a product to a sales agreement from a price book, they specify the quantities and prices for the product in the Edit Selected Sales Agreement Products window. In this window, each sales agreement metric is shown as a column. Salesforce admins can add, remove, and reposition the columns that are shown on the Edit Selected Sales Agreement Products window by customizing the multi-line layout of the Sales Agreement Product object. Admins can also add custom metrics to the multi-line layout.").

## Configure Other Sales Agreement Settings

[Specify the users who are notified about sales agreement processes.](https://help.salesforce.com/s/articleView?id=ind.sa_admin_notific_task.htm&release=264.0.0&type=5 "Select the users to whom email notifications are sent about the status of sales agreement processes. If an automated process fails, an email with details of the failure and next steps is sent to the primary and secondary contacts that you provide.")

[Configure record conversion](https://help.salesforce.com/s/articleView?id=ind.mfg_sa_quote_to_sales_agreement_setup.htm&release=264.0.0&type=5 "Help key account managers use simple workflows to easily convert sales agreements to quotes and quotes to sales agreements. Quotes and sales agreement conversion helps them speed up the sales cycle, prevent manual errors, reduce manual data entry tasks, and deliver a seamless sales experience. To configure the record conversion, ensure you enable the required features, grant permissions to users, review the preconfigured context definition and flow, and add the actions to the required page layout.") to help key account managers easily convert quotes to sales agreements, and sales agreements to quotes.

## Go Further with Revenue Management Features for Sales Agreements

Revenue management features for sales agreements help key account managers easily identify products to add to sales agreements, configure product attributes, and get rules-based prices for products. [Set up and configure revenue management features for sales agreements](https://help.salesforce.com/s/articleView?id=ind.mfg_sa_revenue_management_workflow.htm&release=264.0.0&type=5 "Set up and configure revenue management features for sales agreements to help key account managers quickly add products to sales agreements from product catalogs, get rules-driven prices, and configure product attributes. Assign the required permissions, and implement the necessary Revenue Cloud features.") based on your business needs.