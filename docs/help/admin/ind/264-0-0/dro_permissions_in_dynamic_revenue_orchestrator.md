---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c25223b8b570a8c2165cb9fdeb6ba9c265f28cc61e0e5f501cd81cd7c6843a2f
title: Permissions in Dynamic Revenue Orchestrator
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/dro_permissions_in_dynamic_revenue_orchestrator.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.dro_permissions_in_dynamic_revenue_orchestrator.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 95d4bfe9f2015e4b097423881c6b1e5478d7036019c0965db081fa9017cec53d
description: Review the permissions required for Dynamic Revenue Orchestrator.
products:
  - Revenue Cloud
release: "264"
---
# Permissions in Dynamic Revenue Orchestrator

Review the permissions required for Dynamic Revenue Orchestrator.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of <span>Revenue Cloud</span></td></tr></tbody></table>

- **[Permission Sets in Dynamic Revenue Orchestrator](https://help.salesforce.com/s/articleView?id=ind.dro_permission_sets_in_dynamic_revenue_orchestrator.htm&release=264.0.0&type=5)**  
    Permission sets grant users access to specific objects, fields, and features, and are the recommended way to manage permissions. Dynamic Revenue Orchestrator (DRO) provides standard permission sets for setting up DRO, designing fulfillment, managing fulfillment at run time, and submitting transactions. Assign the permission set that matches each user's role.
- **[Provide Dynamic Revenue Orchestrator Access](https://help.salesforce.com/s/articleView?id=ind.dro_provide_user_access.htm&release=264.0.0&type=5)**  
    Assign the appropriate permission set to give users Dynamic Revenue Orchestrator access, and review the permissions included in a permission set.
- **[Create Fulfillment Users for Order Orchestration](https://help.salesforce.com/s/articleView?id=ind.dro_add_a_fulfillment_user.htm&release=264.0.0&type=5)**  
    During fulfillment, Dynamic Revenue Orchestrator (DRO) uses the permissions associated with the fulfillment user rather than those of the user who submits an order. You can specify a different user for certain orchestration tasks, but generally, the permissions default to the fulfillment user. Select the fulfillment user from the Dynamic Revenue Orchestrator Settings pane.