---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 66d20ce71b9bf5612e031f4e45d27dfea264f29d89812a5a425f404e273e5291
title: "Subagent: Home Health Request Escalation"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_home_health_agentforce_topic_home_healthcare_request_escalation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_agentforce_topic_home_healthcare_request_escalation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a5cdb65df8f8408b1b342f750e50768f44b288bba32b44fed9f49c20dfc8be44
description: The Home Health Request Escalation subagent handles user requests to escalate the conversation to a human support representative. If the escalation is unsuccessful, it offers to create a support case instead.
products:
  - Health
release: "264"
---
# Subagent: Home Health Request Escalation

The Home Health Request Escalation subagent handles user requests to escalate the conversation to a human support representative. If the escalation is unsuccessful, it offers to create a support case instead.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud, Home Health, and Agentforce for Health Cloud add-on licenses. Requires each user to have the Agentforce for Health Cloud add-on to access the agent action.</td></tr></tbody></table>

## Subagent Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">HomeHealthRequestEscalation</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Included Agent Actions</td><td class="slds-cell-wrap" style="vertical-align:top;">None</td></tr></tbody></table>

## Examples of Utterances Classified to This Subagent

- "Escalate this conversation to a human support representative"
- "Transfer this conversation to a live agent"
- "Create a support case for this request"

#### See Also

- [Create an Agent for Home Healthcare Visit Scheduling](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_create_agent_for_home_hlthcr_vst_schd.htm&release=264.0.0&type=5 "Help your schedulers use Agentforce to schedule and manage home healthcare visits by creating an agent based on the Home Healthcare Visit Scheduling template.")