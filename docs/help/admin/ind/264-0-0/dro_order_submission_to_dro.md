---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 412528a31703137b2f673697b592e09224d5ce96421538965028961dea63c98c
title: Automate Order Submission to Dynamic Revenue Orchestrator
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/dro_order_submission_to_dro.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.dro_order_submission_to_dro.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 162b90a3668bf4c2af37ca7b379eebadca4143838b8f50f9c8828acc54ae5c66
description: Create a record-triggered flow that automatically submits Revenue Cloud orders to Dynamic Revenue Orchestrator when the orders are activated.
products:
  - Revenue Cloud
release: "264"
---
# Automate Order Submission to Dynamic Revenue Orchestrator

Create a record-triggered flow that automatically submits Revenue Cloud orders to Dynamic Revenue Orchestrator when the orders are activated.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of <span>Revenue Cloud</span></td></tr></tbody></table>

To set up the flow and filter for Revenue Cloud records, see [Automate Asset Creation from Orders](https://help.salesforce.com/s/articleView?id=ind.qocal_automate_creation_and_update_of_assets.htm&release=264.0.0&type=5 "To ensure assets related to an order remain current, use flows to create and update them. When you activate Revenue Cloud orders, create a record-triggered flow that invokes the Create or Update Asset from Order flow action. Customize the flow or add more conditions to perform other actions."). After you configure the flow and its decision paths, add the submission action.

1. In the Revenue Cloud Record branch, click ![Add element](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/qoc/order_to_asset_add_element.jpg).
2. Find and select **Action**.
3. In the New Action dialog box, specify these details.
    1. Select **Submit Order** as the action.
    2. For Label, enter Submit Order Action.
    3. For API Name, enter Submit\_Order\_Action.
    4. Select **Prior Values of Triggering Order** > **Order ID** as the order ID.
    5. Click **Done**.
4. Save your work.
5. Enter a label and API name for the flow, and then save your changes.
6. Activate the flow.

## Add an Action to Submit Orders to Dynamic Revenue Orchestrator

To identify and handle incomplete steps in the fulfillment plan before amending the asset, use the Submit Order with Validation flow. See [Handle Conflicts During Asset Date Amendments by Using Submit Order with Validation Flow](https://help.salesforce.com/s/articleView?id=ind.dro_submit_order_with_validation_flow.htm&release=264.0.0&type=5 "It's common to request adjustments to license subscription start dates, either moving them earlier if your users are ready to use them or delaying them if they are not. However, if the order that created the asset has incomplete steps in its fulfillment plan, submitting an asset amendment can result in two orders updating the asset simultaneously. Identify and handle incomplete steps in the fulfillment plan by using the Submit Order with Validation flow.").

To call the decomposition and orchestration processes individually, use the Decompose Sales Transaction and Orchestrate Sales Transaction invocable actions. See [Dynamic Revenue Orchestrator Standard Invocable Actions](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/dynamic_revenue_orchestrator_invocable_actions_parent.htm).

To add the Fulfillment Plan and Orchestration Submission Status fields, edit order page layouts. See [Customize Page Layouts with the Enhanced Page Layout Editor](https://help.salesforce.com/s/articleView?id=platform.layouts_customize_ple.htm&type=5&language=en_US).

This completes the basic setup for Dynamic Revenue Orchestrator.

To enable other features, see [Dynamic Revenue Orchestrator Advanced Setup](https://help.salesforce.com/s/articleView?id=ind.dro_advanced_setup.htm&language=en_US).

To proceed with the rest of the Revenue Cloud setup, see [Set Up Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.set_up_revenue_cloud.htm&type=5&language=en_US).