---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dc483cab1166162641c6ed0a7006eef01114cd66ebaacac841a3d011494e23c1
title: Email Message Fragment DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-emailmessagefragmentdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-emailmessagefragmentdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cb30b9cdf5433fc22856b70b1cb35ce7c05709dab75f7b1e11cda4665a3b5dc8
products:
  - Data 360
---
# Email Message Fragment DMO

Tracks each Email Message Fragment that is used in an Email. When a User is sending out an email, they have the ability to select different snippets of content (fragments), which they can include in their email. For each Fragment that they select, an Email Fragment record tracks the Email that was sent, the Fragment that was included in the email, and the Content itself (which is stored in a ContentVersion record associated with the Fragment).

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `EmailMessageFragment_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 264 and later versions  
**Primary Key Field:** Id  

## Relationships

- **EmailMessageId** has a FOREIGNKEY relationship with the [Email Message DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-emailmessagedmo-dmo.md) `Id` field.
- **EmailTemplateFragmentId** has a FOREIGNKEY relationship with the [Email Template Fragment DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-emailtemplatefragmentdmo-dmo.md) `Id` field.
- **ContentDocumentVersionId** has a FOREIGNKEY relationship with the [Content Document Version DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contentdocumentversiondmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ContentDocumentVersionId](#contentdocumentversionid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EmailMessageId](#emailmessageid)
- [EmailTemplateFragmentId](#emailtemplatefragmentid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_ContentDocumentVersionId](#kq_contentdocumentversionid)
- [KQ_EmailMessageId](#kq_emailmessageid)
- [KQ_EmailTemplateFragmentId](#kq_emailtemplatefragmentid)
- [KQ_Id](#kq_id)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ContentDocumentVersionId

- **Field API Name:** `ContentDocumentVersionId__c`
- **Data Type:** TEXT
- **Description:** The content version record that stores the content inserted into the email.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EmailMessageId

- **Field API Name:** `EmailMessageId__c`
- **Data Type:** TEXT
- **Description:** The email in which this fragment was included.

### EmailTemplateFragmentId

- **Field API Name:** `EmailTemplateFragmentId__c`
- **Data Type:** TEXT
- **Description:** The email fragment that was selected and included in the email.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this Email Message Fragment record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_ContentDocumentVersionId

- **Field API Name:** `KQ_ContentDocumentVersionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ContentDocumentVersionId

### KQ_EmailMessageId

- **Field API Name:** `KQ_EmailMessageId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for EmailMessageId

### KQ_EmailTemplateFragmentId

- **Field API Name:** `KQ_EmailTemplateFragmentId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for EmailTemplateFragmentId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id
