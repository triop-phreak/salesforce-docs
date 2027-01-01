---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5fe5bdbc61d04bb23f48f681bf44e4bfee602edf8f2a5d45bb6643558e04825e
title: Create an Agent for Patient Healthcare
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_agentforce_patient_summary_topics.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_agentforce_patient_summary_topics.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fc98f51f2842d85076cc144d30289e617bce2dde2e1dd0cd5e82509b866126ea
description: Help your healthcare professionals use Agentforce for patient healthcare summaries and service recommendations by creating an agent based on the Agentforce Employee Agent template. Add the Patient Healthcare Management subagent from the asset library to the agent.
products:
  - Health
release: "264"
---
# Create an Agent for Patient Healthcare

Help your healthcare professionals use Agentforce for patient healthcare summaries and service recommendations by creating an agent based on the Agentforce Employee Agent template. Add the Patient Healthcare Management subagent from the asset library to the agent.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and Agentforce for Health Cloud add-on licenses. Requires each user to have the Agentforce for Health Cloud add-on to access the agent action.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d252369e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d252369e66 ">To create an agent</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d252369e66 ">
              <p>Manage AI Agents </p>
              <p>OR</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d252369e66 ">To add subagent to agent: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d252369e66 ">
              <p>Manage AI Agents AND Manage Agentforce Default Agent</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Customize
                Application</p>
            </td>

          </tr>
        </tbody>
      </table>

1. [Create an agent](https://help.salesforce.com/s/articleView?id=ai.agent_employee_agent_setup.htm&type=5&language=en_US) based on the Agentforce Employee Agent template.
2. In Agentforce Builder, [add this subagent](https://help.salesforce.com/s/articleView?id=ai.agent_topics_add_asset.htm&type=5&language=en_US) from the asset library to the agent.
    - [Patient Healthcare Management](https://help.salesforce.com/s/articleView?id=ind.hc_admin_agentforce_topic_patient_summary.htm&type=5&language=en_US)
3. [Activate the agent](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_activate_deactivate.htm&type=5&language=en_US).
4. Save your changes.

Now that you’ve set up an agent, create a data library with information on patient healthcare services and assign the library to your agent.

- **[Subagent: Patient Healthcare Management](https://help.salesforce.com/s/articleView?id=ind.hc_admin_agentforce_topic_patient_summary.htm&release=264.0.0&type=5)**  
    The Patient Healthcare Management subagent summarizes patient medical information and healthcare history and offers recommendations on healthcare services based on data libraries.

#### See Also

- [_Salesforce Help_: Agentforce for Patient Healthcare](https://help.salesforce.com/s/articleView?id=ind.hc_agentforce_patient_healthcare.htm&type=5&language=en_US)
- [_Salesforce Help_: Summarize Patient Healthcare Details Agent Action](https://help.salesforce.com/s/articleView?id=ai.agent_ref_hc_summarize_healthcare_details.htm&type=5&language=en_US)