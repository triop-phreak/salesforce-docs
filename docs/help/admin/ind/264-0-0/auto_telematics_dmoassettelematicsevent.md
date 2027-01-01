---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 68255e5bdc3475875deef2d0e469534edc2d31faa8ef94530f605f2b7b46f885
title: Asset Telematics Event Data Model Object
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_telematics_dmoassettelematicsevent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_telematics_dmoassettelematicsevent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 840eba02893ed76e3ebd2b661a185751570c37497ab16fa4b56e17f2cc2dd33f
description: Use the Asset Telematics Event telematics data model object in Data Cloud to store data about the critical, non-critical, or actionable events triggered by sensors in an asset. If you ingest telematics information about vehicle performance and driver behavior, use this object in combination with the Vehicle Telematics Event object. You can apply transformations to the raw sensor data in Data Cloud and build actionable segments and insights that help you personalize the notifications, offers, and marketing journeys for the customer.
products:
  - Automotive
release: "264"
---
# Asset Telematics Event Data Model Object

Use the Asset Telematics Event telematics data model object in Data Cloud to store data about the critical, non-critical, or actionable events triggered by sensors in an asset. If you ingest telematics information about vehicle performance and driver behavior, use this object in combination with the Vehicle Telematics Event object. You can apply transformations to the raw sensor data in Data Cloud and build actionable segments and insights that help you personalize the notifications, offers, and marketing journeys for the customer.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## Fields in the Data Model Object

 
| Field | Description |
| --- | --- |
| Telematics Event ID | ID of the telematics event related to an asset. |
| Telematics Provider ID | ID of the telematics provider that generated an event related to the asset. |
| Asset Unique Identifier | Unique identifier of the asset such as the serial number or vehicle identification number. |
| Category | Category of the telematics event generated for the asset, such as vehicle malfunctions. |
| Type | Type of the telematics event generated for the asset, such as engine issues. |
| Subtype | Subtype of the telematics event generated for the asset, such as engine overheating. |
| Triggered Date | Date when the telematics event was triggered for the asset. |
| Sent Date | Date when a telematics event was sent to Data Cloud for the asset. |
| Priority | Priority of the telematics event generated for the asset. |
| Correlation ID | ID of the telematics event correlated to the telematics event generated for the asset. |
| Asset Type | Type of asset that the telematics event was generated for. |
| Asset ID | ID of the asset that the telematics event was generated for. |