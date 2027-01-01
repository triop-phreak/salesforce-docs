---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7ad56400671847d5bd25d585c3c088a195c0ecc028d3a4b2f0003c16cfc17918
title: IT Service | Check External Credential Authorization
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_ref_it_srvcs_check_external_credential_authorization.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_check_external_credential_authorization.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: feb799d9783fb4735a30d036f2500f490d9cd44d734fe9ed3788d2f8fe226267
description: Checks whether a user is authorized for an external system and returns a sign-in URL when needed. Coexist with ServiceNow uses this action to check the user's ServiceNow authorization.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# IT Service | Check External Credential Authorization

Checks whether a user is authorized for an external system and returns a sign-in URL when needed. Coexist with ServiceNow uses this action to check the user's ServiceNow authorization.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d41442e67">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d41442e67 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;type=5&amp;language=en_US" target="_blank">Common User Access for Standard Agent Actions</a>.</td>

        </tr>
      </tbody>
    </table>

## Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">CheckCredentialAuthorization</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Flow</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action</td><td class="slds-cell-wrap" style="vertical-align:top;">Check External Credential Authorization (CheckExternalCredentialAuthorization)</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td></tr></tbody></table>

## Guidelines and Considerations

- The action returns an authorization status of `Authorized` or `Unauthorized`. It returns a sign-in URL when the user isn't authorized and an error message if the check can't complete. The sign-in URL is empty when the user is already authorized.
- The authorization check doesn't sign the user in or grant access to the external system. The user completes sign-in through the returned URL.
- The optional **Experience Cloud Site URL** input routes the sign-in link through the specified site. Without a site URL, the action returns the default sign-in URL.