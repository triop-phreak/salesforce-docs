---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 140768b305270cc777641fd714abb8bc7d2616b5cf5c77a6fab713b913766183
title: Assign Permissions to the Self-Scheduling Guest User Profile for Experience Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_appointment_management_self_scheduling_guest_profile_site.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_appointment_management_self_scheduling_guest_profile_site.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7f4df5d8fab4a8533aaa4d2b51e5ea2d2d12194047dc1182e525352da3e7fa38
description: In the guest user profile for your Experience Cloud site, set up the user and object permissions required to schedule appointments.
products:
  - Health
release: "264"
---
# Assign Permissions to the Self-Scheduling Guest User Profile for Experience Cloud

In the guest user profile for your Experience Cloud site, set up the user and object permissions required to schedule appointments.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d74983e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d74983e66 ">To assign a permission set:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d74983e66 ">
              <p>Assign Permission Sets </p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d74983e66 ">To create an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d74983e66 ">
              <p>Create and Set Up Experiences </p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and
                Configuration</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Digital Experiences, and then select **All Sites**.
2. On the All Sites page, click **Builder** next to the site to configure guest access for.
3. In Experience Builder, click the Settings icon to open the general settings.
4. From the Page Properties menu at the top of the page , go to the Page Settings and then select **Public** for the Page Access property.
    
    Repeat this step for each page you want guest users to access.
5. Under Public Access, select **Guest users can see and interact with the site without logging in**.
6. Under Guest User Profile, click the guest user profile link.
7. On the user profile page, click **View Users**, and then select the name of the guest user.
8. Give the guest user the permissions required to schedule appointments. See [Grant Digital Experience Guest Users Omnistudio Access](https://help.salesforce.com/s/articleView?id=xcloud.os_grant_digital_experience_guest_users_omnistudio_access_7519.htm&type=5&language=en_US).
9. Add read access for the Business License, Care Provider Searchable Field, and Code Set Bundle objects.
10. From Experience Workspaces, in Administration | Preferences, make sure that **Let guest users view asset files, library files, and CMS content available to the site** is selected. To enable access to CMS collections, select **Allow guest users to access public APIs**.