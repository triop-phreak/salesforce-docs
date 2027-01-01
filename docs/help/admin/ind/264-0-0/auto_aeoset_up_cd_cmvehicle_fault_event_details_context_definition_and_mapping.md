---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 55962bbc67f53d735304739069a265cd5054175b119de8aa350374ef816f068e
title: Vehicle Fault Event Details Context Definition and Mapping
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_aeoset_up_cd_cmvehicle_fault_event_details_context_definition_and_mapping.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_aeoset_up_cd_cmvehicle_fault_event_details_context_definition_and_mapping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7430cf6fc2ab97d5efdc415884d89c60d90106ed5d36d2f770723604f70345f2
description: Use the Vehicle Fault Event Details context definition and its related mapping to get a head start when you are designing orchestrations related to vehicle fault events. The node structure of the context definition corresponds to the event data attributes in a typical request payload for events such as engine malfunctions, transmission failures, or coolant leaks. Use the context definition to create expression set or flow based procedures that create or update records or perform downstream actions based on a fault event shared by the external telematics system.
products:
  - Automotive
release: "264"
---
# Vehicle Fault Event Details Context Definition and Mapping

Use the Vehicle Fault Event Details context definition and its related mapping to get a head start when you are designing orchestrations related to vehicle fault events. The node structure of the context definition corresponds to the event data attributes in a typical request payload for events such as engine malfunctions, transmission failures, or coolant leaks. Use the context definition to create expression set or flow based procedures that create or update records or perform downstream actions based on a fault event shared by the external telematics system.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

A company wants to trigger orchestrations for critical vehicle issues such as transmission failure or engine malfunctions. The events originate in the telematics system, and are sent to the integration layer such as MuleSoft. The events are then sent to the actionable event orchestration framework either via platform events or a direct invocation of the inbound event API. The type of data that’s sent from the external telematics system for such events have fixed attributes that describe the event.

Here’s a typical request payload.

`{     "eventId" : "123",     "assetUniqueIdentifier": "VIN1234",     "eventType": "Maintenance",     "eventSubtype": "TransmissionRepair",     "eventCategory" : "Notification",     "event data": [{             "correlationId" : "1001",             "priority": "High",             "eventProviderId": "P123",             "vehicleId": "ABC1234",             "eventTriggeredDate": "2023-05-16T15:13:41.236Z"      }],     "faults": [{             "code": "string",             "type": "string",             "description": "string",             "resolutionType": "string",             "codeSensorValues": "string",             "freezeFrameId": "string"      }],     "location": {        "latitude": 0,        "longitude": 0     },     "signals": [{             "value": "string",             "timeStamp": "2023-05-16T15:13:41.236Z",             "dataType": "string",             "unit": "string",             "name": "string"}`

