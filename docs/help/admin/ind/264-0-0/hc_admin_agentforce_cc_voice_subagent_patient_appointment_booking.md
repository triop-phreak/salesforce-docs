---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5c1736deb3023c01f704b84dd641089b918ccba3848063ee2741981e743f914c
title: "Subagent: Patient Appointment Booking"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_agentforce_cc_voice_subagent_patient_appointment_booking.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_agentforce_cc_voice_subagent_patient_appointment_booking.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f73877a009d2010fe0617a9e1a827795ce520acecfca88299a5d1a306c91080b
description: Manages patient scheduling eligibility, engagement channels, available slot lookup, and appointment booking.
products:
  - Health
release: "264"
---
# Subagent: Patient Appointment Booking

Manages patient scheduling eligibility, engagement channels, available slot lookup, and appointment booking.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud</td></tr></tbody></table>

## Subagent Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">API Name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">PatientAppointmentBooking</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Included Agent Actions</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_hc_get_active_appointment_reasons.htm&amp;language=en_US" target="_blank">Get Active Appointment Reasons</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_hc_get_work_type_id.htm&amp;language=en_US" target="_blank">Get Work Type ID</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_hc_verify_patient_scheduling_eligibility.htm&amp;language=en_US" target="_blank">Verify Patient Scheduling Eligibility</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_hc_get_channels_for_work_type_id.htm&amp;language=en_US" target="_blank">Get Channels For Work Type Id</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_hc_get_appointment_slots.htm&amp;language=en_US" target="_blank">Get Appointment Slots</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_hc_book_appointment.htm&amp;language=en_US" target="_blank">Book Appointment</a></p>
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_hc_add_patient_to_waitlist.htm&amp;language=en_US" target="_blank">Add Patient to Waitlist</a></p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td>

            <td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.hc_admin_agentforce_cc_voice_setup.htm&amp;release=264.0.0&amp;type=5" title="To help a conversational AI voice agent answer inbound patient calls and complete referrals and scheduling on its own, complete each section of setup in order.">Set Up Agentforce
                Voice for Referrals and Appointment Management</a></td>

          </tr>
        </tbody>
      </table>

## Examples of Utterances That Trigger This Subagent

- "I'd like to book an appointment for next Tuesday afternoon."
- "What times are available for a physical this week?"