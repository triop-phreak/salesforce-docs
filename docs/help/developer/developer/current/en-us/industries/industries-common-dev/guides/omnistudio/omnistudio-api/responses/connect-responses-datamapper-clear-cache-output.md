---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ed67e00616f4e2bcfefe46d3e5944cb9931ff7ff2c81ce541dd519d7a22753cb
title: Data Mapper Cache Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/omnistudio/omnistudio-api/responses/connect-responses-datamapper-clear-cache-output.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-datamapper-clear-cache-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bb7891d7a472d932d0d8398eaeb80d34c6d253b7141e113088457793523195b4
products:
  - Industry Solutions
---

# Data Mapper Cache Details

Output representation of the cache details that are cleared for the specified data mappers.

## JSON Example



```nolang
{
  "error": "Specify a Data Mapper name",
  "responseList": [
    {
      "error": "Specify a Data Mapper name",
      "status": false
    }
  ],
  "status": false
}
```

## Properties

| Property Name  | Type                                                                                       | Description                                                                    | Filter Group and Version | Available Version |
| -------------- | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------ | ----------------- |
| `error`        | String                                                                                     | Error message if the operation fails.                                          | Small, 64.0              | 64.0              |
| `responseList` | [Data Mapper Clear Cache Response](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-datamapper-clear-cache-response.md)[] | List of responses that are generated during the clear cache process.           | Small, 64.0              | 64.0              |
| `status`       | Boolean                                                                                    | Indicates whether the cache is cleared successfully (`true`) or not (`false`). | Small, 64.0              | 64.0              |
