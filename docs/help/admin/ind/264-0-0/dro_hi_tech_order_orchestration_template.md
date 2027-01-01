---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8c38db06127f0b72727dd41870e3a147979b9f56699a54cacb7c8061eeb52a73
title: Design Orchestration with the High Tech Order Orchestration Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/dro_hi_tech_order_orchestration_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.dro_hi_tech_order_orchestration_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 23aa87d86e233812deedcb690ee8d05aa233e913dc8f2fcc023872071378b3df
description: Use the High Tech Order Orchestration Template as a starting point for orders that combine project work, hardware assembly, software provisioning, billing, and revenue scheduling.
products:
  - Revenue Cloud
release: "264"
---
# Design Orchestration with the High Tech Order Orchestration Template

Use the High Tech Order Orchestration Template as a starting point for orders that combine project work, hardware assembly, software provisioning, billing, and revenue scheduling.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

The preconfigured template provides technical products, fulfillment steps, dependencies, and automations for common high tech order scenarios. To install the template, see [Install the High Tech Order Orchestration Template](https://help.salesforce.com/s/articleView?id=ind.dro_install_hi_tech_order_orchestration_template.htm&release=264.0.0&type=5 "Install the preconfigured High Tech Order Orchestration Template from Salesforce Go. Use its products, fulfillment steps, dependencies, and automations as a starting point for common high tech order scenarios.").

The template installs these components, which you can adapt to your products and fulfillment processes.

 
| Component | Description |
| --- | --- |
| Technical products | Billing, Project, Hardware Assembly, Tenant Provisioning, Software Provisioning, and Revenue Schedule |
| Fulfillment step definition groups | One group for each product. Each group contains the fulfillment steps that support delivery and revenue realization |
| Fulfillment step definitions | The individual steps in each group, including auto tasks, manual tasks, and assetization steps that perform the fulfillment work |
| Fulfillment step dependency definitions | The relationships that determine the order in which the fulfillment steps run within and across groups |
| Fulfillment workspace | The workspace and workspace items that organize the fulfillment steps in the workspace designer |
| Product fulfillment scenarios | The mappings that connect each technical product to its fulfillment step definition group |
| Apex classes and flows | Automations for processes such as creating billing schedules, generating invoice documents, and sending invoice emails |

Adapt the products, fulfillment steps, and automations to your business processes.

## How the Template Runs

To enable decomposition, create rules that map your commercial products to the technical products in the template. When an order is submitted, Dynamic Revenue Orchestrator decomposes its products into the template's technical products. The product fulfillment scenarios select the corresponding step definition groups and create a plan that preserves their dependencies.

Users complete manual tasks and milestones in the fulfillment plan. Automated tasks invoke flows for billing and invoicing. Staged assetization steps create fulfillment assets at the configured point in the plan. After invoice document generation completes, the final billing task sends the invoice document to the customer.