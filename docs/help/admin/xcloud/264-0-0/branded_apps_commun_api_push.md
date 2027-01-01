---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: adf41a80a92c8e5c65252ea8c6cdefb6acbc54eb9dcb91c7b3a5caac2b117399
title: Enable Full Content Push Notifications for Experience Cloud App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/branded_apps_commun_api_push.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_commun_api_push.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c1dc3efb99dff2c7cbce84a022abf9361943b8a9fc5e560add76b702a562cf58
description: Full content push notifications are alerts that appear on a mobile device when users have your app installed, but aren’t actively using it. These alerts can consist of text, icons, and sounds, depending on the device type.
products:
  - Experiences
  - Mobile App
  - Cross Cloud
release: "264"
---
# Enable Full Content Push Notifications for Experience Cloud App

Full content push notifications are alerts that appear on a mobile device when users have your app installed, but aren’t actively using it. These alerts can consist of text, icons, and sounds, depending on the device type.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Mobile Publisher available in: Lightning Experience</td></tr></tbody><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Mobile Publisher available in: production only (not sandbox)</td></tr></tbody><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d16154e60">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16154e60 ">To create and modify a Mobile Publisher project:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16154e60 ">Manage mySalesforce Apps</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16154e60 ">To create and modify a site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16154e60 ">Create and Set Up Experiences</td>

          </tr>
        </tbody>
      </table>

1. From Setup, enter Connected Apps in the Quick Find box, then select **Manage Connected Apps**.
2. Choose the Connected App you want to edit.
3. Select **Display full content push notifications** and click **Save**.

Ensure that you have the following check-boxes selected in Delivery Settings.

![Notification delivery setting](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/branded_apps_exp_cloud/images/branded_apps_notifications.png)

Mobile Publisher supports all custom notifications configured through Notification Builder, Process Builder, or Flow Builder. Notifications created using the Notifications API are also supported.

These notification types are supported in all Experience Cloud sites: Lightning Web Runtime (LWR), Aura, and Visualforce. They’re supported for standard components and functionality found in LWR and Aura sites, and any custom components created in those sites.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/images/icon_note.png)

Note Mobile Publisher for LWR sites is a Beta Service. Customer may opt to try such Beta Service in its sole discretion. Any use of the Beta Service is subject to the applicable Beta Services Terms provided at [Agreements and Terms](https://www.salesforce.com/company/legal/agreements/).

Unless otherwise noted, notifications for the following events are available only in Aura sites, since the following functionality is only standard for Aura sites.

- Group manager post announcements
- Group mentions on a post
- Individual mentions on a post
- New comments on a post
- Posts to a group
- Posts to a profile
- New messages (direct messages) - LWR and Aura
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/images/icon_note.png)
    
    Note To enable the New messages notification type for your Mobile Publisher app, create a support case.