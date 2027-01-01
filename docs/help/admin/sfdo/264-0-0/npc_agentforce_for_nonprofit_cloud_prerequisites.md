---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f8e0b0a97834d0a9fdda45ce77e15f0cec3d251ce95ecb720a67aa01fdffef68
title: Agentforce for Nonprofit Cloud Prerequisites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/npc_agentforce_for_nonprofit_cloud_prerequisites.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.npc_agentforce_for_nonprofit_cloud_prerequisites.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 684be5d66a3be0a1281bfa906c830c397b76931dfa8c3a537cb86db963a09c7e
description: Get your Nonprofit Cloud org set up to implement Agentforce agents.
products:
  - Nonprofit
release: "264"
---
# Agentforce for Nonprofit Cloud Prerequisites

Get your Nonprofit Cloud org set up to implement Agentforce agents.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Nonprofit Cloud and Einstein for Nonprofits licenses enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d19396e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19396e71 ">To enable Agentforce:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19396e71 ">
              <p>Manage AI Agents AND the required permissions for your agent type</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Customize
                Application</p>
            </td>

          </tr>
        </tbody>
      </table>

1. [Set up Nonprofit Cloud in your Salesforce org](https://help.salesforce.com/s/articleView?id=sfdo.npc_set_up_nonprofit_cloud_parent.htm&release=264.0.0&type=5 "Complete prerequisites for Nonprofit Cloud and turn on the features you want to use to manage fundraising, programs, case referrals, care plans, outcomes, and volunteers.").
    
    Complete prerequisites for Nonprofit Cloud and turn on the features you want to use to manage fundraising, programs, case referrals, care plans, outcomes, and volunteers.
2. [Set Up Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&language=en_US).
    
    Turn on Data Cloud, Einstein generative AI, the Einstein Trust Layer, and data collection for Agentforce and Generative AI.
3. Turn on AI settings for Nonprofit Cloud.
    1. From Setup, in the Quick Find box, enter Nonprofit, and then select **AI Settings**.
    2. Turn on **Agentforce Employee Agents**.
    3. Turn on **Einstein Generative AI**.