---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a3f6759dc3292cbf7ed0a09a96b8eda8482b3d8981802fe60aae96df783f004b
title: Data Mapper Execution Options
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/omnistudio/omnistudio-api/requests/connect-requests-data-mapper-execution-options.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-data-mapper-execution-options.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bdc61f9edc098965addc261aae702c4b437f05f7f99cef0c7088292788cbdb53
products:
  - Industry Solutions
---

# Data Mapper Execution Options

Input representation of the optional parameters for the data mapper execution.

## JSON Example



```nolang
{
  "options": {
    "ignoreCache": false,
    "locale": "en-US"
  }
}
```

## Properties

| Name                         | Type    | Description                                                                                                                                                                                                | Required or Optional | Available Version |
| ---------------------------- | ------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `ignoreCache`                | Boolean | Indicates whether to ignore the cache during the data mapper execution (`true`) or not (`false`).<br>The default value is `false`.                                                                         | Optional             | 64.0              |
| `ignore​MetadataCache`       | Boolean | Indicates whether to ignore the metadata cache during the data mapper execution (`true`) or not (`false`).<br>The default value is `false`.                                                                | Optional             | 64.0              |
| `ignoreMetadata​Permissions` | Boolean | Indicates whether to ignore the metadata permission during the data mapper execution (`true`) or elevate the metadata permission (`false`).<br>The default value is `false`.                               | Optional             | 64.0              |
| `locale`                     | String  | Locale that's applied during the data mapper execution.                                                                                                                                                    | Optional             | 64.0              |
| `resetCache`                 | Boolean | Indicates whether to reset the cache during the data mapper execution (`true`) or not (`false`).<br>If set to `true`, data is fetched from the database instead of cache.<br>The default value is `false`. | Optional             | 64.0              |
| `shouldIgnore​Commit`        | Boolean | Indicates whether to skip committing the transaction data to database (`true`)or not (`false`).<br>The default value is `true`.                                                                            | Optional             | 64.0              |
| `shouldSend​LegacyResponse`  | Boolean | Indicates whether response is displayed in the legacy Apex object format (`true`) or in generic format (`false`).<br>The default value is `false`.                                                         | Optional             | 64.0              |
| `withoutSharing`             | Boolean | Indicates whether the Data Mapper must ignore the user sharing rules while executing the data (`true`) or not (`false`).<br>The default value is `false`.                                                  | Optional             | 64.0              |
