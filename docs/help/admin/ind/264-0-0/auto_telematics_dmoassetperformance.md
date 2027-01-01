---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ea11acd74b62d1dabb7918b9c70d05f869213330a728a4391eecffe364878f7c
title: Asset Performance Summary Data Model Object
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_telematics_dmoassetperformance.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_telematics_dmoassetperformance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fdc61448185d1a2f0df884e56f4ef5256702d7fdf6bd95739cbea086ebe99d8b
description: Use the Asset Performance Summary telematics data model object in Data Cloud to store the data about an asset’s performance over a period. To bring in the data related to assets such as heavy machinery, charging stations, or trailers, use this object to represent the performance summary of the asset. If you bring in the data related to vehicles, use the Vehicle Performance Summary object to store the data about the performance of a vehicle.
products:
  - Automotive
release: "264"
---
# Asset Performance Summary Data Model Object

Use the Asset Performance Summary telematics data model object in Data Cloud to store the data about an asset’s performance over a period. To bring in the data related to assets such as heavy machinery, charging stations, or trailers, use this object to represent the performance summary of the asset. If you bring in the data related to vehicles, use the Vehicle Performance Summary object to store the data about the performance of a vehicle.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## Fields in the Data Model Object

 
| Field | Description |
| --- | --- |
| Asset Performance Summary ID | ID of an asset's performance record. |
| Telematics Provider | ID of the telematics event provider that generates the data for the asset's performance. |
| Asset Unique Identifier | Unique identifier of the asset, such as the serial number and the vehicle identification number. |
| Effective Start Date | Date from when the asset performance data is effective. |
| Effective End Date | Date until when the asset performance data is effective. |
| Shift Count | Total number of shifts related to the asset for which the performance data is generated. |
| Operator Violation Count | Total number of operator violations related to the asset for which the performance data is generated. |
| Critical Event Count | Total number of critical events related to the asset for which the performance data is generated. |
| Fault Event Count | Total number of fault events related to the asset for which the performance data is generated. |
| Internal Organization | Internal business unit related to a vehicle for which the performance data is generated. |
| Asset Category | Type of asset that's related to the asset operation, such as a vehicle or any other asset. |
| Asset ID | ID of the asset related to the asset operation cycle. |