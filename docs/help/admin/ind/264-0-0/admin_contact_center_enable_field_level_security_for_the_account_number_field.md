---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 06a1fd920ef63517524f88c13d50fc0deefbdeab616d764d64be7e3ecf5d7cae
title: Verify Field-Level Security for the Account Number Field Is Enabled
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_contact_center_enable_field_level_security_for_the_account_number_field.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_contact_center_enable_field_level_security_for_the_account_number_field.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 89cce8ae6316684f50561a161ac0e4cff93dbd215c7c830275e4bdedcca00a72
description: Turn on field-level security for the Account Number field so that contact center agents can validate a caller’s identity using the member’s account number. If you cloned the standard user profile to create a profile for contact center agents, the field is visible by default.
products:
  - Health
release: "264"
---
# Verify Field-Level Security for the Account Number Field Is Enabled

Turn on field-level security for the Account Number field so that contact center agents can validate a caller’s identity using the member’s account number. If you cloned the standard user profile to create a profile for contact center agents, the field is visible by default.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d45692e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d45692e66 ">To use the Contact Center for Health Cloud </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d45692e66 ">Contact Center for Health Cloud permission set</td>

          </tr>
        </tbody>
      </table>

1. In Setup, go to Object Manager, select Account, and then select Fields & Relationships.
2. Click **Account Number**, and then click **Set Field-Level Security**.
3. Verify the field is visible for the Contact Center Agent profile. If it isn't, select **Visible**, and save your changes.