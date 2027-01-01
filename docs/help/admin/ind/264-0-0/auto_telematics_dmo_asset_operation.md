---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 769aabbd33aa1ba0e81b3c38cd6cade557ca5a8e349c6872098c3e4bcf29f52d
title: Asset Operation Data Model Object
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_telematics_dmo_asset_operation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_telematics_dmo_asset_operation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c724f65645e458d967351090069bf64b06d18cc6f32c060f69db6b7987589adc
description: Use the Asset Operation telematics data model object in Data Cloud to store the data related to the operation cycle of an asset. To bring in the data related to assets such as machines, charging stations, and trailers, use this object to represent the details of an operation cycle of the asset. If you bring in the data related to vehicles, use the Vehicle Trip object to store the data about the single run of a vehicle.
products:
  - Automotive
release: "264"
---
# Asset Operation Data Model Object

Use the Asset Operation telematics data model object in Data Cloud to store the data related to the operation cycle of an asset. To bring in the data related to assets such as machines, charging stations, and trailers, use this object to represent the details of an operation cycle of the asset. If you bring in the data related to vehicles, use the Vehicle Trip object to store the data about the single run of a vehicle.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## Fields in the Data Model Object

 
| Field | Description |
| --- | --- |
| Asset Operation ID | ID of an asset operation. |
| Telematics Provider | ID of a telematics provider. |
| Asset Unique Identifier | Unique identifier of the asset, such as the serial number or the vehicle identification number. |
| Shift ID | ID of the shift that's related to the asset operation. |
| Shift Start Time | Start date and time of a shift for the asset operation cycle. |
| Shift End Time | End date and time of a shift for the asset operation cycle. |
| Run Duration | Run duration of the asset operation. |
| Run Duration Unit of Measure | Unit of measure for the asset operation run duration. |
| Idle Duration | Duration when the asset operation was idle. |
| Idle Duration Unit of Measure | Unit of measure for the asset operation idle duration. |
| Internal Organization | Internal business unit related to the asset that data is generated for. |
| Operator ID | ID of the operator related to the asset that data is generated for. |
| Pause Duration | Duration when the asset operation was paused. |
| Pause Duration Unit of Measure | Unit of measure for the asset operation pause duration. |
| Asset Category | Category of asset that's related to the asset operation, such as a vehicle or any other asset. |
| Asset ID | ID of the asset related to the asset operation cycle. |