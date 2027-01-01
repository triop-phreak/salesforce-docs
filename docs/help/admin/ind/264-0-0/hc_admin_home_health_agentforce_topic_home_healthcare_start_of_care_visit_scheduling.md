---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 736ca9de6b6699195b4c1dbfe96d388fc465968bea44c042095b2f3df6414abe
title: "Subagent: Home Health Start of Care Visit Scheduling"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_home_health_agentforce_topic_home_healthcare_start_of_care_visit_scheduling.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_agentforce_topic_home_healthcare_start_of_care_visit_scheduling.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0abec4fd5de5bf532972caabb93a7c1b2873e3d8ee7729e4faf1d0a6d1e53910
description: The Home Health Start of Care Visit Scheduling subagent validates the confirmed scheduling plan, creates the patient’s start-of-care home healthcare visit, and reports the result. This subagent does not gather scheduling information.
products:
  - Health
release: "264"
---
# Subagent: Home Health Start of Care Visit Scheduling

The Home Health Start of Care Visit Scheduling subagent validates the confirmed scheduling plan, creates the patient’s start-of-care home healthcare visit, and reports the result. This subagent does not gather scheduling information.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud, Home Health, and Agentforce for Health Cloud add-on licenses. Requires each user to have the Agentforce for Health Cloud add-on to access the agent action.</td></tr></tbody></table>

## Subagent Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">HomeHealthStartOfCareVstSchd</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Included Agent Actions</td><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_hc_schedule_recurring_home_healthcare_visits.htm&amp;type=5&amp;language=en_US" target="_blank">Schedule Home Healthcare Visits</a></td></tr></tbody></table>

## Examples of Utterances Classified to This Subagent

- "Create the start-of-care home healthcare visit for this patient"
- "Validate the confirmed scheduling plan and create the start-of-care visit"
- "Create the patient's start-of-care home healthcare visit"

#### See Also

- [Create an Agent for Home Healthcare Visit Scheduling](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_create_agent_for_home_hlthcr_vst_schd.htm&release=264.0.0&type=5 "Help your schedulers use Agentforce to schedule and manage home healthcare visits by creating an agent based on the Home Healthcare Visit Scheduling template.")