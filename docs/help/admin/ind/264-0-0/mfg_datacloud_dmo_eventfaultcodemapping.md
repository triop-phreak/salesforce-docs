---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 75a5315e432c9ec89638a4a1db4ff2ffb081963000cde48cb7774bd169678ccc
title: Asset Telematics Event Fault Cd Mapping Data Model Object
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_datacloud_dmo_eventfaultcodemapping.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_datacloud_dmo_eventfaultcodemapping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 89448a2597bfcb5f617e899ee1cb383f1164fedb9522edf4fbe7e914c2dccc54
description: Use the Asset Telematics Event Code Mapping telematics data model object in Data 360 to store data about the relationship between fault codesets and telematics events for an asset. You can ingest and store telematics events such as generator overheating, sensor malfunctions, mechanical faults, or fuel leaks in Data 360. You can then use these events to analyze the fault and the resolution, and to build diagnostic insights. Each event must be related to an existing fault codeset in the system that uniquely identifies the type of issue frequently encountered for assets.
products:
  - Manufacturing
release: "264"
---
# Asset Telematics Event Fault Cd Mapping Data Model Object

Use the Asset Telematics Event Code Mapping telematics data model object in Data 360 to store data about the relationship between fault codesets and telematics events for an asset. You can ingest and store telematics events such as generator overheating, sensor malfunctions, mechanical faults, or fuel leaks in Data 360. You can then use these events to analyze the fault and the resolution, and to build diagnostic insights. Each event must be related to an existing fault codeset in the system that uniquely identifies the type of issue frequently encountered for assets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</p>
          </td>

        </tr>
      </tbody>
    </table>

## Fields in the Data Model Object

 
| Field | Description |
| --- | --- |
| Asset Telematics Event | The ID of the asset telematics event related to the fault code mapping. |
| Asset Telematics Event Fault Code Map Id | The ID of the mapping of a fault event and its corresponding code. |
| Fault Resolution Type | The resolution type for a fault event. |
| Fault Resolution Date | The date when a fault event is resolved. |
| Fault Code | The ID of the codeset related to a fault type. |
| Fault Code Sensor Values | The readings obtained from various sensors in the asset. The readings help diagnose the underlying issue that the Diagnostic Trouble Code (DTC) code indicates. |
| Freeze Frame Id | The ID of a snapshot of sensor or component readings captured when the electronic control unit detects a malfunction. In addition, the field contains the DTC that the system identifies as the reason for the malfunction. |
| Internal Organization | The internal organization unit related to the asset that the event codes are mapped for. |