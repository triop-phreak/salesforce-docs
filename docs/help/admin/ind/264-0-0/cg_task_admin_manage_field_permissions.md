---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5f7334b6858f384e114b757aa3a248b5578f15e9ecdf8a6e1bb979be13cb2387
title: Manage Account Sharing Add-On Field Permissions (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_admin_manage_field_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_manage_field_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c976e364ed83156445067968ed9370bee85cbc1cd6127f0e9fc802c9b0fb79b9
description: Update the field permissions on the Accounts object.
products:
  - Consumer Goods
release: "264"
---
# Manage Account Sharing Add-On Field Permissions (Enhanced Model)

Update the field permissions on the Accounts object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d55330e48">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d55330e48 ">To manage field permissions:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d55330e48 ">
              <p>CGCloud Business Admin</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">CGCloud Retail Business Admin</p>
            </td>
          </tr>
        </tbody>
      </table>

Ensure that the account sharing add-on, CGCloudAddOns, is installed.

For the Admin user, on the Account object, manually select the **Read** and **Edit** access in the field permissions for the **Sharing Criterion** field.

#### See Also

- [Set Field Permissions in Permission Sets and Profiles](https://help.salesforce.com/s/articleView?id=platform.users_profiles_fls.htm&type=5&language=en_US)