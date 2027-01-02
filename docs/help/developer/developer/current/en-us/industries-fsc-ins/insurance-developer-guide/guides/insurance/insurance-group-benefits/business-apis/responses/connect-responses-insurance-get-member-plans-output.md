---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a8f14e6ce646b9b72442718301d2cc6882d12acf1d37fcad98574021a5058389
title: Insurance Member Plans
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/responses/connect-responses-insurance-get-member-plans-output.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-get-member-plans-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a7509fd184898cbfafe33e5d663db2665dfd5e2ee17e246ff48b6082b604f941
products:
  - Insurance
---

# Insurance Member Plans

Output representation of the Insurance Get Member Plans service for an individual member.

## JSON Example


```nolang
{
  "error": null,
  "memberId": "0r6xx0000000001AAA",
  "plans": {
    "Medical": {
      "values": [
        {
          "attributes": [],
          "coverages": [
            {
              "attributes": [],
              "coverages": [],
              "isOptional": false,
              "isPrimarySubscribed": false,
              "isSubscribed": false,
              "planId": "0rgxx000000001dAAA",
              "planName": "Annual Health Checkups"
            },
            {
              "attributes": [],
              "coverages": [],
              "isOptional": false,
              "isPrimarySubscribed": false,
              "isSubscribed": false,
              "planId": "0rgxx000000003FAAQ",
              "planName": "OPD Consults"
            }
          ],
          "isOptional": false,
          "isPrimarySubscribed": false,
          "isSubscribed": false,
          "planId": "0rgxx0000000001AAA",
          "planName": "Bajaj Medical Premium"
        }
      ]
    }
  }
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`error`|[Insurance Error](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-error-output.md)|Error details if an error occurred while getting plans for the member.|Small, 65.0|65.0|
|`memberId`|String|ID of the group census member.|Small, 65.0|65.0|
|`plans`|Map\<String, [Insurance Plan List](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-plan-list-output.md)>|Map of eligible plans, where the key is the plan category, such as Medical and Dental, and the value is a list of plans in that category.|Small, 65.0|65.0|

