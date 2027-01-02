---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cdb23879f38b028cbb799be77a4fab737bd67a82b5b37460889c35616ad8f684
title: Integration Procedure Cache Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/omnistudio/omnistudio-api/responses/connect-responses-integration-procedure-cache-output.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-integration-procedure-cache-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bc03e964af58d15c01e6c80278e4db85d0b5b1aa4dad238c2e4bf93d60228c9b
products:
  - Industry Solutions
---

# Integration Procedure Cache Details

Output representation of the cache that are cleared for the specified integration procedures.

## JSON Example



```nolang
{
  "error": "Specify a valid cache key.",
  "response": [
    {
      "status": false
    }
  ],
  "status": "Error"
}
```

## Properties

| Property Name  | Type                                                                                                | Description                                                                                                                     | Filter Group and Version | Available Version |
| -------------- | --------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `error`        | String                                                                                              | Error message if the operation fails.                                                                                           | Small, 64.0              | 64.0              |
| `responseList` | [Integration Procedure Cache Response](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-integration-procedure-cache-response.md)[] | List of responses that are generated during the cache clearing process where each response corresponds to a specific cache key. | Small, 64.0              | 64.0              |
| `status`       | Boolean                                                                                             | Indicates whether the cache is cleared successfully (`true`) or not (`false`)                                                   | Small, 64.0              | 64.0              |
