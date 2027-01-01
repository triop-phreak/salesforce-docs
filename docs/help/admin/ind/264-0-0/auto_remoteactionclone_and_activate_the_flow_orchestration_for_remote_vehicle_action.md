---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 07554c42944bebf2dce17a31af0c649ecdd087c15546959a55f488f616d9dfe6
title: Clone and Activate the Flow Orchestration for Remote Vehicle Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_remoteactionclone_and_activate_the_flow_orchestration_for_remote_vehicle_action.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_remoteactionclone_and_activate_the_flow_orchestration_for_remote_vehicle_action.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 29c8ccf8105ab90050055a0a60c8d08ae791713e573db984648e013e6c196417
description: Clone the Run Remote Action for Service Catalog Item flow orchestration template and specify the service process definition record ID and the integration definition name. Activate and run the cloned flow to execute asynchronous calls to the external telematics system for remote action and update the related case based on the call’s response.
products:
  - Automotive
release: "264"
---
# Clone and Activate the Flow Orchestration for Remote Vehicle Action

Clone the Run Remote Action for Service Catalog Item flow orchestration template and specify the service process definition record ID and the integration definition name. Activate and run the cloned flow to execute asynchronous calls to the external telematics system for remote action and update the related case based on the call’s response.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d56579e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d56579e63 ">To modify a flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d56579e63 ">Manage Flows</td>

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
8. Save your changes.
    1. Enter a label and a description.
    2. For the Orchestration API Name, enter connected\_vehicles\_remote\_action or something similar.
    3. Save your changes.
9. In the flow builder, click **Start**.
10. In the Set Entry Conditions section, for the SvcCatalogItemDefinitionId field, enter the value as the recordId of the service process definition that you created. See [Create a Service Process Definition for Remote Vehicle Action](https://help.salesforce.com/s/articleView?id=ind.auto_remoteactioncreate_a_service_process_definition_for_remote_vehicle_action.htm&release=264.0.0&type=5 "Create a service process for remote vehicle actions from a template. Service agents can launch a service process from the Action Launcher on a Vehicle record page to lock or unlock the doors of a vehicle.").
    
    When you open a service process definition, copy the value of the serviceProcessDefinitionId at the end of the URL.
11. Click **Toolbox**.
12. Click the **Execute Remote Action External Call** stage.
13. Click the **Run Asynchronous Apex Request** step in the builder.
14. For the integrationDefinitionName input, enter REMOTE\_OPERATION\_INTEGRATION\_DEFINITION.
    
    If you gave a different name for the integration definition, enter the name. See [Create an Integration Definition for Remote Vehicle Action](https://help.salesforce.com/s/articleView?id=ind.auto_remoteactioncreate_an_integration_definition_for_remote_vehicle_action.htm&release=264.0.0&type=5 "To connect Automotive Cloud with an external telematics system via MuleSoft, and perform remote actions, create an integration definition by using a predefined Apex class. You can use this integration definition, or create your own. Depending on your choice of telematics provider and integration layer, you can create an integration definition with the required attributes.").
15. Save your changes.
16. Click **Activate**.