---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 37c932304fce63b346e50be26096a368ee5f55946e4704621d41debe66162911
title: Refresh the Financial Assistance Program Decision Tables
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_financial_assistance_program_update_decision_tables.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_financial_assistance_program_update_decision_tables.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 989b6d38420e3d40273d0eca24d112b6e447ce3a0e29d0b3833e542c70a3012e
description: Refresh the decision tables to include the changes that you made to the Program and Program Recommendation Rules objects. You must refresh the decision tables each time after you update these objects.
products:
  - Life Sciences
release: "264"
---
# Refresh the Financial Assistance Program Decision Tables

Refresh the decision tables to include the changes that you made to the Program and Program Recommendation Rules objects. You must refresh the decision tables each time after you update these objects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d174836e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d174836e66 ">To refresh decision tables:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d174836e66 ">
              <p>Manage Financial Assistance Program permission set</p>
              <p>AND</p>
              <p>Rule Engine Designer permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Rule Engine Runtime permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Decision Tables.
2. Select the Financial Assistance Program Eligibility Decision Table.
3. Click **Refresh**.
4. Repeat the steps for Financial Assistance Program Recommendation Decision Table.

#### See Also

- [_Salesforce Help_: Decision Tables for Business Rules Engine](https://help.salesforce.com/s/articleView?id=ind.decision_tables.htm&type=5&language=en_US)