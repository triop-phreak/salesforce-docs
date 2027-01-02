---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f02c212bcee169e9d9f1a27936b68f587b6c28f47d67153a4a03dea684d390bd
title: Decision Table Version Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/requests/connect-requests-decision-table-version-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-decision-table-version-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 395e8804462ff31c7fa146a4c7562b877ba37e8cd373be58440041c5df4c735d
products:
  - Industry Solutions
---

# Decision Table Version Input

Input representation of a decision table version. Use this input to create or update a version of a versioned CSV decision table. A decision table can have up to 10 versions, and each version can have up to 100,000 rows.

## JSON Example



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

## Properties

| Name | Type | Description | Required or Optional | Available Version |
| --- | --- | --- | --- | --- |
| `copyFromExistingVersionNumber` | Integer | Number of an existing version. The API copies the data rows of that version into the new version. The number is different from `versionNumber`. The API ignores this value on PATCH. | Optional on POST. Ignored on PATCH. | 67.0 |
| `description` | String | Description of the version. | Optional | 67.0 |
| `endDate` | String | Date and time when the version is no longer effective, in ISO 8601 format, such as `2025-12-31T00:00:00Z`. If you don't set this value on POST, the version has no end date. To remove the end date on PATCH, set this value to `null` or an empty string. | Optional | 67.0 |
| `name` | String | Name of the version. The name is unique within the decision table. | Required on POST. Optional on PATCH. | 67.0 |
| `rank` | Integer | Priority of the version when more than one active version is effective at the same time. Each rank is unique within the decision table. | Required on POST. Optional on PATCH. | 67.0 |
| `startDate` | String | Date and time when the version becomes effective, in ISO 8601 format, such as `2025-07-01T00:00:00Z`. | Required on POST. Optional on PATCH. | 67.0 |
| `versionNumber` | Integer | Number of the version. The number is unique within the decision table. On PATCH, the number in the URL identifies the version, and a value in the body renumbers it. You can't change the version number after the version has data rows. | Required on POST. Optional on PATCH. | 67.0 |
| `versionStatus` | String | Status of the version. Valid values are `Draft`, `Active`, and `Inactive`. Don't set `ActivationInProgress`. The API sets it while a version activates. The default value for a new version is `Draft`. Setting the status to `Active` starts activation. The response shows the status that you requested. To get the current status, send a GET request. | Optional | 67.0 |
