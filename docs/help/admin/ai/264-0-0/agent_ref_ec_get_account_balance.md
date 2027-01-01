---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d19bb38097e0920128cf46a6d5fc6249e88dba3d385ebd2f30080c3f02e53f08
title: Education Cloud | Get Account Balance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_ref_ec_get_account_balance.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_ref_ec_get_account_balance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e1bde70ac39f875550e473ebef506510dfac8be5b8966320e1a07fc01fc2fae0
description: Retrieves information about the total fee balance for a student using the date and optional fee type provided as inputs. The action uses the date to determine which academic term to retrieve fees for.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Education Cloud | Get Account Balance

Retrieves information about the total fee balance for a student using the date and optional fee type provided as inputs. The action uses the date to determine which academic term to retrieve fees for.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Agentforce for Education add-on or included in Agentforce 1 Education Edition. Requires each user to have the Agentforce for Education add-on to access the action.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d137693e70">Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d137693e70 ">To use Education Cloud:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d137693e70 ">
            <p>Education Cloud Full Access</p>
            <p>OR</p>
            <p>Education Cloud - Limited
              Access</p>
            <p>OR</p>
            <p>Education Cloud for Experience Cloud User</p>
            <p>OR</p>
            <p style="margin-bottom:0;">Education
              Cloud - Guest Access</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d137693e70 ">To use Agentforce:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d137693e70 ">
            <p>Agentforce Foundations</p>
            <p>OR</p>
            <p style="margin-bottom:0;">Einstein for Education Cloud</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d137693e70 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;type=5&amp;language=en_US" target="_blank">Common User Access for Standard Agent Actions</a>.</td>

        </tr>
      </tbody>
    </table>

## Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">GetAccountBalance</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Flow</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td></tr></tbody></table>