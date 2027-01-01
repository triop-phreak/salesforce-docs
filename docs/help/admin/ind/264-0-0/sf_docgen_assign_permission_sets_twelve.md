---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d3f6f7eea75d170424f9a78b8645a71abe8fba39b3e9a1d49d192dcb6306365e
title: Assign Document Generation Permission Set to your Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_docgen_assign_permission_sets_twelve.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_docgen_assign_permission_sets_twelve.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5d80cec4dc82c878577b5b1dfc5958a929eeece920e9c15e570e86d278d2daf7
description: Grant users the required access to design templates and generate documents with Salesforce Document Generation, enabling them to complete document-related tasks efficiently
products:
  - Salesforce Document Generation
release: "264"
---
# Assign Document Generation Permission Set to your Users

Grant users the required access to design templates and generate documents with Salesforce Document Generation, enabling them to complete document-related tasks efficiently

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d7256e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7256e73 ">To assign document generation permission set</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7256e73 ">CLM Admin User</td>

          </tr>
        </tbody>
      </table>

Prerequisites:

- Make sure the Server-Side Document Generation and Design Document Template settings are turned on.
- Understand the different DocGen permission sets available such as, DocGen Designer, DocGen User, DocGen Runtime Community User and their intended uses.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation_salesforce-264-0-0-production-enus/7e43c5a4-2853-432a-a8cf-df96d1011ebb/images/icon_note.png)

Note For Digital Experience (Community) users, create custom permission sets in addition to assigning the DocGen Runtime Community User permission set to grant specific access to Document Generation Processes objects and fields.

1. Assign document generation permission set to a single user.
    1. From Setup, enter Users in the Quick Find box and select **Users**.
    2. Click **Edit** next to the name of the user you want to grant permissions to.
        
        Verify their User License is set to Salesforce and a relevant Profile is assigned.
    3. Scroll down to the Permission Set Assignments related list and click **Edit Assignments**.
    4. In the Available Permission Set list, select the appropriate DocGen permission sets based on the user's role.
        
        For example, DocGen Designer for template creation, DocGen User for document generation.
    5. Click **Add** to move the selected permission sets to the Enabled Permission Set list.
    6. Save your changes to apply the permission set assignments to the user.
2. Alternatively, assign multiple users to a permission set.
    1. From Setup, enter Permission Sets in the Quick Find box and select **Permission Sets**.
    2. Click the label of the desired DocGen permission set.
    3. Click **Manage Assignments**.
    4. Click A**dd Assignments**.
    5. Select the checkboxes next to the users you want to assign the permission set to.
    6. Click **Assign**.
3. For users needing combined Omnistudio and DocGen permissions, use Permission Set Groups.
    1. From Setup, enter Users in the Quick Find box and select **Users**.
    2. Click **Edit** next to the name of the user you want to grant permissions to.
        
        Verify their User License is set to Salesforce and a relevant Profile is assigned.
    3. Scroll down to the Permission Set Group Assignments related list and click **Edit Assignments**.
    4. In the Available Permission Set Groups list, select the relevant group and click **Add**, then save your changes.

- Verify that users can now access the features associated with their assigned permission sets. For example, the DocGen Designer in the App Launcher for users with the DocGen Designer permission set.
- If users encounter issues, double-check their assigned permission sets and ensure all necessary permissions are included.