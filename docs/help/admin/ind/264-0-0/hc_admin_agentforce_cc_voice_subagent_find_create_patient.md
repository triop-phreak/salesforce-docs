---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 10870a19af9a54ca73ac3225b89342d1ad68d8c4c391c9afd8ff8cdcc9f977d0
title: "Subagent: Find and Create Patient"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_agentforce_cc_voice_subagent_find_create_patient.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_agentforce_cc_voice_subagent_find_create_patient.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 14808ce5f31b804c3faba8e3b6dc521f3daa1157a25d3bbc55db6e414ad4d2a4
description: Collects patient details (first name, last name, date of birth, and phone) to find a matching patient account or create a new one for booking, without performing identity verification.
products:
  - Health
release: "264"
---
# Subagent: Find and Create Patient

Collects patient details (first name, last name, date of birth, and phone) to find a matching patient account or create a new one for booking, without performing identity verification.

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

            <td class="slds-cell-wrap" style="vertical-align:top;">FindAndCreatePatient</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Included Agent Actions</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_hc_create_new_patient.htm&amp;language=en_US" target="_blank">Create New Patient</a></p>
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

- "I'm a new patient and I'd like to schedule my first visit."