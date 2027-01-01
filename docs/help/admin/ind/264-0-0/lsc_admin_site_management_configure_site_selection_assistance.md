---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f6d9f6d2bcdf6c3c30ea97d87bf39aa3a98914aefe6f8bbc7664b92447bd1fa8
title: Configure Agentforce for Site Selection Assistance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_site_management_configure_site_selection_assistance.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_site_management_configure_site_selection_assistance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 08ff2ec5e5041941f58ba9c348fc2a8c98a0f1ef27dcad2d7fc7900cfc964874
description: Help your users use Agentforce to identify potential sites for running feasibility studies, allowing them to quickly assess and select the most suitable locations. With Agentforce, users can save time and resources, focusing on the most viable options for their projects.
products:
  - Life Sciences
release: "264"
---
# Configure Agentforce for Site Selection Assistance

Help your users use Agentforce to identify potential sites for running feasibility studies, allowing them to quickly assess and select the most suitable locations. With Agentforce, users can save time and resources, focusing on the most viable options for their projects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d189967e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d189967e66 ">To configure Agentforce:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d189967e66 ">
              <p>Health Cloud Starter</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Prompt Template User</p>
            </td>

          </tr>
        </tbody>
      </table>

1. In the Site Management guided setup, under Configure Site Selection Assistance Agent, turn on site selection assistance topic and actions.
2. Click **Go to Setup** next to Create Agentforce Employee Agent.
3. Create an Agentforce Employee agent from the template.
4. In the Agentforce setup page, click the Agentforce Employee agent that you created, and select **Version 1**.
5. In the Agentforce Builder page, click **New**, and select **Add from Asset Library**.
6. In the Add from Asset Library window, select **Site Selection Assistance** topic, and click **Finish**. The Site Selection Assistance topic is added to the Agentforce Employee agent.
7. In the Agentforce Builder page, click **Activate**.
8. Under Configure Site Selection Assistance Agent, click **Go to Setup** next to Activate Prompt template for Site Search Filters.
9. In the Prompt Builder page, if the prompt template is not activated, click **Activate**.

#### See Also

- [_Salesforce Help_: Create an Agent from an Agentforce Employee Agent Template](https://help.salesforce.com/s/articleView?id=ai.agent_employee_agent_setup.htm&language=en_US)