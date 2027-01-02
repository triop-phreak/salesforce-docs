---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a9f3dafb7fb999c89d6f83359a32cdb142cadb23cea7586b463996f9e9f19f99
title: Instance Key Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-quoting/business-apis/requests/connect-requests-instance-key-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-instance-key-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cb7b5b416e349a9f82aec978e0fa6affce2ec8b4a31f59bb86f4ac117ba30c1c
products:
  - Insurance
---

# Instance Key Input

Input representation for a single instance key array.

## JSON Example


```nolang
{
  "instanceKey": [ "Auto", "Liability" ]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`instanceKey`|String[]|List of instance key strings that define a path.|Required|65.0|

