---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a41a121803a63a9327c8f130b2830a733ec9ea7c5e3cc54065093d35d733eb4c
title: Configure Prerequisites for Complaint Intake with Agentforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_configure_prerequisites_for_complaint_intake.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_configure_prerequisites_for_complaint_intake.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 13b3f990d18e341daa6316794671797b0871bf8f6bd533bebd595dce1e7766d5
description: Before you set up the agent to assist constituents to file complaints, complete these prerequisites.
products:
  - Public Sector
release: "264"
---
# Configure Prerequisites for Complaint Intake with Agentforce

Before you set up the agent to assist constituents to file complaints, complete these prerequisites.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

## Assign Admin Permissions

1. Assign the Public\_Sector\_Solutions\_Admin permission set group.
    
    See Assign Permission Set Groups to Users.
2. Assign these permission sets.
    
    - Data Cloud Architect
    - Prompt Template Manager
    
    See Manage Permission Set Assignments.

## Enable Features for Complaint Intake with Agentforce

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d105102e127">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d105102e127 ">To enable features:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d105102e127 ">Customize Application</td>

            </tr>
          </tbody>
        </table>

1. Enable Einstein generative AI and Complaint Management skills for community users.
    1. From Setup, in the Quick Find box, enter Einstein Setup, and then select **Einstein Setup**.
    2. Turn on Einstein.
    3. In Setup, in the Quick Find box, enter Einstein Generative AI Settings, and then, under Public Sector Solutions, select **Einstein Generative AI Settings**.
    4. Under Agentforce for Public Sector Community, turn on Complaint Management Community Skills.
2. Enable Agentforce.
    1. In Setup, in the Quick Find box, enter Agentforce, and then select **Agentforce Agents**.
    2. Turn on Agentforce.