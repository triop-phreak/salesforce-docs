---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8843b8e7ed4bbe21121b63126ec18156244d18e24611d60594e4d19bd41dfc79
title: Set Up A Sandbox for Prospecting Center
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/pc_setup_a_sandbox.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.pc_setup_a_sandbox.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8085114317fa88f81f667211c47dbfc36e257a2c873da2ccf4e123e51db41199
description: In a sandbox, delete the related data transforms and data lake objects (DLO) to enable Prospecting Center without errors. You can also set up your sandbox, if you’ve enabled Prospecting Center on your production Salesforce org and you want to test features.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Set Up A Sandbox for Prospecting Center

In a sandbox, delete the related data transforms and data lake objects (DLO) to enable Prospecting Center without errors. You can also set up your sandbox, if you’ve enabled Prospecting Center on your production Salesforce org and you want to test features.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales Engagement, which is included with Sales in <strong>Performance</strong>, <strong>Unlimited</strong> Editions, <strong>Agentforce 1 Edition</strong>, and available for an extra cost in <strong>Professional</strong> and <strong>Enterprise</strong> Editions. Sales Engagement is also available for an extra cost in Service and Lightning Platform.</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_important.png)

Important Prospecting Center is scheduled for retirement in all Salesforce orgs as of April, 2026. For existing customers, Prospecting Center remains available till April 2027.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d92854e80">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d92854e80 ">To enable users to access the Prospecting Center app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d92854e80 ">Prospecting Center User </td>

          </tr>
        </tbody>
      </table>

Make sure Sales Engagement and Data 360 are enabled.

1. In the Data Cloud Setup, enter Salesforce CRM, and then click **Salesforce CRM**.
2. Activate your Salesforce CRM connector using the dropdown.
3. In the App launcher, enter Data Transforms, and then click **Data Transforms**.
    
    The list of data transforms in your org appears.
4. Identify the data transforms with the names ExtractEmailMessageTopics\_Home, ExtractEventParticipantsAndTopics\_Home, and ExtractVoiceCallParticipantsAndTopics\_Home for Home org and ExtractEmailMessageTopics\_<orgalias>, ExtractEventParticipantsAndTopics\_<orgalias>, and ExtractVoiceCallParticipantsAndTopics\_<orgalias> for Companion org.
5. To delete each of these data transforms, use the dropdown and select **Delete**.
6. In the App Launcher, enter Data Lake objects, and then click **Data Lake Objects**.
    
    The list of data lake objects in your Saleforce org appears.
7. To determine the DLOs that need to be deleted, identify the DLOs with the names EventParticipant\_Home, EventTopic\_Home, VoiceCallParticipant\_Home, VoiceCallTopic\_Home, and EmailMessageTopic\_Home for Home org and EventParticipant\_<orgalias>, EventTopic\_<orgalias>, VoiceCallParticipant\_<orgalias>, VoiceCallTopic\_<orgalias>, and EmailMessageTopic\_<orgalias> for Companion org.
8. Open each DLO to identify if it has field mappings. If field mappings don’t exist, delete the DLO. If field mappings exist, delete the field mappings, and then delete the DLO.
9. If the Remove Mappings button is disabled, click **Delete Object**.

[Find Your Next Customer With Prospecting Center](https://help.salesforce.com/s/articleView?id=sales.pc_find_your_next_customer.htm&release=264.0.0&type=5 "Get an all-in-one view of your accounts and their scores, with multiple ways to find your next prospects, depending on how you want them to be categorized. You can prioritize them based on either segments or scores. You can see scores for all accounts or dive into each account for more details.")