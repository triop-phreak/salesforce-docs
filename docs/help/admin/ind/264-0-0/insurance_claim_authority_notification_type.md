---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6713699482399e5e282ae6890ab93340d80324d5643ed41d605351a9017530d5
title: Set Up a Custom Notification Type to Notify Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_claim_authority_notification_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_claim_authority_notification_type.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7c7acd066f14df64b6e56cd362791a6460ceee3e16071cd0080f00ac4c9d398a
description: "Create a custom notification type for the Claims: Notify User flow to use when notifying users about financial authority approval requests."
products:
  - Insurance
release: "264"
---
# Set Up a Custom Notification Type to Notify Users

Create a custom notification type for the Claims: Notify User flow to use when notifying users about financial authority approval requests.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.insurance_claim_perm_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Claims Management features. Review the supported edition and permission sets for Claims Management.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d229848e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d229848e62 ">To create and edit notification types:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d229848e62 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d229848e62 ">To clone, edit, and activate a flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d229848e62 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

## Create a Custom Notification Type

1. From Setup, in the Quick Find box, enter Notification Builder, and then select **Custom Notifications**.
2. Click **New**.
3. Add your custom notification name. For example, Notify Financial Authority User.
4. The API name auto-fills. For example, Notify\_Financial\_Authority\_User.
5. For Supported Channels, select **Desktop**, **Mobile**, or **Desktop and Mobile**.
    
    - Desktop sends a notification to the desktop notification tray.
    - Mobile sends an in-app and push notification to enabled supported apps.
6. Save your notification type.
7. If you selected Mobile, enable the supported apps for your notification type.
8. Save your changes.
9. Select the notification type that you created and make note of its Salesforce record ID from the URL.
    
    The URL has this format. <your-domain>/lightning/setup/CustomNotifications/{recordId}/detail.

## Update the Claims: Notify User Flow to Use the Notification Type

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Select **Claims: Notify User**.
3. To make a copy, click Save As New Flow.
    1. Enter a label for the flow and press tab to auto-fill the API name.
    2. (Optional) Enter a description for the flow.
    3. Save your changes.
4. Open the Toolbox and select **CustomNotificationType**.
5. Replace the placeholder value with the Salesforce record ID of the custom notification type that you created.
6. Save and activate the flow.