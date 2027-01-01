---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9bf1e6658c915979972a7a4d5b0b482e0beadfc357e57b1a430e76e139ff1ba0
title: Client Pulse Flows and Prompt Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_client_details_client_pulse_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_client_details_client_pulse_flows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1d23f1dd69d7159e10e63f1625b0adf616f4bed86c95562e3e34936a562b4caf
description: Client Pulse relies on flows to retrieve account data and prompt templates to generate AI-powered summaries. Use the flow and prompt template that match your org's data model and account type.
products:
  - Financial Services
release: "264"
---
# Client Pulse Flows and Prompt Templates

Client Pulse relies on flows to retrieve account data and prompt templates to generate AI-powered summaries. Use the flow and prompt template that match your org's data model and account type.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the Agentforce for Financial Services add-on license or included in Agentforce 1 Financial Services Edition</td></tr></tbody></table>

   
| Name | Type | Data Model | Description |
| --- | --- | --- | --- |
| Get Account Details for Client Pulse | Flow | Standard objects data model | Retrieves account data from standard objects and passes it to the prompt template for summary generation. |
| Get Managed Package Account Details for Client Pulse | Flow | Financial Services Cloud Managed Package data model | Retrieves account data from Financial Services Cloud managed package objects and passes it to the prompt template for summary generation. |
| Generate Client Pulse for Person Account | Prompt Template | Standard objects data model | Generates an AI-powered client summary for person account records. |
| Generate Client Pulse for Household | Prompt Template | Standard objects data model | Generates an AI-powered client summary for household account records. |
| Generate Client Pulse for Household Managed Package | Prompt Template | Financial Services Cloud Managed Package data model | Generates an AI-powered client summary for household account records in managed package orgs. |
| Generate Client Pulse for Person Account Managed Package | Prompt Template | Financial Services Cloud Managed Package data model | Generates an AI-powered client summary for person account records in managed package orgs. |