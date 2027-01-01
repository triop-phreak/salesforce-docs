---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 700554b509f399532eab5738f49c4d0ac3d9d17676666429df2c30abac4e58be
title: Get Ready to Create Pricing Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_get_ready_to_create_pricing_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_get_ready_to_create_pricing_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5ce529dd57f92a50fb604ae19c580d62457b9cb7e4fe469d42eaae274ef181e9
description: Before you create pricing actions, complete these prerequisites.
products:
  - Revenue Cloud
release: "264"
---
# Get Ready to Create Pricing Actions

Before you create pricing actions, complete these prerequisites.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

## Create Context Definitions with Mapping

Context definitions contain the information required to execute the pricing process. A context definition includes the relationship between nodes and their structure, attributes, context tags, and mapping. Mapping ensures that the nodes and attributes are updated with the right input data from the Salesforce objects. See [Context Definitions](https://help.salesforce.com/s/articleView?id=ind.context_service_context_definitions.htm&language=en_US) and [Map Context Definitions](https://help.salesforce.com/s/articleView?id=ind.context_service_map_context_definitions.htm&language=en_US).

## Create Pricing Procedures

Build pricing procedures by using pricing elements where each element forms a step in a pricing procedure. When a pricing procedure is executed with the associated context tags, the results of the pricing procedures are written back to the context definition that the tags belong to. See [Build Your Pricing Procedures](https://help.salesforce.com/s/articleView?id=ind.pricing_pricing_procedures.htm&language=en_US) .

- **[Configure Pricing Parameters for Standard Objects](https://help.salesforce.com/s/articleView?id=ind.pricing_configure_pricing_action_parameters_for_standards_objects.htm&release=264.0.0&type=5)**  
    To ensure that the standard pricing action button functions properly, define pricing parameters that connect it to a context definition, the context's mapping, and the pricing procedure for calculating product prices.