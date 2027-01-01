---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8ea478e1865530a02d90b6924ccd0f7cc3338e9d605d6511c84b5a044aa0914e
title: Ways to Work with Context Service in Global Promotions Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/global_promotions_management_setup_context_service_ways.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_setup_context_service_ways.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0e32427f50a85a50ec06855b7a11a82ea9b680a9660b3035d57c7a7f58c2f8a1
description: Before choosing between using the standard context definition and creating custom context definitions, admins must understand how each type of context definition work with pricing promotions.
products:
  - Marketing
release: "264"
---
# Ways to Work with Context Service in Global Promotions Management

Before choosing between using the standard context definition and creating custom context definitions, admins must understand how each type of context definition work with pricing promotions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Real-Time Offer Management</td></tr></tbody></table>

## Context Definitions in Global Promotions Management

  
| Use | How Standard Context Definition Works | How to Design a Custom Definition |
| --- | --- | --- |
| Marketing managers define the eligibility criteria of pricing promotions | The standard CartDetailGetEligiblePromotion context definition enables marketing managers to create promotions by using any of the the pricing promotion templates. | Admins create nodes and context tags in the context definition that map to the requirements of the promotions that use the context definition. |
| System integrators integrate the Eligible Promotions API and the Promotion Evaluation and Execution API with external systems | The standard CartDetailGetEligiblePromotion context definition enables system integrators to provide customer cart details in a fixed structure to the Eligible Promotions API and the Promotion Evaluation and Execution API. | Admins create nodes and context tags in the context definition that map to the requirements of the Eligible Promotions API the Promotion Evaluation and Execution API. |

## Work with the Standard CartDetailGetEligiblePromotion Context Definition

The standard CartDetailGetEligiblePromotion context definition consists of all the nodes that the various pricing promotion templates require. The context definition contains frequently used promotion attributes such as cart attributes, product attributes, and customer attributes. Some of the cart and cart line attributes are mapped to Transaction Journal fields by default.

To use the standard context definition for pricing, admins must extend the standard context definition and create a context definition. In the new context definition, admins can add nodes and attributes based on the company's promotion requirements.

## Create Custom Context Definitions

Multiple promotions can share a context definition or each can have its own. Each pricing promotion template requires a set of mandatory nodes, attributes, and context tags. Admins must work with marketing managers to understand the requirements of each promotion and then decide the structure of the promotion's context definition.

For example, if a promotion is eligible for customers on their birthday, then the promotion's context definition must contain nodes and context tags for customer birthday. Templates that only check for a customer's spend or the contents of their cart require a set of mandatory nodes and context tags. The Build Your Own Promotion template has its own set of mandatory node and context tag requirements.

## Work with Context Service

To get started with Context Service and context definitions, admins must [turn on Context Service](https://help.salesforce.com/s/articleView?id=ind.context_service_turn_on_context_service.htm&type=5&language=en_US) in the org. After the Context Service is tuned on, the CartDetailGetEligiblePromotion context definition is added to the org.

To learn about how to work with context definitions, see [Context Definitions](https://help.salesforce.com/s/articleView?id=ind.context_service_context_definitions.htm&type=5&language=en_US).