---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0bdecea36f5947030fabf2dbc7f59b19917af0cb8a024109cd984d9ecf3f0405
title: Assign Permission Sets for Life Sciences Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_assign_life_sciences_perm_sets_and_licenses.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_assign_life_sciences_perm_sets_and_licenses.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bb9744e2566f9a82604c10bb0276665b6302bc341d0112af629dcb0e8f8b9e40
description: To work in Life Sciences Cloud, users need the appropriate permission sets and permission set licenses. The Permission Sets page in Setup describes each permission set and shows the permission set license related to each permission set. Sort the License column to gain a clear picture of which permission sets match which permission set licenses.
products:
  - Life Sciences
release: "264"
---
# Assign Permission Sets for Life Sciences Cloud

To work in Life Sciences Cloud, users need the appropriate permission sets and permission set licenses. The Permission Sets page in Setup describes each permission set and shows the permission set license related to each permission set. Sort the License column to gain a clear picture of which permission sets match which permission set licenses.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d76078e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d76078e38 ">To assign permission set licenses or permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d76078e38 ">Manage Users</td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud for Life
                Sciences</p>
            </td>

          </tr>
        </tbody>
      </table>

Permission sets give users access to objects and fields, custom metadata, and other app and system settings. Permission set licenses grant users access to features that aren’t included in their user license. Users can be assigned any number of permission set licenses.

In Setup, you can assign permission set licenses and permission sets to users in a few ways. When you assign a permission set to a user, the permission set license is automatically assigned to the user.

- From the Company Information page, you can select a permission set license to view its details and assign it to multiple users.
- From the Permission Sets page, you can select a permission set to view its details and assign it to multiple users.
- From the Users page, you can select a user to view his or her details and assign multiple permission set licenses and permission sets to the user.

1. Familiarize yourself with your list of available licenses and permissions and know what each does.
    
    To see the available permission set licenses, go to **Company Information** in Setup. To see available permission sets, go to **Permission Sets** in Setup.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note The permission sets available to you depend in part on which features are included in your Salesforce contract.
2. Assign the appropriate permission sets to your users via the Permission Sets or Users pages.
    1. Make sure to add the Health Cloud Starter permission set for all users.
    2. Add additional permission sets depending on the features you want to make available to each user. For example, assign the Manage Pharmacy Benefits Verification permission set to give users access to the Pharmacy Benefits Verification program and its features.
    3. Save your changes.