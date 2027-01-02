---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 984cd32ee93214c4d77da31c860dc9b16a1e11452ce0396ce7b0c5767bf85437
title: Decision Table Definition Version (GET, PATCH, DELETE)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/resources/business-rules-engine/connect-resources-decision-table-version.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-decision-table-version.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 443528d28123b5fbcb1cc9a362fad8421c25d3a630ce7963e360e247f4a2bcfd
products:
  - Industry Solutions
---

# Decision Table Definition Version (GET, PATCH, DELETE)

Get, update, or delete one version of a versioned CSV decision table. A version can contain up to 100,000 rows.

## Resource



```nolang
/connect/business-rules/decision-table/definitions/${decisionTableId}/versions/${versionNumber}
```

The {decisionTableId} parameter is the ID of the decision table. The ID has the key prefix `0lD`.

The {versionNumber} parameter is the version number. This value is an integer, not a record ID.

## Resource Example



```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/business-rules/decision-table/definitions/0lDxx00000001s9EAA/versions/1
```

{yourInstance} is the domain name of your Salesforce instance.

## Available Version

67.0

## Requires Chatter

No

## HTTP Methods

GET, PATCH, DELETE

## Request Body for PATCH

Include only the properties to update.

You can't edit an active version, except to set `versionStatus` to `Inactive`. You also can't edit a version while it activates or while a CSV upload is in progress. You can't deactivate the last active version of a decision table if a flow or an active expression set references the table.

### JSON Example



```nolang
{
  "startDate": "2025-01-15T00:00:00Z",
  "endDate": "2025-06-30T00:00:00Z",
  "rank": 2
}
```

### Properties

| Name | Type | Description | Required or Optional | Available Version |
| --- | --- | --- | --- | --- |
| `description` | String | Description of the version. | Optional | 67.0 |
| `endDate` | String | Date and time when the version is no longer effective, in ISO 8601 format, such as `2025-12-31T00:00:00Z`. To remove the end date, set this value to `null` or an empty string. | Optional | 67.0 |
| `name` | String | Name of the version. The name is unique within the decision table. | Optional | 67.0 |
| `rank` | Integer | Priority of the version when more than one active version is effective at the same time. Each rank is unique within the decision table. | Optional | 67.0 |
| `startDate` | String | Date and time when the version becomes effective, in ISO 8601 format, such as `2025-07-01T00:00:00Z`. | Optional | 67.0 |
| `versionNumber` | Integer | Number of the version. The number is unique within the decision table. You can't change the version number after the version has data rows. | Optional | 67.0 |
| `versionStatus` | String | Status of the version. Valid values are `Draft`, `Active`, and `Inactive`. Don't set `ActivationInProgress`. The API sets it while a version activates. Setting the status to `Active` starts activation. The response shows the status that you requested. To get the current status, send a GET request. | Optional | 67.0 |

## Response Body for GET and PATCH

[Decision Table Version Output](https://developer.salesforce.com/docs/industries/responses/connect-responses-decision-table-version-output.md)

The response includes `version`.

## Response Body for DELETE

A successful delete returns HTTP 204 with an empty body. You can't delete an active version. Set `versionStatus` to `Inactive`, and then delete the version.
