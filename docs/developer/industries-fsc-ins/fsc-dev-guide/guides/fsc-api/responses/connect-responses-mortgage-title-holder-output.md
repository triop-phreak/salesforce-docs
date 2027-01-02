---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 68549c3110c5bff96535a27f2043db14e84cafe46aaabce7197ddaa953152852
title: Title Holder Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-mortgage-title-holder-output.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-mortgage-title-holder-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fddc9e0c5b7878aa8abc2d97cc4652e8a86b1c33408f5ae11b06d06ed597cc9a
products:
  - Financial Services
---

# Title Holder Output

Represents details of borrowers who are applying to hold title to the property the loan application finances.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`createdById`|String|ID of the user who created this record.|Small, 48.0|48.0|
|`createdDate`|String|Date and time when this record was created.|Small, 48.0|48.0|
|`extendedFields`|[Extended Fields Output](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-extended-fields-output.md)[]|Custom fields related to the title holder.|Big, 48.0|48.0|
|`externalId`|String|Identifier assigned to imported title holder data by external data source (if applicable).|Small, 48.0|48.0|
|`id`|String|ID of the title holder.|Small, 48.0|48.0|
|`isCurrentTitleHolder`|Boolean|Indicates whether person is a current title holder on property to be refinanced.|Small, 48.0|48.0|
|`isDeleted`|Boolean|Indicates whether the title holder record is deleted.|Small, 48.0|48.0|
|`lastModifiedById`|String|ID of the user who last modified this record.|Small, 48.0|48.0|
|`lastModifiedDate`|String|Date and time when a user last modified this record.|Small, 48.0|48.0|
|`lastReferencedDate`|String|Date and time when a user last referenced this record.|Small, 48.0|48.0|
|`lastViewedDate`|String|Date and time when a user last viewed this record.|Small, 48.0|48.0|
|`loanApplicationId`|String|ID of the loan application record.|Small, 48.0|48.0|
|`name`|String|Name of the loan application title holder.|Small, 48.0|48.0|
|`systemModstamp`|String|Date and time when a user or automated process (such as a trigger) last modified this record.|Small, 48.0|48.0|
|`titleHolderName`|String|Name of the person on the title for the property associated with the loan application.|Small, 48.0|48.0|

