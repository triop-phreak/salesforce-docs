---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0d6c596a4d4b274d1d4d3475d30f297d033bef709fec3a664c58e7ccf0d464eb
title: Fault Event Schedule Appointment Details Context Definition and Mapping
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_aeoset_up_cd_cmfault_event_schedule_appointment_details_context_definition_and_mapping.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_aeoset_up_cd_cmfault_event_schedule_appointment_details_context_definition_and_mapping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b4be8a526c5c09db6c7c8a03d8581f8e26142557809a6478f1efb38d8aabdaef
description: Use the Fault Event Schedule Appointment Details context definition and its related mapping to get a head start when you are designing orchestrations for booking appointments trigered by real-time diagnostic errors and vehicle faults. The node structure of the context definition corresponds to the event data attributes in a typical request payload for events such as a a diagnostic trouble code in a vehicle, or a periodic vehicle maintenance event. The context definition is related to the predefined flow-based actionable event orchestration that creates a service appointment record based on a fault event shared by the external telematics system.
products:
  - Automotive
release: "264"
---
# Fault Event Schedule Appointment Details Context Definition and Mapping

Use the Fault Event Schedule Appointment Details context definition and its related mapping to get a head start when you are designing orchestrations for booking appointments trigered by real-time diagnostic errors and vehicle faults. The node structure of the context definition corresponds to the event data attributes in a typical request payload for events such as a a diagnostic trouble code in a vehicle, or a periodic vehicle maintenance event. The context definition is related to the predefined flow-based actionable event orchestration that creates a service appointment record based on a fault event shared by the external telematics system.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Here’s a typical request payload.

`{   "sourceSystemIdentifier": "1234567890qwerty",   "type": "Service_Appointment",   "eventData": "{"Event":[{"FaultEvent": {"Code": "F12345", "Type": "Engine Failure", "Description": "Engine overheating detected"}, "eventLocation": [{"businessObjectType": "eventLocation", "longitude": "-94.988340", "latitude": "29.508280"}]}]}" }`

The admin uses the Fault Event Schedule Appointment Details context definition. Review the node structure of the context definition that corresponds to the event data attributes in the request payload.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17378e72">Node Name</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17378e75">Node Level</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17378e78">Attributes</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Node Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d17378e72 ">Event</td>

          <td data-label="Node Level" class="slds-cell-wrap" style="vertical-align:top;" headers="d17378e75 ">Parent Node</td>

          <td data-label="Attributes" class="slds-cell-wrap" style="vertical-align:top;" headers="d17378e78 "><a name="auto_aeoset_up_cd_cmfault_event_schedule_appointment_details_context_definition_and_mapping__ul_m2y_vrb_h2c"><!-- --></a>
            <ul id="auto_aeoset_up_cd_cmfault_event_schedule_appointment_details_context_definition_and_mapping__ul_m2y_vrb_h2c">
              <li>assetUniqueIdentifier</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Node Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d17378e72 ">faults</td>

          <td data-label="Node Level" class="slds-cell-wrap" style="vertical-align:top;" headers="d17378e75 ">Child Node</td>

          <td data-label="Attributes" class="slds-cell-wrap" style="vertical-align:top;" headers="d17378e78 "><a name="auto_aeoset_up_cd_cmfault_event_schedule_appointment_details_context_definition_and_mapping__ul_dhk_3yg_h2c"><!-- --></a>
            <ul id="auto_aeoset_up_cd_cmfault_event_schedule_appointment_details_context_definition_and_mapping__ul_dhk_3yg_h2c">
              <li>ParentReference</li>

              <li>faultCode</li>

              <li>faultDescription</li>

              <li>faultCode</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Node Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d17378e72 ">eventLocation</td>

          <td data-label="Node Level" class="slds-cell-wrap" style="vertical-align:top;" headers="d17378e75 ">Child Node</td>

          <td data-label="Attributes" class="slds-cell-wrap" style="vertical-align:top;" headers="d17378e78 "><a name="auto_aeoset_up_cd_cmfault_event_schedule_appointment_details_context_definition_and_mapping__ul_d4h_gyg_h2c"><!-- --></a>
            <ul id="auto_aeoset_up_cd_cmfault_event_schedule_appointment_details_context_definition_and_mapping__ul_d4h_gyg_h2c">
              <li>ParentReference</li>

              <li>latitude</li>

              <li>longitude</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>

The admin can specify which attributes are used as input and which attributes are used as output in the execution procedure. For example, the Asset Unique Identifier is an input value used to identify the Asset ID.

If the admin wants to extend this definition for an orchestration that also considers the fault name, they can clone this definition, add an attribute to represent the fault name attribute to the the faults node, and use the definition in the procedure.