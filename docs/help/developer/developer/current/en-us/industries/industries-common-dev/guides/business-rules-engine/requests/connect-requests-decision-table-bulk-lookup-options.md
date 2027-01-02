---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 04dff7a4d2969d856bae73a4e66cf6e9b5160a03ce6a620986d1e0f3c7b4970b
title: Decision Table Bulk Lookup Options
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/requests/connect-requests-decision-table-bulk-lookup-options.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-decision-table-bulk-lookup-options.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8de994f90098f741308599c18ac65a7b77d01782169e35cb6544c8ac4a5558c0
products:
  - Industry Solutions
---

# Decision Table Bulk Lookup Options

Input representation of the lookup options for a versioned CSV decision table. The API ignores these options for any other decision table type.

## Properties

| Name            | Type    | Description                                                                                                                                                  | Required or Optional | Available Version |
| --------------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------- | ----------------- |
| `effectiveDate` | String  | Effective date in ISO 8601 format, such as `2022-12-03T10:15:30Z`. The API uses this date to resolve the version number when `versionNumber` isn't provided. | Optional             | 67.0              |
| `versionNumber` | Integer | Version number for the lookup. When `effectiveDate` and `versionNumber` are both provided, the API uses `versionNumber`.                                     | Optional             | 67.0              |
