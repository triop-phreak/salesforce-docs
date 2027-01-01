---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a3fe5198671a0baf216d6e15399fe57c08da53c8d3f6a8d94ae421ab09c913e3
title: "Subagent: Customer Verification by OTP"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_claims_svc_cust_asst_subagent_customer_verification.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_claims_svc_cust_asst_subagent_customer_verification.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2c3fb3e81ac698e4a608abcc007874539a4ec87271d08e564b37c08c6be639c1
description: Uses a one-time email verification code to confirm the policyholder's identity before the agent shares any policy or claim details.
products:
  - Financial Services
release: "264"
---
# Subagent: Customer Verification by OTP

Uses a one-time email verification code to confirm the policyholder's identity before the agent shares any policy or claim details.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <span>Financial Services Cloud</span> and Agentforce for Financial Services add-on, or included in Agentforce 1 Financial Services Edition.</td></tr></tbody></table>

## Subagent Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:66.66666666666666%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">API Name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;"><code>CustomerVerificationByOTP</code></td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Included Agent Actions</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_send_email_verification_code.htm&amp;type=5&amp;language=en_US" target="_blank">Send Email with Verification Code</a></p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td>

            <td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.insurance_claims_svc_cust_asst_setup.htm&amp;release=264.0.0&amp;type=5" title="Use the Claims Service Customer Assistance template to create an agent that files a claim for a policyholder.">Set Up Claims Service Customer Assistance Agent</a></td>

          </tr>
        </tbody>
      </table>