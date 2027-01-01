---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 677f6961d1827ea08576211397528c50e507360b587252f15fbe1c2f72165891
title: Dynamic Revenue Orchestrator
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_dynamic_revenue_orchestrator.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_dynamic_revenue_orchestrator.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c881a47f7b5c345cd1e88d4c1fe5b0d2cec87b6c65d909549b0b99169290137e
description: Orchestrate ramp deals. Submit amendments, renewals, and cancellations, and roll them back before they take effect. Keep actions, quantities, and dates accurate by using time-aware assets. Fulfill ramped asset amendments, apply staged assetization to ramped segments, sequence multiyear orchestration steps by time period, and align dependencies among fulfillment steps by using custom fulfillment scopes. Speed up design by cloning fulfillment workspaces, and gain visibility into multiyear orders with the enhanced Decomposition Viewer.
products:
  - Cross Cloud
release: "264"
---
# Dynamic Revenue Orchestrator

Orchestrate ramp deals. Submit amendments, renewals, and cancellations, and roll them back before they take effect. Keep actions, quantities, and dates accurate by using time-aware assets. Fulfill ramped asset amendments, apply staged assetization to ramped segments, sequence multiyear orchestration steps by time period, and align dependencies among fulfillment steps by using custom fulfillment scopes. Speed up design by cloning fulfillment workspaces, and gain visibility into multiyear orders with the enhanced Decomposition Viewer.

- **[Orchestrate Backdated and Future-Dated Contract Changes Automatically](https://help.salesforce.com/s/articleView?id=release-notes.rn_dro_backdated_future_dated_amendments.htm&release=264.0.0&type=5)**  
    Fulfill amendments, renewals, and cancellations with past or future effective dates, and roll back future-dated changes in assets before they take effect. During decomposition, Dynamic Revenue Orchestrator evaluates the future state of each fulfillment asset to make sure that fulfillment actions, quantities, and dates reflect the correct time period, even for complex subscriptions and multiyear deals. Time-aware fulfillment assets capture quantities and attributes for each time period to guarantee correct provisioning based on the effective date rather than the submission date.
- **[Streamline Fulfillment of Ramped Asset Amendments](https://help.salesforce.com/s/articleView?id=release-notes.rn_dro_fulfill_ramped_asset_amendments.htm&release=264.0.0&type=5)**  
    When you add ramp segments or cancel future ones, Dynamic Revenue Orchestrator (DRO) updates the fulfillment order line items and related assets, regardless of your organization's time-aware fulfillment settings.
- **[Eliminate Fulfillment Delays by Using Staged Assetization for Ramped Products](https://help.salesforce.com/s/articleView?id=release-notes.rn_dro_staged_assetization_ramped_products.htm&release=264.0.0&type=5)**  
    Assetize ramped products during fulfillment plan execution instead of waiting for the plan to complete. Asset creation stays aligned with how you deliver and recognize revenue on multiyear deals. The Staged Assetize step supports both order line item and fulfillment order line item sources of ramped products. Fulfill ramped products with the same flexibility as standard products.
- **[Automate Multiyear Ramp Deal Orchestration with Sequenced Steps](https://help.salesforce.com/s/articleView?id=release-notes.rn_dro_optimize_multiyear_orchestration.htm&release=264.0.0&type=5)**  
    Sequence fulfillment steps chronologically across ramped deals. Dynamic Revenue Orchestrator (DRO) generates plans that respect time segments, so year 1 steps execute before year 2 steps. DRO resolves dependencies across time segments, prevents plan stalls, and enables provisioning of multiyear subscriptions. Sequencing applies to both standard and custom scopes, such as ramp or group identifiers. For finer control over execution timing, configure future-dated steps.
- **[Align Fulfillment Dependencies by Using Custom Scopes](https://help.salesforce.com/s/articleView?id=release-notes.rn_dro_custom_fulfillment_scopes.htm&release=264.0.0&type=5)**  
    Group and sequence fulfillment steps according to your business criteria by using custom scopes for fulfillment step dependencies. A custom scope, such as a group or ramp segment, aligns plan composition with your fulfillment model, making sure that steps are grouped correctly in complex or ramped orders.
- **[Clone and Reuse Fulfillment Workspaces](https://help.salesforce.com/s/articleView?id=release-notes.rn_dro_clone_fulfillment_workspaces.htm&release=264.0.0&type=5)**  
    Maintain consistent logic, rapidly scale operations, and standardize orchestration across your product catalog by cloning a fulfillment workspace in a single step. Duplicating a workspace copies its step definition groups, step definitions, and dependencies into a new workspace record.
- **[Navigate Orders Easily with the Enhanced Decomposition Viewer](https://help.salesforce.com/s/articleView?id=release-notes.rn_dro_enhanced_decomposition_viewer.htm&release=264.0.0&type=5)**  
    See order decomposition details clearly on the Decomposition Viewer. Line items list their subactions, and decomposition details show attribute names instead of code. When you turn on time-awareness, the time segments for each product are in chronological order while preserving bundle hierarchies, so multiyear orders are easier to validate.
- **[Optimize License Spend with Read-Only Access to Dynamic Revenue Orchestrator](https://help.salesforce.com/s/articleView?id=release-notes.rn_dro_read_only_permission_set.htm&release=264.0.0&type=5)**  
    Assign the Dynamic Revenue Orchestrator Read-Only permission set so that Salesforce and integration users can view order fulfillment pipelines without a paid seat. The permission set is based on the Dynamic Revenue Orchestrator Read-Only permission set license that comes at no cost. Users can access the Orchestration Plan Viewer, Decomposition Viewer, and Decomposition Workspace and Dynamic Revenue Orchestrator runtime objects and fields. The permission set doesn't include Create, Edit, Delete, View All Records, or transactional permissions such as Submit Transactions.
- **[Give External Users Read-Only Access to Order Fulfillment Data](https://help.salesforce.com/s/articleView?id=release-notes.rn_dro_read_only_permission_set_external_users.htm&release=264.0.0&type=5)**  
    Assign the Dynamic Revenue Orchestrator Read Only permission set to give Customer Community Plus users read-only access to runtime objects and fields. This permission set comes with the Dynamic Revenue Orchestrator Read Only permission set license, which is available at no cost.
- **[Changed Objects in Dynamic Revenue Orchestrator](https://help.salesforce.com/s/articleView?id=release-notes.rn_dro_new_and_changed_objects.htm&release=264.0.0&type=5)**  
    Do more with these changed Dynamic Revenue Orchestrator objects.