---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: db16d3f80d038635ae909aa04e4fe5b3fec6ea481813d4236e6b0071b9c90ddf
title: Flexible Hierarchy Unrelated Request Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-flexible-hierarchy-unrelated-request.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-unrelated-request.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9c59b67fed64b0f1b3c3bc54cc46889b274cc099c09c48651cad62ab3b2a4c6d
products:
  - Financial Services
---

# Flexible Hierarchy Unrelated Request Response

Output representation of the fixed message that's returned for a request that isn't related to flexible hierarchies.

## JSON Example




```nolang
{
  "responseStatus": {
    "statusCode": 200,
    "message": "This server handles only Flexible Hierarchy requests."
  }
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`responseStatus`|[Flexible Hierarchy Status](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-status.md)|Status code and message for the API request.|Big, 68.0|68.0|
