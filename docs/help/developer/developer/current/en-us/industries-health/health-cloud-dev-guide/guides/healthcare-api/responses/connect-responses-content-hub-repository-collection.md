---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 11307e39674b8e4b0a4646960eb5249dfaeab676b67bf6fb78f52c490096a7e7
title: Content Hub Repository Collection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/responses/connect-responses-content-hub-repository-collection.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-responses-content-hub-repository-collection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 99116590b377bfa4f9afa5265f19de98d73c9ddb6c98bffa78d754ae5137e356
products:
  - Health
---

# Content Hub Repository Collection

Collection of Content Hub repositories (external data sources) accessible to the user.

## JSON example


```nolang
{
  "repositories": [
    {
      "id": "0XS5e000000abcDEF",
      "apiName": "Acme_S3",
      "label": "Acme S3 Bucket",
      "type": "contentHubAWSS3"
    }
  ]
}
```

## Properties

|Property Name|Type|Description|
|-------------|----|-----------|
|`repositories`|List\<[Content Hub Repository](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-responses-content-hub-repository.md)>|List of Content Hub repositories.|

