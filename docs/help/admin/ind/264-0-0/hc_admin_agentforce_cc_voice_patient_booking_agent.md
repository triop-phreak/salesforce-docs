---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 982fa255e50b3082725c7458d5a9fc431c832e983ca05d95613a2f4f7effa644
title: Set Up the Patient Booking Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_agentforce_cc_voice_patient_booking_agent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_agentforce_cc_voice_patient_booking_agent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6977f24ea708dde1a7d82910149092e846da5afadfb435a2c4394d987832bb85
description: To use the prebuilt Patient Booking Agent template with Agentforce Voice, activate the template in Agentforce Studio and verify its subagents and API connections.
products:
  - Health
release: "264"
---
# Set Up the Patient Booking Agent

To use the prebuilt Patient Booking Agent template with Agentforce Voice, activate the template in Agentforce Studio and verify its subagents and API connections.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d145202e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d145202e68 ">To manage agents, subagents, and actions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d145202e68 ">Manage AI Agents, plus the required permissions for your agent type</td>

          </tr>
        </tbody>
      </table>

The Patient Booking Agent template packages the subagents and API connections that Agentforce Voice for Referrals and Appointment Management uses at runtime. Activate the template before you configure the voice-enabled service agent so that the voice agent can select it.

1. From the App Launcher, select **Agentforce Studio**.
2. Open the Agents list, and then select **New Agent from Template**.
3. Select the **Patient Booking Agent** template.
4. Follow the prompts to create the agent, and then select **Activate**.
5. From the Explorer panel of your new agent, select **Subagents**. Verify that the subagents that ship with the template are active and associated with the agent.
    
    - [Referral Management](https://help.salesforce.com/s/articleView?id=ind.hc_admin_agentforce_cc_voice_subagent_referral_management.htm&release=264.0.0&type=5 "Retrieves active referrals for existing patients and captures scheduling details. If no active referrals are found, switches the workflow to general visit selection.")
    - [Find and Create Patient](https://help.salesforce.com/s/articleView?id=ind.hc_admin_agentforce_cc_voice_subagent_find_create_patient.htm&release=264.0.0&type=5 "Collects patient details (first name, last name, date of birth, and phone) to find a matching patient account or create a new one for booking, without performing identity verification.")
    - [Provider Matching](https://help.salesforce.com/s/articleView?id=ind.hc_admin_agentforce_topic_provider_matching.htm&language=en_US)
    - [Patient Appointment Booking](https://help.salesforce.com/s/articleView?id=ind.hc_admin_agentforce_cc_voice_subagent_patient_appointment_booking.htm&release=264.0.0&type=5 "Manages patient scheduling eligibility, engagement channels, available slot lookup, and appointment booking.")
6. From the Explorer panel, select **Actions**. Verify that the actions that ship with the template are active.
    
    - Create New Patient
    - Get Patient Referrals
    - Get Active Appointment Reasons
    - Get Work Type ID
    - Verify Patient Scheduling Eligibility
    - Get Channels For Work Type ID
    - Get Appointment Slots
    - Book Appointment
    - Add Patient to Waitlist
    - Find Providers Info
    - Find Matching Providers

- **[Subagent: Referral Management](https://help.salesforce.com/s/articleView?id=ind.hc_admin_agentforce_cc_voice_subagent_referral_management.htm&release=264.0.0&type=5)**  
    Retrieves active referrals for existing patients and captures scheduling details. If no active referrals are found, switches the workflow to general visit selection.
- **[Subagent: Find and Create Patient](https://help.salesforce.com/s/articleView?id=ind.hc_admin_agentforce_cc_voice_subagent_find_create_patient.htm&release=264.0.0&type=5)**  
    Collects patient details (first name, last name, date of birth, and phone) to find a matching patient account or create a new one for booking, without performing identity verification.
- **[Subagent: Patient Appointment Booking](https://help.salesforce.com/s/articleView?id=ind.hc_admin_agentforce_cc_voice_subagent_patient_appointment_booking.htm&release=264.0.0&type=5)**  
    Manages patient scheduling eligibility, engagement channels, available slot lookup, and appointment booking.