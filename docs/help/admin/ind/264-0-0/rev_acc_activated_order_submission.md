---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5daacdde46f2a39737153e079d3e6665e1fbdd3a918e6699a80d22e84774c4e4
title: Activated Order Submission to Dynamic Revenue Orchestrator
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_acc_activated_order_submission.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_acc_activated_order_submission.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 51e0654dcf8f4cdd3c0f58c90dd0bb710df83adb6568d52f3910e9fb401eb6de
description: Start fulfillment when an eligible order is activated without submitting the order separately to Dynamic Revenue Orchestrator (DRO).
products:
  - Revenue Cloud
release: "264"
---
# Activated Order Submission to Dynamic Revenue Orchestrator

Start fulfillment when an eligible order is activated without submitting the order separately to Dynamic Revenue Orchestrator (DRO).

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

Activated Order Submission to Dynamic Revenue Orchestrator is an optional bundle in Revenue Design Foundations. It installs the Submit Order to DRO on Activation record-triggered flow, which calls the standard Submit Sales Transaction action when an order's status changes to Activated. Dynamic Revenue Orchestrator then decomposes the order and creates a fulfillment plan based on your fulfillment design.

The flow runs after an order is updated to meet the activation condition, rather than on every update. The default fulfillment priority is set to Default.

An eligible Revenue Cloud order has a related Application Usage Assignment with Application Usage Type set to `RevenueLifecycleManagement`. Verify this assignment before testing submission.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important Install and evaluate the bundle in a sandbox. To avoid duplicate submissions, use one automatic submission path for each eligible order.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example An order management rep activates an order for a cloud service. The flow submits the order to Dynamic Revenue Orchestrator. The configured decomposition rules and orchestration definitions determine the resulting fulfillment plan. The rep doesn't submit the order separately.

- **[Activated Order Submission Components](https://help.salesforce.com/s/articleView?id=ind.rev_acc_activated_order_submission_components.htm&release=264.0.0&type=5)**  
    Review the installed flow and standard action used to submit activated orders to Dynamic Revenue Orchestrator (DRO).
- **[Configure the Submit Order to DRO on Activation Flow](https://help.salesforce.com/s/articleView?id=ind.rev_acc_configure_activated_order_submission.htm&release=264.0.0&type=5)**  
    Review the installed flow's activation conditions, order eligibility, and submission action before using automatic submission.
- **[Verify Automatic Order Submission](https://help.salesforce.com/s/articleView?id=ind.rev_acc_verify_automatic_order_submission.htm&release=264.0.0&type=5)**  
    Activate a test order and confirm that Dynamic Revenue Orchestrator (DRO) starts decomposition and creates a fulfillment plan.

#### See Also

- [Add an Order Application Usage Type Automatically in Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.qocal_improve_usability.htm&language=en_US)