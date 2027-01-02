---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bd180044107be6f17e1994656fb095f0eb2ed74a60599aa07895b923c49d33f8
title: Decision Table Definition Versions (GET, POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/resources/business-rules-engine/connect-resources-decision-table-versions.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-decision-table-versions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bb10d2f6221916c0f75431b462de450a95c96569644626307210e4cf855329b4
products:
  - Industry Solutions
---

# Decision Table Definition Versions (GET, POST)

Get the versions of a versioned CSV decision table, or create a version. A version can contain up to 100,000 rows.

## Resource



```nolang
/connect/business-rules/decision-table/definitions/${decisionTableId}/versions
```

The {decisionTableId} parameter is the ID of the decision table. The ID has the key prefix `0lD`.

## Resource Example



```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/business-rules/decision-table/definitions/0lDxx00000001s9EAA/versions
```

{yourInstance} is the domain name of your Salesforce instance.

## Available Version

67.0

## Requires Chatter

No

## HTTP Methods

GET, POST

## Request Body for POST

A decision table can have up to 10 versions, and each version can have up to 100,000 rows. You can create a version only for a versioned CSV decision table. If the table already has 10 versions, the request fails.

### JSON Example



```nolang
{
  "name": "Q3 2025 Pricing",
  "description": "Pricing rules for the third quarter.",
  "versionNumber": 1,
  "startDate": "2025-07-01T00:00:00Z",
  "endDate": "2025-12-31T00:00:00Z",
  "rank": 1,
  "versionStatus": "Draft"
}
```

### Properties

| Name | Type | Description | Required or Optional | Available Version |
| --- | --- | --- | --- | --- |
| `copyFromExistingVersionNumber` | Integer | Number of an existing version. The API copies the data rows of that version into the new version. The number is different from `versionNumber`. | Optional | 67.0 |
| `description` | String | Description of the version. | Optional | 67.0 |
| `endDate` | String | Date and time when the version is no longer effective, in ISO 8601 format, such as `2025-12-31T00:00:00Z`. If you don't set this value, the version has no end date. | Optional | 67.0 |
| `name` | String | Name of the version. The name is unique within the decision table. | Required | 67.0 |
| `rank` | Integer | Priority of the version when more than one active version is effective at the same time. Each rank is unique within the decision table. | Required | 67.0 |
| `startDate` | String | Date and time when the version becomes effective, in ISO 8601 format, such as `2025-07-01T00:00:00Z`. | Required | 67.0 |
| `versionNumber` | Integer | Number of the version. The number is unique within the decision table. | Required | 67.0 |
| `versionStatus` | String | Status of the version. Valid values are `Draft`, `Active`, and `Inactive`. Don't set `ActivationInProgress`. The API sets it while a version activates. The default value for a new version is `Draft`. Setting the status to `Active` starts activation. The response shows the status that you requested. To get the current status, send a GET request. | Optional | 67.0 |

## Response Body for GET and POST

[Decision Table Version Output](https://developer.salesforce.com/docs/industries/responses/connect-responses-decision-table-version-output.md)

For GET, the response includes `versions` and `totalCount`. For POST, the response includes `version`.
