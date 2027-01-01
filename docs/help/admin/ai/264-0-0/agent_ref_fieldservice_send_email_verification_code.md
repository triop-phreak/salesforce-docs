---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dd07d8f5a8efe175a89888a0167ce439809bfdbb5f6b1d9beca064c9ece6aab6
title: Field Service | Send Email with Verification Code for Field Service
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_ref_fieldservice_send_email_verification_code.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_ref_fieldservice_send_email_verification_code.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 296e0bb3f9ebdf8d99e05e54932ae4358bdc31eb0049a4fc5d4e17249594a4ed
description: Sends a generated verification code to the existing user’s email address. If guest users are enabled, they also receive this verification email.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Field Service | Send Email with Verification Code for Field Service

Sends a generated verification code to the existing user’s email address. If guest users are enabled, they also receive this verification email.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Field Service and Foundations. Also available with <strong>Einstein 1 Field Service</strong> Edition or <strong>Agentforce 1 Field Service</strong> Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d235757e77">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d235757e80">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d235757e77 d235757e80 ">See <a href="https://help.salesforce.com/s/articleView?id=service.fs_agentforce_autonomous_scheduling_perms_studio.htm&amp;type=5&amp;language=en_US" target="_blank">Assign ‌Permissions for Autonomous Scheduling in the
              New Agentforce Builder</a>.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d235757e77 d235757e80 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;type=5&amp;language=en_US" target="_blank">Common User Access for Standard Agent
              Actions</a>.</td>

        </tr>
      </tbody>
    </table>

## Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">SendEmailVerificationCodeForFieldService</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Flow</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action</td><td class="slds-cell-wrap" style="vertical-align:top;">FldSvcAiAgents__SendVerificationCode</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.fs_agentforce_autonomous_scheduling_setup_parent_studio.htm&amp;type=5&amp;language=en_US" target="_blank">Set Up Autonomous Scheduling in the New Agentforce Builder</a></td></tr></tbody></table>

## Guidelines and Considerations

See [Considerations for Autonomous Scheduling for Field Service in the New Agentforce Builder](https://help.salesforce.com/s/articleView?id=service.fs_agentforce_autonomous_scheduling_considerations_studio.htm&type=5&language=en_US).

#### See Also

- [_Salesforce Help:_ Autonomous Scheduling for Field Service](https://help.salesforce.com/s/articleView?id=service.fs_einstein_agentforce_scheduling_parent.htm&language=en_US)