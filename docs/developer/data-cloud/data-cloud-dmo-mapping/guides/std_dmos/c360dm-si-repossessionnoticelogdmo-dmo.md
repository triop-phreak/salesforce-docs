---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6d76e1856da7152030675ac249d0900869e396505c97a21d2ee1a4dcb3568f7a
title: Repossession Notice Log DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-repossessionnoticelogdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-repossessionnoticelogdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c03b8ec20ad929e353719e4c978c1b095e4e3cc9b9205a9f3285e6cb7d6e0281
products:
  - Data 360
---
# Repossession Notice Log DMO

The audit log of legal notices sent to a borrower, including notice type, delivery channel and status, confirmation time, generated document, and external reference. Auto-numbered RNLOG-{000000000}.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `RepossessionNoticeLog_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 266 and later versions  
**Primary Key Field:** Id  

## Relationships

- **RelatedItemId** has a FOREIGNKEY relationship with the [Collection Plan DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-collectionplandmo-dmo.md) `Id` field.
- **RelatedItemId** has a FOREIGNKEY relationship with the [Financial Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-financialaccountdmo-dmo.md) `Id` field.
- **RecipientId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **RecipientId** has a FOREIGNKEY relationship with the [Account Contact DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountcontactdmo-dmo.md) `Id` field.
- **CollectionPlanId** has a FOREIGNKEY relationship with the [Collection Plan DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-collectionplandmo-dmo.md) `Id` field.
- **FinancialAccountId** has a FOREIGNKEY relationship with the [Financial Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-financialaccountdmo-dmo.md) `Id` field.
- **ContentDocumentId** has a FOREIGNKEY relationship with the [Content Document DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contentdocumentdmo-dmo.md) `Id` field.
- **RepossessionNoticeRuleId** has a FOREIGNKEY relationship with the [Repossession Notice Rule DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-repossessionnoticeruledmo-dmo.md) `Id` field.
- **CreatedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **LastModifiedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CollectionPlanId](#collectionplanid)
- [ContentDocumentId](#contentdocumentid)
- [CreatedById](#createdbyid)
- [CreatedDateTime](#createddatetime)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DeliveryChannelType](#deliverychanneltype)
- [DeliveryConfirmationDateTime](#deliveryconfirmationdatetime)
- [DeliveryStatus](#deliverystatus)
- [ExternalReferenceIdentifier](#externalreferenceidentifier)
- [FinancialAccountId](#financialaccountid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [LastModifiedById](#lastmodifiedbyid)
- [LastModifiedDateTime](#lastmodifieddatetime)
- [NoticeType](#noticetype)
- [RecipientId](#recipientid)
- [RecipientObject](#recipientobject)
- [RelatedItemId](#relateditemid)
- [RelatedItemObject](#relateditemobject)
- [RepossessionNoticeLogName](#repossessionnoticelogname)
- [RepossessionNoticeRuleId](#repossessionnoticeruleid)
- [RepossessionReasonType](#repossessionreasontype)
- [SourceSystemName](#sourcesystemname)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CollectionPlanId

- **Field API Name:** `CollectionPlanId__c`
- **Data Type:** TEXT
- **Description:** The collection plan associated with this notice.

### ContentDocumentId

- **Field API Name:** `ContentDocumentId__c`
- **Data Type:** TEXT
- **Description:** The generated notice document attached to this record, typically the PDF that was sent to the recipient.

### CreatedById

- **Field API Name:** `CreatedById__c`
- **Data Type:** TEXT
- **Description:** The user who created the record.

### CreatedDateTime

- **Field API Name:** `CreatedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time the record was created.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DeliveryChannelType

- **Field API Name:** `DeliveryChannelType__c`
- **Data Type:** TEXT
- **Description:** The channel through which the notice was actually delivered.

### DeliveryConfirmationDateTime

- **Field API Name:** `DeliveryConfirmationDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time at which delivery of the notice was confirmed.

### DeliveryStatus

- **Field API Name:** `DeliveryStatus__c`
- **Data Type:** TEXT
- **Description:** The delivery outcome of the notice.

### ExternalReferenceIdentifier

- **Field API Name:** `ExternalReferenceIdentifier__c`
- **Data Type:** TEXT
- **Description:** The identifier assigned to this notice by the external system that delivered it.

### FinancialAccountId

- **Field API Name:** `FinancialAccountId__c`
- **Data Type:** TEXT
- **Description:** The financial account associated with this notice.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Primary Key

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### LastModifiedById

- **Field API Name:** `LastModifiedById__c`
- **Data Type:** TEXT
- **Description:** The user who last modified the record.

### LastModifiedDateTime

- **Field API Name:** `LastModifiedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time the record was last modified.

### NoticeType

- **Field API Name:** `NoticeType__c`
- **Data Type:** TEXT
- **Description:** The type of legal notice represented by this log entry.

### RecipientId

- **Field API Name:** `RecipientId__c`
- **Data Type:** TEXT
- **Description:** The borrower who received the notice, such as a Contact for individual borrowers or an Account for business borrowers.

### RecipientObject

- **Field API Name:** `RecipientObject__c`
- **Data Type:** TEXT
- **Description:** Stores the type of entity referenced by Recipient Id, such as Account or Contact.

### RelatedItemId

- **Field API Name:** `RelatedItemId__c`
- **Data Type:** TEXT
- **Description:** The collection plan or financial account this notice was issued against.

### RelatedItemObject

- **Field API Name:** `RelatedItemObject__c`
- **Data Type:** TEXT
- **Description:** Stores the type of entity referenced by Related Item Id, such as CollectionPlan or FinancialAccount.

### RepossessionNoticeLogName

- **Field API Name:** `RepossessionNoticeLogName__c`
- **Data Type:** TEXT
- **Description:** The auto-generated record name for the repossession notice log (autonumber format RNLOG-{000000000}).

### RepossessionNoticeRuleId

- **Field API Name:** `RepossessionNoticeRuleId__c`
- **Data Type:** TEXT
- **Description:** The repossession notice rule associated with the repossession notice log.

### RepossessionReasonType

- **Field API Name:** `RepossessionReasonType__c`
- **Data Type:** TEXT
- **Description:** The type of reason for initiating the repossession, such as delinquency, lease end, or voluntary surrender.

### SourceSystemName

- **Field API Name:** `SourceSystemName__c`
- **Data Type:** TEXT
- **Description:** The name of the external system that delivered this notice, such as the customer's email platform or postal service provider.
