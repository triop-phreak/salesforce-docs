---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bc110751f80888e217a9e3e73ffca3f1babc624a12befea2ffe77beae8d8379f
title: Asset Telematics Event Code Mapping Data Model Object
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_telematics_dmoeventfaultcodemapping.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_telematics_dmoeventfaultcodemapping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8033c50d767b7cb0cf263a27055e4f3706ecd82e156fe2696c6d36adf7290600
description: Use the Asset Telematics Event Code Mapping telematics data model object in Data Cloud to store data about the relationship between fault codesets and telematics events for an asset. Telematics events such as engine overheating, brake malfunctions, mechanical faults, and fuel leaks can be ingested and stored in Data Cloud to analyze the fault and the resolution, and to build diagnostic insights. Each event must be related to an existing fault codeset in the system that uniquely identifies the type of issue frequently encountered for assets.
products:
  - Automotive
release: "264"
---
# Asset Telematics Event Code Mapping Data Model Object

Use the Asset Telematics Event Code Mapping telematics data model object in Data Cloud to store data about the relationship between fault codesets and telematics events for an asset. Telematics events such as engine overheating, brake malfunctions, mechanical faults, and fuel leaks can be ingested and stored in Data Cloud to analyze the fault and the resolution, and to build diagnostic insights. Each event must be related to an existing fault codeset in the system that uniquely identifies the type of issue frequently encountered for assets.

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
| Internal Organization | Internal organization unit related to the asset that the event codes are mapped for. |