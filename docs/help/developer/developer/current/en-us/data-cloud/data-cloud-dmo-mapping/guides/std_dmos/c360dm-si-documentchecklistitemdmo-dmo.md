---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0f8642b0a9ccc611976f585edef7ac1df83469479a6e1f45ef846f3d216ad5f0
title: Document Checklist Item DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-documentchecklistitemdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-documentchecklistitemdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a9fc64d8ab7978965fc1f308df62a6e0490821fca1c56e6d54a8796f6df83b77
products:
  - Data 360
---
# Document Checklist Item DMO

## Object Properties

**Object API Name:** `ssot__DocumentChecklistItem__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ParentRecordId** has a FOREIGNKEY relationship with the [Case Proceeding DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-caseproceedingdmo-dmo.md) `Id` field.
- **ParentRecordId** has a FOREIGNKEY relationship with the [Case Proceeding Result DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-caseproceedingresultdmo-dmo.md) `Id` field.
- **ParentRecordId** has a FOREIGNKEY relationship with the [Claim DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-claimdmo-dmo.md) `Id` field.
- **ParentRecordId** has a FOREIGNKEY relationship with the [Case DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-casedmo-dmo.md) `Id` field.
- **ParentRecordId** has a FOREIGNKEY relationship with the [Course Offering Participant DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-courseofferingparticipantdmo-dmo.md) `Id` field.
- **ParentRecordId** has a FOREIGNKEY relationship with the [Complaint DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-complaintdmo-dmo.md) `Id` field.
- **ParentRecordId** has a FOREIGNKEY relationship with the [Funding Award Requirement DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-fundingawardrequirementdmo-dmo.md) `Id` field.
- **FileOwnerId** has a FOREIGNKEY relationship with the [Account Contact DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountcontactdmo-dmo.md) `Id` field.
- **AccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **FileOwnerId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **FileOwnerId** has a FOREIGNKEY relationship with the [Applicant DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-applicantdmo-dmo.md) `Id` field.
- **ParentRecordId** has a FOREIGNKEY relationship with the [Application DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-applicationdmo-dmo.md) `Id` field.
- **ParentRecordId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **ParentRecordId** has a FOREIGNKEY relationship with the [Care Plan DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-careplandmo-dmo.md) `Id` field.
- **ParentRecordId** has a FOREIGNKEY relationship with the [Benefit Assignment DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-benefitassignmentdmo-dmo.md) `Id` field.
- **ParentRecordId** has a FOREIGNKEY relationship with the [Referral DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-referraldmo-dmo.md) `Id` field.
- **ParentRecordId** has a FOREIGNKEY relationship with the [Program Enrollment DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-programenrollmentdmo-dmo.md) `Id` field.
- **ParentRecordId** has a FOREIGNKEY relationship with the [Visit DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-visitdmo-dmo.md) `Id` field.
- **ParentRecordId** has a FOREIGNKEY relationship with the [Regulatory Code Violation DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-regulatorycodeviolationdmo-dmo.md) `Id` field.
- **UploadedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **ParentRecordId** has a FOREIGNKEY relationship with the [Goal Assignment DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-goalassignmentdmo-dmo.md) `Id` field.
- **ParentRecordId** has a FOREIGNKEY relationship with the [Person Education DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-personeducationdmo-dmo.md) `Id` field.
- **ParentRecordId** has a FOREIGNKEY relationship with the [Party Income DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-partyincomedmo-dmo.md) `Id` field.
- **ParentRecordId** has a FOREIGNKEY relationship with the [Person Examination DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-personexaminationdmo-dmo.md) `Id` field.
- **ParentRecordId** has a FOREIGNKEY relationship with the [Person Employment DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-personemploymentdmo-dmo.md) `Id` field.
- **ValidatedBy** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **ReceivedDocumentId** has a FOREIGNKEY relationship with the [Received Document DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-receiveddocumentdmo-dmo.md) `Id` field.


## Fields

- [AccountId](#accountid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CommentsText](#commentstext)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DocumentCategoryLabelText](#documentcategorylabeltext)
- [DocumentChecklistItemStatus](#documentchecklistitemstatus)
- [DocumentTypeLabelText](#documenttypelabeltext)
- [FileOwnerId](#fileownerid)
- [FileOwnerObject](#fileownerobject)
- [Id](#id)
- [InstructionsText](#instructionstext)
- [InternalOrganizationId](#internalorganizationid)
- [IsAccepted](#isaccepted)
- [IsFrozen](#isfrozen)
- [IsRequired](#isrequired)
- [KQ_AccountId](#kq_accountid)
- [KQ_FileOwnerId](#kq_fileownerid)
- [KQ_Id](#kq_id)
- [KQ_ParentRecordId](#kq_parentrecordid)
- [KQ_ReceivedDocumentId](#kq_receiveddocumentid)
- [KQ_UploadedById](#kq_uploadedbyid)
- [KQ_ValidatedBy](#kq_validatedby)
- [Name](#name)
- [ParentRecordId](#parentrecordid)
- [ParentRecordObject](#parentrecordobject)
- [ReceivedDocumentId](#receiveddocumentid)
- [TransformationInfoText](#transformationinfotext)
- [UploadedById](#uploadedbyid)
- [ValidatedBy](#validatedby)
- [ValidationDateTime](#validationdatetime)

### AccountId

- **Field API Name:** `ssot__AccountId__c`
- **Data Type:** TEXT
- **Description:** Reference to the related account.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CommentsText

- **Field API Name:** `ssot__CommentsText__c`
- **Data Type:** TEXT
- **Description:** Comments added when validating a target reference object against the document checklist item.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DocumentCategoryLabelText

- **Field API Name:** `ssot__DocumentCategoryLabelText__c`
- **Data Type:** TEXT
- **Description:** The document category related to the document checklist item.

### DocumentChecklistItemStatus

- **Field API Name:** `ssot__DocumentChecklistItemStatus__c`
- **Data Type:** TEXT
- **Description:** The status of the document checklist item. Maximum size is 15 characters.

### DocumentTypeLabelText

- **Field API Name:** `ssot__DocumentTypeLabelText__c`
- **Data Type:** TEXT
- **Description:** The text content for the document type label of the document checklist item. Maximum size is 255 characters.

### FileOwnerId

- **Field API Name:** `ssot__FileOwnerId__c`
- **Data Type:** TEXT
- **Description:** Owner of the file or to whom the file belongs to.

### FileOwnerObject

- **Field API Name:** `ssot__FileOwnerObject__c`
- **Data Type:** TEXT
- **Description:** Name of the object which is being referred as the owner of the file.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this DocumentChecklistItem record. Maximum size is 15 characters.

### InstructionsText

- **Field API Name:** `ssot__InstructionsText__c`
- **Data Type:** TEXT
- **Description:** Insructions on the document checklist item.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsAccepted

- **Field API Name:** `ssot__IsAccepted__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the item is accepted.

