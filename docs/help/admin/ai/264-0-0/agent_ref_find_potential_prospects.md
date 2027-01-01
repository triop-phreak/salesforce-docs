---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 483af7082747c5c7eaaaf2bc69b4ad5e2762415c35afd59725d11de8361956f7
title: Sales | Find Potential Prospects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_ref_find_potential_prospects.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_ref_find_potential_prospects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4be9000801072873765847386aecf993b7f37d9f47aa2c9568852ac05171a23c
description: Finds potential prospects based on job titles and account context. Searches Salesforce records and other sources for job titles at different seniority levels and returns a list of potential prospect information.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Sales | Find Potential Prospects

Finds potential prospects based on job titles and account context. Searches Salesforce records and other sources for job titles at different seniority levels and returns a list of potential prospect information.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Agentforce for Sales or Agentforce for an Industry add-on, or in Agentforce 1 Sales and Industry Editions where included. Requires each user to have the Agentforce for Sales or Agentforce for an Industry add-on to access actions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d94874e70">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d94874e73">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d94874e70 ">To create and configure prospecting agents:</td>

          <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d94874e73 ">Sales Agentic Prospecting Manager</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d94874e70 ">To connect to ZoomInfo:</td>

          <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d94874e73 ">ZoomInfo Prospecting Access</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d94874e70 d94874e73 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;type=5&amp;language=en_US" target="_blank">Common User Access for Standard Agent
              Actions</a>.</td>

        </tr>
      </tbody>
    </table>

## Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">FindPotentialProspects</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Standard Action</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action</td><td class="slds-cell-wrap" style="vertical-align:top;">findPotentialProspects</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=sales.sales_agent_prospecting_setup_parent.htm&amp;type=5&amp;language=en_US" target="_blank">Set Up Agentforce Prospecting</a></td></tr></tbody></table>

## Guidelines and Considerations

- This action only runs if an account passes the `QualifyAccount` action (`isQualified = true`).
- This action runs once per account and generates up to five prospects per run.
- This action searches Salesforce contacts and connected external sources such as ZoomInfo.
- Connecting to ZoomInfo increases the pool of prospects and improves prospect quality.

#### See Also

- [_Salesforce Help:_ Agentforce Prospecting](https://help.salesforce.com/s/articleView?id=sales.sales_agent_prospecting_parent.htm&language=en_US)