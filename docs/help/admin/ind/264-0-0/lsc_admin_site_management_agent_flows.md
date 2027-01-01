---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e1700eb10fb020a68e782679b7f0167affde2518a0d755bba7a088bb888e720b
title: Site Management Flows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_site_management_agent_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_site_management_agent_flows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d4ec71f4328532e2c128909f3e061133bb34c30105f7a048c00562355ec6d4d4
description: Salesforce provides pre-built flows to automate the site selection tasks in the Site Management feature. You can customize these flows to streamline your site selection process.
products:
  - Life Sciences
release: "264"
---
# Site Management Flows

Salesforce provides pre-built flows to automate the site selection tasks in the Site Management feature. You can customize these flows to streamline your site selection process.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud with Life Sciences Cloud licenses and Agentforce for Life Sciences Cloud, Agentforce for Employee Agent, Einstein GPT Platform, Einstein GPT Copilot, and Einstein GPT Prompt Builder add-on licenses.</td></tr></tbody></table>

| FLOW | description |
| --- | --- |
| Get Care Program Sites | Gets the care program sites associated with a research study. |
| Send Assessments to Care Program Sites in Bulk | Creates and sends site feasibility assessments to care program sites in bulk. |
| Create and Send Assessments to Sites in Bulk | Creates assessment envelopes and associated envelope items. |
| Send Assessment Emails in Bulk | Sends emails with assessments in bulk using the assessment envelope IDs as input passed from Create and Send Assessment Envelopes in Bulk flow. |
| Get Site Search Filters | Gets the filters for searching a site from the research study and care program detail records. |
| Summarize Site and Investigator | Creates the summary of a site and an investigator in the site and investigator search results page. |
| Get Omniprocess Records | Gets the Omniprocess records from a research study. |