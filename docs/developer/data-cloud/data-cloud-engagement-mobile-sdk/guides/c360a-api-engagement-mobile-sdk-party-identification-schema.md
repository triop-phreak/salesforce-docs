---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 65571fea24b249fccd25204b319cca1c623f87ce8c2d782cd0617935ad249ee1
title: Party Identification Schema
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-engagement-mobile-sdk/guides/c360a-api-engagement-mobile-sdk-party-identification-schema.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-engagement-mobile-sdk/guide/c360a-api-engagement-mobile-sdk-party-identification-schema.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 71d45b8140cfbb31b83736d6de7f12fdcc3eccb6ebe8a9d382e12b2c116e05b0
products:
  - Data 360
---
# Party Identification Schema

Use the party identification schema to capture profile data to map to individual data streams.

| Source Event Property                                                                                              | Target Schema Developer Name        | Field Type | Description                                                                                                                                                                            | CIM Object / Attribute                          |
| ------------------------------------------------------------------------------------------------------------------ | ----------------------------------- | ---------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------- |
| \<Automatically Assigned>                                                                                          | `eventId`                           | text       | **Required**. Typically, the primary key for the engagement events.                                                                                                                    | -                                               |
| \<Automatically Assigned>                                                                                          | `dateTime`                          | datetime   | **Required**. Used for data partitioning for engagement events. ISO8601 supported format.                                                                                              | -                                               |
| \<Automatically Assigned>                                                                                          | `eventType = "partyIdentification"` | text       | **Required**. The `developerName` of an event defined in the [Web Connector schema](https://help.salesforce.com/s/articleView?id=c360_a_mobile_web_sdk_schema_quick_guide.htm&type=5). | -                                               |
| \<Automatically Assigned>                                                                                          | `sessionId`                         | text       | **Required**. The identifier of the session.                                                                                                                                           | -                                               |
| \<Automatically Assigned>                                                                                          | `deviceId`                          | text       | **Required**. Typically, the primary key for profile events.                                                                                                                           | Party Identification /Party Identification Id   |
| \<Automatically Assigned>                                                                                          | `category = "Profile"`              | text       | **Required**. Possible values are: <ul><li>`Engagement`</li><li>`Profile`</li></ul>                                                                                                    | -                                               |
| \<Automatically Assigned>                                                                                          | `channel = "mobile"`                | text       | The SDK event channel. For Engagement Mobile SDK, the value is `mobile`.                                                                                                               | -                                               |
| `IDName`                                                                                                           | `iDName`                            | text       | **Required**. The party identification name.                                                                                                                                           | Party Identification /Identification Name       |
| `IDType`                                                                                                           | `iDType`                            | text       | **Required**. The party identification type.                                                                                                                                           | Party Identification /Party Identification Type |
| `userId`                                                                                                           | `userId`                            | text       | **Required**. The user identifier in the party.                                                                                                                                        | Party Identification /Identification Number     |
| \<Automatically Assigned if [Location Tracking](https://developer.salesforce.com/docs/data/data-cloud-engagement-mobile-sdk/guide/c360a-api-engagement-mobile-sdk-location-tracking.md/) is allowed> | `longitude`                         | number     | The longitudinal coordinate in decimal degrees reported by the device at the time the event was captured.                                                                              | Engagement / Device Longitude                   |
| \<Automatically Assigned if [Location Tracking](https://developer.salesforce.com/docs/data/data-cloud-engagement-mobile-sdk/guide/c360a-api-engagement-mobile-sdk-location-tracking.md/) is allowed> | `latitude`                          | number     | The latitudinal coordinate in decimal degrees reported by the device at the time the event was captured.                                                                               | Engagement / Device Latitude                    |
