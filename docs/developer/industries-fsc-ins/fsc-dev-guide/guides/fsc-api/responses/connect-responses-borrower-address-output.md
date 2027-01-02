---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f30ab8d4841404d91a6b392d771b4007e8d35f5d33821cb7514c0b2354d0d36d
title: Borrower Address Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-borrower-address-output.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-borrower-address-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 446152cc36471601f3109d08f3352c040c57a0aac6f95bf7b4d41ac82eb334c5
products:
  - Financial Services
---

# Borrower Address Output

Represents Borrower addresses.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`addressOwnership`|String|Identifies borrower's status at residence.|Small, 48.0|48.0|
|`createdById`|String|ID of the user who created this record.|Small, 48.0|48.0|
|`createdDate`|String|Date and time when this record was created.|Small, 48.0|48.0|
|`extendedFields`|[Extended Fields Output](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-extended-fields-output.md)[]|Custom fields related to the borrower’s address.|Big, 48.0|48.0|
|`externalId`|String|Identifier assigned to imported borrower’s address data by external data source. (if applicable)|Small, 48.0|48.0|
|`id`|String|ID of the borrower’s address|Small, 48.0|48.0|
|`isDeleted`|Boolean|Indicates whether the borrower record is deleted.|Small, 48.0|48.0|
|`lastModifiedById`|String|ID of the user who last modified this record.|Small, 48.0|48.0|
|`lastModifiedDate`|String|Date and time when a user last modified this record.|Small, 48.0|48.0|
|`lastReferencedDate`|String|Date and time when a user last referenced this record.|Small, 48.0|48.0|
|`lastViewedDate`|String|Date and time when a user last viewed this record.|Small, 48.0|48.0|
|`loanApplicantId`|String|ID of the borrower record.|Small, 48.0|48.0|
|`loanApplicationId`|String|ID of the loan application record.|Small, 48.0|48.0|
|`monthlyRentPayment`|Double|Borrower's monthly rent payment (if applicable).|Small, 48.0|48.0|
|`name`|String|Name of the borrower’s address.|Small, 48.0|48.0|
|`residenceAdditionalMonthCount`|Integer|Additional months borrower lived at this residence.|Small, 48.0|48.0|
|`residenceAddress`|[Address Output](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-address-output.md)[]|Residence's physical address.|Small, 48.0|48.0|
|`residenceYearCount`|Integer|Years borrower lived at this residence.|Small, 48.0|48.0|
|`residencyType`|String|Identifies borrower's current residency status.|Small, 48.0|48.0|
|`systemModstamp`|String|Date and time when a user or automated process (such as a trigger) last modified this record.|Small, 48.0|48.0|

