---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a4df889167702e7d32c22ac5ce35f27b7e2796e1b4b7b0406d1d9217e49ef438
title: Contact Point Phone Schema
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-engagement-mobile-sdk/guides/c360a-api-engagement-mobile-sdk-contact-point-phone-schema.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-engagement-mobile-sdk/guide/c360a-api-engagement-mobile-sdk-contact-point-phone-schema.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 54d35474da9f25f8839bc8b095f5e14e2edad3b72d87b6fd0ea35c6e1fb95c39
products:
  - Data 360
---
# Contact Point Phone Schema

Use the contact point phone schema to capture profile data to map to individual data streams.

| Source Event Property                                                                                               | Target Schema Developer Name      | Field Type | Description                                                                                                                                                                            | CIM Object / Attribute        |
| ------------------------------------------------------------------------------------------------------------------- | --------------------------------- | ---------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------- |
| \<Automatically Assigned>                                                                                           | `eventId`                         | text       | **Required**. Typically, the primary key for the engagement events.                                                                                                                    | -                             |
| \<Automatically Assigned>                                                                                           | `dateTime`                        | datetime   | **Required**. Used for data partitioning for engagement events. ISO8601 supported format.                                                                                              | -                             |
| \<Automatically Assigned>                                                                                           | `eventType = "contactPointPhone"` | text       | **Required**. The `developerName` of an event defined in the [Web Connector schema](https://help.salesforce.com/s/articleView?id=c360_a_mobile_web_sdk_schema_quick_guide.htm&type=5). | -                             |
| \<Automatically Assigned>                                                                                           | `sessionId`                       | text       | **Required**. The identifier of the session.                                                                                                                                           | -                             |
| \<Automatically Assigned>                                                                                           | `deviceId`                        | text       | **Required**. Typically, the primary key for profile events.                                                                                                                           | -                             |
| \<Automatically Assigned>                                                                                           | `category = "Profile"`            | text       | **Required**. Possible values are: <ul><li>`Engagement`</li><li>`Profile`</li></ul>                                                                                                    | -                             |
| \<Automatically Assigned>                                                                                           | `channel = "mobile"`              | text       | The SDK event channel. For Engagement Mobile SDK the value is `mobile`.                                                                                                                | -                             |
| `phoneNumber`                                                                                                       | `phoneNumber`                     | text       | **Required**. The phone number for the customer.                                                                                                                                       | Contact Point Phone           |
| \<Automatically Assigned when [Location Tracking](https://developer.salesforce.com/docs/data/data-cloud-engagement-mobile-sdk/guide/c360a-api-engagement-mobile-sdk-location-tracking.md) is allowed> | `longitude`                       | number     | The longitudinal coordinate in decimal degrees reported by the device at the time the event was captured.                                                                              | Engagement / Device Longitude |
| \<Automatically Assigned when [Location Tracking](https://developer.salesforce.com/docs/data/data-cloud-engagement-mobile-sdk/guide/c360a-api-engagement-mobile-sdk-location-tracking.md) is allowed> | `latitude`                        | number     | The latitudinal coordinate in decimal degrees reported by the device at the time the event was captured.                                                                               | Engagement / Device Latitude  |
