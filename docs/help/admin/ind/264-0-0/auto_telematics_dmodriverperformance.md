---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e8bf7313d4e987b63899dabf0b5fd4f43117985ee932f5ec0ae03367f3318702
title: Driver Performance Summary Data Model Object
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_telematics_dmodriverperformance.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_telematics_dmodriverperformance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8067395fcb43878390510272dfdd871e6b5dbed0ca12f7c0ae299455b258b171
description: Use the Driver Performance Summary telematics data model object in Data Cloud to store data about a vehicle driver’s performance over a period. In addition to the fields available on the Operator Performance object, this object contains vehicle-specific fields such as distance traveled, brake event count, and fuel consumed.
products:
  - Automotive
release: "264"
---
# Driver Performance Summary Data Model Object

Use the Driver Performance Summary telematics data model object in Data Cloud to store data about a vehicle driver’s performance over a period. In addition to the fields available on the Operator Performance object, this object contains vehicle-specific fields such as distance traveled, brake event count, and fuel consumed.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## Fields in the Data Model Object

 
| Field | Description |
| --- | --- |
| Driver Performance Summary ID | ID of a driver's performance record. |
| Distance Traveled | Total distance traveled by the vehicle during the driver's performance period. |
| Distance Traveled Unit of Measure | Unit of measure for the distance traveled by the vehicle. |
| Fuel Consumed | Total fuel consumed by the vehicle during the driver's performance period. |
| Fuel Consumed Unit of Measure | Unit of measure for the fuel consumed by the vehicle. |
| Brake Event Count | Number of brake events generated for the vehicle during the driver's performance period. |
| Operator Performance ID | ID of the asset operator performance that's related to the driver's performance. |
| Vehicle ID | ID of the vehicle associated with the driver. |
| Contact ID | ID of the driver’s contact. |
| Operator Performance Summary ID | ID of an operator's performance record. |
| Telematics Provider ID | ID of the telematics event provider that generates data for an asset operator's performance. |
| Operator ID | ID of an asset operator. |
| Internal Organization | Internal organization related to the asset that the operator’s performance data is generated for. |
| Effective Start Date | Date from when the asset operator’s performance data is generated. |
| Effective End Date | Date until when the asset operator’s performance data is generated. |
| Shift Count | Number of shifts attended by the asset operator. |
| Violation Count | Number of violations committed by the asset operator. |