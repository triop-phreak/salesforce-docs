---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 312679bc3eded8e80b1a287a53b2a92bb8bc7e8a6e82dc7439c781d3476b7485
title: Constituent Agent for LPI Assistance Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_lpi_agent_topic_and_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_lpi_agent_topic_and_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 08a901c311e31e5d7c8dc9727aff8aeca1f2020530fc175232fbbbc14a727c89
description: Review the actions, flows, and prompt templates included with the Licensing, Permit, and Inspection (LPI) Subagent.
products:
  - Public Sector
release: "264"
---
# Constituent Agent for LPI Assistance Actions

Review the actions, flows, and prompt templates included with the Licensing, Permit, and Inspection (LPI) Subagent.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

These components turn on the agent to answer policy questions and determine permit requirements.

 
| Action | Description |
| --- | --- |
| Answer Questions from Policy Manuals | Uses Data Cloud's retrieval augmented generation (RAG) capabilities to answer constituent questions based on the unstructured policy manuals uploaded to the Agentforce Data Library. |
| Assess Licensing Needs | Uses the Business Rules Engine (BRE) to evaluate constituent needs and identify the specific licenses, permits, and inspections required for their business or personal goals. |