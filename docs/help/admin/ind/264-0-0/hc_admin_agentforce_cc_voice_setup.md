---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4a3aaa31cd977ce607ddbadb41be4433b60b6b672aafd127cc1a33b24ab7c4aa
title: Set Up Agentforce Voice for Referrals and Appointment Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_agentforce_cc_voice_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_agentforce_cc_voice_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 925e202a9bbba892032b44d07f6586b7b51da8bdaf9483ca02d36a6a08e17e76
description: To help a conversational AI voice agent answer inbound patient calls and complete referrals and scheduling on its own, complete each section of setup in order.
products:
  - Health
release: "264"
---
# Set Up Agentforce Voice for Referrals and Appointment Management

To help a conversational AI voice agent answer inbound patient calls and complete referrals and scheduling on its own, complete each section of setup in order.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d201649e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d201649e68 ">To set up Agentforce Voice for Referrals and Appointment Management:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d201649e68 ">Health Cloud Foundation</td>

          </tr>
        </tbody>
      </table>

Complete these setups first.

- [Intelligent Appointment Management](https://help.salesforce.com/s/articleView?id=ind.meet_the_appointment_management_setup_requirements.htm&language=en_US)
- [Waitlist Management](https://help.salesforce.com/s/articleView?id=ind.hc_admin_waitlist_management_enable_waitlist_management.htm&language=en_US)
- [Referral Management](https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_basic_clinical_service_request_setup.htm&language=en_US). The last step of the Referral Management guided setup links to the setup page for voice scheduling.

1. In Setup, find and select **Intelligent Appointment Management Settings**.
2. Select **Voice Scheduling**.
3. Complete the listed steps.
    
    The guided setup links back to this page for additional details to help you complete certain steps.

- **[Set Up the Einstein User for the Patient Booking Agent](https://help.salesforce.com/s/articleView?id=ind.hc_admin_agentforce_cc_voice_einstein_user.htm&release=264.0.0&type=5)**  
    To run the Patient Booking agent in your org, set up a dedicated Einstein-type user. Create the user and assign the Voice, Health, and Agentforce permission sets that the agent's subagents use to act on your org's records.
- **[Review Flows for the Patient Booking Agent](https://help.salesforce.com/s/articleView?id=ind.hc_admin_agentforce_cc_voice_flows.htm&release=264.0.0&type=5)**  
    To have the Patient Booking agent complete referrals and scheduling calls, review the prebuilt flows the agent template uses and verify that each flow is active.
- **[Set Up the Patient Booking Agent](https://help.salesforce.com/s/articleView?id=ind.hc_admin_agentforce_cc_voice_patient_booking_agent.htm&release=264.0.0&type=5)**  
    To use the prebuilt Patient Booking Agent template with Agentforce Voice, activate the template in Agentforce Studio and verify its subagents and API connections.
- **[Assign Agentforce Voice User Permissions](https://help.salesforce.com/s/articleView?id=ind.hc_admin_agentforce_cc_voice_permissions.htm&release=264.0.0&type=5)**  
    To let your reps take over calls that Agentforce Voice escalates, assign the required permission sets to each rep who handles voice calls.