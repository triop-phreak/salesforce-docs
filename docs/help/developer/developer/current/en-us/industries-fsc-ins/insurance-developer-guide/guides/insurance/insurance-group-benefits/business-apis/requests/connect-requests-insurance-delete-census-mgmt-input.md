---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 873b657cb879b8c5ece9bed78674d29482b12e0147f807fa41947701eaf260c0
title: Insurance Delete Census Member Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/requests/connect-requests-insurance-delete-census-mgmt-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-delete-census-mgmt-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4625e55860035630255b6adddceef148261a7a68c8a6ad6f06fc4abbd1d78337
products:
  - Insurance
---

# Insurance Delete Census Member Input

Input representation to delete census member.

## JSON Example


```nolang
{
  "memberIds": [
    "0r6RM0000000h1pYAA"
  ]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`memberIds`|String[]|IDs of the group census member that must be deleted.|Required|65.0|

