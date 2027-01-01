---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7b9943c881305a980621df9f5dd50154dbe6fbf67b97467223cfa838cdce2865
title: Customize the Field Service Mobile App by User Profile
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/mfs_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.mfs_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 47fb2149587a587df19f940abdeb507e68e16c6ae8ed5e14dda8fc041493defd
description: Assign unique configurations of mobile app settings to different user profiles to accommodate the needs of contractors, supervisors, and other app users.
products:
  - Field Service
release: "264"
---
# Customize the Field Service Mobile App by User Profile

Assign unique configurations of mobile app settings to different user profiles to accommodate the needs of contractors, supervisors, and other app users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">To access the Field Service mobile app, users need the Field Service Mobile user license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d136842e78">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d136842e78 ">To configure Field Service Mobile Settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d136842e78 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

For example, you can create a different branding experience for contractors, or assign particular geolocation settings or app extensions to mobile workers versus supervisors. Alternatively, you can use the same settings configuration for all users.

1. From Setup, enter Field Service Mobile Settings in the Quick Find box, then select **Field Service Mobile Settings**
2. Your org comes with one settings configuration named Field Service Mobile Settings, which is assigned to all user profiles by default.
    1. To edit that configuration, click **Edit**.
    2. To create a new configuration of mobile settings that can be assigned to different user profiles, click **New**.
3. Update the label if desired.
    
    For example, you might want two settings configurations named Supervisor Settings and Technician Settings, respectively.
4. Update the settings as needed.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)
    
    Note To give app users edit access to their field service records, select **Enable Full Edit on Records**. If you want to restrict editing from the mobile app, don’t select this option.
5. Click **Save**.
6. Click **Mobile Settings Assignment**, then click **Edit Assignment** to assign your settings configurations to user profiles.

#### See Also

- [Brand the Field Service Mobile App](https://help.salesforce.com/s/articleView?id=service.mfs_branding.htm&release=264.0.0&type=5 "Give the Field Service mobile app your company’s look and feel by customizing the colors used in the user interface. Apply your company colors or optimize the color scheme to compensate for the relative brightness of your mobile workforce’s work environments.")
- [Track Service Resource Geolocation with the Field Service Mobile App](https://help.salesforce.com/s/articleView?id=service.mfs_resource_tracking.htm&release=264.0.0&type=5 "Use geolocation to manage your mobile workforce. You can exclude certain users from geolocation tracking.")
- [Set Up Custom Actions in the Field Service Mobile App](https://help.salesforce.com/s/articleView?id=service.mfs_actions.htm&release=264.0.0&type=5 "Configure quick actions, global actions, flows, and app extensions to help your team work more efficiently from the field. Actions are displayed in a predefined order in the action launcher on record pages in the app.")