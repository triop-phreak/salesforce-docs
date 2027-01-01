---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5f8b1c7a7fc12db3f5cebff503c20c0ba6acbad29c9759ab910fe78d2c74f2fb
title: Create the Emergency Callout Custom Notification Type
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_create_the_emergency_callout_custom_notification_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_create_the_emergency_callout_custom_notification_type.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 81792d2122a6addee9892355bcac2b23ca0625a2a1789572b868eccede72c422
description: Help dispatchers send mobile alerts by creating the custom notification type used for emergency callouts. The Send Emergency Callout Notifications flow looks up this notification type by its exact API name.
products:
  - Energy and Utilities
release: "264"
---
# Create the Emergency Callout Custom Notification Type

Help dispatchers send mobile alerts by creating the custom notification type used for emergency callouts. The Send Emergency Callout Notifications flow looks up this notification type by its exact API name.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> editions with Energy &amp; Utilities - Growth, Field Service for Energy &amp; Utilities, and Contractors for Energy &amp; Utilities</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d12552e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12552e72 ">To create an emergency callout custom notification type:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12552e72 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Custom Notifications, and select **Custom Notifications**.
2. Click **New**.
3. Enter these values.
    
    - **Custom Notification Name**: Emergency Call Out
    - **API Name**: Emergency\_Callout\_Notification
    - **Supported Channels:** Select Desktop and Mobile.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/images/icon_important.png)
    
    Important If the API name doesn't exactly match Emergency\_Callout\_Notification, the flow can't find the notification type, and the callout dispatch fails.
4. Save your changes.