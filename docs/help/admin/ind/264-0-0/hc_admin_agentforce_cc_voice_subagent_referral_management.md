---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bd2e9aa5b4d156937eb8de9fa09bbe5fee84d76ace8f8cdd638c139f253b652c
title: "Subagent: Referral Management"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_agentforce_cc_voice_subagent_referral_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_agentforce_cc_voice_subagent_referral_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b4f3aa394d29e1913c83eef0aac200f9c7976b6aecc2207373b6b75accc036fb
description: Retrieves active referrals for existing patients and captures scheduling details. If no active referrals are found, switches the workflow to general visit selection.
products:
  - Health
release: "264"
---
# Subagent: Referral Management

Retrieves active referrals for existing patients and captures scheduling details. If no active referrals are found, switches the workflow to general visit selection.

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

            <td class="slds-cell-wrap" style="vertical-align:top;">ReferralManagement</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Included Agent Actions</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_hc_get_patient_referrals.htm&amp;language=en_US" target="_blank">Get Patient Referrals</a></p>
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

- "I have a referral and I'd like to book an appointment."
- "What referrals do I have?"
- "Schedule my visit for the cardiology referral my doctor sent."