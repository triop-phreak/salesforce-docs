---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bf30cb8a6c27b3b7ad706830b905f7d065632ea78e1efc75893c769ef82e6f8d
title: Set Up Agentforce for Provider Contact Center
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_cs_set_up_agentforce_for_contact_center.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_cs_set_up_agentforce_for_contact_center.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fe84169f303653abaab878b84cd8c5a5e887a720bf4426df4d76166dbc7d4f45
description: To help contact center reps deliver efficient patient interactions by using Agentforce, enable the required settings and set up Agentforce for Provider Contact Center.
products:
  - Health
release: "264"
---
# Set Up Agentforce for Provider Contact Center

To help contact center reps deliver efficient patient interactions by using Agentforce, enable the required settings and set up Agentforce for Provider Contact Center.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Agentforce for Health Cloud, Universal Credit Metering, and Agentforce Employee Agent Add-on licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d122303e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d122303e71 ">To use Contact Center for Health Cloud:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d122303e71 ">Contact Center for Health Cloud</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d122303e71 ">To set up Agentforce for Contact Center:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d122303e71 ">
              <p style="margin-bottom:0;">Contact Center Agent for Health Cloud</p>
            </td>

          </tr>
        </tbody>
      </table>

To set up Agentforce for Provider Contact Center, complete these prerequisites.

- [Set up Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&type=5&language=en_US).
- [Enable Agentforce](https://help.salesforce.com/s/articleView?id=ai.agent_setup_enable.htm&type=5&language=en_US).
- From Setup, go to Health Cloud, and turn on Einstein for Health Cloud.
- [Enable Contact Center for Health Cloud](https://help.salesforce.com/s/articleView?id=ind.admin_contact_center_enable_admin_settings.htm&type=5&language=en_US).

1. In Setup, find and select **Contact Center Settings**.
2. Select **Agentforce for Provider Contact Center**.
3. To set up Agentforce for Provider Contact Center, follow the guided setup for your specific use case.
    
    The FHIR System Integration in Real Time using Generic FHIR Client is deployed as part of MuleSoft Direct Integration setup. In the Select Named Credentials for MuleSoft Integration step, make sure to select the named credential created during that setup. This ensures secure access to the deployed application and enables protected data exchange.

- **[Create an Agent for Provider Contact Center](https://help.salesforce.com/s/articleView?id=ind.hc_admin_cs_create_an_agent_for_contact_center.htm&release=264.0.0&type=5)**  
    Use the Agentforce Employee Agent template to create an agent to unlock the power of Agentforce for your provider contact center reps. Add contact center specific subagents to the agent to help contact center reps manage patient interactions with real-time access to patient data.
- **[Create an Agent to Manage athenahealth Patient Details](https://help.salesforce.com/s/articleView?id=ind.hc_admin_cc_create_agent_for_athenahealth_integration.htm&release=264.0.0&type=5)**  
    To help contact center reps quickly register patients, manage patient data, create patient cases, and create medication requests (prescription refills) in athenahealth, create a contact center agent and then customize the Patient Data Management subagent.
- **[Create a Permission Set for Provider Contact Center Agent Access](https://help.salesforce.com/s/articleView?id=ind.hc_admin_cc_manage_agent_access.htm&release=264.0.0&type=5)**  
    Create a permission set and add access for using the agent that you created for Provider Contact Center. Assign this permission set to the contact center reps to help them use the agent effectively.