---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0815851a2867e115697b110eb3efd9ede554aa35108b67e213a80eca4471c0b5
title: Benefit Assistance Agent Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_benefit_assistance_agent_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_benefit_assistance_agent_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1c4721753a89bb24a51e693070af34e708086df23a516f74d3b32e20061426f8
description: Review the actions, flows, and prompt templates that are included with the Benefit Assistance Subagent in Public Sector. These components enable the agent to answer questions and determine benefit eligibility.
products:
  - Public Sector
release: "264"
---
# Benefit Assistance Agent Actions

Review the actions, flows, and prompt templates that are included with the Benefit Assistance Subagent in Public Sector. These components enable the agent to answer questions and determine benefit eligibility.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

The following table:

  
| Action | Reference Action | Description |
| --- | --- | --- |
| Answer Questions from Document | Prompt Template: Answer Questions from Document | Answers user questions based on information from policy manuals and other agency documents in the Agentforce Data Library. |
| Get Assessment Questions from Assessment Question Set | Flow: Get Assessment Questions from Assessment Question Set | Gets the assessment question records related to an assessment question set and returns the assessment question text in JSON format. |
| Find Qualified Benefits | Flow: Find Qualified Benefits | Finds benefits the user is eligible to apply for by evaluating user’s responses to the benefit eligibility screening questions against the qualifying criteria. |