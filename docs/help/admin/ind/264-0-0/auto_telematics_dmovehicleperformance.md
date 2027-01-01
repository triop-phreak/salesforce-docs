---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 22e909afa213afe605f0e608a64a444cf5dc60c3653136b8865dced8e7d2993d
title: Vehicle Performance Summary Data Model Object
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_telematics_dmovehicleperformance.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_telematics_dmovehicleperformance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9d4b0b1c216a9630ed98435d49cc121c5005e06945e29187b0342f94d21ddfd7
description: Use the Vehicle Performance Summary telematics data model object in Data Cloud to store data about a vehicle’s performance over a period. In addition to the fields available on the Asset Performance object, the Vehicle Performance Summary telematics data model object contains vehicle-specific fields such as fuel efficiency, braking efficiency, and distance traveled.
products:
  - Automotive
release: "264"
---
# Vehicle Performance Summary Data Model Object

Use the Vehicle Performance Summary telematics data model object in Data Cloud to store data about a vehicle’s performance over a period. In addition to the fields available on the Asset Performance object, the Vehicle Performance Summary telematics data model object contains vehicle-specific fields such as fuel efficiency, braking efficiency, and distance traveled.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## Fields in the Data Model Object

 
| Field | Description |
| --- | --- |
| Vehicle Performance Summary ID | ID of a vehicle's performance record. |
| Fuel Efficiency | Fuel efficiency of the vehicle that the performance data is generated for. |
| Fuel Efficiency Unit of Measure | Unit of measure for the fuel efficiency of the vehicle. |
| Distance Traveled | Distance traveled by the vehicle that the performance data is generated for. |
| Distance Traveled Unit of Measure | Unit of measure for the distance traveled by the vehicle. |
| Fuel Consumed | Fuel consumed by that vehicle that the performance data is generated for. |
| Fuel Consumed Unit of Measure | Unit of measure for the fuel consumed by the vehicle. |
| Braking Efficiency | Braking efficiency of the vehicle that the performance data is generated for. |
| Engine Efficiency | Engine efficiency of the vehicle that the performance data is generated for. |
| Asset Performance ID | ID of an asset performance record related to the vehicle performance record. |
| Vehicle ID | ID of the vehicle that the performance data is generated for. |
| Performance ID | ID of an asset's performance record. |
| Asset Unique Identifier | Unique identifier of an asset, such as the serial number or the vehicle identification number. |
| Effective Start Date | Date from when the performance data is effective. |
| Effective End Date | Date until when the performance data is effective. |
| Shift Count | Total number of shifts related to the asset that the performance data is generated for. For example, if the vehicle is driven in shifts by separate drivers or if a longer trip is broken into shorter parts. |
| Operator Violation Count | Total number of operator violations related to the vehicle that the performance data is generated for. For example, the number of violations that the driver is responsible for. |
| Critical Event Count | Total number of critical events related to the vehicle that the performance data is generated for. |
| Fault Event Count | Total number of fault events related to the vehicle that the performance data is generated for. |
| Internal Organization | Internal business unit related to the vehicle that the performance data is generated for. |
| Telematics Provider | Telematics provider who sends the performance data. |
| Asset Category | Type of the asset that's related to an asset operation, such as a vehicle or any other asset. |
| Asset | ID of the asset related to an asset operation cycle. |
| Asset Performance Summary | ID of the asset’s performance record. |