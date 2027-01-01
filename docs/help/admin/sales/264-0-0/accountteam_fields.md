---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 32dede05f263f8b49e73190ab99547d0cb9b6d36dd2e90337cc0c88a22ed63a9
title: Account Team Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/accountteam_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.accountteam_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8c7a65649bf6c5b1fe3fdc9bb83615d3d74054db52b5d3e588d2bfb6845f1138
description: Account team member data is stored in standard fields. A user’s page layout determines which fields are visible, and a user’s access to the account determines which fields are editable.
products:
  - Sales Cloud
release: "264"
---
# Account Team Fields

Account team member data is stored in standard fields. A user’s page layout determines which fields are visible, and a user’s access to the account determines which fields are editable.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience and Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d20987e69">Field</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d20987e72">Description</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20987e69 ">Account Access</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20987e72 ">A team member’s level of access to an account. The access level can be Read/Write or
            Read Only, but it can’t be less than the default account sharing access.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20987e69 ">Case Access</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20987e72 ">A team member’s level of access to the cases associated with the account.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20987e69 ">Contact Access</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20987e72 ">
            <p>The level of access that a team member has to the contact on the account. The access
              level can be Read/Write or Read Only, but it can’t be less than the default contact sharing
              access.</p>
            <p style="margin-bottom:0;">The Contact Access field is unavailable when the organization-wide default for
              contacts is set to Controlled by Parent.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20987e69 ">Opportunity Access</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20987e72 ">The level of access that a team member has to the opportunities associated with the
            account.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20987e69 ">Team Member</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20987e72 ">A user listed as part of the team.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20987e69 ">Team Role</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20987e72 ">The role that a team member plays for the account, such as account manager.</td>

        </tr>
      </tbody>
    </table>