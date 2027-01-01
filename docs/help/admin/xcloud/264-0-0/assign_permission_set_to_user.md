---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cdd18af90a8c47cd2becab76e03f42542b87b7f5ccb674c1ace947d8e83bc76b
title: Assign Permission Set to Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/assign_permission_set_to_user.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.assign_permission_set_to_user.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c2909b31d5664321d6254f8669b1a5d3a4467c4aaec2cceda6f048a8a1379397
description: Give your admins access to Privacy Center features by assigning a permission set license and permission set to them. With this license, users can create retention and portability policies, manage Right to Be Forgotten requests, and view run logs and Privacy Center schedules. Privacy Center comes with 30 licenses.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Assign Permission Set to Users

Give your admins access to Privacy Center features by assigning a permission set license and permission set to them. With this license, users can create retention and portability policies, manage Right to Be Forgotten requests, and view run logs and Privacy Center schedules. Privacy Center comes with 30 licenses.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d10010e34">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10010e34 ">To assign permission set license:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10010e34 ">Modify All Data and Privacy Center</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10010e34 ">To assign permission set:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10010e34 ">Modify All Data and Privacy Center</td>
          </tr>
        </tbody>
      </table>

1. From **Setup**, in the Quick Find box, enter Users, and then select **Users**.
2. Click the user who you want to assign the permission set license to.
3. In the Permission Set License Assignments related list, select **Edit Assignments**.
4. Enable **Privacy Center User**, and click **Save**.
5. Click the user who you want to assign the permission set to.
6. In the Permission Set Assignments related list, select **Edit Assignments**, then add **Privacy Center**. If the user isn’t an admin, add **Manage Data Subject Access Policies** and **Execute Data Subject Access Policies**.
    
    ![Privacy Center under Enabled Permission Sets list](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-data_protection_and_privacy-264-0-0-production-enus/c4d0002c-0360-4ae7-9bcd-cb52133a029e/data_protection_and_privacy/images/permission_sets.png)
7. Save your changes.