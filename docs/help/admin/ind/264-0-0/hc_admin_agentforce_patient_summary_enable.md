---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9ea79f9bd9765e45dce32eb2557c01d9eee39a09668eac3240b24f533d9d3de7
title: Get Your Org Ready to Use Agentforce for Patient Healthcare
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_agentforce_patient_summary_enable.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_agentforce_patient_summary_enable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 22f4ff5ca81d42939d4bf600c307f3661fadc5c0cfe4ff3cb293d25f46544664
description: Before you get started with Agentforce for patient healthcare, enable and set up Einstein generative AI, Einstein for Health Cloud, and Agentforce.
products:
  - Health
release: "264"
---
# Get Your Org Ready to Use Agentforce for Patient Healthcare

Before you get started with Agentforce for patient healthcare, enable and set up Einstein generative AI, Einstein for Health Cloud, and Agentforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and Agentforce for Health Cloud add-on licenses. Requires each user to have the Agentforce for Health Cloud add-on to access the agent action.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d107481e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d107481e66 ">To enable Einstein generative AI and Einstein for Health Cloud:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d107481e66 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d107481e66 ">To enable Agentforce: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d107481e66 ">
              <p>Manage AI Agents</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

Prerequisites:

- Make sure your org is provisioned with these add-on licenses
    - AgentforceEmployeeAgentAddOn
    - AgentforceForHealthCloud
    - CdpDataSpaces
    - ChatbotEnabled
    - EinsteinGPTPlatformAddOn
    - EinsteinGPTCopilotAddOn
    - EinsteinGPTPromptBuilderAddOn
    - FlexCreditsMeteringAddon
    - GenieDataplatformStarter
    - HealthCloudAddOn
- On the Company Information page under Setup, make sure your org is provisioned with these user licenses
    - Identity
    - Salesforce
- As an admin, make sure you have these permission sets to set up Agentforce for Home Health
    - Care Plans Access
    - Context Service Admin
    - Context Service Runtime
    - Data Cloud Architect
    - Health Cloud Foundation
    - Health Assistive Agent
    - Prompt Template Manager
- Make sure the user profile of your healthcare professional has the Read, Create, Edit, View All Record, and View All Fields access for these objects:
    - Account
    - Allergy Intolerances
    - Care Gaps
    - Care Observations
    - Clinical Service Requests
    - Patient Immunization
    - Patient Medical Procedures
    - Medication Requests
    - Health Conditions
    - Clinical Encounters
    - Goal Assignments
    - Goal Assignment Details
    - Opportunities
    - Member Plans
    - Coverage Benefits
    - Coverage Benefit Items
    - Coverage Benefit Item Limits

1. [Set Up Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&type=5&language=en_US)
    - [Verify that Data 360 is provisioned and set up in your org](https://help.salesforce.com/s/articleView?id=data.c360_a_set_up.htm&type=5&language=en_US)
    - [Turn on Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&type=5&language=en_US)
    - [Set up Einstein Trust Layer](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_setup.htm&type=5&language=en_US)
    - [Turn on Einstein Data Collection and Storage](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_enable.htm&type=5&language=en_US)
2. From Setup, in the Quick Find box, enter Health Cloud, and then select **Health Cloud**.
3. Turn on **Einstein for Health Cloud**.
4. [Enable Agentforce](https://help.salesforce.com/s/articleView?id=ai.agent_setup_enable.htm&type=5&language=en_US).
5. [Turn on Context Services](https://help.salesforce.com/s/articleView?id=ind.context_service_turn_on_context_service.htm&type=5&language=en_US).
6. [Enable Integrated Care Management](https://help.salesforce.com/s/articleView?id=ind.hc_admin_integrated_care_management_enable.htm&type=5&language=en_US).
7. From Setup, in the Quick Find box, enter Care Plan Settings, and then select **Care Plan Settings**.
8. Turn on **Care Plans**.

Now that you’ve completed the prerequisites for setting up Agentforce for patient healthcare, create an agent.

#### See Also

- [_Salesforce Help_: Agentforce for Patient Healthcare](https://help.salesforce.com/s/articleView?id=ind.hc_agentforce_patient_healthcare.htm&type=5&language=en_US)
- [_Salesforce Help_: Summarize Patient Healthcare Details Agent Action](https://help.salesforce.com/s/articleView?id=ai.agent_ref_hc_summarize_healthcare_details.htm&type=5&language=en_US)