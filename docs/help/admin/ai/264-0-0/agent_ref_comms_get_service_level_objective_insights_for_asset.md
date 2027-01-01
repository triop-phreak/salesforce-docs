---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f2a0156fb76b2031895c9cf99caf701474fe00fc1de796b39d67fbd999a3166f
title: Communications | Get Service Level Objective Insights For Asset
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_ref_comms_get_service_level_objective_insights_for_asset.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_ref_comms_get_service_level_objective_insights_for_asset.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 167593cb509107a0314c75391bb549d382bab4f54794093f4bbbe181c63e4d01
description: Fetch service level objective insights for an asset by comparing the service level objective compliance criteria against the network usage data.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Communications | Get Service Level Objective Insights For Asset

Fetch service level objective insights for an asset by comparing the service level objective compliance criteria against the network usage data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Agentforce for Communications add-on or included in Agentforce 1 Communications Edition. Requires each user to have the Agentforce for Communications add-on to access the action.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d152032e70">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d152032e70 ">To enable agents:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d152032e70 ">
            <p>Manage AI Agents AND the admin user permission for the agent type you want to
              create</p>
            <p>OR</p>
            <p style="margin-bottom:0;">Customize Application</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d152032e70 ">To build and manage agents:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d152032e70 ">
            <p>Manage Agentforce Service Agents AND Manage AI Agents</p>
            <p>OR</p>
            <p style="margin-bottom:0;">Customize
              Application</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d152032e70 ">To use agent actions:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d152032e70 ">Einstein for Communications</td>

        </tr>
      </tbody>
    </table>

## Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">API Name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">GetSvcLvlObjInsightsForAsset</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Prompt Template</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Reference Action </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Get Insights for Asset Service Level Objectives</p>
              <p style="margin-bottom:0;">(getSvcLvlObjInsgt)</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Yes</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td>

            <td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.comms_agentforce_for_service_level_objective_insights.htm&amp;language=en_US" target="_blank">Agentforce for Service Level Objective Insights</a></td>

          </tr>
        </tbody>
      </table>

## Get Service Level Objective Insights For Asset and Prompt Templates

This agent action calls the Get Insights for Asset Service Level Objectives prompt template to extract the analysis of the service level objectives for an asset. The analysis is based on comparing the service level objective compliance criteria against the network usage data.

## Guidelines and Considerations

This action uses Data Cloud and flows. Before using this action, set up Data Cloud and customize the flow for your use case