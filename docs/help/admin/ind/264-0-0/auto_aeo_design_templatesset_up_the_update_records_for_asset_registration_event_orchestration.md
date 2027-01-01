---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9049ea4d21c12bf997513230971f6e8fbe3fc9dccd9c930ef4ceb96497f1daea
title: Set Up the Update Records For Asset Registration Event Orchestration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_aeo_design_templatesset_up_the_update_records_for_asset_registration_event_orchestration.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_aeo_design_templatesset_up_the_update_records_for_asset_registration_event_orchestration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b3afc8223bf9f279bc48066f86c7a27a59355dd8713fd47a8c3712e59326335b
description: As vehicles continue to generate telematics data, businesses can automatically update existing records using the Update Records for Asset Registration orchestration template. The template’s related configurations—including context definitions, mappings, flow templates, and event types—ensure that when a relevant event occurs, input attributes are passed to the application, triggering seamless record updates. Modifications such as warranty upgrades, support entitlement changes, and milestone status updates based on real-time external data are automatically applied. This eliminates the need for manual intervention and custom development.
products:
  - Automotive
release: "264"
---
# Set Up the Update Records For Asset Registration Event Orchestration

As vehicles continue to generate telematics data, businesses can automatically update existing records using the Update Records for Asset Registration orchestration template. The template’s related configurations—including context definitions, mappings, flow templates, and event types—ensure that when a relevant event occurs, input attributes are passed to the application, triggering seamless record updates. Modifications such as warranty upgrades, support entitlement changes, and milestone status updates based on real-time external data are automatically applied. This eliminates the need for manual intervention and custom development.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d130099e65">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d130099e65 ">To use the orchestration:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d130099e65 ">
              <p>Design Actionable Event Orchestration Processes</p>
              <p> AND </p>
              <p style="margin-bottom:0;">Manage
                Flow</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d130099e65 ">To manage the Asset Warranty, Asset Milestone, and Entitlement records:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d130099e65 ">Read, Create access on Asset Warranty, Asset Milestone, and
              Entitlement.</td>

          </tr>
        </tbody>
      </table>

1. Create an Apex class.
    1. From Setup, enter Apex in the Quick Find box, then select **Apex Classes**.
    2. Click **New**.
    3. Enter details that represents the context definition ID and tags to be queried by the flow.
        
        Here's an example of what the Apex class looks like for QueryTags.
        
        `public class QueryTags {     @InvocableMethod(label='QueryTags' description='Query Tags via apex')     public static List<ContextResponse> queryTags(List<ContextRequest> requestList) {         Context.IndustriesContext industriesContexts = new Context.IndustriesContext();         Map<String, Object> input = new Map<String, Object>();         List<String> tag = new List<String>();         tag.add(requestList[0].tagName);         input.put('contextId', requestList[0].contextId);         input.put('tags', tag);         Map<String, Object> output =  new Map<String, Object>();         List<ContextResponse> responseList = new List<ContextResponse>();         ContextResponse response = new ContextResponse();                    output =industriesContexts.queryTags(input);              System.debug('--QueryTags--output----'+output);               Map<String, Object> queryresult = (Map<String, Object>)output.get('queryResult');             List<Object> contextTagDataRepresentations= (List<Object>)queryresult.get(requestList[0].tagName);             Map<String,Object> contextTagDataRepresentation = (Map<String,Object>)contextTagDataRepresentations.get(0);             response.dataPath = (List<String>)contextTagDataRepresentation.get('dataPath');             response.tagValue = (String) contextTagDataRepresentation.get('tagValue');             System.debug('--QueryTags--dataPath----'+contextTagDataRepresentation.get('dataPath'));             System.debug('--QueryTags--tagValue----'+contextTagDataRepresentation.get('tagValue'));                responseList.add(response);                             return responseList;           }         public class ContextRequest{         @InvocableVariable(required=true)         public String contextId;                 @InvocableVariable(required=true)         public String tagName;     }         public class ContextResponse{         @InvocableVariable(required=true)         public List<String> dataPath;                 @InvocableVariable(required=true)         public String tagValue;     }  }`
    4. Save the QueryTags apex class.
