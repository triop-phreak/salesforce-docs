---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3fd08c5c2a2c37a3fe0aff5098c86539ca2697c9a5938b7594b8d1bf613c9c98
title: Net Zero Cloud | Draft Disclosure Responses
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_ref_nzc_draft_disclosure_responses.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_ref_nzc_draft_disclosure_responses.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9d88a9983899e51d94b7ae84fdf1cd19ab16c4e3296f67bec63df744af86d15c
description: Answers queries and drafts snippets related to environmental, social, and governance (ESG) topics. These include the organization's policies and practices regarding climate change, energy efficiency, greenhouse gas removal, renewable energy, and other sustainability issues.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Net Zero Cloud | Draft Disclosure Responses

Answers queries and drafts snippets related to environmental, social, and governance (ESG) topics. These include the organization's policies and practices regarding climate change, energy efficiency, greenhouse gas removal, renewable energy, and other sustainability issues.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Net Zero Cloud Growth license or the Net Zero Cloud User add-on license and the Agentforce for Net Zero add-on license. Requires each user to have the Agentforce for Net Zero add-on to access the action.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d76100e70">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d76100e73">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d76100e70 d76100e73 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;type=5&amp;language=en_US" target="_blank">Common User Access for Standard Agent
              Actions</a>.</td>

        </tr>
      </tbody>
    </table>

## Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">DraftDisclosureResponses</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Standard Action</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.netzero_setup_esg_reporting_agent_net_zero_cloud.htm&amp;language=en_US" target="_blank">Agentforce for ESG Reporting</a></td></tr></tbody></table>

## Guidelines and Considerations

- The product is only available in English.
- All calls are currently sent to OpenAI models.
- Data Cloud One isn't supported.
- Row-level access control isn't enforced for Data Cloud. This means the Reporting Agent may read documents uploaded by all users.