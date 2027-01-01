---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0e4df6dd5188de981447a6ac386e7912fbf90c6337689acc53e5967bedc262be
title: Assign Permission Sets for Warranty Lifecycle Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_warranties_permission_sets.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_warranties_permission_sets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 810e562b726945fa0e4f083491a9272d41988a15a542a94d9fb73d75a7d1fab5
description: Assign the appropriate permission sets to users to give them access to objects, fields, and features for Warranty Lifecycle Management.
products:
  - Manufacturing
release: "264"
---
# Assign Permission Sets for Warranty Lifecycle Management

Assign the appropriate permission sets to users to give them access to objects, fields, and features for Warranty Lifecycle Management.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d50036e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d50036e66 ">To assign permission sets</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d50036e66 ">Manage Users</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
2. Select a user and in the Permission Set Assignments section, click **Edit Assignments**.
3. Select the required permission sets from the Available Permission Sets list, and move them to the Enabled Permission Sets list.
4. Click **Save**.

Ensure you specify the appropriate tab settings to give users access to tabs for the Warranty Lifecycle Management objects. You can specify tab settings in users’ profiles. Or, you can clone the standard permission sets, specify the appropriate tab settings, and assign the cloned permission sets to users.

#### See Also

- [Permission Set Licenses for Internal Users in Manufacturing Cloud](https://help.salesforce.com/s/articleView?id=ind.mfg_permission_set_licenses.htm&release=264.0.0&type=5 "Grant internal users access to the objects, workflows, and settings that are required to use the Manufacturing Cloud features. Admins must assign the appropriate combination of permission set licenses to a user based on the user’s role. Permission set licenses give users access to the features that aren’t included in their user licenses.")
- [Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_overview.htm&type=5&language=en_US)
- [Tab Settings](https://help.salesforce.com/s/articleView?id=platform.permissions_tab_settings_ref.htm&type=5&language=en_US)