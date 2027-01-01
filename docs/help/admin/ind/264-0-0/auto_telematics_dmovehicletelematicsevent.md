---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 79f39d67f4e2974ce46cf0109de54e329572e1dbec2319c2dd8185cd6836ef79
title: Vehicle Telematics Event Data Model Object
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_telematics_dmovehicletelematicsevent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_telematics_dmovehicletelematicsevent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 32a8f626bfdccb2b379e2de8f12d72b8715f63fd836cc03ce58f3b8b2b6bd19b
description: Use the Vehicle Telematics Event telematics data model object in Data Cloud to store data about the critical, non-critical, or actionable events triggered by sensors in a vehicle. In addition to the fields available on the Asset Telematics Event object, the Vehicle Telematics Event telematics data model object contains vehicle-specific fields such as odometer reading, cruise status, and ignition status.
products:
  - Automotive
release: "264"
---
# Vehicle Telematics Event Data Model Object

Use the Vehicle Telematics Event telematics data model object in Data Cloud to store data about the critical, non-critical, or actionable events triggered by sensors in a vehicle. In addition to the fields available on the Asset Telematics Event object, the Vehicle Telematics Event telematics data model object contains vehicle-specific fields such as odometer reading, cruise status, and ignition status.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## Fields in the Data Model Object

 
| Field | Description |
| --- | --- |
| Vehicle Telematics Event ID | ID of the telematics event related to a vehicle. |
| Latitude | Latitude of the vehicle's location when the telematics event is generated. |
| Longitude | Longitude of the vehicle's location when the telematics event is generated. |
| Odometer Reading | Odometer reading of the vehicle when the telematics event is generated. |
| Odometer Reading Unit of Measure | Unit of measure for the vehicle's odometer reading. |
| Engine Revolutions per Minute (RPM) | Vehicle's RPM when the telematics event is generated. |
| Cruise Control Status | Cruise control status of the vehicle when the telematics event is generated. |
| Ignition Status | Ignition status of the vehicle when the telematics event is generated. |
| Speed | Speed of the vehicle when the telematics event is generated. |
| Triggered Date | Date when the telematics event is triggered for the vehicle. |
| Sent Date | Date when the telematics event is sent to Data Cloud for an asset. |
| Speed Unit of Measure | Unit of measure for the vehicle's speed. |
| Acceleration | Acceleration of the vehicle when the telematics event is generated. |
| Acceleration Unit of Measure | Unit of measure for the vehicle's acceleration. |
| Vehicle ID | ID of the vehicle that the telematics event is generated for. |
| Telematics Event ID | ID of the telematics event related to an asset. |
| Telematics Provider | ID of the telematics provider that generated the event related to the asset. |
| Asset Unique Identifier | Unique identifier of the asset such as the serial number or vehicle identification number. |
| Event Category | Category of the telematics event generated for the asset, such as vehicle malfunctions. |
| Event Type | Type of the telematics event generated for the asset, such as engine issues. |
| Event Sub Type | Subtype of the telematics event generated for the asset, such as engine overheating. |
| Priority | Priority of the telematics event generated for the asset. |
| Asset ID | ID of the asset that the telematics event was generated for. |