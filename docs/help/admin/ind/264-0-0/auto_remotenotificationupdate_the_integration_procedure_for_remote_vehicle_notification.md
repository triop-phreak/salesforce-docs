---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9a881ca281a971efcb5898ebb292c5d69d73ccffb9ccd6ed5c7f08854d4431f0
title: Clone the Omniscript and Integration Procedures for Remote Vehicle Notification
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_remotenotificationupdate_the_integration_procedure_for_remote_vehicle_notification.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_remotenotificationupdate_the_integration_procedure_for_remote_vehicle_notification.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 70ce3d9ea77b0a2c1e13787390c988245edc537e2c8ff437bd3a1f3801ea018c
description: Clone the Omniscript and integration procedures that are used to trigger remote notifications for a connected vehicle.
products:
  - Automotive
release: "264"
---
# Clone the Omniscript and Integration Procedures for Remote Vehicle Notification

Clone the Omniscript and integration procedures that are used to trigger remote notifications for a connected vehicle.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d12972e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12972e63 ">To modify Omnistudio components:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12972e63 ">Omnistudio Admin</td>

          </tr>
        </tbody>
      </table>

Enable the Omnistudio Metadata setting and disable the Managed Package Runtime setting in Setup.

1. From the App Launcher, find and select **OmniStudio**.
2. In the Omnistudio app, from the navigation bar, select **OmnniScripts**.
3. Click **ConctVehicleRemoteActions/SendNotification** and select the first version of the Omniscript.
4. Click **New Version**.
5. Click **Activate Version**.
    
    The service process for remote notifications uses the second version of this Omniscript as a request intake form by default. If you create more versions, make sure you update the service process to select the active Omniscript version that you want to use. See [Create a Service Process Definition for Remote Vehicle Notification](https://help.salesforce.com/s/articleView?id=ind.auto_remotenotificationcreate_a_service_process_definition_for_remote_vehicle_notification.htm&release=264.0.0&type=5 "Create a service process for remote vehicle notifications from a template. Service agents can launch a service process from the Action Launcher on a Vehicle record page to send a notification to a driver.").
6. In the Omnistudio app, from the navigation bar, select **Integration Procedures**.
7. Click **RemoteActions/CreateCaseForNotification** and select the first version of the procedure.
8. Click **Create Version**.
9. Save your changes.
10. Click **Activate Version**.
    
    Only one version can be active at a time. You can't edit the active version.
11. Repeat steps 7–10 for the RemoteActions/GetObjectsForNotification and RemoteActions/GetRecordsForNotification integration procedures.

Make sure the new version of the Omniscript refers to the active integration procedure versions.