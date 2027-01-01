---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c586f677f9eb7ef9c11ff7f09561d7c2e2efc2cc9e9225893fa56d114cee5187
title: Update the Omniscript for Remote Vehicle Notification
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_remotenotification_update_omiscript.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_remotenotification_update_omiscript.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1f17641a9a280373e03026ee23be6ab50dece9b94ebc98ac45af82e5eb7ae968
description: Update the Omniscript for remote notification to include the service process definition name that initiates the remote message to a driver.
products:
  - Automotive
release: "264"
---
# Update the Omniscript for Remote Vehicle Notification

Update the Omniscript for remote notification to include the service process definition name that initiates the remote message to a driver.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d110854e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d110854e63 ">To modify Omnistudio components:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d110854e63 ">Omnistudio Admin</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **OmniStudio**.
2. In the Omnistudio app, from the navigation bar, select **Omniscripts**.
3. Click **ConctVehicleRemoteActions/SendNotification** and select the version that you created and activated in [Clone the Omniscript and Integration Procedures for Remote Vehicle Notification](https://help.salesforce.com/s/articleView?id=ind.auto_remotenotificationupdate_the_integration_procedure_for_remote_vehicle_notification.htm&release=264.0.0&type=5 "Clone the Omniscript and integration procedures that are used to trigger remote notifications for a connected vehicle.").
4. Click **Deactivate Version**.
5. Click the **CallCaseConnectAPI** step.
6. Click **Properties**.
7. In the section Remote Properties, go to **Extra Payload**.
8. For the svcCatalogItemDefApiName key, enter the value as the API name of the service process definition that you created in [Create a Service Process Definition for Remote Vehicle Notification](https://help.salesforce.com/s/articleView?id=ind.auto_remotenotificationcreate_a_service_process_definition_for_remote_vehicle_notification.htm&release=264.0.0&type=5 "Create a service process for remote vehicle notifications from a template. Service agents can launch a service process from the Action Launcher on a Vehicle record page to send a notification to a driver.").
9. Save your changes.
10. Click **Activate Version**.