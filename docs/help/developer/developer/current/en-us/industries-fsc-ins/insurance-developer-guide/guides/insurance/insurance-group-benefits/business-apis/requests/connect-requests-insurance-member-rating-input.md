---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6d965e6ca105915a55af6dee621312ba4afe127b1a706f75c91911ebb2cb67ec
title: Insurance Member Rating Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/requests/connect-requests-insurance-member-rating-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-member-rating-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 07738469e0cb9dd035b60b177b17eb6cba7f93cbc6cfd79791419da090ce26f8
products:
  - Insurance
---

# Insurance Member Rating Input

Input representation for rating the individual members within a group.

## JSON Example


```nolang
{
  "effectiveDate": "2025-10-01",
  "members": [
    {
      "memberId": "0r6RM0000000h1pYAA",
      "plans": [
        {
          "planId": "0j5RM00000000a1YAA",
          "planCoverageIds": [
            "0k8RM00000001b2ZAA"
          ]
        }
      ]
    }
  ]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`effectiveDate`|String|Date on which the member's rating is calculated.|Optional|65.0|
|`members`|[Insurance Member Rating Details Input[]](connect-requests-insurance-member-rating-details-input.md)|Details of the members and their plans to be rated.|Required|65.0|

