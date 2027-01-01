---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c38a1a67ef4cb32ae02c02e6b2f8c530465b8979ed4011351f41ddb03c5729ec
title: "Education Cloud | EDU Cloud: Send Email Verification"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_ref_ec_send_email_verification.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_ref_ec_send_email_verification.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: be619d6aaf35a10f976239fc22ff5cfe8505a0485416e82baf90cd1648df2f50
description: Sends a code to the user's email address to verify their identity.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Education Cloud | EDU Cloud: Send Email Verification

Sends a code to the user's email address to verify their identity.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Agentforce for Education add-on or included in Agentforce 1 Education Edition. Requires each user to have the Agentforce for Education add-on to access the action.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d94061e70">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d94061e73">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d94061e70 ">To use Education Cloud:</td>

          <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d94061e73 ">
            <p>Education Cloud Full Access</p>
            <p>OR</p>
            <p>Education Cloud - Limited
              Access</p>
            <p>OR</p>
            <p>Education Cloud for Experience Cloud
              User</p>
            <p>OR</p>
            <p style="margin-bottom:0;">Education Cloud - Guest Access</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d94061e70 ">To use Agentforce:</td>

          <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d94061e73 ">Agentforce for Education Cloud</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d94061e70 d94061e73 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;type=5&amp;language=en_US" target="_blank">Common User Access for Standard Agent
              Actions</a>.</td>

        </tr>
      </tbody>
    </table>

## Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">SendEmailVerification</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Flow</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td></tr></tbody></table>

## Guidelines and Considerations

If the agent doesn't receive the verification code, confirm that the email address is correct and try the process again. The one-time passcode (OTP) remains valid for 5 minutes. Initiate a new request after 5 minutes have passed.