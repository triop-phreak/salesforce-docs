---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fdb31fb96992281c7a153e6c9fb8e97d51769de2b15bd890ec1041bf7873224f
title: LoanApplicantLiability
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-loanapplicantliability.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-loanapplicantliability.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: caa3590e1a2bee341bc57f427fe0dbfeb749a80c86d0527fa539b2f21f45cfee
products:
  - Salesforce Platform
---

# LoanApplicantLiability

Represents a junction between a borrower and a loan application liability. This object is available in API version 47.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see LoanApplicantLiability in the *Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Loan Applicant Liability ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LoanApplicantId`|Loan Applicant ID|reference| |18| | |
|`LoanApplicationLiabilityId`|Loan Application Liability ID|reference| |18| | |
|`Name`|Name|string| |255| | |
|`Role`|Role|picklist| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## LoanApplicantLiabilityHistory

History for tracked fields of LoanApplicantLiability.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Loan Applicant Liability History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LoanApplicantLiabilityId`|Loan Applicant Liability ID|reference| |18| | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

