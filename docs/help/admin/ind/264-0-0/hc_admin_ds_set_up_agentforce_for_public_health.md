---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9f083ebc121d129416983c113f1599d482ddd0d784703aef100cc94ee2db0771
title: Create an Agent for Public Health
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_ds_set_up_agentforce_for_public_health.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_ds_set_up_agentforce_for_public_health.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7ad36d3405c91bd2596b15ef7ae0a3c7a0e55f30f1470ae0793f46b970f3c26d
description: Unlock Agentforce's capabilities for your case managers and public health investigators to classify cases by creating an agent by using the Agentforce Employee Agent template. Add public health-specific subagents to the agent to streamline case classification, reduce manual work, and enhance case management.
products:
  - Health
release: "264"
---
# Create an Agent for Public Health

Unlock Agentforce's capabilities for your case managers and public health investigators to classify cases by creating an agent by using the Agentforce Employee Agent template. Add public health-specific subagents to the agent to streamline case classification, reduce manual work, and enhance case management.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Agentforce for Health Cloud, Universal Credit Metering, and Agentforce Employee Agent add-on licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d205654e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d205654e71 ">To build an agent:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d205654e71 ">
              <p>Case classification AI Assistive Agent </p>
              <p>AND</p>
              <p>Manage AI Agents </p>
              <p style="margin-bottom:0;">AND</p>
              <p style="margin-bottom:0;">Manage
                Agentforce Employee Agents</p>
            </td>

          </tr>
        </tbody>
      </table>

1. [Create an agent](https://help.salesforce.com/s/articleView?id=ai.agent_employee_agent_setup.htm&type=5&language=en_US) based on the Agentforce Employee Agent template.
2. In Agentforce builder, [add these subagents](https://help.salesforce.com/s/articleView?id=ai.agent_topics_add_asset.htm&type=5&language=en_US) from the asset library to the agent.
    - [Disease Surveillance Case Management](https://help.salesforce.com/s/articleView?id=ind.hc_admin_disease_surveillance_agent_topic_case_mgmt.htm&type=5&language=en_US)
3. [Activate your agent](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_activate_deactivate.htm&type=5&language=en_US).
4. Save your changes.

To manage user access, see [Manage employee agent access](https://help.salesforce.com/s/articleView?id=ai.agent_manage_aea_access.htm&type=5&language=en_US).

- **[Subagent: Disease Surveillance Case Management](https://help.salesforce.com/s/articleView?id=ind.hc_admin_disease_surveillance_agent_topic_case_mgmt.htm&release=264.0.0&type=5)**  
    Assists case investigators, case intake specialists, and admin managers in performing key tasks, such as case reporting, assignment, classification, generating public health case and investigation summaries, and managing duplicate cases.