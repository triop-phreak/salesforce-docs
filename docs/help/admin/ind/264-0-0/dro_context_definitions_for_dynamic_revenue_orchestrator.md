---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 01a3fdebc9c8ef199277735dd36a64d0a958b85edf7e5aba2e728f9c39708a68
title: Context Definitions for Dynamic Revenue Orchestrator
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/dro_context_definitions_for_dynamic_revenue_orchestrator.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.dro_context_definitions_for_dynamic_revenue_orchestrator.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 83480734e8f4d5281ae76b965abe6d669da8d52faf00b0b2afd97d003367846e
description: Dynamic Revenue Orchestrator (DRO) context definitions contain the information required to fulfill a sales transaction. A context definition includes the relationship between nodes and their structure, attributes, context tags, and mapping. Context mapping updates the nodes and attributes with the correct input data from Salesforce objects.
products:
  - Revenue Cloud
release: "264"
---
# Context Definitions for Dynamic Revenue Orchestrator

Dynamic Revenue Orchestrator (DRO) context definitions contain the information required to fulfill a sales transaction. A context definition includes the relationship between nodes and their structure, attributes, context tags, and mapping. Context mapping updates the nodes and attributes with the correct input data from Salesforce objects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of <span>Revenue Cloud</span> where Salesforce Dynamic Revenue Orchestrator is enabled.</td></tr></tbody></table>

## Predefined Context Definitions

DRO’s predefined context definitions include:

Sales Transaction Context Definition

Provides the details of a sales transaction such as order line items, relationships, and attributes to the Decomposition process.

Fulfillment Asset Context Definition

Provides the quantities and attributes of the fulfillment assets to the decomposition process to determine the actions on the fulfillment order line items.

## Customize Context Definitions for DRO

These predefined context definitions provide a baseline of functionality for sales order decomposition and fulfillment. To customize or extend these context definitions, consult these Context Service learning resources:

- [Trailhead: Context Service Basics](https://trailhead.salesforce.com/content/learn/modules/context-service-basics)
- [Key Terms in Context Service](https://help.salesforce.com/s/articleView?id=ind.context_service_key_terms_context_service.htm&language=en_US)

## Considerations

When you map a source product tag to a target product tag and if that target product tag is mapped to a reference field in the context definition mapping, enrichment happens only if the outcome of the mapping is compatible with the reference field of the target product tag. We recommend that you avoid selecting such product tags for the target product in the Fields & Attribute Mapping tab.

In the event of an enrichment failure, the Decision Explainer Service (DES) captures the information in the log. See the Explainability Action Logs section on [Submit Order Action](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/actions_obj_submit_order.htm) and [Action Logs](https://developer.salesforce.com/docs/atlas.en-us.262.0.industries_reference.meta/industries_reference/connect_resources_get_create_action_logs.htm).