---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3d35bb8260d233102615df22b50e7e764a4407125b708ee59fcadc7744768ebc
title: Borrower Income Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-borrower-income-output.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-borrower-income-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4b2c7376a5d3050174de3821899f74349bfb77b34d10ddeff906e18f771174d6
products:
  - Financial Services
---

# Borrower Income Output

Represents details about the borrower and co-borrower current monthly income.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`createdById`|String|ID of the user who created this record.|Small, 48.0|48.0|
|`createdDate`|String|Date and time when this record was created.|Small, 48.0|48.0|
|`extendedFields`|[Extended Fields Output](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-extended-fields-output.md)[]|Custom fields related to the income.|Big, 48.0|48.0|
|`externalId`|String|Identifier assigned to imported income data by external data source (if applicable).|Small, 48.0|48.0|
|`id`|String|ID of the income.|Small, 48.0|48.0|
|`incomeSourceType`|String|Source of borrower's monthly non-employment income.|Small, 48.0|48.0|
|`isDeleted`|Boolean|Indicates whether the income record is deleted.|Small, 48.0|48.0|
|`lastModifiedById`|String|ID of the user who last modified this record.|Small, 48.0|48.0|
|`lastModifiedDate`|String|Date and time when a user last modified this record.|Small, 48.0|48.0|
|`lastReferencedDate`|String|Date and time when a user last referenced this record.|Small, 48.0|48.0|
|`lastViewedDate`|String|Date and time when a user last viewed this record.|Small, 48.0|48.0|
|`loanApplicantId`|String|ID of the loan applicant record.|Small, 48.0|48.0|
|`loanApplicationId`|String|ID of the loan application record.|Small, 48.0|48.0|
|`monthlyIncomeAmount`|Double|Amount of borrower's monthly non-employment income from this source.|Small, 48.0|48.0|
|`name`|String|Name of the other monthly income.|Small, 48.0|48.0|
|`ownerId`|String|ID of the user who owns this record.|Small, 48.0|48.0|
|`systemModstamp`|String|Date and time when a user or automated process (such as a trigger) last modified this record.|Small, 48.0|48.0|

