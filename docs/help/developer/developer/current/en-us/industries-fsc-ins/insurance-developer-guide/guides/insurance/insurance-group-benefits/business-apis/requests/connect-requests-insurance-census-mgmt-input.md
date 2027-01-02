---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9329f4f96baa852995db6448845d03671ad9bc8b0d9251cc393779493b0ee632
title: Insurance Group Census Member Management Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/requests/connect-requests-insurance-census-mgmt-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-census-mgmt-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5e3046573c9fa22a237ca4b88acb1f4e85788a1bb64bc9d61a9038ef670beb31
products:
  - Insurance
---

# Insurance Group Census Member Management Input

Input representation for the details to add or update group census members.

## JSON Example


```nolang
{
  "members": {
    "values": [
      {
                    "name": "member1",
                    "firstName": "fm",
                    "lastname": "lm",
                    "email": "cci@test.com",
                    "sourceSystemIdentifier": "1.primary",
                    "primaryMemberSource": null,
                    "relationshipToPrimaryMember": "Self",
                    "associationWithPrimaryMbr": "Self"
                },
                {
                    "name": "member2",
                    "firstName": "fm2",
                    "lastname": "lm2",
                    "email": "cci@test.com",
                    "sourceSystemIdentifier": "2.primary",
                    "primaryMemberSource": null,
                    "relationshipToPrimaryMember": "Self",
                    "associationWithPrimaryMbr": "Self"
                },
                {
                    "name": "dep1",
                    "firstName": "depfm",
                    "lastname": "depfm",
                    "email": "cci@test.com",
                    "associationWithPrimaryMbr": "Child",
                    "relationshipToPrimaryMember": "Child",
                    "sourceSystemIdentifier": "1.Child",
                    "primaryMemberSource": "1.primary"
                },
                {
                    "name": "dep2",
                    "firstName": "depfm2",
                    "lastname": "depfm2",
                    "email": "cci@test.com",
                    "associationWithPrimaryMbr": "Child",
                    "relationshipToPrimaryMember": "Child",
                    "sourceSystemIdentifier": "2.Child",
                    "primaryMemberSource": "2.primary"
                }
    ]
  },
  "duplicateDetectionFields": {
    "values": [
      "firstName"
    ]
  }
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`duplicate​Detection​Fields`|String[]|List of field API names that are used to generate a unique key for identifying duplicate members along with default values.<br/>The default fields for duplicate detection are `FirstName`, `LastName`, `AssociationWithPrimaryMbr`, and `GroupCensusId`.|Optional|65.0|
|`flowName`|String|Name of the flow to use for processing group member data.<br/>Default value is Process Group Census Member Data.|Optional|65.0|
|`members`|[Group Census Member Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-group-census-member-input.md)[]|List of group census members to add or update.|Required|65.0|

