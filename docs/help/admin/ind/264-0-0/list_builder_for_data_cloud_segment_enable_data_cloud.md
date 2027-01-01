---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c1b99aa64777f196a42b03d70a233491a39e1e718703cda7ebe89600e0215ca9
title: Enable and Set Up List Builder for Data Cloud Segment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/list_builder_for_data_cloud_segment_enable_data_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.list_builder_for_data_cloud_segment_enable_data_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fcc751d9303938c279db96bafce4a24779c33de61e7b21cce39aa1bb9bbf09ec
description: To create actionable lists from Data Cloud segments, first enable Data Cloud as a data source in Setup. Then add the tab to user profiles and customize user notifications.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Enable and Set Up List Builder for Data Cloud Segment

To create actionable lists from Data Cloud segments, first enable Data Cloud as a data source in Setup. Then add the tab to user profiles and customize user notifications.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Professional</strong>, <strong>Starter</strong>, and <strong>Unlimited</strong> Editions with the <a href="https://help.salesforce.com/s/articleView?id=ind.list_builder_for_data_cloud_segment_permissions.htm&amp;release=264.0.0&amp;type=5" title="Users access List Builder for Data Cloud Segment in their Salesforce org, including Companion org, through supported editions, add-ons, and permissions.">required add-ons</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d1817e81">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1817e81 ">To enable creation of lists from Data Cloud segments:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1817e81 ">
              <p>Actionable
                Segmentation permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Data Cloud
                Admin OR Data Cloud
                for Marketing Admin permission
                sets</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1817e81 ">To edit tab settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1817e81 ">Manage Profiles</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1817e81 ">To edit notification delivery settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1817e81 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1817e81 ">&nbsp;</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1817e81 ">&nbsp;</td>

          </tr>
        </tbody>
      </table>

## Enable Data Cloud as an Actionable List Data Source

Before you enable Data Cloud as a data source, ensure that you have enabled Actionable Segmentation. See [Enable Actionable Segmentation](https://help.salesforce.com/s/articleView?id=ind.actionable_segmentation_enable_feature.htm&type=5&language=en_US).

1. From Setup, in the Quick Find box, enter Actionable List Data Sources, and then select **Actionable List Data Sources**.
2. Enable **Data Cloud**.
3. Assign the Data Cloud license to list creators.

## Assign the List Builder Tab to Users

Give list creators access to the List Builder for Data Cloud Segment tab so that they can access the features of List Builder for Data Cloud Segment.

1. From Setup, in the Quick Find box, enter **Profiles**, and then select Profiles.
2. Click **Edit** next to the profile assigned to the list creators.
3. In the Tab Settings section, from the List Builder for Data Cloud Segment dropdown list, select **Default On**.
4. Save your changes.

## Customize Notifications for Actionable Lists

Modify where list creators receive notifications when actionable lists are created from or synchronized with Data Cloud segments.

You can modify the notifications from Notification Delivery Settings in Setup. Expand the **Other** Salesforce Notification Type, and edit the notification type Create and synchronize Data Cloud actionable list. See [Manage Notification Delivery Settings](https://help.salesforce.com/s/articleView?id=platform.notif_builder_delivery_settings.htm&type=5&language=en_US)