---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fdadc9d46a027f2f0e07d0ed867c3b37d918e2f72e8bfdd37e3469c1d02468ae
title: Order Submission to Dynamic Revenue Orchestrator
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_order_submission_for_fulfillment.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_order_submission_for_fulfillment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 56839928ece656614be289707dcc093c284eb5b1869a35b7c4bad65b2aee2970
description: Submit sales transactions to Dynamic Revenue Orchestrator (DRO) for fulfillment by using the Submit Sales Transaction invocable action in flows or Apex classes. Automating this process via record-triggered flows makes sure that all eligible records enter the fulfillment pipeline immediately upon meeting specified criteria. Customizing order page layouts to include Orchestration Plan and Orchestration Submission Status fields provides users with real-time visibility into the fulfillment progress.
products:
  - Revenue Cloud
release: "264"
---
# Order Submission to Dynamic Revenue Orchestrator

Submit sales transactions to Dynamic Revenue Orchestrator (DRO) for fulfillment by using the Submit Sales Transaction invocable action in flows or Apex classes. Automating this process via record-triggered flows makes sure that all eligible records enter the fulfillment pipeline immediately upon meeting specified criteria. Customizing order page layouts to include Orchestration Plan and Orchestration Submission Status fields provides users with real-time visibility into the fulfillment progress.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

- **[Assetization Rules for Dynamic Revenue Orchestrator](https://help.salesforce.com/s/articleView?id=ind.dro_assetization_rules_for_dynamic_revenue_orchestrator.htm&release=264.0.0&type=5)**  
    Use Asset Lifecycle Management to create and activate multiple asset-based orders (ABOs) for the same asset across different sales transactions or orders. Maintaining precise assetization rules makes sure that the system applies changes sequentially and prevents data conflicts during the fulfillment process.
- **[Example: Automate Order Submission for Fulfillment](https://help.salesforce.com/s/articleView?id=ind.qocal_example_automate_order_submission_for_fulfillment.htm&release=264.0.0&type=5)**  
    Create a record-triggered flow to submit Revenue Cloud orders to Dynamic Revenue Orchestrator automatically when users activate the orders. Automation makes sure that all eligible records enter the fulfillment pipeline immediately upon meeting specified status criteria.

#### See Also

- [Customize Page Layouts with the Enhanced Page Layout Editor](https://help.salesforce.com/s/articleView?id=platform.layouts_customize_ple.htm&type=5&language=en_US)
- [Initiate Fulfillment Process of any Sales Transaction](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/actions_obj_submit_sales_transaction.htm)