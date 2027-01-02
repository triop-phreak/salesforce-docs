---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e5268244ea6e12041aaa0dbf2be1c3e755c420816a42db6cc8754481e6e93f0d
title: Case DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-casedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-casedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 945a57adf625c9b7a9c8eafa2fff36234b82f4a2fee8430926b05ab74942ed4d
products:
  - Data 360
---
# Case DMO

Any recorded issue, for example: laptop connectivity problem.

## Object Properties

**Object API Name:** `ssot__Case__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ProductId** has a FOREIGNKEY relationship with the [Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productdmo-dmo.md) `Id` field.
- **AccountContactId** has a FOREIGNKEY relationship with the [Account Contact DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountcontactdmo-dmo.md) `Id` field.
- **CaseSupportWorkHoursId** has a FOREIGNKEY relationship with the [Operating Hours DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-operatinghoursdmo-dmo.md) `Id` field.
- **AccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **AssignedUserId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **IndividualId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.
- **ParentCaseId** has a FOREIGNKEY relationship with the [Case DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-casedmo-dmo.md) `Id` field.
- **OwnerId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **OwnerId** has a FOREIGNKEY relationship with the [User Group DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-usergroupdmo-dmo.md) `Id` field.


## Fields

- [AccountContactId](#accountcontactid)
- [AccountId](#accountid)
- [AssignedUserId](#assigneduserid)
- [AssignedUserObject](#assigneduserobject)
- [CaseCategoryId](#casecategoryid)
- [CaseClosureReasonId](#caseclosurereasonid)
- [CaseComments](#casecomments)
- [CaseCreationChannelId](#casecreationchannelid)
- [CaseNumber](#casenumber)
- [CasePriorityId](#casepriorityid)
- [CaseStatusId](#casestatusid)
- [CaseSubStatus](#casesubstatus)
- [CaseSupportWorkHoursId](#casesupportworkhoursid)
- [CaseTypeId](#casetypeid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ClosedDateTime](#closeddatetime)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObject](#datasourceobject)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [DescriptionRichText](#descriptionrichtext)
- [EmailMessages](#emailmessages)
- [EscalationDateTime](#escalationdatetime)
- [ExternalRecordId](#externalrecordid)
- [ExternalSourceId](#externalsourceid)
- [FinancialAccountId](#financialaccountid)
- [Id](#id)
- [IndividualId](#individualid)
- [InternalOrganizationId](#internalorganizationid)
- [IsClosed](#isclosed)
- [IsClosedOnCreate](#isclosedoncreate)
- [IsEscalated](#isescalated)
- [IsWebPortalVisible](#iswebportalvisible)
- [KQ_AccountContactId](#kq_accountcontactid)
- [KQ_AccountId](#kq_accountid)
- [KQ_AssignedUserId](#kq_assigneduserid)
- [KQ_CaseSupportWorkHoursId](#kq_casesupportworkhoursid)
- [KQ_Id](#kq_id)
- [KQ_IndividualId](#kq_individualid)
- [KQ_OwnerId](#kq_ownerid)
- [KQ_ParentCaseId](#kq_parentcaseid)
- [KQ_ProductId](#kq_productid)
- [LastModifiedDate](#lastmodifieddate)
- [MilestoneStatusText](#milestonestatustext)
- [Name](#name)
- [Origin](#origin)
- [OwnerId](#ownerid)
- [OwnerObject](#ownerobject)
- [ParentCaseId](#parentcaseid)
- [ProductId](#productid)
- [ReasonType](#reasontype)
- [ServiceEntitlementId](#serviceentitlementid)
- [Subject](#subject)

### AccountContactId

- **Field API Name:** `ssot__AccountContactId__c`
- **Data Type:** TEXT
- **Description:** ID of the associated contact. This is a relationship field. Maximum size is 36 characters.

### AccountId

- **Field API Name:** `ssot__AccountId__c`
- **Data Type:** TEXT
- **Description:** the ID of the account associated with this case.

### AssignedUserId

- **Field API Name:** `ssot__AssignedUserId__c`
- **Data Type:** TEXT
- **Description:** ID of the contact who owns the case. This is a polymorphic and One to One (1:1) relationship field. Cases is the relationship name and User is the referenced object. Maximum size is 15 characters.

### AssignedUserObject

- **Field API Name:** `ssot__AssignedUserObject__c`
- **Data Type:** TEXT
- **Description:** Stores the type of entity referenced by Assigned User Id, for example, 'User Group'(queue), or 'User.

### CaseCategoryId

- **Field API Name:** `ssot__CaseCategoryId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### CaseClosureReasonId

- **Field API Name:** `ssot__CaseClosureReasonId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### CaseComments

- **Field API Name:** `ssot__CaseComments__c`
- **Data Type:** TEXT
- **Description:** Comments about the case. Email text area has a length of 4000 characters. Maximum size is 255 characters.

### CaseCreationChannelId

- **Field API Name:** `ssot__CaseCreationChannelId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### CaseNumber

- **Field API Name:** `ssot__CaseNumber__c`
- **Data Type:** TEXT
- **Description:** Assigned automatically when each case is inserted. It can't be set directly, and it can't be modified after the case is created.

### CasePriorityId

- **Field API Name:** `ssot__CasePriorityId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### CaseStatusId

- **Field API Name:** `ssot__CaseStatusId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### CaseSubStatus