2. Optionally, modify the expression set template.
    1. From the App Launcher, find and select **Expression Set Templates**.
    2. Click **Update Records for Asset Registration Event** from the list view.
    3. Click **Save As** and select **New Event Orchestration Builder Version**.
    4. Change the name and save your changes.
    5. Change the output variables and their corresponding formula, if necessary.
        
        The Persist Data for a Context Definition action in the Update Records for Asset Registration flow requires at least one attribute in the context definition to change before processing event data. In this expression set template, warranty, milestone, and entitlement date fields are manually set to the current date, enabling the action to detect updates and modify context tags accordingly.
    6. Enter the label and API name.
    7. Click **Save**.
    8. Modify the elements and resources as required.
        
        For example, you can change the email subject and body that's shared with users to list the records that are created by this flow, and the list of records that the flow failed to create.
    9. Activate the flow.
3. Clone and activate the flow template.
    1. From Setup, enter Flows in the Quick Find box, then select **Flows**.
    2. Click **Update Records for Asset Registration** from the list view.
    3. Click **Save As New Flow**.
    4. Enter the label and API name.
    5. Click **Save**.
    6. Modify the elements and resources as required.
    7. Activate the flow.
4. Clone and activate the orchestration template.
    1. From the App Launcher, find and select **Actionable Event Orchestration**.
    2. ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/images/icon_note.png)
        
        Note This is an installed template record that's automaticaly available in the org if you have the required permissions.
        
        Select the **Update Records for Asset Registration** record.
    3. Click **Clone**.
    4. For Execution Procedure Name, select the cloned and activated version of the Update Records for Asset Registration flow.
    5. For Event Type, select **Update Asset Registration Records**.
    6. For Context Definition name, make sure you select **AssetRegistrationUpdateRecordDetails**.
        
        You can either use the context definition as is or use a new version of this definition.
    7. For Context Mapping name, make sure you select **AssetRgstrUpdateRecordsMap**.
        
        You can either use the context mapping as is or use a new version of this mapping.
    8. Change other details as required.
    9. Save your changes.
    10. To activate the orchestration, select **Active**.
5. Refresh the decision table.
    1. From Setup, enter Decision in the Quick Find box, then select **Decision Tables**.
    2. Click **Filter and Match Actionable Event Orchestrations** from the list view.
    3. Click **Refresh**.

An event is triggered by the external telematics system where the details match the attributes of the AssetRegistrationUpdateRecordDetails context definition.

`{   "sourceSystemIdentifier": "V003003",   "type": "updateEvent1",   "eventData": {     "Asset": [       {         "UniqueIdentifier": "02ixx0000004HKwAAM",         "businessObjectType": "Asset",         "Entitlement": [           {             "id": "550xx0000004F6MAAU",             "businessObjectType": "Entitlement",             "EntitlementName": "ABC",             "entitlementStartDate": "2025-01-10",             "entitlementAccId": "550xx0000004EzuAAE"           },           {             "id": "550xx0000004Ea6AAE",             "businessObjectType": "Entitlement",             "EntitlementName": "ABC",             "entitlementStartDate": "2025-01-10",             "entitlementAccId": "550xx0000004EzuAAE"           }         ],         "AssetWarranty": [           {             "id": "4xoSG0000002d0TYAQ",             "businessObjectType": "AssetWarranty",             "WarrantyEndDate": "2025-01-15"           }         ],         "AssetMilestone": [           {             "id": "9a1xx0000000001AAA",             "businessObjectType": "AssetMilestone",             "MilestoneName": "ABC"           }         ]       }     ]   } }`

Here the UniqueIdentifier must match the record ID of the parent asset that's related to a vehicle record. You can also share additional details such as entitlement date, warranty description, and more.

These records are automatically updated by the orchestration.

- An asset warranty record for the vehicle is updated with modified information such as a new start date.
- An asset milestone record for the vehicle is updated with modified information such as a new name.
- A phone support type entitlement record is updated for the vehicle with modified information such as account ID, entitlement name, and start date.
- A web support type entitlement record is updated for the vehicle with modified information such as account ID, entitlement name, and start date.