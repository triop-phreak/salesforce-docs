---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bbaf90cd7e1ee9347c58a630b533f87c77f2e635804e32dc3abfd9a9c857267e
title: Journey Decisioning Flows and Data Extensions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mceplus_jd_flows_and_data_extensions.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mceplus_jd_flows_and_data_extensions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0748dfd56d95e450a35ed53f89b6082a730bff1d0d4ebee1c89d134423a35139
description: For each use case you set up in Marketing Cloud Next, several items are automatically created for you. For each journey use case, two flows and two data extensions are created. For a flow-only use case, two flows are created, but since data extensions aren’t applicable, they aren’t created.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Journey Decisioning Flows and Data Extensions

For each use case you set up in Marketing Cloud Next, several items are automatically created for you. For each journey use case, two flows and two data extensions are created. For a flow-only use case, two flows are created, but since data extensions aren’t applicable, they aren’t created.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Marketing Cloud Engagement <strong>Pro+</strong>, <strong>Corporate+</strong>, and <strong>Enterprise+</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d33574e64">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d33574e64 ">To build an agent in <span>Marketing Cloud Next</span>:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d33574e64 ">
            <p>Manage AI Agents AND</p>
            <p style="margin-bottom:0;">Manage Agentforce Employee Agents</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d33574e64 ">To set up and configure data in <span>Data 360</span>:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d33574e64 "><span>Data Cloud Architect</span></td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d33574e64 ">To use Agentforce in Journey Builder:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d33574e64 "><span>Marketing Cloud Engagement+</span>, access to Data Extensions, Journey Builder, and
            optionally, Automation Studio</td>

        </tr>
      </tbody>
    </table>

These flows and data extensions are default elements created when you [set up a Journey Decisioning agent use case](https://help.salesforce.com/s/articleView?id=mktg.mceplus_journey_decisioning.htm&release=264.0.0&type=5 "Harness the power of Agentforce in your journeys with the Journey Decisioning agent. The agent dynamically assigns the best customer journey and creates custom content for each individual based on real-time behavior profile details and context.") in Marketing Cloud Next.

## Journey Decisioning Flow

This flow assigns subscribers into the right journey. To find a flow, access the Marketing app from the App Launcher in Salesforce, and then click the Flows tab. Each flow name follows a convention that starts with \[AF\] for Agentforce, the type of flow, and the use case name. For example, \[AF\]-Journey Decisioning-Holiday campaign.

![The Select Journey action in the flow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/mc_marketing_cloud_overview/images/mceplus_agentforce_JD_decisionflow.png)

## Content Creation Flow

This flow generates personalized content for each subscriber. To find the flows, from the App Launcher, access Marketing Cloud Next, and click the Flows tab. Each flow name follows a convention that starts with \[AF\] for Agentforce, the type of flow, and the use case name. For example, \[AF\]-Decisioning Content-Holiday campaign.

To see the Save to Data Extension Action item, you must select a journey for the use case.

![Show the Generate Decisioning Agent Content action in the flow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/mc_marketing_cloud_overview/images/mceplus_agentforce_JD_contentflow.png)

## Journey Decisioning Data Extension

This data extension contains information about which subscribers Agentforce included in each journey. In Marketing Cloud Engagement, on the Data Extensions tab, find the data extension. Each data extension name starts with AF for Agentforce.

![Shows the Journey Decisioning agent data extension in Marketing Cloud Engagement](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/mc_marketing_cloud_overview/images/mceplus_agentforce_JD_decisionDE.png)

## Content Creation Data Extension

This data extension contains the individualized subject lines, preheaders, and message copy that each subscriber can use in Journey Builder. In Content Builder, on the Data Extensions tab, find the data extension. Each data extension name starts with AF for Agentforce.

![Shows the Content Creation data extensions in Marketing Cloud Engagement](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/mc_marketing_cloud_overview/images/mceplus_agentforce_JD_contentDE.png)