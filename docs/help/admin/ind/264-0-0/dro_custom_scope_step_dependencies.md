---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 699bf9d8142a49784da945ba6f37fb53a804c2844c1a0027f4895167be4033c1
title: Apply Custom Scopes to Fulfillment Steps and Dependencies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/dro_custom_scope_step_dependencies.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.dro_custom_scope_step_dependencies.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4737a5bd3130208621ab041c7b81eef82995c70947a71fed2ff9afdbb85d2ae4
description: Use custom scopes to group fulfillment steps and resolve step dependencies based on a business value that you define, such as a tenant group, ramp segment, service location, or sales transaction item group. Standard scopes use a fixed level, such as Plan, Bundle, or Line Item.
products:
  - Revenue Cloud
release: "264"
---
# Apply Custom Scopes to Fulfillment Steps and Dependencies

Use custom scopes to group fulfillment steps and resolve step dependencies based on a business value that you define, such as a tenant group, ramp segment, service location, or sales transaction item group. Standard scopes use a fixed level, such as Plan, Bundle, or Line Item.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## How a Custom Scopes Work

A fulfillment step scope controls the number of step instances Dynamic Revenue Orchestrator (DRO) creates. Use a custom scope on a fulfillment step definition to create one step instance for each distinct scope identifier.

A fulfillment step dependency scope controls which prerequisite step instances a dependent step waits for before it runs. Use a custom scope on a fulfillment step dependency definition to match dependent and prerequisite step instances that have the same scope identifier.

A step can use a standard scope when one of its dependencies uses a custom scope. If your step creation and dependency logic follow the same grouping, apply the same custom scope to the fulfillment step definition and dependency definition.

## How a Custom Scopes Identifies a Business Group

DRO derives business groups by evaluating context tags mapped directly to these data fields.

- The Sales Transaction Item tag maps to a scope value field on the order product.
- The Fulfillment Transaction Item tag maps to a scope value field on the fulfillment order line item.

DRO evaluates these tags to read scope values for each item and groups items sharing the same value together. If DRO can't derive a scope identifier for an item, it assigns the Line Item scope by default.

See [Create Custom Fulfillment Scope Configuration](https://help.salesforce.com/s/articleView?id=ind.dro_create_custom_scope_config.htm&release=264.0.0&type=5 "Custom scopes use a configurable field in the line item or product object as the scope identifier. This identifier defines how fulfillment line items and steps are instantiated. During decomposition and orchestration, custom scopes group fulfillment order line items and steps according to the scope identifier.").

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example

In this scenario, a custom scope named GroupScope uses the Sales Transaction Item Group as its context tag. An order contains four line items divided between two GroupScope values: two for Sales Cloud and two for Service Cloud.

Fulfillment Step Definitions

Fulfillment Step Definitions   
| Fulfillment Step | Fulfillment Step Scope | Result |
| --- | --- | --- |
| Provision Tenant | Plan | DRO creates one plan-level step instance for the fulfillment plan. |
| Activate License | Line Item | DRO creates four step instances - one for each applicable order line item. |
| Notify Customer | Custom: GroupScope | DRO creates two step instances - one for each distinct GroupScope value. |

Fulfillment Step Dependencies

Dependency Definitions    
| Dependent Step | PREREQUISITE Step | Dependency Scope | Result |
| --- | --- | --- | --- |
| Activate License | Provision Tenant | Plan | Each line-item-level Activate License step waits for the plan-level Provision Tenant step. |
| Notify Customer | Activate License | Custom: GroupScope | Each custom-scoped Notify Customer step waits for Activate License steps whose source line items have the same GroupScope value. |

**Fulfillment Plan Created from the Custom Step and Dependency Scopes**

![Fulfillment plan with one Provision Tenant step, line-item-level Activate License steps, and one Notify Customer step for each GroupScope value.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/dro/dro_custom_scope_orchestration_plan.png)

Execution Logic

- The Notify Customer step for Sales Cloud waits for the two Sales Cloud Activate License steps to complete.
- The Notify Customer step for Service Cloud waits for the two Service Cloud Activate License steps to complete.
- Steps in the other group don't delay either Notify Customer step.