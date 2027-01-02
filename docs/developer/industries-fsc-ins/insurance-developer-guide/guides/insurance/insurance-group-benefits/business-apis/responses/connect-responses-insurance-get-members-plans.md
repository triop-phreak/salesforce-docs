---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a716f822a33a68f60d43288b13d664dabe08efc8ab66d35b263ff243a9f5a224
title: Insurance Member Eligible Plans Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/responses/connect-responses-insurance-get-members-plans.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-get-members-plans.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b1281525795dcd627546e32f292c4853fa1d98732e9f527ba644efb641765bcd
products:
  - Insurance
---

# Insurance Member Eligible Plans Response

Output representation for a member's eligible plans.

## JSON Example

This is a sample JSON for a successful API reqest.


```nolang
{
  "memberId": "0r6xx0000000001AAA",
  "membersPlansDetails": {
    "values": [
      {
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
      },
      {
        "memberId": "0r6xx0000000002AAB",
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
    ]
  }
}
```

This is a sample JSON with error.


```nolang
{
  "memberId": "0r6xx0000000001AAA",
  "membersPlansDetails": {
    "values": [
      {
        "error": {
          "additionalInfo": {},
          "code": "SF-0001-0005",
          "message": "Specify a valid input for memberId."
        },
        "memberId": "0r6xx0000000001AAA",
        "plans": {}
      }
    ]
  }
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`memberId`|String|ID for the primary group census member.|Small, 65.0|65.0|
|`membersPlans​Details`|[Members Plans](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-members-plans-details-list.md)|List of members with their eligible plans or errors.|Small, 65.0|65.0|

