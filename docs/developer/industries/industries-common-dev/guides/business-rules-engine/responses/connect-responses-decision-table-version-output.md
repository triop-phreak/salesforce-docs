---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 45bc42dd89648b32282f1e90c46f11c8c0953a7557ce2596b5a0f14c118dcf2d
title: Decision Table Version Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/responses/connect-responses-decision-table-version-output.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-decision-table-version-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e0ca8341a147a6ce96bf06afb51a4c7f164cc0499f921093f659c5d2d17bc13f
products:
  - Industry Solutions
---

# Decision Table Version Output

Output representation of the result of a decision table version request.

## JSON Example



```nolang
{
  "code": "200",
  "isSuccess": true,
  "message": "",
  "totalCount": 1,
  "versions": [
    {
      "id": "1hRxx00000004y5EAA",
      "decisionTableId": "0lDxx00000001s9EAA",
      "name": "Q3 2025 Pricing",
      "description": "Pricing rules for the third quarter.",
      "versionNumber": 1,
      "startDate": "2025-07-01T00:00:00Z",
      "endDate": "2025-12-31T00:00:00Z",
      "rank": 1,
      "versionStatus": "Draft",
      "uploadStatus": "",
      "refreshStatus": "",
      "lastSyncDate": "",
      "createdBy": "OrgFarm EPIC",
      "createdOn": "2026-02-09T18:45:40Z"
    }
  ]
}
```

## Properties

| Name         | Type                                                                                      | Description                                                                                                      | Filter Group and Version | Available Version |
| ------------ | ----------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `code`       | String                                                                                    | Response code from the API request.                                                                              | Small, 67.0              | 67.0              |
| `isSuccess`  | Boolean                                                                                   | Indicates whether the API request is successful (`true`) or not (`false`).                                       | Small, 67.0              | 67.0              |
| `message`    | String                                                                                    | Message that the API includes with the response. The message is empty when the request succeeds.                              | Small, 67.0              | 67.0              |
| `totalCount` | Integer                                                                                   | Number of versions on the decision table. The API includes this value when the request gets every version.                                        | Small, 67.0              | 67.0              |
| `version`    | [Decision Table Version Detail](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-decision-table-version-detail.md)       | One decision table version. The API includes this value when the request gets, creates, or updates one version.                                  | Small, 67.0              | 67.0              |
| `versions`   | [Decision Table Version Detail](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-decision-table-version-detail.md)[]     | List of decision table versions. The API includes this value when the request gets every version.                                                | Small, 67.0              | 67.0              |
