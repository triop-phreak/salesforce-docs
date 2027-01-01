---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2b414c2ccad405089e429ed95a4f9cc52ac8370128f52f80c6642f61a18014b7
title: "Subagent: Home Healthcare Scheduling Request"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_home_health_agentforce_topic_home_healthcare_scheduling_request.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_agentforce_topic_home_healthcare_scheduling_request.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 85ed19554768c497b46fb7de357a4b7c150ba0af1f71ca4bdb94f9d6dac5e2a6
description: The Home Healthcare Scheduling Request subagent determines the user’s intent and routes each request to the corresponding subagent for scheduling, general questions, general conversation, or escalation.
products:
  - Health
release: "264"
---
# Subagent: Home Healthcare Scheduling Request

The Home Healthcare Scheduling Request subagent determines the user’s intent and routes each request to the corresponding subagent for scheduling, general questions, general conversation, or escalation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud, Home Health, and Agentforce for Health Cloud add-on licenses. Requires each user to have the Agentforce for Health Cloud add-on to access the agent action.</td></tr></tbody></table>

## Subagent Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">agent_router</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Included Agent Actions</td><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_query_records.htm&amp;type=5&amp;language=en_US" target="_blank">Query Records</a></td></tr></tbody></table>

## Examples of Utterances Classified to This Subagent

- "Schedule a home healthcare visit for this patient account"
- "Escalate this conversation to a human support representative"
- "Give details of this scheduling request"

#### See Also

- [Create an Agent for Home Healthcare Visit Scheduling](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_create_agent_for_home_hlthcr_vst_schd.htm&release=264.0.0&type=5 "Help your schedulers use Agentforce to schedule and manage home healthcare visits by creating an agent based on the Home Healthcare Visit Scheduling template.")