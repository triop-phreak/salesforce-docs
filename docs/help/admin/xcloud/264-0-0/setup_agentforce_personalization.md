---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c9b3b1b2d4d2903fbff707ca3bd72bdbea162a87a16fa23ccd6354cfe7ea8a8a
title: Set Up Enhanced Conversation Recommendations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/setup_agentforce_personalization.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_personalization.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a898684d83908601ebdc6058ce33377c0cc429e80c55ff7803c121d7cbd5e82d
description: By default, Setup with Agentforce conversation recommendations are personalized using your Setup Audit Trail and your Setup agent conversations. To improve your recommendations in searches and agent conversations, turn on Enhanced Conversation Recommendations. This feature collects your page views, CRUDs (create, read, update, and delete actions), and other runtime data, and then exports your insight to Data 360 and the personalization layer to improve Setup agent recommendations.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Set Up Enhanced Conversation Recommendations

By default, Setup with Agentforce conversation recommendations are personalized using your Setup Audit Trail and your Setup agent conversations. To improve your recommendations in searches and agent conversations, turn on Enhanced Conversation Recommendations. This feature collects your page views, CRUDs (create, read, update, and delete actions), and other runtime data, and then exports your insight to Data 360 and the personalization layer to improve Setup agent recommendations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited, and Developer</strong> Editions with <strong>Foundations</strong> or <strong>Agentforce 1</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d177159e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d177159e75 ">To enable Setup with Agentforce:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d177159e75 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d177159e75 ">To use Setup with Agentforce:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d177159e75 "><a href="https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review access requirements for Setup with Agentforce and how to configure this access for users. All users must be assigned permissions to turn on or use the Setup agent.">View permissions information</a>.</td>

          </tr>
        </tbody>
      </table>

Follow these steps to turn on Enhanced Conversation Recommendations.

1. From Setup, in the Quick Find box, enter and then select **Setup with Agentforce**.
2. Make sure Setup with Agentforce is turned on.
3. Turn on **Enhanced Conversation Recommendations**.
4. Finally, assign the **Collect User Engagement Data for Insight Calculation** user permission to admins and users who should get enhanced Agentforce recommendations in Setup with Agentforce. Agentforce bases these recommendations on their collected engagement data and insights.

When you turn on Enhanced Conversation Recommendations, these Data 360 components are created:

- Data Kit: Engagement\_A4S
- Data Stream: Engagement\_A4S-Behavioral Events
- Data Model Objects (DMOs): Lightning Experience Engagement
- Data Lake Objects (DLOs): Engagement\_A4S-Behavioral Event

If you encounter issues with this feature, check that these Data 360 components are configured correctly:

- If your data spaces were customized, verify that the Engagement\_A4S-Behavioral Event DLO was added to the correct data space. For more information, see [Add Data to a Data Space Using Data Lake Objects](https://help.salesforce.com/s/articleView?id=data.c360_a_add_data_lake_objects_to_a_data_space.htm&language=en_US&type=5).
- If your Data Governance policy was modified, verify that an active policy grants Setup with Agentforce users access to query these Data 360 objects. For more information, see [Policy-Based Governance in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_policy_based_governance_dg.htm&language=en_US&type=5).

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_important.png)

Important This feature may consume Data 360 credits. For more information, see [Usage Types Consumed by Setup with Agentforce](https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_usage.htm&release=264.0.0&type=5 "Setup with Agentforce uses generative AI and Data 360 to ingest, store, and process data.").