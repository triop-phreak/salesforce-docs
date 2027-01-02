---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 342703cd546f4de0e90ff44a6de9903b1f92eaf5fca5e14821f99827e5435f63
title: Referral Assignment Rules Expression Set Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/requests/connect-requests-referral-assignment-expression-set-input.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-referral-assignment-expression-set-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 846902a98e689f5592d5fb7fcd079a324302006296890c7fbaeaeb2e563c9b67
products:
  - Financial Services
---

# Referral Assignment Rules Expression Set Input

Input representation to validate and save the expression set for referral assignment rules.

## JSON Example


```nolang
{
  "expressionSetId": "9QLHo000000LBjEOAW"
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`expressionSetId`|String|ID of the expression set to use for BRE-based referral assignment routing.|Required|68.0|
