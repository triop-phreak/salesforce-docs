---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 87b4d78341b3149914415da621bbbda4b3b2f8b377623ecb45eebfa02420abf3
title: Member With Plans Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/requests/connect-requests-member-with-plans-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-member-with-plans-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 18e516b26edf7bf115ea0a0adca48e99524556e744956060e1a1ec5ee1e7b0c5
products:
  - Insurance
---

# Member With Plans Input

Input representation of a group census member and the insurance plans to add or update for that member.

## JSON Example


```nolang
{
  "accountId": "001xx000003DGbqAAG",
  "firstName": "Alex",
  "lastname": "Taylor",
  "name": "Alex Taylor",
  "email": "alex.taylor@example.com",
  "memberType": "Primary",
  "associationWithPrimaryMbr": "Self",
  "relationshipToPrimaryMember": "Self",
  "birthdate": "1990-08-25",
  "groupClassName": "Full-Time Salaried",
  "sourceSystemIdentifier": "WD-EMP-67890",
  "status": "Active",
  "addedPlans": [
    {
      "contractGroupPlanId": "0gpxx0000000001AAA",
      "name": "Gold Tier Medical Plan"
    }
  ],
  "upsertedPlans": [],
  "deletedPlans": []
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`accountId`|String|Person account ID of the member.|Optional|68.0|
|`addedPlans`|[Member Plan Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-member-plan-input.md)[]|List of plans to assign to the member.|Optional|68.0|
|`additionalFields`|Object|Additional custom (non-standard) fields to add to the group census member, specified by field API name.|Optional|68.0|
|`annualEligibleSalary`|Double|Annual salary of the member that's eligible for benefits calculations.|Optional|68.0|
|`associationWithPrimaryMbr`|String|Association to the primary member for dependents, such as Spouse or Child.|Optional|68.0|
|`birthdate`|String|Date of birth of the member, in `YYYY-MM-DD` format.|Optional|68.0|
|`city`|String|City of the member's address.|Optional|68.0|
|`contactId`|String|ID of the contact record of the member.|Optional|68.0|
|`country`|String|Country of the member's address.|Optional|68.0|
|`deletedPlans`|String[]|List of insurance plan IDs to remove for this member.|Optional|68.0|
|`dependentCount`|Integer|Number of dependents that are associated with the member.|Optional|68.0|
|`email`|String|Email address of the member.|Optional|68.0|
|`firstName`|String|First name of the member.|Required to add member|68.0|
|`fullTimeEquivalent`|Double|Work capacity of the member, where `1.0` indicates a full-time employee.|Optional|68.0|
|`gender`|String|Gender of the member.|Optional|68.0|
|`groupCensusId`|String|ID of the group census that the member belongs to.|Optional|68.0|
|`groupCensusMemberPlans`|[Member Plan Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-member-plan-input.md)[]|List of insurance plans associated with this member.|Optional|68.0|
|`groupClassId`|String|ID of the class or category within the group that the member belongs to.|Optional|68.0|
|`groupClassName`|String|Name of the group class.|Optional|68.0|
|`grpCensusGrpClassSummaryId`|String|ID of the related group census group class summary record.|Optional|68.0|
|`id`|String|ID of the group census member whose details and associated insurance plans you want to add or update.|Required to update member|68.0|
|`isOptOutAllPlans`|Boolean|Indicates whether the member has opted out of all available insurance plans (`true`) or not (`false`).|Optional|68.0|
|`isPortalUser`|Boolean|Indicates whether a community portal user must be created for this member (`true`) or not (`false`).|Optional|68.0|
|`joinDate`|String|Date the member joined the group or company.|Optional|68.0|
|`lastname`|String|Last name of the member.|Required to add member|68.0|
|`memberKey`|String|Unique, externally defined key that's used to identify and prevent duplicate members, often created by concatenating several fields.|Optional|68.0|
|`memberType`|String|Type of member, such as Primary or Dependent.|Optional|68.0|
|`name`|String|Full name of the member.|Optional|68.0|
|`optOutPlanTypes`|String|Types of plans the member has opted out of.|Optional|68.0|
|`overrideTypeConfiguration`|String|Override configuration for the member that governs which plan overrides are permitted, such as Default, Override Attributes, or Override Plans and Attributes.|Optional|68.0|
|`phoneNumber`|String|Phone number of the member.|Optional|68.0|
|`policyStartDate`|String|Date when the member's policy coverage begins.|Optional|68.0|
|`postalCode`|String|Postal or ZIP code of the member's address.|Optional|68.0|
|`primaryGroupCensusMemberId`|String|ID of the primary group census member that the dependents are associated with.|Optional|68.0|
|`primaryMemberCategory`|String|Category of the primary member.|Optional|68.0|
|`primaryMemberSource`|String|System or source from which the member's data originated.|Optional|68.0|
|`relationshipToPrimaryMember`|String|Member's relationship to the primary insured.|Optional|68.0|
|`smokerStatus`|String|Smoking status of the member, such as Smoker or Non-smoker.|Optional|68.0|
|`sourceSystemIdentifier`|String|ID from an external source system, used for integration.|Optional|68.0|
|`state`|String|State or province the member belongs to.|Optional|68.0|
|`status`|String|Current status of the member, such as Active or Inactive.|Optional|68.0|
|`street`|String|Street address of the member.|Optional|68.0|
|`upsertedPlans`|[Member Plan Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-member-plan-input.md)[]|List of existing insurance plans to add or update for this member.|Required for PATCH operation|68.0|

