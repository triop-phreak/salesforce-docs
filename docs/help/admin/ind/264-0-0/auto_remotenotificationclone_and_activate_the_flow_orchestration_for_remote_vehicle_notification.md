---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a4e4d0d088976b734450530a7ac4db842bb66716b7a63ed9f50c3f122d9a4b7c
title: Clone and Activate the Flow Orchestration for Remote Vehicle Notification
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_remotenotificationclone_and_activate_the_flow_orchestration_for_remote_vehicle_notification.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_remotenotificationclone_and_activate_the_flow_orchestration_for_remote_vehicle_notification.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 597e06d24def3f6043dfcf404d629bcee6fdd75632ac6e532ec655eec50074d5
description: Clone the Run Remote Action for Service Catalog Item flow orchestration template, and specify the service process definition record ID and the integration definition name. Activate and run the cloned flow to execute asynchronous calls to the external telematics system for remote notifications and update the related case based on the call’s response.
products:
  - Automotive
release: "264"
---
# Clone and Activate the Flow Orchestration for Remote Vehicle Notification

Clone the Run Remote Action for Service Catalog Item flow orchestration template, and specify the service process definition record ID and the integration definition name. Activate and run the cloned flow to execute asynchronous calls to the external telematics system for remote notifications and update the related case based on the call’s response.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d39647e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d39647e63 ">To modify a flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d39647e63 ">Manage Flows</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Flow, and then click **Flows**.
2. Click **New Flow**.
3. Click **Use a Template**.
4. Click **Next**.
5. Click **Flow Orchestration**.
6. Select **Run Remote Action for Service Catalog Item**.
7. Click **Create**.
8. Click **Save**.
    1. Enter a label and a description.
    2. For the Orchestration API Name, enter connected\_vehicles\_remote\_notification.
    3. Save your changes.
9. In the flow builder, click **Start**.
10. In the Set Entry Conditions section, for the SvcCatalogItemDefinitionId field, enter the recordId of the service process definition that you created as the value. See [Create a Service Process Definition for Remote Vehicle Notification](https://help.salesforce.com/s/articleView?id=ind.auto_remotenotificationcreate_a_service_process_definition_for_remote_vehicle_notification.htm&release=264.0.0&type=5 "Create a service process for remote vehicle notifications from a template. Service agents can launch a service process from the Action Launcher on a Vehicle record page to send a notification to a driver.").
    
    When you open a service process definition, copy the value of the serviceProcessDefinitionId at the end of the URL.
11. Click **Toolbox**.
12. Click the **Execute Remote Action External Call** stage.
13. Click the **Run Asynchronous Apex Request** step in the builder.
14. For the integrationDefinitionName input, enter SEND\_NOTIFICATION\_REMOTE\_OPERATION.
    
    If you gave a different name for the integration definition, enter that name. See [Create an Integration Definition for Remote Vehicle Notification](https://help.salesforce.com/s/articleView?id=ind.auto_remotenotificationcreate_an_integration_definition_for_remote_vehicle_notification.htm&release=264.0.0&type=5 "Create an integration definition by using a predefined Apex class that you can use to connect Automotive Cloud with an external telematics system via MuleSoft, and send notifications to the driver remotely. You can use this integration definition, or create your own. Depending on your choice of telematics provider and integration layer, you can create an integration definition with the required attributes.").
15. Save your changes.
16. Click **Activate**.