The admin uses the Vehicle Fault Event Detail context definition. Review the node structure of the context definition that corresponds to the event data attributes in the request payload.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d125714e76">Node Name</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d125714e79">Node Level</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d125714e82">Attributes</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Node Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d125714e76 ">Event</td>

          <td data-label="Node Level" class="slds-cell-wrap" style="vertical-align:top;" headers="d125714e79 ">Parent Node</td>

          <td data-label="Attributes" class="slds-cell-wrap" style="vertical-align:top;" headers="d125714e82 "><a name="auto_aeoset_up_cd_cmvehicle_fault_event_details_context_definition_and_mapping__ul_m2y_vrb_h2c"><!-- --></a>
            <ul id="auto_aeoset_up_cd_cmvehicle_fault_event_details_context_definition_and_mapping__ul_m2y_vrb_h2c">
              <li>correlationId</li>

              <li>assetUniqueIdentifier</li>

              <li>assetType</li>

              <li>eventId</li>

              <li>id</li>

              <li>priority</li>

              <li>eventProviderId</li>

              <li>vehicleId</li>

              <li>vehicleName</li>

              <li>eventTriggeredDate</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Node Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d125714e76 ">Faults</td>

          <td data-label="Node Level" class="slds-cell-wrap" style="vertical-align:top;" headers="d125714e79 ">Child of Event Node</td>

          <td data-label="Attributes" class="slds-cell-wrap" style="vertical-align:top;" headers="d125714e82 "><a name="auto_aeoset_up_cd_cmvehicle_fault_event_details_context_definition_and_mapping__ul_n2y_vrb_h2c"><!-- --></a>
            <ul id="auto_aeoset_up_cd_cmvehicle_fault_event_details_context_definition_and_mapping__ul_n2y_vrb_h2c">
              <li>ParentReference</li>

              <li>faultCode</li>

              <li>faultType</li>

              <li>faultDescription</li>

              <li>faultResolutionType</li>

              <li>faultCodeSensorValues</li>

              <li>freezeFrameId</li>

              <li>code</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Node Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d125714e76 ">Signal</td>

          <td data-label="Node Level" class="slds-cell-wrap" style="vertical-align:top;" headers="d125714e79 ">Child of Event Node</td>

          <td data-label="Attributes" class="slds-cell-wrap" style="vertical-align:top;" headers="d125714e82 "><a name="auto_aeoset_up_cd_cmvehicle_fault_event_details_context_definition_and_mapping__ul_o2y_vrb_h2c"><!-- --></a>
            <ul id="auto_aeoset_up_cd_cmvehicle_fault_event_details_context_definition_and_mapping__ul_o2y_vrb_h2c">
              <li>ParentReference</li>

              <li>value</li>

              <li>unit</li>

              <li>name</li>

              <li>timestamp</li>

              <li>dataType</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Node Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d125714e76 ">Event Location</td>

          <td data-label="Node Level" class="slds-cell-wrap" style="vertical-align:top;" headers="d125714e79 ">Child of Event Node</td>

          <td data-label="Attributes" class="slds-cell-wrap" style="vertical-align:top;" headers="d125714e82 "><a name="auto_aeoset_up_cd_cmvehicle_fault_event_details_context_definition_and_mapping__ul_p2y_vrb_h2c"><!-- --></a>
            <ul id="auto_aeoset_up_cd_cmvehicle_fault_event_details_context_definition_and_mapping__ul_p2y_vrb_h2c">
              <li>ParentReference</li>

              <li>latitude</li>

              <li>longitude</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Node Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d125714e76 ">Additional Event Attributes</td>

          <td data-label="Node Level" class="slds-cell-wrap" style="vertical-align:top;" headers="d125714e79 ">Child of Event Node</td>

          <td data-label="Attributes" class="slds-cell-wrap" style="vertical-align:top;" headers="d125714e82 "><a name="auto_aeoset_up_cd_cmvehicle_fault_event_details_context_definition_and_mapping__ul_q2y_vrb_h2c"><!-- --></a>
            <ul id="auto_aeoset_up_cd_cmvehicle_fault_event_details_context_definition_and_mapping__ul_q2y_vrb_h2c">
              <li>ParentReference</li>

              <li>key</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Node Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d125714e76 ">Actions</td>

          <td data-label="Node Level" class="slds-cell-wrap" style="vertical-align:top;" headers="d125714e79 ">Child of Event Node</td>

          <td data-label="Attributes" class="slds-cell-wrap" style="vertical-align:top;" headers="d125714e82 "><a name="auto_aeoset_up_cd_cmvehicle_fault_event_details_context_definition_and_mapping__ul_r2y_vrb_h2c"><!-- --></a>
            <ul id="auto_aeoset_up_cd_cmvehicle_fault_event_details_context_definition_and_mapping__ul_r2y_vrb_h2c">
              <li>ParentReference</li>

              <li>recordAlertSubject</li>

              <li>recordAlertDescription</li>

              <li>actionName</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>

The admin can specify which attributes are used as input and which attributes are used as output in the execution procedure. For example, the Event Provider ID is an input value used to identify the external telematics system as the source of the event. But the Vehicle ID is both an input and an output because Neo Motors wants to create a record alert for each transmission failure event triggered for a specific vehicle.

If the admin wants to create an execution procedure that triggers cases instead of record alerts, they can clone this definition, modify the attributes of the Action child node, and use the definition in the procedure.

The context definition also contains a context mapping that maps the vehicleId and vehicleName attributes of the Event node to the ID and Name fields of the Vehicle object.

Each node and attribute of the context definition has a corresponding context tag. Users can easily identify the attributes from the context tags while designing the execution procedures.