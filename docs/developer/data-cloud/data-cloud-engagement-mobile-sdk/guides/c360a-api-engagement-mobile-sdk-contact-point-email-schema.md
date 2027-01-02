---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a4eb6e1d363e3719e9f7180e8f2abbe8af31588cbdf49eda1c41cb3c73837a28
title: Contact Point Email Schema
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-engagement-mobile-sdk/guides/c360a-api-engagement-mobile-sdk-contact-point-email-schema.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-engagement-mobile-sdk/guide/c360a-api-engagement-mobile-sdk-contact-point-email-schema.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 71a21187245bc0716cda1148c5ca105ee650ef7413b0486e7c78258a821a5763
products:
  - Data 360
---
# Contact Point Email Schema

Use the contact point email schema to capture profile data to map to individual data streams.

| Source Event Property                                                                                               | Target Schema Developer Name      | Field Type | Description                                                                                                                                                                            | CIM Object / Attribute        |
| ------------------------------------------------------------------------------------------------------------------- | --------------------------------- | ---------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------- |
| \<Automatically Assigned>                                                                                           | `eventId`                         | text       | **Required**. Typically, the primary key for the engagement events.                                                                                                                    | -                             |
| \<Automatically Assigned>                                                                                           | `dateTime`                        | dateTime   | **Required**. Used for data partitioning for engagement events. ISO8601 supported format.                                                                                              | -                             |
| \<Automatically Assigned>                                                                                           | `eventType = "contactPointEmail"` | text       | **Required**. The `developerName` of an event defined in the [Web Connector schema](https://help.salesforce.com/s/articleView?id=c360_a_mobile_web_sdk_schema_quick_guide.htm&type=5). | -                             |
| \<Automatically Assigned>                                                                                           | `sessionId`                       | text       | **Required**. The session identifier.                                                                                                                                                  | -                             |
| \<Automatically Assigned>                                                                                           | `deviceId`                        | text       | **Required**. Typically, the primary key for profile events.                                                                                                                           | -                             |
| \<Automatically Assigned>                                                                                           | `category = "Profile"`            | text       | **Required**. Possible values are: <ul><li>`Engagement`</li><li>`Profile`</li></ul>                                                                                                    | -                             |
| \<Automatically Assigned>                                                                                           | `channel = "mobile"`              | text       | The SDK event channel. For Engagement Mobile SDK, the value is `mobile`.                                                                                                               | -                             |
| `email`                                                                                                             | `email`                           | text       | **Required**. The user’s email address.                                                                                                                                                | Contact Point Email           |
| \<Automatically Assigned when [Location Tracking](https://developer.salesforce.com/docs/data/data-cloud-engagement-mobile-sdk/guide/c360a-api-engagement-mobile-sdk-location-tracking.md) is allowed> | `longitude`                       | number     | The longitudinal coordinate, in decimal degrees, reported by the device at the time the event was captured.                                                                            | Engagement / Device Longitude |
| \<Automatically Assigned when [Location Tracking](https://developer.salesforce.com/docs/data/data-cloud-engagement-mobile-sdk/guide/c360a-api-engagement-mobile-sdk-location-tracking.md) is allowed> | `latitude`                        | number     | The latitudinal coordinate, in decimal degrees, reported by the device at the time the event was captured.                                                                             | Engagement / Device Latitude  |
