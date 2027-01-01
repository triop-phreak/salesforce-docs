---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2c8b735f5f6a5dc56c9cf239173fd21aeba9600d310587ffe7439a87f8251b8c
title: Enable Users for Security Enforcement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/mobile_security_mam_user.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.mobile_security_mam_user.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f05ca4675777e7ebcd722481cb7d9f47bfc2fad26551ec03fdb066f5b255be15
description: You can assign permission set or assign a custom profile to enable user permissions.
products:
  - Security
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d1594e55">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1594e55 ">To create and modify Enhanced Mobile App Security settings:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1594e55 ">
              <p>Manage Enhanced Mobile App Security</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Modify Metadata</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1594e55 ">To create permission sets:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1594e55 ">Manage Profiles and Permission Sets</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1594e55 ">To assign permission sets:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1594e55 ">Assign Permission Sets</td>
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

Assign Permission Set

- From Setup, enter Permission in the Quick Find box, then select **Permission Sets**.
- To create a permission set, click **New**.
- Set the fields:
    
    - Label: Mobile\_Security
    - API Label: Mobile\_Security
    
    ![Permission Set](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-mobile_security-264-0-0-production-enus/e6b1fb53-b546-4e0d-ad44-6b72e3053f83/mobile_security/images/mobile_security_perm_set.png)
- Set the License to **Salesforce**.
- Click **Save**.
- Scroll down to System and click **System Permissions**.
- Click **Edit**.
- Check the **Enforce Enhanced Mobile App Security** checkbox.
- Click **Save**.
- Go back to the Mobile Security Permission Set Overview page and click **Assigned Connected Apps**.
- Assign the Android and iOS connected apps to the permission set.
- Go back to the Mobile Security Permission Set Overview page and click **Manage Assignments**.
- Click **Add Assignments**.
- Select the users you want to have this permission set and click **Assign**.