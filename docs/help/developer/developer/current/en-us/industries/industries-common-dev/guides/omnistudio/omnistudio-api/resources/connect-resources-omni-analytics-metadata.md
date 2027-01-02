---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5b3400f118ddb3f09daae0e5d74552eceff8529d54e9f40ba1c4502373ceaf68
title: Omni Analytics Metadata (GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/omnistudio/omnistudio-api/resources/connect-resources-omni-analytics-metadata.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-omni-analytics-metadata.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3b027ff76a57cd8ef00f78ab54a6e9e12851f4bb38ff1a5e596997935c4397a4
products:
  - Industry Solutions
---

# Omni Analytics Metadata (GET)

Retrieve Omni Analytics metadata, including org-wide settings, tracking components, tracking groups, and external tracking definitions. Unauthenticated users can call this resource in API version 63.0 and later.

## Resource



```nolang
/connect/omni-analytics/analytics-metadata
```

## Resource Example



```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/omni-analytics/analytics-metadata
```

{yourInstance} is the domain name of your Salesforce instance.

## Available Version

60.0

## HTTP Methods

GET

## Request Parameters for GET

| Parameter Name            | Type    | Description                                                                                                                                              | Required or Optional | Available Version |
| ------------------------- | ------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `externalTrackingDefName` | String  | Unique name of an external tracking definition. Use this query parameter to return metadata for that definition.                                    | Optional             | 60.0              |
| `fetchSettings`           | Boolean | Indicates whether the response includes the org-wide Omni Analytics settings. Valid values are `true` and `false`.                                      | Optional             | 60.0              |
| `groupName`               | String  | Unique name of a tracking group. Use this query parameter to return metadata for that group.                                                        | Optional             | 60.0              |
| `isActive`                | Boolean | Indicates whether to return only active metadata. Valid values are `true` and `false`.                                                                  | Optional             | 60.0              |

## Response Body for GET

[Omni Analytics Metadata](https://developer.salesforce.com/docs/industries/industries-common-dev/responses/connect-responses-omni-analytics-metadata.md)
