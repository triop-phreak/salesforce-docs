---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 36bb0a84916027a096576f80fd5e6c3ee7103eaa4cac089cb87558d758fce9ad
title: Global Model Data Opt-In and Opt-Out for Flows Created by AI (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_build_einstein_global_model_data_opt_in.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_einstein_global_model_data_opt_in.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 331522dd7088be4e3312bf6cda5132500bf25af60b1650740dbbb1c89f99913d
description: AI is built on data. The more data AI has, the more powerful the resulting predictions. Most companies don't have enough data to build their own models. To give you more meaningful generative AI, Salesforce builds global generative models that generate and edit flows and answer flow-related questions. To protect your customer data, your account is opted out of the global models by default.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Global Model Data Opt-In and Opt-Out for Flows Created by AI (Beta)

AI is built on data. The more data AI has, the more powerful the resulting predictions. Most companies don't have enough data to build their own models. To give you more meaningful generative AI, Salesforce builds global generative models that generate and edit flows and answer flow-related questions. To protect your customer data, your account is opted out of the global models by default.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">This feature requires the Foundations or Agentforce 1 editions. To purchase, contact your Salesforce account executive.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note AI in Flow Builder is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

## Data Usage

We train global models to create more accurate flows with AI. When you opt in to participate in a global model training, all identifiable data for your records added to the training set is removed, and no customer data is shared with other enterprises.

## What Is a Global Model?

Most Salesforce AI features build a unique generative model based on each customer's own Salesforce data. This single-customer model is great for features that don't require much data, but some models require more data than any single customer can provide. A global model combines data from multiple Salesforce orgs to create a generative model that many customers use.

When you enable global data, you can get better generated flows by incorporating data from the global data pool. As a result, flows created by AI are more accurate.

If you opt out of using global models, it applies to all AI features in Flow Builder, including existing features and any features added after.

## Opting Out

You can exclude your data from the global data pool that's used to create AI-generated flows. To opt out of global models, see [Manage Salesforce Access to Customer Data](https://help.salesforce.com/s/articleView?id=ai.generative_ai_consent_optout.htm&type=5&language=en_US). Opt-outs are controlled at the Enterprise ID (EID) level.