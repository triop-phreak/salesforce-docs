---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6f7e4dff3b74123f1964849d5675864cfa761d0a60fab18e2c37179b67376f7a
title: Assign Permission Sets for Program Based Business
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pbb_assign_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pbb_assign_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1e124cabefbab3c4eccaa62e9532c0890f3977d5ec532311ea1263211a9d8c19
description: Assign permission sets to user profiles based on their required level of access.
products:
  - Manufacturing
release: "264"
---
# Assign Permission Sets for Program Based Business

Assign permission sets to user profiles based on their required level of access.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d60710e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d60710e69 ">To assign permissions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d60710e69 ">System Administrator</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_important.png)

Important Before you assign permission sets, ensure that Advanced Account Forecasting, Program Based Business, and Data Pipelines are enabled in your org.

1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
2. Select a user and in the Permission Set Assignments section, click **Edit Assignments**.
3. Move the required permission sets to the Enabled Permission Sets list.
    
     
    | Permission Set | Who Needs It |
    | --- | --- |
    | Manufacturing Advanced Account Forecast | Users who create and manage forecast sets for program, program variant, and component forecasts. |
    | Manufacturing Program Based Business | Users who create and manage program templates and manufacturing programs. |
    | Data Pipelines Base User | Users who create, customize, run, and monitor the data processing engine definitions. |
    
    ![Edit user permissions set assignments](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/238_pbb_user_permissions.png)
4. Save your work.

#### See Also

- [Permission Set Licenses for Internal Users in Manufacturing Cloud](https://help.salesforce.com/s/articleView?id=ind.mfg_permission_set_licenses.htm&release=264.0.0&type=5 "Grant internal users access to the objects, workflows, and settings that are required to use the Manufacturing Cloud features. Admins must assign the appropriate combination of permission set licenses to a user based on the user’s role. Permission set licenses give users access to the features that aren’t included in their user licenses.")