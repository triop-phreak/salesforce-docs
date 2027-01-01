---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f6debf51a855dd12d1dfc6fe9f6648f6f871cc4ef75110161dbbe1847cac5757
title: Gain Deeper Insights into Service Level Objective Using Agentforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_gain_deeper_insights_into_service_level_objective_using_agentforce.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_gain_deeper_insights_into_service_level_objective_using_agentforce.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d9386e1301e191daf68532ce915cc8e6c4c94887bf4cdfbfbd3f1f1613399aea
description: When customers contact you about service degradation, use Agentforce to get service level objective (SLO) insights from Data 360. For example, when usage data indicates that SLO thresholds are exceeded, Agentforce analyzes the specific times and frequency of these breaches. It calculates the number of intervals where the asset was non-compliant and the percentage of time the asset’s performance didn’t meet the SLO.
products:
  - Communications
release: "264"
---
# Gain Deeper Insights into Service Level Objective Using Agentforce

When customers contact you about service degradation, use Agentforce to get service level objective (SLO) insights from Data 360. For example, when usage data indicates that SLO thresholds are exceeded, Agentforce analyzes the specific times and frequency of these breaches. It calculates the number of intervals where the asset was non-compliant and the percentage of time the asset’s performance didn’t meet the SLO.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Agentforce for Communications add-on</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d116171e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d116171e74 ">To use Agentforce to get insights on SLO data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d116171e74 ">
              <p>Service Console for Communications</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Einstein for Communications</p>
            </td>

          </tr>
        </tbody>
      </table>

The out-of-the-box feature fetches all the SLOs data for a specific asset and analyzes all the usage data that follows the standard flow limits. To analyze bandwidth or latency SLOs, add a filter to the Get Asset Service Level Objectives and Get Network Usages elements within the Get Service Level Objective and Network Data flow. See [Customize Service Level Objective and Network Usage Data Fields](https://help.salesforce.com/s/articleView?id=ind.comms_customize_service_level_objective_and_network_usage_data_fields.htm&release=264.0.0&type=5 "To ensure that you prompt includes all the fields required for analysis, customize service level objective (SLO) data fields and network usage data fields.").

Before you begin, [Get Started with Agentforce for Service Level Objective Insights](https://help.salesforce.com/s/articleView?id=ind.comms_get_started_with_agentforce_for_service_level_objective_insights.htm&release=264.0.0&type=5 "Communications Cloud provides a standard Service Level Objective Insights for Asset subagent in Agentforce. This enables ‌service reps to rely on digital labor to get ‌service level objective insights obtained from Data 360 for service degradation.").

1. From the App Launcher, find and select **Communications Service Console**.
2. On the Accounts tab, select the customer’s account.
3. On the customer’s account record page, click the **Assets** tab.
4. For the asset whose SLO status you want to check, expand the **Manage** menu and select **SLO status**.
    
    Your Agentforce conversation panel appears.
5. Enter any questions, and then click ![Agentforce Send](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/agentforce_send.png)