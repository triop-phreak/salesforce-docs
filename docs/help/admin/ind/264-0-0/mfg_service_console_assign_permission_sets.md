---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d434a5b8c32d3b718257cc08e9c7390930c38c5fa92cf8f2a8db5ec0dbeef49d
title: Assign Permission Sets for Service Console for Manufacturing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_service_console_assign_permission_sets.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_service_console_assign_permission_sets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e4f5a7e61150c2781e6da97a9f7dac6627d787bfe0860f8d98ed0fef08251432
description: Assign permission sets to admins and users based on their required level of access to the Service Console for Manufacturing features.
products:
  - Manufacturing
release: "264"
---
# Assign Permission Sets for Service Console for Manufacturing

Assign permission sets to admins and users based on their required level of access to the Service Console for Manufacturing features.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d97326e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d97326e72 ">To assign permissions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d97326e72 ">Assign Permission Sets AND View Setup and Configuration</td>

          </tr>
        </tbody>
      </table>

Manufacturing Cloud provides the following permission sets related to the Service Console for Manufacturing.

Permission Sets for Service Console for Manufacturing  
| PERMISSION SET | DESCRIPTION |
| --- | --- |
| Industry Service Excellence | Gives admins access to objects and features for Industry Service Excellence. |
| Service Console for Manufacturing | Gives users access to Service Console for Manufacturing. |

1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
2. Select a user and in the Permission Set Assignments section, click **Edit Assignments**.
3. Select the required permission sets from the Available Permission Sets list, and move them to the Enabled Permission Sets list.
4. Save your changes.

#### See Also

- [Permission Set Licenses for Internal Users in Manufacturing Cloud](https://help.salesforce.com/s/articleView?id=ind.mfg_permission_set_licenses.htm&release=264.0.0&type=5 "Grant internal users access to the objects, workflows, and settings that are required to use the Manufacturing Cloud features. Admins must assign the appropriate combination of permission set licenses to a user based on the user’s role. Permission set licenses give users access to the features that aren’t included in their user licenses.")