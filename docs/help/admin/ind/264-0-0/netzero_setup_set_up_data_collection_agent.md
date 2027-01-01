---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 548e6d1e5dc249555bb358c265083bd5345ae6c5cca276f0c2ea74abceed58b6
title: Set Up the Data Collection Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_setup_set_up_data_collection_agent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_setup_set_up_data_collection_agent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8392902a31851fcaa677d66242d942c5c7212e8c810f63d8963c04ea3d1dab36
description: Configure the Data Collection Agent to collect data from stakeholders by assigning tasks and sending emails.
products:
  - Net Zero
release: "264"
---
# Set Up the Data Collection Agent

Configure the Data Collection Agent to collect data from stakeholders by assigning tasks and sending emails.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d9167e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9167e38 ">To view setup pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9167e38 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9167e38 ">To build Employee agents:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9167e38 ">
              <p>Manage AI Agents</p>
              <p>AND</p>
              <p>Manage Agentforce Employee
                Agents</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9167e38 "> To enable Disclosure and Compliance Hub:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9167e38 ">Disclosure and Compliance Hub User</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9167e38 ">To enable Einstein for disclosure authoring:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9167e38 ">Use Einstein to Author Disclosures</td>

          </tr>
        </tbody>
      </table>

1. [Set Up Agentforce for Net Zero Cloud](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_agentforce_for_net_zero_cloud.htm&release=264.0.0&type=5 "Enable Agentforce in Net Zero Cloud to create AI-powered virtual agents that assist sustainability managers in getting the information they need, when they need it. Einstein Generative AI for Net Zero Cloud powers these virtual agents, enabling them to answer questions and draft text snippets from environmental, social, and governance (ESG) disclosure reports.").
2. [Enable these Disclosure and Compliance Hub settings](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_enable_disclosure_and_compliance_hub.htm&language=en_US).
    - Manage Disclosure and Compliance Hub
    - Einstein for Disclosure Authoring
3. [Create a Data Collection agent](https://help.salesforce.com/s/articleView?id=ai.agent_employee_agent_setup.htm&language=en_US) from an Agentforce Employee Agent template.
4. Complete your setup and customize the ESG Reporting Agent.
    1. From Setup, in the Quick Find box, find and select **Agentforce Agents**.
    2. Launch your agent in Agentforce Builder.
    3. If your agent is active, [deactivate it](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_activate_deactivate.htm&language=en_US).
    4. From the sidebar, select **Topics**.
    5. On the Topics panel, click **New**, and then select **Add from Asset Library**.
    6. Select **Data Collection**, and then click **Finish**.