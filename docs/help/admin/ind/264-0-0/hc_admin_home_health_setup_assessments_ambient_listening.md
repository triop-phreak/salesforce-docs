---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9f26cba87375f876d413a72c8867b331f4a2b0e1ae23e83dfa8afc0792dcc047
title: Set Up Ambient Listening for Assessments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_home_health_setup_assessments_ambient_listening.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_setup_assessments_ambient_listening.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 949c34ea759373cbbd48ee5a16ce82619d763318fe9f2bd8987e2d220928bf41
description: Boost operational efficiency and eliminate manual data entry bottlenecks by configuring ambient listening for your field team. Activate Agentforce and assign the required permissions to your clinicians so they can automatically transform real-time patient conversations into auto-populated assessment fields within the Salesforce Field Service app. Promote strict data compliance using a secure architecture that never stores the temporary audio transcripts.
products:
  - Health
release: "264"
---
# Set Up Ambient Listening for Assessments

Boost operational efficiency and eliminate manual data entry bottlenecks by configuring ambient listening for your field team. Activate Agentforce and assign the required permissions to your clinicians so they can automatically transform real-time patient conversations into auto-populated assessment fields within the Salesforce Field Service app. Promote strict data compliance using a secure architecture that never stores the temporary audio transcripts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the Health Cloud, Home Health, and Agentforce for Health Cloud add-on licenses, and the Field Service mobile app</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d42822e60">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d42822e60 ">To set up assessments:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d42822e60 ">Health Cloud Foundation permission set</td>

          </tr>
        </tbody>
      </table>

Before you set up ambient listening, make sure you complete the [general configuration](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_setup_assessments.htm&type=5&language=en_US) and [assessment setup](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_setup_assessments.htm&type=5&language=en_US) for Home Health.

1. From Setup, in the Quick Find box, enter Health Cloud, and then select **Health Cloud**.
2. Turn on **Einstein for Health Cloud**.
3. [Set Up Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&language=en_US&type=5).
4. [Enable Agentforce](https://help.salesforce.com/s/articleView?id=ai.agent_setup_enable.htm&language=en_US&type=5).
5. [Assign these permissions](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&type=5&language=en_US) to your clinicians in addition to the ones required for general assessment management.
    
    - Einstein Field Service User
    - Home Health Assistive Agent
    - [Configure Unmetered User Based AI Permissions](https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage_unmetered_considerations.htm&language=en_US&type=5) and assign the permission set.