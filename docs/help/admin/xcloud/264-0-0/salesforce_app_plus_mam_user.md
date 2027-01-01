---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fd3f5c363cb1e7750b26aef6e8c78e601d6f432d6c309801e2ba466f4053bf92
title: Enable Users for Security Enforcement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/salesforce_app_plus_mam_user.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.salesforce_app_plus_mam_user.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e38227852a2fe428225b6119d082827b750f57b89ac432582c7b8d9bfa7fa0f0
description: You can assign permission set or assign a custom profile to enable user permissions.
products:
  - Mobile App
  - Cross Cloud
release: "264"
---
# Enable Users for Security Enforcement

You can assign permission set or assign a custom profile to enable user permissions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Enhanced Mobile Security available in: Lightning Experience</td></tr></tbody><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Enhanced Mobile Security available in: Production Orgs and Sandbox</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d560e40">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d560e40 ">To create and modify Enhanced Mobile App Security settings:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d560e40 ">
              <p>Manage Enhanced Mobile App Security</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Modify Metadata</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d560e40 ">To create permission sets:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d560e40 ">Manage Profiles and Permission Sets</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d560e40 ">To assign permission sets:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d560e40 ">Assign Permission Sets</td>
          </tr>
        </tbody>
      </table>

Assign Custom Profile

1. From Setup, enter Profiles in the Quick Find box, then select Profiles.
2. Find the Standard User profile and click **Clone**.
3. Set the Profile Name MobileSecurity.
4. On the MobileSecurity detail page, click **Edit**.
5. Check the **Enforce Enhanced Mobile App Security** and **New Salesforce Mobile App** boxes.
6. Click **Save**.

## Assign a Permission Set

1. From Setup, enter Permission in the Quick Find box, then select **Permission Sets**.
2. To create a permission set, click **New**.
3. Set the **Label** and **API Name** fields to Mobile\_Security.
    
    ![Permission Set](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_app_plus-264-0-0-production-enus/56a60db7-3887-475b-9234-c615bc2555e6/salesforce_app_plus/images/mobile_security_perm_set.png)
4. Set the License to **Salesforce**.
5. Click **Save**.
6. Scroll down to System and click **System Permissions**.
7. Click **Edit**.
8. Check the **Enforce Enhanced Mobile App Security** checkbox.
9. Click **Save**.
10. Go back to the Mobile Security Permission Set Overview page and click **Assigned Connected Apps**.
11. Assign the Android and iOS connected apps to the permission set.
12. Go back to the Mobile Security Permission Set Overview page and click **Manage Assignments**.
13. Click **Add Assignments**.
14. Select the users you want to have this permission set and click **Assign**.