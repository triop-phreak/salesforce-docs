---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ae7c4e216639d09b2be2acd6508853e3eefd963b8cb68c4747d5afb8d05c4806
title: Data Mapper Cache Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/omnistudio/omnistudio-api/responses/connect-responses-datamapper-clear-cache-response.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-datamapper-clear-cache-response.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 237b9269178ce290c3b5bdbab407c9c50c7aef3d74e70d5bc72ec0d7a35909a5
products:
  - Industry Solutions
---

# Data Mapper Cache Response

Output representation of the response with error message and status.

## JSON Example



```nolang
{
  "responseList": [
    {
      "status": true
    }
  ]
}
```

## Properties

| Property Name | Type    | Description                                                                    | Filter Group and Version | Available Version |
| ------------- | ------- | ------------------------------------------------------------------------------ | ------------------------ | ----------------- |
| `error`       | String  | Error message if the operation fails.                                          | Small, 64.0              | 64.0              |
| `status`      | Boolean | Indicates whether the cache is cleared successfully (`true`) or not (`false`). | Small, 64.0              | 64.0              |