### IsFrozen

- **Field API Name:** `ssot__IsFrozen__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the item is frozen.

### IsRequired

- **Field API Name:** `ssot__IsRequired__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the item is required.

### KQ_AccountId

- **Field API Name:** `KQ_AccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountId

### KQ_FileOwnerId

- **Field API Name:** `KQ_FileOwnerId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for FileOwnerId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ParentRecordId

- **Field API Name:** `KQ_ParentRecordId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ParentRecordId

### KQ_ReceivedDocumentId

- **Field API Name:** `KQ_ReceivedDocumentId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ReceivedDocumentId

### KQ_UploadedById

- **Field API Name:** `KQ_UploadedById__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for UploadedById

### KQ_ValidatedBy

- **Field API Name:** `KQ_ValidatedBy__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ValidatedBy

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the document checklist item.

### ParentRecordId

- **Field API Name:** `ssot__ParentRecordId__c`
- **Data Type:** TEXT
- **Description:** Reference to the parent record in which context the document is needed.

### ParentRecordObject

- **Field API Name:** `ssot__ParentRecordObject__c`
- **Data Type:** TEXT
- **Description:** Name of the Reference the parent object in which context the document is needed.

### ReceivedDocumentId

- **Field API Name:** `ssot__ReceivedDocumentId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### TransformationInfoText

- **Field API Name:** `ssot__TransformationInfoText__c`
- **Data Type:** TEXT
- **Description:** Store Content and OCR transform info.

### UploadedById

- **Field API Name:** `ssot__UploadedById__c`
- **Data Type:** TEXT
- **Description:** Reference to the user who is uploading the document.

### ValidatedBy

- **Field API Name:** `ssot__ValidatedBy__c`
- **Data Type:** TEXT
- **Description:** The user who validated the target reference object against the document checklist item.

### ValidationDateTime

- **Field API Name:** `ssot__ValidationDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when the target reference object was validated.
