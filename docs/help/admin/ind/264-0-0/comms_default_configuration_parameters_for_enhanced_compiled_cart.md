---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 285091f7aa3d0b7344b7f7a8b6e30d30e671a42625491d19ee08ae90bd9d5197
title: Default Configuration Parameters for Enhanced Compile Cart
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_default_configuration_parameters_for_enhanced_compiled_cart.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_default_configuration_parameters_for_enhanced_compiled_cart.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3ab8178c21d1420183a0f77c5811e8d440103a0f04a2ac6859fb663d316e6f72
description: Find the details for the Configuration parameters with their default and recommended values.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Default Configuration Parameters for Enhanced Compile Cart

Find the details for the Configuration parameters with their default and recommended values.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, <strong>Performance</strong>, and <strong>Developer</strong> Edition.</td></tr></tbody></table>

## Default Values for the Configuration Parameters

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:20%"> <col style="width:20%"> <col style="width:20%"> <col style="width:20%"> <col style="width:20%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Configuration Parameters</td><td class="slds-cell-wrap" style="vertical-align:top;">Description</td><td class="slds-cell-wrap" style="vertical-align:top;">Default</td><td class="slds-cell-wrap" style="vertical-align:top;">Maximum</td><td class="slds-cell-wrap" style="vertical-align:top;">Recommended for Large Datasets</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">CompileContextRule</td><td class="slds-cell-wrap" style="vertical-align:top;">Context rules per chunk</td><td class="slds-cell-wrap" style="vertical-align:top;">2000</td><td class="slds-cell-wrap" style="vertical-align:top;">2000</td><td class="slds-cell-wrap" style="vertical-align:top;">1000</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">CompilePCP</td><td class="slds-cell-wrap" style="vertical-align:top;">PCP per chunk</td><td class="slds-cell-wrap" style="vertical-align:top;">2000</td><td class="slds-cell-wrap" style="vertical-align:top;">2000</td><td class="slds-cell-wrap" style="vertical-align:top;">1000</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">CompileProductHierarchy</td><td class="slds-cell-wrap" style="vertical-align:top;">Products per chunk</td><td class="slds-cell-wrap" style="vertical-align:top;">100</td><td class="slds-cell-wrap" style="vertical-align:top;">200</td><td class="slds-cell-wrap" style="vertical-align:top;">50–100</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">CompilePricing</td><td class="slds-cell-wrap" style="vertical-align:top;">Pricing records per chunk</td><td class="slds-cell-wrap" style="vertical-align:top;">50</td><td class="slds-cell-wrap" style="vertical-align:top;">200</td><td class="slds-cell-wrap" style="vertical-align:top;">30–50</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">CompilePricelistToPBERanges</td><td class="slds-cell-wrap" style="vertical-align:top;">Price list entries per chunk</td><td class="slds-cell-wrap" style="vertical-align:top;">50</td><td class="slds-cell-wrap" style="vertical-align:top;">200</td><td class="slds-cell-wrap" style="vertical-align:top;">30–50</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">CompilePromoItems</td><td class="slds-cell-wrap" style="vertical-align:top;">Promotion Item per chunk</td><td class="slds-cell-wrap" style="vertical-align:top;">50</td><td class="slds-cell-wrap" style="vertical-align:top;">200</td><td class="slds-cell-wrap" style="vertical-align:top;">20–100</td></tr></tbody></table>