- **Field API Name:** `CaseSubStatus__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the case sub status.

### CaseSupportWorkHoursId

- **Field API Name:** `ssot__CaseSupportWorkHoursId__c`
- **Data Type:** TEXT
- **Description:** ID of the business hours associated with this case. This is a One to One (1:1) relationship field. Cases is the relationship name and Operating Hours is the referenced object. Maximum size is 15 characters.

### CaseTypeId

- **Field API Name:** `ssot__CaseTypeId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ClosedDateTime

- **Field API Name:** `ssot__ClosedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when the case was closed.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time the record was originally created.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObject

- **Field API Name:** `ssot__DataSourceObject__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the data source object.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Description

- **Field API Name:** `ssot__Description__c`
- **Data Type:** TEXT
- **Description:** A text description of the case. Limit: 32 KB.

### DescriptionRichText

- **Field API Name:** `DescriptionRichText__c`
- **Data Type:** TEXT
- **Description:** Use this field to provide detailed context for the case. This field supports Rich Text, allowing for images, embedded media, and advanced formatting (bold, italics, lists). Maximum size is 131,072 characters (including HTML formatting tags).

### EmailMessages

- **Field API Name:** `ssot__EmailMessages__c`
- **Data Type:** TEXT
- **Description:** The email address for email messages.

### EscalationDateTime

- **Field API Name:** `ssot__EscalationDateTime__c`
- **Data Type:** DATETIME
- **Description:** Date when the case was escalated.

### ExternalRecordId

- **Field API Name:** `ssot__ExternalRecordId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ExternalSourceId

- **Field API Name:** `ssot__ExternalSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### FinancialAccountId

- **Field API Name:** `ssot__FinancialAccountId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this Case record. Maximum size is 36 characters.

### IndividualId

- **Field API Name:** `ssot__IndividualId__c`
- **Data Type:** TEXT
- **Description:** ID of the associated contact. This is a relationship field. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsClosed

- **Field API Name:** `ssot__IsClosed__c`
- **Data Type:** TEXT
- **Description:** Whether the case is closed (true) or open (false). This field is controlled by theStatusfield; it can't be set directly. Label isClosed.

### IsClosedOnCreate

- **Field API Name:** `ssot__IsClosedOnCreate__c`
- **Data Type:** TEXT
- **Description:** Whether the case was closed at the same time that it was created (true) or not (false). This flag is read-only and is automatically set when a record is created. It can't be set totrueunless theIsClosedflag is alsotrue.

### IsEscalated

- **Field API Name:** `ssot__IsEscalated__c`
- **Data Type:** TEXT
- **Description:** The User assigned to complete the WorkTask.

### IsWebPortalVisible

- **Field API Name:** `ssot__IsWebPortalVisible__c`
- **Data Type:** TEXT
- **Description:** True if the case is available to users in a web portal.

### KQ_AccountContactId

- **Field API Name:** `KQ_AccountContactId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountContactId

### KQ_AccountId

- **Field API Name:** `KQ_AccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountId

### KQ_AssignedUserId

- **Field API Name:** `KQ_AssignedUserId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AssignedUserId

### KQ_CaseSupportWorkHoursId

- **Field API Name:** `KQ_CaseSupportWorkHoursId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CaseSupportWorkHoursId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_IndividualId

- **Field API Name:** `KQ_IndividualId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for IndividualId

### KQ_OwnerId

- **Field API Name:** `KQ_OwnerId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OwnerId

### KQ_ParentCaseId

- **Field API Name:** `KQ_ParentCaseId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ParentCaseId

### KQ_ProductId

- **Field API Name:** `KQ_ProductId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProductId

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the last modification to this record.

### MilestoneStatusText

- **Field API Name:** `MilestoneStatusText__c`
- **Data Type:** TEXT
- **Description:** The text content for the milestone status of the case. Maximum size is 255 characters.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name that was entered when the case was created. Label is Name. Maximum size is 255 characters.

### Origin

- **Field API Name:** `ssot__Origin__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the origin.

### OwnerId

- **Field API Name:** `OwnerId__c`
- **Data Type:** TEXT
- **Description:** The Case's owner.

### OwnerObject

- **Field API Name:** `OwnerObject__c`
- **Data Type:** TEXT
- **Description:** Indicates the Owner object name. For example, User, UserGroup.

### ParentCaseId

- **Field API Name:** `ssot__ParentCaseId__c`
- **Data Type:** TEXT
- **Description:** The ID of the parent case in the hierarchy. Label is Parent Case. This is a One to One (1:1) relationship field. Cases is the relationship name and Case is the referenced object. Maximum size is 15 characters.

### ProductId

- **Field API Name:** `ssot__ProductId__c`
- **Data Type:** TEXT
- **Description:** Reference to the associated Product.

### ReasonType

- **Field API Name:** `ssot__ReasonType__c`
- **Data Type:** TEXT
- **Description:** The reason why the case was created, such as Instructions not clear, or User didn’t attend training. Maximum size is 15 characters.

### ServiceEntitlementId

- **Field API Name:** `ssot__ServiceEntitlementId__c`
- **Data Type:** TEXT
- **Description:** Units of customer support such as phone support or web support for which a customer is eligible to consume under the terms of a contract.

### Subject

- **Field API Name:** `ssot__Subject__c`
- **Data Type:** TEXT
- **Description:** The subject of the case. Limit: 255 characters.
