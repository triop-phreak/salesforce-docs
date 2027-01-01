---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e84f3635c0acd02b6ca0fbe9afd582f5eb4379a83df6546a4fc8ab84bad37f2c
title: Give Guest Users Site Access for Real-Time Location
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/mfs_appointment_assistant_guest_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.mfs_appointment_assistant_guest_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 19482092eb90c7225f971402501560020d9f48ba3f21fe30407d0e954e176ef9
description: Guest users can view your Experience Builder site without logging in. All guest visitors to a public site share the same guest user record (one per site) and have the same access level.
products:
  - Field Service
release: "264"
---
# Give Guest Users Site Access for Real-Time Location

Guest users can view your Experience Builder site without logging in. All guest visitors to a public site share the same guest user record (one per site) and have the same access level.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service Appointment Assistant managed package and permission set license are required.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d71277e78">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d71277e78 ">To create, customize, or publish a site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d71277e78 ">Create and Set Up Experience Sites AND View Setup and Configuration</td>

          </tr>
        </tbody>
      </table>

1. In Experience Builder, click **Settings** ![Settings icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/mfs_aa_9_settings_button.png).
2. In Guest User Profile, click **<Your Site Name> Profile**.
    
    ![The General Settings page is open.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/mfs_aa_10_guest_user_profile.png)
3. From Profiles, click **View Users** and click the user’s name.
4. From Permission Set Assignments, click **Edit Assignments**.
5. Add **Appointment Assistant Guest Permissions**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note For guest users, be sure to enable public access.

![The General Settings page is opened.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/mfs_aa_11_public_access.png)