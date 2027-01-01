---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c4cfe8fdcacb8dbc1afd51ff79e8e53cbed8c2e3a2643df9c2ae06604ef6c3f2
title: Create the Field Service Scheduling Agent for Customer-Initiated Scheduling in the Legacy Agentforce Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_einstein_agentforce_scheduling_customer_initiated_create_agent.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_einstein_agentforce_scheduling_customer_initiated_create_agent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ef4e92d977f7b91826c3e95cb671c9d4f3f366203b666862ef3570e2c2007b4c
description: Create the Field Service Scheduling agent from the template in the legacy Agentforce Builder.
products:
  - Field Service
release: "264"
---
# Create the Field Service Scheduling Agent for Customer-Initiated Scheduling in the Legacy Agentforce Builder

Create the Field Service Scheduling agent from the template in the legacy Agentforce Builder.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Field Service and Foundations. Also available with <strong>Einstein 1 Field Service</strong> Edition or <strong>Agentforce 1 Field Service</strong> Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d27803e87">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d27803e87 ">To build and manage Service Agents: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d27803e87 ">
              <p>Manage Agentforce Service Agents AND Manage AI Agents</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Customize
                Application</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note Starting the week of July 13, 2026, you can no longer create agents in the legacy Agentforce Builder in Setup. Instead, [create an agent](https://help.salesforce.com/s/articleView?id=service.fs_agentforce_autonomous_scheduling_setup_parent_studio.htm&release=264.0.0&type=5 "Create your AI agents and set them up for success. For a simplified experience, use the automated Salesforce Go tool to guide you through the entire setup and get you started. If you encounter issues with the automation, you can complete the process manually.") in Agentforce Builder in Agentforce Studio. Or [upgrade an agent](https://help.salesforce.com/s/articleView?id=ai.agent_setup_create_upgrade.htm&language=en_US&type=5) from the legacy builder to the new builder. For the latest features and enhancements, we recommend migrating existing agents from the legacy builder to the new builder. [Learn more](https://help.salesforce.com/s/articleView?id=ai.agent_migrate_parent.htm&language=en_US&type=5).