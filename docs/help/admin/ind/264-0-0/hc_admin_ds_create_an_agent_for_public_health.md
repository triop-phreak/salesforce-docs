---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1ecc8374afa5653cfc6468e0b261fea50d04e0695169da447ebe402f1fd744cc
title: Set Up Agentforce for Public Health
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_ds_create_an_agent_for_public_health.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_ds_create_an_agent_for_public_health.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5f8bd7c02c60a028c3d643472838063f202967fa20ac6536b0c64245ff4dde64
description: To ensure AI-driven case classification for your case managers and public health investigators, enable the required settings and set up Agentforce for Public Health.
products:
  - Health
release: "264"
---
# Set Up Agentforce for Public Health

To ensure AI-driven case classification for your case managers and public health investigators, enable the required settings and set up Agentforce for Public Health.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Agentforce for Health Cloud, Universal Credit Metering, and Agentforce Employee Agent add-on licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d203623e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d203623e71 ">To set up Agentforce for public health:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d203623e71 ">
              <p>Disease Surveillance </p>
              <p>AND</p>
              <p>Case Classification AI Assistive Agent
              </p>
              <p>AND</p>
              <p>Context Service Admin </p>
              <p style="margin-bottom:0;">AND</p>
              <p style="margin-bottom:0;"> Data Cloud Architect</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you set up Agentforce for Public health, complete these prerequisites.

- [Set up Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&type=5&language=en_US).
- [Enable Agentforce](https://help.salesforce.com/s/articleView?id=ai.agent_setup_enable.htm&type=5&language=en_US).
- [Enable Einstein for Health Cloud](https://help.salesforce.com/s/articleView?id=ind.hc_admin_einstein_embedded_ai_enable.htm&type=5&language=en_US).
- [Enable Disease Surveillance](https://help.salesforce.com/s/articleView?id=ind.hc_admin_enable_disease_surveillance.htm&type=5&language=en_US).
- [Turn on Context Services](https://help.salesforce.com/s/articleView?id=ind.context_service_turn_on_context_service.htm&type=5&language=en_US).

1. In Setup, find and select **Public Health Settings**.
2. Turn on Case Classification.
3. To set up Agentforce for Public Health, follow the guided setup.

- **[Create an Agent for Public Health](https://help.salesforce.com/s/articleView?id=ind.hc_admin_ds_set_up_agentforce_for_public_health.htm&release=264.0.0&type=5)**  
    Unlock Agentforce's capabilities for your case managers and public health investigators to classify cases by creating an agent by using the Agentforce Employee Agent template. Add public health-specific subagents to the agent to streamline case classification, reduce manual work, and enhance case management.
- **[Create a Permission Set for Public Health Agent Access](https://help.salesforce.com/s/articleView?id=ind.hc_admin_ds_manage_agent_access.htm&release=264.0.0&type=5)**  
    Create a permission set and add access for using the agent that you created for Public Health. Assign this permission set to case investigators, case intake specialists, or admin managers to help them use the agent effectively.