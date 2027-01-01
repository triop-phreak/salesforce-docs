---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 36a750fc812c882ff0f43fed29e4ee985decbe0739a8079396d5adf34b512ef1
title: Dynamic Q&A Limitations and Important Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/limitations_and_workarounds.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.limitations_and_workarounds.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 08a09985faf39e40575ccd689ab0bd65b85544e4aff4ed4ce39e8da26c9d169c
description: This section details the known limitations of the Dynamic Q&A feature and provides the necessary workarounds to ensure it works properly.
products:
  - Service Cloud
release: "264"
---
# Dynamic Q&A Limitations and Important Considerations

This section details the known limitations of the Dynamic Q&A feature and provides the necessary workarounds to ensure it works properly.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;type=5&amp;language=en_US" target="_blank">Aura</a> and <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;type=5&amp;language=en_US" target="_blank">LWR </a>Experience Cloud Sites</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enhanced Chat with the Einstein for Service, Einstein Platform, Community, Community Plus, or Agentforce Service Agent add-on</td></tr></tbody></table>

## LWR Site Connect API Performance Setting

The Dynamic Q&A component may not work correctly on LWR sites if the Improve Performance of Connect APIs in your LWR Sites option is enabled. To prevent potential issues with the Dynamic Q&A component on LWR sites, from your site’s Workspaces, select **Administration**, and then deselect the **Improve Performance of Connect APIs in your LWR Site** option.

![Improve Performance Of Connect APIs](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/knowledge/preference.png)

## Service AI Grounding Fields

Service AI Grounding Fields: The Service AI Grounding feature has these limitations on the fields it can use for data grounding.

- Only String and Text Area type fields are supported.
- Encrypted fields are not supported.

When you configure Service AI Grounding in Setup, make sure that you only select fields that are of the supported data types and aren't encrypted.

## Agentforce Service Agent Access

Configure the Agentforce Service Agent used for Dynamic Q&A to access only public knowledge articles. Using an agent with broader permissions could lead to data exposure. Verify that the agent is associated with a data library built exclusively on public knowledge. The Agent User for this feature must have minimal permissions and minimal object access, as the agent operates within the context of that user.

## Agentforce Service Agent Dependency

Dynamic Q&A and Quick Chat First Answer features are dependent on the Agentforce Service agent that is configured within AI Experiences. If the agent is deactivated, these features will stop functioning.

Impact:

- Dynamic Q&A answers stop generating.
- Quick Chat First Answer suggestions “Ask this?” don't appear for reps.
- All Experience Cloud sites using the affected AI Experiences configuration are impacted.

Before deactivating an agent, verify its assignment to AI Experiences for Dynamic Q&A or Quick Chat First Answer. If the agent is assigned, configure or assign a replacement Agentforce Service agent prior to deactivation to prevent service disruption.