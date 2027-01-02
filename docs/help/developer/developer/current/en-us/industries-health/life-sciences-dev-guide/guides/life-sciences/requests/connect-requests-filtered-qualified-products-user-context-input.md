---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f06b5d0cb1ffdfe116b4871223392b37d8cc543dba82d96ebeb002b80011ae13
title: Filtered Qualified Products User Context Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/requests/connect-requests-filtered-qualified-products-user-context-input.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-filtered-qualified-products-user-context-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fcfcc5666ab35114756703b1f68dec242301646fb8c0688a7d793c02d828d10b
products:
  - Life Sciences
---

# Filtered Qualified Products User Context Input

Account for which product qualification for a territory is verified.

## JSON example


```nolang
{
  "accountId": "001xx000003GZHgAAO"
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`accountId`|String|The ID of the account for which product qualification for the territory is verified. The account must have an active Provider Account Territory Info record for the territory.|Required|64.0|
