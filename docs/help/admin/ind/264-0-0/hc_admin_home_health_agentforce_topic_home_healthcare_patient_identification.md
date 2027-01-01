---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 865b377c7f9c6f3ee925eeaea0643704004eb74a2408b1e955b54c0964edf369
title: "Subagent: Home Healthcare Patient Identification"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_home_health_agentforce_topic_home_healthcare_patient_identification.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_agentforce_topic_home_healthcare_patient_identification.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f815111a2a56da1aaad9b0ad34f1fb735021c68ff5a9195e47bc14abefe53c04
description: The Home Healthcare Patient Identification subagent identifies the patient and resolves them to a Salesforce Account. It maintains patient context for the scheduling workflow and does not schedule the visits.
products:
  - Health
release: "264"
---
# Subagent: Home Healthcare Patient Identification

The Home Healthcare Patient Identification subagent identifies the patient and resolves them to a Salesforce Account. It maintains patient context for the scheduling workflow and does not schedule the visits.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud, Home Health, and Agentforce for Health Cloud add-on licenses. Requires each user to have the Agentforce for Health Cloud add-on to access the agent action.</td></tr></tbody></table>

## Subagent Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">PatientIdentification</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Included Agent Actions</td><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_query_records.htm&amp;type=5&amp;language=en_US" target="_blank">Query Records</a></td></tr></tbody></table>

## Examples of Utterances Classified to This Subagent

- "Identify the patient for this home healthcare visit"
- "Find the patient account for this scheduling request"

#### See Also

- [Create an Agent for Home Healthcare Visit Scheduling](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_create_agent_for_home_hlthcr_vst_schd.htm&release=264.0.0&type=5 "Help your schedulers use Agentforce to schedule and manage home healthcare visits by creating an agent based on the Home Healthcare Visit Scheduling template.")