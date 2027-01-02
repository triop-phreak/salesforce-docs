---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: efee450d3cee727a736e7689287ed12151b9dbdd28e14df64d87c4111b3d4b04
title: Omni Analytics Log Create Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/omnistudio/omnistudio-api/responses/connect-responses-omni-analytics-log-create.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-omni-analytics-log-create.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f6f942174d8da4eebadebdf772eaf21dddb1bc3e22f6fb270aaff06ad22f5c09
products:
  - Industry Solutions
---

# Omni Analytics Log Create Details

Result of creating an Omni Analytics log. The event can be created internally, sent to an external vendor, or published as a platform event.

## JSON Example



```nolang
{
  "eventPublishStatus": "Published",
  "externalStatusMesg": "Event accepted by the external analytics vendor.",
  "internalEventId": "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
  "responseId": "Session key for the log entry."
}
```

## Properties

| Property Name         | Type   | Description                                                                                                          | Filter Group and Version | Available Version |
| --------------------- | ------ | -------------------------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `eventPublishStatus`  | String | Platform event publish status, when platform event publishing is enabled.                                       | Small, 60.0              | 60.0              |
| `externalStatusMesg`  | String | Status message from the external analytics vendor, when an external vendor is enabled.                            | Small, 60.0              | 60.0              |
| `internalEventId`     | String | 36-character unique identifier of the Omni Analytics log record created for an internal event, when internal events are enabled. | Small, 60.0              | 60.0              |
| `responseId`          | String | Session key for the log entry.                                                                                    | Small, 60.0              | 60.0              |
