---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e67f1aedfd7cf4bbe0383d1233996f753a18ef11b7b5f80e8da93ee7a3a25f4b
title: Set Up the Schedule Service Appointments for Actionable Events Orchestration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_aeo_design_templatesset_up_the_schedule_service_appointments_for_actionable_events_orchestration.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_aeo_design_templatesset_up_the_schedule_service_appointments_for_actionable_events_orchestration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d01c264f72b94896e01b652d54d14b2ca859a719dd2a234bb5e9362357aa98bb
description: Set up an orchestration process that automatically schedules a service appointment based on an event, such as engine malfunction, vehicle fault, or transmission issues. Configure the flow, context definition, and actionable event orchestration related to this process or customize and extend the process. The prebuilt orchestration process searches for all service territories within 20 miles of a vehicle's current latitude and longitude coordinates, matches the fault type with the type of service required, and finds the list of time slots and technicians available for an appointment.
products:
  - Automotive
release: "264"
---
# Set Up the Schedule Service Appointments for Actionable Events Orchestration

Set up an orchestration process that automatically schedules a service appointment based on an event, such as engine malfunction, vehicle fault, or transmission issues. Configure the flow, context definition, and actionable event orchestration related to this process or customize and extend the process. The prebuilt orchestration process searches for all service territories within 20 miles of a vehicle's current latitude and longitude coordinates, matches the fault type with the type of service required, and finds the list of time slots and technicians available for an appointment.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d102622e65">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d102622e65 ">To use the orchestration:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d102622e65 ">
              <p>Design Actionable Event Orchestration Processes</p>
              <p> AND </p>
              <p style="margin-bottom:0;">Manage Flow</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d102622e65 ">To manage the Service Appointment record:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d102622e65 ">Read, Create access on Service Appointment.</td>

          </tr>
        </tbody>
      </table>

1. Create records for service appointment scheduling.
    
    Create service territories, service resources, work type groups, work types, and other related records to support creation of service appointment records. For details, see [Set Up Appointment Scheduling in Automotive Cloud](https://help.salesforce.com/s/articleView?id=ind.auto_configure_scheduler_parent.htm&type=5&language=en_US).
2. Create an Apex class.
    1. From Setup, enter Apex in the Quick Find box, then select **Apex Classes**.
    2. Click **New**.
    3. Enter details that represents the context definition ID and tags to be queried by the flow.
        
        Here's an example of what the Apex class looks like for QueryContextTags.
        
        `public class QueryContextTags {     @InvocableMethod(label='QueryContextTags' description='Query Tags via apex')     public static List<ContextResponse> queryTags(List<ContextRequest> requestList) {         Context.IndustriesContext industriesContexts = new Context.IndustriesContext();         Map<String, Object> input = new Map<String, Object>();         List<String> tag = new List<String>();         tag.add(requestList[0].tagName);         input.put('contextId', requestList[0].contextId);         input.put('tags', tag);         Map<String, Object> output =  new Map<String, Object>();         List<ContextResponse> responseList = new List<ContextResponse>();         ContextResponse response = new ContextResponse();                    output =industriesContexts.queryTags(input);              System.debug('--QueryTags--output----'+output);               Map<String, Object> queryresult = (Map<String, Object>)output.get('queryResult');             List<Object> contextTagDataRepresentations= (List<Object>)queryresult.get(requestList[0].tagName);             Map<String,Object> contextTagDataRepresentation = (Map<String,Object>)contextTagDataRepresentations.get(0);             response.dataPath = (List<String>)contextTagDataRepresentation.get('dataPath');             response.tagValue = (String) contextTagDataRepresentation.get('tagValue');             System.debug('--QueryTags--dataPath----'+contextTagDataRepresentation.get('dataPath'));             System.debug('--QueryTags--tagValue----'+contextTagDataRepresentation.get('tagValue'));                responseList.add(response);                             return responseList;           }         public class ContextRequest{         @InvocableVariable(required=true)         public String contextId;                 @InvocableVariable(required=true)         public String tagName;     }         public class ContextResponse{         @InvocableVariable(required=true)         public List<String> dataPath;                 @InvocableVariable(required=true)         public String tagValue;     }  }`
    4. Save the QueryContextTags apex class.
3. Clone and activate the flow template.
    1. From Setup, enter Flows in the Quick Find box, then select **Flows**.
    2. Click **Schedule Service Appointments for Actionable Events** from the list view.
    3. Click **Save As New Flow**.
    4. Enter the label and API name.
    5. Click **Save**.
    6. For the WORK\_TYPE\_GROUP\_NAME constant, change the value to the work type group for which you want to schedule appointments.
        
        Make sure the name matches the name of a Work Type Group record in your org.
    7. Modify other elements and resources as required.
        
        For example, you can change the default latitude and longitude limit from 20 miles radius to a limit of your choice.
    8. Activate the flow.
4. Clone and activate the orchestration template.
    1. From the App Launcher, find and select **Actionable Event Orchestration**.
    2. ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/images/icon_note.png)
        
        Note This is an installed template record that's automaticaly available in the org if you have the required permissions.
        
        Select the Update Records for Asset Registration record.
    3. Click **Clone**.
    4. For Execution Procedure Name, select the cloned and activated version of the Schedule Service Appointments for Actionable Events flow.
    5. For Event Type, select **Service Appointment**.
    6. For Context Definition name, make sure you select **FaultEventScheduleAppointmentDetails**.
        
        You can either use the context definition as is or use a new version of this definition.
    7. For Context Mapping name, make sure you select **FaultEventScheduleApptMapping**.
        
        You can either use the context mapping as is or use a new version of this mapping.
    8. Change other details as required.
    9. Save your changes.
    10. To activate the orchestration, select **Active**.
5. Refresh the decision table.
    1. From Setup, enter Decision in the Quick Find box, then select **Decision Tables**.
    2. Click **Filter and Match Actionable Event Orchestrations** from the list view.
    3. Click **Refresh**.

An event is triggered by the external telematics system where the details match the attributes of the FaultEventScheduleAppointmentDetails context definition.

`{   "sourceSystemIdentifier": "1234567890qwerty",   "type": "Service_Appointment",   "eventData": {     "Event": [       {         "assetUniqueIdentifier": "02iZM0000009AK6YAM",         "businessObjectType": "Asset",         "eventLocation": [           {             "businessObjectType": "eventLocation",             "longitude": "-94.988340",             "latitude": "29.508280"           }         ]       }     ]   } }`

Here the UniqueIdentifier must match the record ID of the parent asset that's related to a vehicle record. You can also send additional details such as the fault code, fault description, and fault type.

A service appointment record is automatically created by the orchestration.