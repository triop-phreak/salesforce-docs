---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ee44ccedf9ca8f899707720eac08fb081527400a9fc976a49e2ca771423c599b
title: Send Push Notification Message Marketing Flow Element
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_ref_elements_mktg_send_mobile_app_message.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_mktg_send_mobile_app_message.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 47b64af830cb222442d2b1eb0281a4c4c04af21bebac22970c5df55db17ce491
description: The Send Push Notification Message action element sends a push notification from your Salesforce CMS to users of your app.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Send Push Notification Message Marketing Flow Element

The Send Push Notification Message action element sends a push notification from your Salesforce CMS to users of your app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Marketing Cloud <strong>Growth</strong> or <strong>Advanced</strong> Edition</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All editions supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank">Data 360 edition availability</a></td></tr></tbody></table>

## Set Input Values

Select the segment from the campaign record or from the flow’s Start element. You can customize the content of the push notification message in your Marketing content workspace.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:24.509803921568626%">
          <col style="width:75.49019607843137%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d325811e93">Input Parameter</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d325811e96">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d325811e93 "><strong class="uicontrol">Push Notification Message</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d325811e96 ">
              <p>The push notification content to send.</p>
              <p style="margin-bottom:0;">Create and manage push notification content in your Marketing content
                workspace.</p>
            </td>


          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d325811e93 "><strong class="uicontrol">Sender App</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d325811e96 ">
              <p>The app to send the push notification from.</p>
              <p style="margin-bottom:0;">Configure your apps in the Unified Messaging section of Setup.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Set Push Recipients Options for iOS

In the **Set Delivery Options** section, under **iOS Configurations**, use the Push Recipients dropdown to select which iOS users receive the push notification, based on their notification authorization. When you select Provisional Users Only, Android devices aren't notified.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:24.509803921568626%">
          <col style="width:75.49019607843137%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d325811e168">Input Parameter</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d325811e171">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d325811e168 "><strong class="uicontrol">Opted-In Users (default)</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d325811e171 ">
              <p style="margin-bottom:0;">Sends the push notification to all opted-in users, including those with provisional authorization.</p>
            </td>


          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d325811e168 "><strong class="uicontrol">Provisional Users Only</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d325811e171 ">
              <p style="margin-bottom:0;">Sends the push notification only to users with provisional authorization.</p>
            </td>


          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d325811e168 "><strong class="uicontrol">Opted-In Users, Excluding Provisional Users</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d325811e171 ">
              <p style="margin-bottom:0;">Sends the push notification only to explicitly opted-in users, excluding those with provisional authorization.</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note

When a push notification is copied to the in-app inbox (Push Copy to Inbox), the copy belongs to the device, not to a specific user. Users can't see these messages after they switch to a different device or uninstall and reinstall the app.