---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fde42d9ef696b767937a773f270c3d9a3696b89ca60d2bc72149445969ed8997
title: Insurance Generate Refresh Census Members Additional Fields Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/requests/connect-requests-insurance-generate-refresh-census-members-additional-fields.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-generate-refresh-census-members-additional-fields.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 02324c0af0a1b3cfa747fa2713f5d11039f874bd65d45765cba0eb8aa4999f31
products:
  - Insurance
---

# Insurance Generate Refresh Census Members Additional Fields Input

Input representation of the additional field values to apply to group census members during a generate or refresh census members operation.

## JSON Example


```nolang
{
  "members": [
    {
      "memberId": "0YLxx0000004C92EAG",
      "fields": [
        {
          "key": "Status__c",
          "value": "Active"
        }
      ]
    }
  ]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`members`|[Insurance Upsert Member Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-upsert-member.md)[]|List of members and their additional field values.|Optional|68.0|

