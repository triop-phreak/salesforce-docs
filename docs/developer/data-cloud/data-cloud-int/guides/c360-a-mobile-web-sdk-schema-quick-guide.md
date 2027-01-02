---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a3b117393f5d7ca926ea4962a46d69ab4f77180c4270a537b76afc62c938e5b7
title: Mobile and Web SDK Schema Quick Guide for Data 360
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/c360-a-mobile-web-sdk-schema-quick-guide.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-mobile-web-sdk-schema-quick-guide.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0386d6892efeabbdab083b0c9eecd2f566ed314968123f3781f706fcfeaafe30
products:
  - Data 360
---
# Mobile and Web SDK Schema Quick Guide for Data 360

A Mobile and Web SDK schema is a collection of event definitions used in Data 360. You can find more examples of the schema in the API Developer Guide for Data 360.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

| Edition Table                                                                                                                                                               |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Available in: **All Editions** supported by Data 360. See [Data 360 edition availability](https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&type=5). |

## Schema Requirements

When you upload a JSON schema for your mobile or web application connector, populate the six mandatory fields. If these fields are empty or missing in your JSON file, an error message appears and you're asked to reupload the schema with the correct data.

- deviceId
- eventId
- dateTime
- eventType
- category
- sessionId

For more information on how JSON data is structured, see the Data 360 section of the Salesforce Interactions SDK.

## Event

Engagement and profile events are stored in the same structure. The event must contain a masterLabel, developerName, and category.

| Field Name    | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| ------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| masterLabel   | <ul><li>Convenient Event name for display purposes only.</li><li>Limited to 80 characters.</li><li>Allows spaces and most characters.</li><li>Generally is the same as the developer name but with spaces and special characters.</li></ul>                                                                                                                                                                                                                                                                                                                                                                                                   |
| developerName | <ul><li>Name of the Event used throughout the system. The developer must use these names when submitting events to the beacon.</li><li>Must be a unique name across all events in the mobile, web, ingest API application.</li><li>Limited to 80 characters. When used in a data stream, anything longer than 40 characters gets truncated with a hash.</li><li>developerName is a Salesforce setup entity, so special characters aren’t allowed. Alphanumeric only. Must start with a letter.</li><li>Non-Salesforce supported developer names are updated to satisfy name requirements. Spaces are replaced with '\_', and so on.</li></ul> |
| category      | Engagement or Profile or Other.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |

**note:** Server-to-server connections also support the "Other" category.

## Event Fields

This table shows the basic definition of the event field components.

| Field Name          | Required or Optional | Description                                                                                                                                                                                                                                                                                                                                                                                                                          |
| ------------------- | -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| dataType            | Required             | <ul><li>Three options: Text, DateTime, Number</li><li>date field values must be ISO8601 format (`yyyy-MM-dd'T'HH:mm:ss.SSS'Z'`)</li></ul>                                                                                                                                                                                                                                                                                            |
| masterLabel         | Required             | <ul><li>Convenient Event name for display purposes only.</li><li>Limited to 80 characters.</li><li>Allows spaces and most characters.</li></ul>                                                                                                                                                                                                                                                                                      |
| developerName       | Required             | <ul><li>The name of the Event Field and must be unique across all fields in the same event.</li><li>Limited to 80 characters.</li><li>developerName is a Salesforce Setup entity, so special characters aren't allowed.</li><li>Alphanumeric only. Must start with a letter.</li><li>Non-Salesforce supported developer names are updated to satisfy name requirements. That is, spaces are replaced with '\_', and so on.</li></ul> |
| DeviceManufacturer  | Optional             | <ul><li>Derived from user agent string for device manufacturer</li><li>Apple or Samsung</li></ul>                                                                                                                                                                                                                                                                                                                                    |
| IsBrowser           | Optional             | <ul><li>Derived from user agent string for browser</li><li>Boolean</li></ul>                                                                                                                                                                                                                                                                                                                                                         |
| BrowserName         | Optional             | <ul><li>Derived from user agent string for browser name</li><li>Such as Safari or Microsoft Edge</li></ul>                                                                                                                                                                                                                                                                                                                           |
| BrowserRenderEngine | Optional             | <ul><li>Derived from browser rendering engine for user agent data</li><li>WebKit, WebKit/Blink, or EdgeHTML/Blink</li></ul>                                                                                                                                                                                                                                                                                                          |
| BrowserVendor       | Optional             | <ul><li>Derived from user agent string for browser vendor</li><li>Apple, Samsung, or Microsoft</li></ul>                                                                                                                                                                                                                                                                                                                             |
| BrowserVersion      | Optional             | <ul><li>Derived from user agent string for</li><li>browser version number</li><li>For example, 17.4.1</li></ul>                                                                                                                                                                                                                                                                                                                      |
| DeviceModel         | Optional             | <ul><li>Derived from user agent string for device model</li><li>iPhone, Mac, or Galaxy S10</li></ul>                                                                                                                                                                                                                                                                                                                                 |
| DeviceType          | Optional             | <ul><li>Derived from user agent string for device type</li><li>Smartphone or Desktop</li></ul>                                                                                                                                                                                                                                                                                                                                       |
| OSFamily            | Optional             | <ul><li>Derived from user agent string for OS family</li><li>iOS, macOS, or Android</li></ul>                                                                                                                                                                                                                                                                                                                                        |
| OSVendor            | Optional             | <ul><li>Derived from user agent string for</li><li>OS vendor</li><li>Apple, Google, or Microsoft Corporation</li></ul>                                                                                                                                                                                                                                                                                                               |
| OSVersion           | Optional             | <ul><li>Derived from user agent string for OS version number</li><li>Such as IOS 17 or Android 12</li></ul>                                                                                                                                                                                                                                                                                                                          |
| UserAgent           | Optional             | <ul><li>Derived from raw user agent for user agent data</li></ul>                                                                                                                                                                                                                                                                                                                                                                    |
| isDataRequired      | Optional             | <ul><li>Defaults to false when not indicated</li><li>When true, it indicates that this field must be sent when the parent event is sent to the beacon.</li></ul>                                                                                                                                                                                                                                                                     |
| primaryIndexOrder   | Optional             | <ul><li>Value must be 1 for the event field that's used as a primary key.</li><li>Value is important when mapping data stream DLO to DMO entities.</li><li>Be careful with engagement events because all engagement events are combined into a single DLO. Set all engagement event schemas to the same field as primaryIndexOrder.</li></ul>                                                                                        |

There are six specially named event fields that must be included for all engagement and profile event schemas. The schema fails to be imported without these field developer names. All field names are text except for dateTime.

| Event Field | Field type | Notes                                                                                                                |
| ----------- | ---------- | -------------------------------------------------------------------------------------------------------------------- |
| deviceId    | text       | Usually the primary key for profile events.                                                                          |
| eventId     | text       | Usually the primary key for engagement events.                                                                       |
| dateTime    | datetime   | Especially important for engagement events, which also are used for data partitioning. Supports ISO8601 format only. |
| eventType   | text       |                                                                                                                      |
| category    | text       |                                                                                                                      |
| sessionId   | text       |                                                                                                                      |

## Schema Changes

Schemas must be backwards-compatible. After a schema is uploaded, the user:

- Can't update their schema by adding a new required field (breaks backwards compatibility).
- Can't update or rename any existing field.
- Can add new optional (isDataRequired=false) fields to an existing schema.

## See Also
- _Download_: [Example Schema](https://cdn.c360a.salesforce.com/cdp/schemas/260/web-connector-schema.json)
