---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 603a0f882a5ba36fe5cd4255d7515c1336d13c0ac0e5e010ff7583d551978ea5
title: Exclude Specific Mobile Workers From Location Tracking
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/mfs_resource_tracking_exclude.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.mfs_resource_tracking_exclude.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8bfb0c7ded9e6e423e515822e9393931bc861a06e313bbd92d3a9cfed2c6420d
description: Individual mobile users can turn off location tracking for the Field Service mobile app from their phone’s operating system settings. To exclude specific mobile workers from tracking, such as when not all members of your workforce are legally protected against geolocation tracking, take these steps.
products:
  - Field Service
release: "264"
---
# Exclude Specific Mobile Workers From Location Tracking

Individual mobile users can turn off location tracking for the Field Service mobile app from their phone’s operating system settings. To exclude specific mobile workers from tracking, such as when not all members of your workforce are legally protected against geolocation tracking, take these steps.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">To access the Field Service mobile app, users need the Field Service Mobile user license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d180341e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d180341e75 ">To configure resource tracking:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d180341e75 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d180341e75 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d180341e75 ">Assign Permission Sets</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**.
2. Create a permission set for users that you want to exclude from geolocation tracking.
3. Give the permission set a label and under License, select **Field Service Mobile**.
4. Save the permission set.
5. From the settings of your new permission set, click **System Permissions**.
6. Click **Edit** and select **Exclude Technician from Geolocation Tracking**.
7. Save your changes.
8. Click **Manage Assignments**, and then click **Add Assignment**.
9. Select the users that you want to exclude from geolocation tracking, and then click **Assign**.