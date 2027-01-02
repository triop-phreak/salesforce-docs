---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b6dc99f59e551d7423f8bc7947fde3f66de8a31bbedbd3f4ee8792c3df736541
title: Integration Procedure Cache Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/omnistudio/omnistudio-api/responses/connect-responses-integration-procedure-cache-response.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-integration-procedure-cache-response.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 937974e783e80f76a3a2abcb36dcfd342d16012632da86d67a9ebbac90403bd3
products:
  - Industry Solutions
---

# Integration Procedure Cache Response

Output representation of the response with error message and status.

## JSON Example



```nolang
{
  "error": "Specify a valid cache key",
  "status": false
}
```

## Properties

| Property Name | Type    | Description                                                                    | Filter Group and Version | Available Version |
| ------------- | ------- | ------------------------------------------------------------------------------ | ------------------------ | ----------------- |
| `error`       | String  | Error message if the operation fails.                                          | Small, 64.0              | 64.0              |
| `status`      | Boolean | Indicates whether the cache is cleared successfully (`true`) or not (`false`). | Small, 64.0              | 64.0              |
