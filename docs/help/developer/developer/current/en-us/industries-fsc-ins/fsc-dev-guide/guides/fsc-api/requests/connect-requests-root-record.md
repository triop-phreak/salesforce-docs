---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3e8311b9110f2a32ee482894d4608e5784792e29d4ff0d194d6daa9d8634ac60
title: Root Record Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/requests/connect-requests-root-record.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-root-record.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a422aa5bbd3f9cf7fcca1d1ec852a000ec2a72eacadd56844ed646706ef91c50
products:
  - Financial Services
---

# Root Record Input

Input representation of a root record to build a hierarchy for.

## JSON Example


```nolang
{
  "recordId": "001xx000003GZ39AAG",
  "name": "PID8 5-Level Hierarchy"
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`name`|String|Display name of the flexible hierarchy to create.|Optional|68.0|
|`recordId`|String|ID of the root record for which you want to create a flexible hierarchy|Required|68.0|

