---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 91226cd4aa94fd2dcf6cfc7ca4c7d8145f3500aeb7209b8b74233dce3c52fb7d
title: Schedule Service Appointments for Actionable Events Orchestration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/ca_aeo_set_up_the_schedule_service_appointments_for_actionable_events_orchestration.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.ca_aeo_set_up_the_schedule_service_appointments_for_actionable_events_orchestration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 50481bda4d33ba23dd82f7a863b716fe96eb0b39c3342800241079c7981b4973
description: The Schedule Service Appointments for Actionable Events flow automates the scheduling of Service Appointments when an Actionable Event, such as a diagnostic fault or a maintenance alert, is triggered by a connected asset. This flow uses the FaultEventScheduleAppointmentDetails__stdctx context definition to extract the event data, the asset identifier, and the event's geographic location, before locating the nearest service territories based on the geographic proximity. It then invokes an orchestration action to book the service appointment.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Schedule Service Appointments for Actionable Events Orchestration

The Schedule Service Appointments for Actionable Events flow automates the scheduling of Service Appointments when an Actionable Event, such as a diagnostic fault or a maintenance alert, is triggered by a connected asset. This flow uses the FaultEventScheduleAppointmentDetails\_\_stdctx context definition to extract the event data, the asset identifier, and the event's geographic location, before locating the nearest service territories based on the geographic proximity. It then invokes an orchestration action to book the service appointment.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud and Manufacturing Cloud. <a href="https://help.salesforce.com/s/articleView?id=xcloud.ca_editions.htm&amp;type=5&amp;language=en_US" target="_blank">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d3744e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3744e66 ">To use the orchestration:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3744e66 ">
              <p>Design Actionable Event Orchestration Processes</p>
              <p> AND </p>
              <p style="margin-bottom:0;">Manage Flow</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3744e66 ">To manage the Service Appointment record:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3744e66 ">Read, Create access on Service Appointment.</td>

          </tr>
        </tbody>
      </table>

1. Clone and activate the flow template.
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
2. Clone and activate the orchestration template.
    1. From the App Launcher, find and select **Actionable Event Orchestration**.
    2. Select the **Service Appointment for Faults** record.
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
3. Refresh the decision table.
    1. From Setup, enter Decision in the Quick Find box, then select **Decision Tables**.
    2. Click **Filter and Match Actionable Event Orchestrations** from the list view.
    3. Click **Refresh**.

Flow Inputs and Outputs

  
| Variable | Direction | Description |
| --- | --- | --- |
| Context ID | Input | The ID of the context definition record associated with the incoming event. |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-connected_assets-264-0-0-production-enus/cce7f858-3c95-414b-b30a-1a2b1cce011f/images/icon_note.png)

Note The flow does not show the created Service Appointment ID as an output variable. The appointment is created internally by the scheduleSvcApptActnblEvntOrch action.

Payload Field Reference

  
| Field | Required | Description |
| --- | --- | --- |
| Source System Identifier | Yes | The unique identifier of the external system sending the event, such as a telematics or an Internet of Things (IoT) platform. |
| Type | Yes | The developer name of the actionable event type configured in the Service Appointment for Faults actionable event orchestration record. |
| Subtype | No | The developer name of the actionable event subtype configured in the Service Appointment for Faults actionable event orchestration record. |
| Event Data | Yes | The structured event data, provided as a JSON-encoded string. This serialized string contains the attributes required to hydrate the context definition instance, which is then passed to the execution procedure based on the configured input mapping. |

Event Data Field Reference

  
| Field | Required | Description |
| --- | --- | --- |
| Asset Unique Identifier | Yes | The asset's record ID or serial number, used by the scheduling action to identify the asset that requires service. |
| Business Object Type | No | The object type, such as Asset, used by the context definition mapping. |
| Event Location | Yes | The asset's current geographical coordinates. |
| Event Location Longitude | Yes | The longitude of the asset's location. |
| Event Location Latitude | Yes | The latitude of the asset's location. |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-connected_assets-264-0-0-production-enus/cce7f858-3c95-414b-b30a-1a2b1cce011f/images/icon_note.png)

Note The Longitude and Latitude fields must be provided as decimal degree strings. The flow converts them to numbers internally using the VALUE() formula function.

Review the structural example for the payload template.

`{   "sourceSystemIdentifier": "<your-system-identifier>",   "type": "Service_Appointment",   "subtype": "<aeo-event-sub-type>",   "eventData": "<stringified-JSON-of-the-structure-below>" }`

Review the structural example for the event data template.

```
{
  "Event": [
    {
      "assetUniqueIdentifier": "<asset-salesforce-id-or-serial-number>",
      "businessObjectType": "Asset",
      "eventLocation": [
        {
          "businessObjectType": "eventLocation",
          "longitude": "<decimal-longitude>",
          "latitude": "<decimal-latitude>"
        }
      ]
    }
  ]
}
```