---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0008d95871e637ccbc0032fea34abca3c283eb9f3603f13737923ddf377b77e2
title: "Subagent: Eligibility and Benefit Verification for Providers"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_contact_center_agent_topic_eligibility_and_benefit_verf.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_contact_center_agent_topic_eligibility_and_benefit_verf.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9fde33d5404e25e99506c84a53e07f7de3d2dc2f9c4d51ec555564b81ad283c2
description: Verifies a patient's eligibility and benefits for healthcare providers.
products:
  - Health
release: "264"
---
# Subagent: Eligibility and Benefit Verification for Providers

Verifies a patient's eligibility and benefits for healthcare providers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Agentforce for Health Cloud Add-on license</td></tr></tbody></table>

## Subagent Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">API Name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">PatientDataManagement</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Included Agent Actions</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_hc_get_patient_member_plans.htm&amp;type=5&amp;language=en_US" target="_blank">Get Patient Member Plans</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_hc_get_patient_member_plans.htm&amp;type=5#:~:text=Health%20%7C%20Get%20Input%20for%20Eligibility%20and%20Benefit%20Verification&amp;language=en_US" target="_blank">Get Input for Eligibility and Benefit
                  Verification</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_hc_generate_fhir_payload_ebv.htm&amp;language=en_US&amp;type=5" target="_blank">Generate FHIR Payload for Eligibility and Benefit
                  Verification*</a></p>
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_hc_get_patient_member_plans.htm&amp;type=5#:~:text=Health%20%7C%20Send%20Eligibility%20and%20Benefit%20Verification%20Request&amp;language=en_US" target="_blank">Send Eligibility and Benefit Verification
                  Request</a></p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td>

            <td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.hc_admin_cs_agentforce_for_contact_center.htm&amp;type=5&amp;language=en_US" target="_blank">Set Up Agentforce for Provider Contact Center</a></td>

          </tr>
        </tbody>
      </table>

_\*This action executes one or more prompt templates._

## Examples of Utterances That Trigger This Subagent

- "Get the benefits for Theodore Mychart, born on 1948-07-07."