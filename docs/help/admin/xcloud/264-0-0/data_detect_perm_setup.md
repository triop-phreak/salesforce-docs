---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 90ddca47269a930e1b16bc684542fb873028f4e91d55a6c1d7c97614ca10ec91
title: Grant User Access to Data Detect
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/data_detect_perm_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.data_detect_perm_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d489c5420b754535cc69930b22e83fb7445ab57def386ebe902d4e0de030628c
description: Give users access to all policy actions, such as editing policies or viewing all records related to a Data Detect job session.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Grant User Access to Data Detect

Give users access to all policy actions, such as editing policies or viewing all records related to a Data Detect job session.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> editions with the Salesforce Shield or Data Detect Licenses.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d112639e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d112639e69 ">To assign permission sets</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d112639e69 ">Assign permission sets AND View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d112639e69 ">In system permissions</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d112639e69 ">Enable Manage user access to Data detect</td>

          </tr>
        </tbody>
      </table>

Grant access to Data Detect by configuring a permission set and assigning it to your users.

1. Create a new permission set, or edit an existing permission set.
2. In System Permission, enable **Manage user access to Data detect feature**. Remember to save your changes.
3. Assign the permission set to your users as needed.