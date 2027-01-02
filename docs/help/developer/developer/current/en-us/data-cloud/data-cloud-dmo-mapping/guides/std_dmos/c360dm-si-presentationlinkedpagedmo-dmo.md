---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 08487d1ef4d275d1cfae56eb02f9a9857f37361b8713af985feeb74be313c75d
title: Presentation Linked Page DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-presentationlinkedpagedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-presentationlinkedpagedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 65c38a2651695f310f4c8c62619f943592fcee625f88b4d3d2de31b02c07cf64
products:
  - Data 360
---
# Presentation Linked Page DMO

## Object Properties

**Object API Name:** `ssot__PresentationLinkedPage__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **PresentationPageId** has a FOREIGNKEY relationship with the [Presentation Page DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-presentationpagedmo-dmo.md) `Id` field.
- **OriginalPrstLinkedPageId** has a FOREIGNKEY relationship with the [Presentation Linked Page DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-presentationlinkedpagedmo-dmo.md) `Id` field.


## Fields

- [ActivationDateTime](#activationdatetime)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceName](#datasourcename)
- [DataSourceObjectId](#datasourceobjectid)
- [DeactivationDateTime](#deactivationdatetime)
- [DisplayOrderNumber](#displayordernumber)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_OriginalPrstLinkedPageId](#kq_originalprstlinkedpageid)
- [KQ_PresentationPageId](#kq_presentationpageid)
- [Name](#name)
- [OriginalPrstLinkedPageId](#originalprstlinkedpageid)
- [PresentationId](#presentationid)
- [PresentationPageId](#presentationpageid)
- [Status](#status)

### ActivationDateTime

- **Field API Name:** `ssot__ActivationDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when the presentation page becomes active (status changes from Inactive to Active) within the related presentation.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceName

- **Field API Name:** `ssot__DataSourceName__c`
- **Data Type:** TEXT
- **Description:** Name of the original source system name.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DeactivationDateTime

- **Field API Name:** `ssot__DeactivationDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when the presentation page is deactivated (status changes from Active to Inactive) within the related presentation.

### DisplayOrderNumber

- **Field API Name:** `ssot__DisplayOrderNumber__c`
- **Data Type:** DOUBLE
- **Description:** Indicates the order of the related presentation page within the overall presentation.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this PresentationLinkedPage record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_OriginalPrstLinkedPageId

- **Field API Name:** `KQ_OriginalPrstLinkedPageId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OriginalPrstLinkedPageId

### KQ_PresentationPageId

- **Field API Name:** `KQ_PresentationPageId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PresentationPageId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the presentation linked page.

### OriginalPrstLinkedPageId

- **Field API Name:** `ssot__OriginalPrstLinkedPageId__c`
- **Data Type:** TEXT
- **Description:** The related/original linked page to this page.

### PresentationId

- **Field API Name:** `ssot__PresentationId__c`
- **Data Type:** TEXT
- **Description:** Indicates the reference to the presentation.

### PresentationPageId

- **Field API Name:** `ssot__PresentationPageId__c`
- **Data Type:** TEXT
- **Description:** Indicates the reference to the presentation page, linking the specific page within the presentation.

### Status

- **Field API Name:** `ssot__Status__c`
- **Data Type:** TEXT
- **Description:** Whether the current presentation page is Active or Inactive within the overall presentation.
