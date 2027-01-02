---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 29235647f1a736cbf627c17ecc6ed80d734e6582a3d9539a5b628c49218c792d
title: ConnectApi.DecisionTableBulkLookupOptions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/input-classes/apex-connectapi-input-decision-table-bulk-lookup-options.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-connectapi-input-decision-table-bulk-lookup-options.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 87cd8aded58ea6ba274d0499899d06b0c7da1d4e325b956c39f1a2c221d90cf4
products:
  - Industry Solutions
---

# ConnectApi.DecisionTableBulkLookupOptions

Input representation of the lookup options for a versioned CSV decision table. The API ignores these options for any other decision table type.

| Property        | Type                                                                                                                                         | Description                                                                                                                                                  | Required or Optional | Available Version |
| --------------- | -------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------- | ----------------- |
| `effectiveDate` | [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string) | Effective date in ISO 8601 format, such as `2022-12-03T10:15:30Z`. The API uses this date to resolve the version number when `versionNumber` isn't provided. | Optional             | 67.0              |
| `versionNumber` | [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_integer.htm)                          | Version number for the lookup. When `effectiveDate` and `versionNumber` are both provided, the API uses `versionNumber`.                                     | Optional             | 67.0              |
