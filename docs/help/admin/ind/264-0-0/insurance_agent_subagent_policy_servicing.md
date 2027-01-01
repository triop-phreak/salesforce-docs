---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b63995b411a360f385d46a09dea5f76019b5fbaf7c3c3c6455513bc2ed9aae70
title: "Subagent: Policy Servicing"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_agent_subagent_policy_servicing.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_agent_subagent_policy_servicing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c63379da5495df019f9b7a7e12486134c3e7f0da0c7849f5cecc64d592ca4487
description: The Policy Servicing subagent helps customer service representatives generate a proof of insurance document. It fetches the policyholder's policies, assets, and participants, and generates a proof of insurance document that's attached to the selected policy record.
products:
  - Financial Services
release: "264"
---
# Subagent: Policy Servicing

The Policy Servicing subagent helps customer service representatives generate a proof of insurance document. It fetches the policyholder's policies, assets, and participants, and generates a proof of insurance document that's attached to the selected policy record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <span>Financial Services Cloud</span> and Agentforce for Financial Services add-on, or included in Agentforce 1 Financial Services Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d257048e73">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d257048e73 ">To configure and use the Policy Servicing subagent:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d257048e73 ">
            <p>FSC Insurance</p>
            <p>AND</p>
            <p style="margin-bottom:0;">Access to Insurance Service Assistance</p>
          </td>

        </tr>
      </tbody>
    </table>

## Subagent Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">API Name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">PolicyServicing</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Included Agent Actions</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Fetch Policies</p>
              <p>Fetch Asset</p>
              <p>Fetch Participant</p>
              <p>Generate Proof of Insurance</p>
              <p style="margin-bottom:0;">Identify Record by Name</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">See <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_agent_setup.htm&amp;language=en_US" target="_blank">Set Up Agentforce for Financial Services: Insurance Service
                Assistance</a>.</td>

          </tr>
        </tbody>
      </table>

## Examples of Utterances That Trigger This Subagent

- "Generate proof of insurance for account John Doe."
- "Please create proof of insurance for account John Doe."