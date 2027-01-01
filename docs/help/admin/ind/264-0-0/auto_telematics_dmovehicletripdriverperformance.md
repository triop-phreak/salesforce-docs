---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 442b16db438229bcb2556d430932d52839f80cfb44f28a54fe44d2758fbd38c5
title: Vehicle Trip Driver Behavior Data Model Object
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_telematics_dmovehicletripdriverperformance.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_telematics_dmovehicletripdriverperformance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 589b0b067058a3b9ab6e7d3b2dac830af5a4e0771eeac49c2a0e883c9380d09a
description: Use the Vehicle Trip Driver Behavior telematics data model object in Data Cloud to store data about a driver’s performance and behavior during the single trip of a vehicle. In addition to the fields available on the Asset Operation Operator Behavior object, the Vehicle Trip Driver Behavior telematics data model object contains vehicle-specific fields such as braking style, maximum speed, and vehicle trip ID.
products:
  - Automotive
release: "264"
---
# Vehicle Trip Driver Behavior Data Model Object

Use the Vehicle Trip Driver Behavior telematics data model object in Data Cloud to store data about a driver’s performance and behavior during the single trip of a vehicle. In addition to the fields available on the Asset Operation Operator Behavior object, the Vehicle Trip Driver Behavior telematics data model object contains vehicle-specific fields such as braking style, maximum speed, and vehicle trip ID.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## Fields in the Data Model Object

 
| Field | Description |
| --- | --- |
| Vehicle Trip Driver Behavior ID | ID of a driver's performance record for a trip. |
| Operator | ID of an asset's operator whose performance data is generated. |
| Operation Shift Part Count | Number of parts in a single shift of an asset operation. |
| Asset Operation Style | Operation style of an asset operator, such as aggressive, harsh, or inconsistent. |
| Using Phone | Indicates whether the asset operator was using phone during an operation (true) or not (false). |
| Smoking | Indicates whether the asset operator was smoking during an operation (true) or not (false). |
| Idle | Indicates whether the asset operator was idle during an operation (true) or not (false). |
| Asset Operation ID | ID of the asset operation that the operator's performance data is generated for. |
| Asset Participant | ID of the contact who is the asset operator. |
| Internal Organization | Internal organization related to the vehicle that the data of a driver’s performance during a single trip is generated for. |
| Vehicle Trip | Vehicle trip that the driver's performance data is generated for. |
| Speed Unit of Measure | Unit of measure for the speed of the vehicle during the trip that the driver's performance data is generated for. |
| Speed Type | Speed type of the driver during the trip that the driver's performance data is generated for. |
| Collision Count | Number of collisions during the trip that the data about the driver's performance is generated for. |
| Maximum Engine Revolutions per Minute | Maximum engine revolutions per minute of the vehicle during the trip that data about the driver's performance is generated for. |
| Maximum Speed | Maximum speed of the vehicle during the trip that the data about the driver's performance is generated for. |
| Braking Style | Braking style of the vehicle during the trip that the data about the driver's performance is generated for. |
| Geofence Crossed | Indicates whether the geofence was crossed (true) or not (false) during the trip that the data about the driver's performance is generated for. |