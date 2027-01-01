---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5269025a1fa7228a8d5b5d1ece0cd67f3f91073182d1d92598c79893c6238291
title: Agentforce Topic for ESG Reporting
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_setup_agentforce_topic_for_esg_reporting.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_setup_agentforce_topic_for_esg_reporting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dc3c648946b16fb14211e59fd77f83f2244f6578dcbb85b3f803186c3d4d04df
description: Net Zero Cloud managers can answer queries and draft text snippets from environmental, social, and governance (ESG) disclosure reports by using the ESG Reporting agent. These snippets help you document your organization's sustainability policies and practices, such as climate change initiatives and renewable energy use.
products:
  - Net Zero
release: "264"
---
# Agentforce Topic for ESG Reporting

Net Zero Cloud managers can answer queries and draft text snippets from environmental, social, and governance (ESG) disclosure reports by using the ESG Reporting agent. These snippets help you document your organization's sustainability policies and practices, such as climate change initiatives and renewable energy use.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions&nbsp;with the Net Zero Cloud Growth license or the Net Zero Cloud User add-on license and the Agentforce for Net Zero add-on license. Requires each user to have the Agentforce for Net Zero add-on to access the action</td></tr></tbody></table>

Here’s how Net Zero Cloud managers can analyze ‌carbon emissions accounting data by using Agentforce.

Make sure you have enabled all the permission and features required for the agent topic and actions.

| Instructions | Example Utterance or User Input | Agent response | Action Engaged |
| --- | --- | --- | --- |
| Provide responses in the form of bullet points, concise paragraphs, or detailed summaries, which are based on previously uploaded environmental, social, and governance (ESG) disclosure reports. | Summarize the acme account | The acme account was created on February 3, 1999. It is due January 01, 2024. | [Draft Disclosure Responses](https://help.salesforce.com/s/articleView?id=ai.agent_ref_nzc_draft_disclosure_responses.htm&language=en_US) |
| Answers queries that originate from assessment question records directly associated to a document clause record. These include providing information relevant for environmental, social, and governance (ESG) reporting purposes. | Draft a snippet for the questions associated to this record. |   | [Draft Snippet For Question](https://help.salesforce.com/s/articleView?id=ai.agent_ref_nzc_draft_snippet_for_question.htm&language=en_US) |
| Combines two environmental, social, and governance (ESG) reports related snippets to generate the final snippet content. One snippet is from the document clause record and the other snippet is from the agent conversation. | Create a single version that includes both the existing snippet content and the new draft. |   | [Combine Snippets](https://help.salesforce.com/s/articleView?id=ai.agent_ref_nzc_combine_snippets.htm&language=en_US) |