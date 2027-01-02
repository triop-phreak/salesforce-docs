---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c33b68f01db845b33d72fa7c157130ceb17c59daec95b837ad8a9fc616daddcf
title: IdentityDocument
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-identitydocument.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-identitydocument.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3c8ead693c05d9d5fea1b8afc7ee80723a8f950423332166093166aed2d24e05
products:
  - Salesforce Platform
---

# IdentityDocument

Represents information about documents used to identify clients.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see IdentityDocument in the *Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`ExpirationDate`|Expiration Date|date| | | | |
|`Id`|Identity Document ID|id| |18| | |
|`IdDocumentType`|Document Type|picklist| |40| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IssueDate`|Issue Date|date| | | | |
|`IssuingAuthority`|Issuing Authority/Country|string| |255| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Document Number|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`RelatedLegalEntityId`|Related Legal Entity ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`VerifiedById`|User ID|reference| |18| | |
|`VerifiedOn`|Verified On|datetime| | | | |

## IdentityDocumentHistory

History for tracked fields of IdentityDocument.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Identity Document History ID|id| |18| | |
|`IdentityDocumentId`|Identity Document ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## IdentityDocumentShare

Sharing for IdentityDocument.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*Share](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccessLevel`|Custom Object Access|picklist| |40| | |
|`Id`|Custom Object Share ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`ParentId`|Parent ID|reference| |18| | |
|`RowCause`|Row Cause|picklist| |40| | |
|`UserOrGroupId`|User/Group ID|reference| |18| | |

