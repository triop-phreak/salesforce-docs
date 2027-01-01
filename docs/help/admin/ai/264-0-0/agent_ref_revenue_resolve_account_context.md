---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 96c59951ed45aef3abea423ad22b356369d2ff25944ba892b8da5b7a79b69892
title: Revenue | Resolve Account Context
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_ref_revenue_resolve_account_context.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_ref_revenue_resolve_account_context.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1b1bd4febd0ee7bde9cfc361ef7e88e671bafa82f3184fe693fed0758b2ecc66
description: Resolves the authenticated user's account and active price book for downstream ordering actions.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Revenue | Resolve Account Context

Resolves the authenticated user's account and active price book for downstream ordering actions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud Advanced and Foundations.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d221788e67">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d221788e70">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d221788e67 d221788e70 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;type=5&amp;language=en_US" target="_blank">Common User Access for Standard Agent
              Actions</a>.</td>

        </tr>
      </tbody>
    </table>

## Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">API Name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">ResolveAccountContext</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Standard Action</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Reference Action</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Get Account Context</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">No</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=ind.rev_agent_setup.htm&amp;type=5&amp;language=en_US" target="_blank">Set Up Agentforce for Revenue Cloud</a></p>
            </td>

          </tr>
        </tbody>
      </table>

Input

- User ID - The authenticated portal user’s ID, used to resolve the account and pricebook context.
- Contact ID - The authenticated portal user’s contact ID, used as a fallback to resolve the account and pricebook context when no User ID is available.

Output

- Account ID - The resolved Account ID for the user.
- Price Book ID - The standard Price Book ID.
- Account Name - The account name for display.
- Contact ID - The resolved Contact ID for the user.
- Contact Name - The resolved contact name for display.
- User First Name - The authenticated user's first name.
- User Last Name - The authenticated user's last name.
- Error Message - The error message returned when account resolution fails.

## Guidelines and Considerations

- Only authenticated Experience Cloud users or one time password verified users can proceed, as the agent requires both the account and active price book to continue ordering.