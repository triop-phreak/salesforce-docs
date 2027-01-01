---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a2bac0a0f6cd82403717f164d8a8fc04c8d00e65e946ef15654cb0f677e8387e
title: Net Zero Cloud | Draft Snippet For Question
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_ref_nzc_draft_snippet_for_question.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_ref_nzc_draft_snippet_for_question.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2026122f00ed9a83aae4dd3a7355e37f241b2a002522d61f113f5652dc0c0b1c
description: Answers queries that originate from assessment question records directly associated to a document clause record. These include providing information relevant to environmental, social, and governance (ESG) reporting.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Net Zero Cloud | Draft Snippet For Question

Answers queries that originate from assessment question records directly associated to a document clause record. These include providing information relevant to environmental, social, and governance (ESG) reporting.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Net Zero Cloud Growth license or the Net Zero Cloud User add-on license and the Agentforce for Net Zero add-on license. Requires each user to have the Agentforce for Net Zero add-on to access the action.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d222972e70">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d222972e73">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d222972e70 d222972e73 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;type=5&amp;language=en_US" target="_blank">Common User Access for Standard Agent
              Actions</a>.</td>

        </tr>
      </tbody>
    </table>

## Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">DraftSnippetForQuestion</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.netzero_setup_esg_reporting_agent_net_zero_cloud.htm&amp;language=en_US" target="_blank">Agentforce for ESG Reporting</a></td></tr></tbody></table>

## Guidelines and Considerations

- The product is only available in English.
- All calls are currently sent to OpenAI models.
- Data Cloud One isn't supported.
- Row-level access control isn't enforced for Data 360. This means the Reporting Agent may read documents uploaded by all users.