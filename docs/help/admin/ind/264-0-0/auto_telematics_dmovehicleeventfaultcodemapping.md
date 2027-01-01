---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2ff3882ecb81e9420d8b294cea1414effad42b854855d810fcc0e0498d6f9523
title: Vehicle Telematics Event Code Mapping Data Model Object
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_telematics_dmovehicleeventfaultcodemapping.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_telematics_dmovehicleeventfaultcodemapping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 680cd48bbfc8d4ac2df9b6ac7c62aaf3aa30b0e85d943895cffad0b23f8b7838
description: Use the Vehicle Telematics Event Code Mapping telematics data model object in Data Cloud to store data about the relationship between fault codesets and telematics events for a vehicle. Ingest and store telematics events such as engine overheating, brake malfunctions, mechanical faults, or fuel leaks in Data Cloud to analyze the fault and the resolution, and to build diagnostic insights. Each event must be related to an existing fault codeset in the system that uniquely identifies the type of issue frequently encountered for vehicles.
products:
  - Automotive
release: "264"
---
# Vehicle Telematics Event Code Mapping Data Model Object

Use the Vehicle Telematics Event Code Mapping telematics data model object in Data Cloud to store data about the relationship between fault codesets and telematics events for a vehicle. Ingest and store telematics events such as engine overheating, brake malfunctions, mechanical faults, or fuel leaks in Data Cloud to analyze the fault and the resolution, and to build diagnostic insights. Each event must be related to an existing fault codeset in the system that uniquely identifies the type of issue frequently encountered for vehicles.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## Fields in the Data Model Object

 
| Field | Description |
| --- | --- |
| Code Mapping ID | ID of the mapping of a fault event and its corresponding code. |
| Fault Resolution Type | Resolution type for the fault event. |
| Fault Resolution Date | Date when the fault event was resolved. |
| Fault Code ID | ID of the codeset related to the fault type. |
| Event ID | ID of the fault event. |
| Fault Code Sensor Values | Readings obtained from various sensors in the vehicle or asset that help diagnose the underlying issue indicated by the Diagnostic Trouble Code (DTC) system. |
| Freeze Frame ID | ID of a snapshot of the sensor or component readings captured at the moment when the electronic control unit detected the malfunction. In addition, it contains the DTC for the reason for the malfunction that the system identified. |
| Internal Organization | The internal organization unit related to the vehicle that the event codes are mapped for. |