---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7747a5cf037adf3722d1ec3e6694c230ea8a972dc007d742c3d8e7ad28e3d61a
title: Customize the Case Page Layout for Remote Vehicle Notification
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_remotenotificationcustomize_the_page_layouts_for_remote_vehicle_notification.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_remotenotificationcustomize_the_page_layouts_for_remote_vehicle_notification.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 92265ad4ba1d128f8c0797d57d39d99acdbb0e8ec2c7d6ed7d03f9e202416447
description: Add the Case Details component to a Case record page. When the user sends a request for remote notification, a case is automatically created. The case status and description is automatically updated after the call is executed. The service representative can track the case to check whether the call was successful. The Case Details component shows the sections and data attributes that you configured for the Remote Notifications and Alerts service process in Service Process Studio.
products:
  - Automotive
release: "264"
---
# Customize the Case Page Layout for Remote Vehicle Notification

Add the Case Details component to a Case record page. When the user sends a request for remote notification, a case is automatically created. The case status and description is automatically updated after the call is executed. The service representative can track the case to check whether the call was successful. The Case Details component shows the sections and data attributes that you configured for the Remote Notifications and Alerts service process in Service Process Studio.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d111006e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d111006e63 ">To modify a Case record page:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d111006e63 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Provide edit access on the Case Source and Case Asset fields to the user who runs the service processes.

1. In Setup, go to **Object Manager**.
2. In the Quick Find box, enter Case, and then select **Case**.
3. Click **Lightning Record Pages**, and then select **Case Record Page**.
4. Click **Edit**.
5. Drag the Case Details component to the record page.
6. Save your changes.
7. To activate the page, click **Activation**.