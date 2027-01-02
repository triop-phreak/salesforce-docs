---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cb44554a4a7b8245f520b139203181b6b2a9f6c11b2fd1bf08c8d40de9b0ee79
title: Application Item DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-applicationitemdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-applicationitemdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 41cdd18a9b09f867625bcc68a50f550620d4f4ccfc2aa90d310d3f3714dc0fda
products:
  - Data 360
---
# Application Item DMO

## Object Properties

**Object API Name:** `ssot__ApplicationItem__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ApplicationId** has a FOREIGNKEY relationship with the [Application DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-applicationdmo-dmo.md) `Id` field.
- **ReferenceRecordId** has a FOREIGNKEY relationship with the [Benefit DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-benefitdmo-dmo.md) `Id` field.
- **FinancialApplicationItemId** has a FOREIGNKEY relationship with the [Financial Application Item DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-financialapplicationitemdmo-dmo.md) `Id` field.
- **ReferenceRecordId** has a FOREIGNKEY relationship with the [Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productdmo-dmo.md) `Id` field.
- **ReferenceRecordId** has a FOREIGNKEY relationship with the [Job Position DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-jobpositiondmo-dmo.md) `Id` field.
- **ReferenceRecordId** has a FOREIGNKEY relationship with the [Recruitment Requisition DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-recruitmentrequisitiondmo-dmo.md) `Id` field.
- **ReferenceRecordId** has a FOREIGNKEY relationship with the [Program DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-programdmo-dmo.md) `Id` field.
- **ReferenceRecordId** has a FOREIGNKEY relationship with the [Regulatory Authorization Type DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-regulatoryauthorizationtypedmo-dmo.md) `Id` field.


## Fields

- [ApplicationId](#applicationid)
- [ApplicationItemType](#applicationitemtype)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [FinancialApplicationItemId](#financialapplicationitemid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_ApplicationId](#kq_applicationid)
- [KQ_FinancialApplicationItemId](#kq_financialapplicationitemid)
- [KQ_Id](#kq_id)
- [KQ_ReferenceRecordId](#kq_referencerecordid)
- [Name](#name)
- [ReferenceRecordId](#referencerecordid)
- [ReferenceRecordObject](#referencerecordobject)

### ApplicationId

- **Field API Name:** `ssot__ApplicationId__c`
- **Data Type:** TEXT
- **Description:** The application associated with the Application Item.

### ApplicationItemType

- **Field API Name:** `ssot__ApplicationItemType__c`
- **Data Type:** TEXT
- **Description:** The type of the Application Item, for example, Financial Application Item.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### FinancialApplicationItemId

- **Field API Name:** `ssot__FinancialApplicationItemId__c`
- **Data Type:** TEXT
- **Description:** The reference ID for the subtype Financial Application Item.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for the ApplicationItem record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_ApplicationId

- **Field API Name:** `KQ_ApplicationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ApplicationId

### KQ_FinancialApplicationItemId

- **Field API Name:** `KQ_FinancialApplicationItemId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for FinancialApplicationItemId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ReferenceRecordId

- **Field API Name:** `KQ_ReferenceRecordId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ReferenceRecordId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the application item.

### ReferenceRecordId

- **Field API Name:** `ssot__ReferenceRecordId__c`
- **Data Type:** TEXT
- **Description:** The ID of a reference record that's related to the application, such as a product, job position, or benefit.

### ReferenceRecordObject

- **Field API Name:** `ssot__ReferenceRecordObject__c`
- **Data Type:** TEXT
- **Description:** The object name of a reference record that's related to the application, such as product, job position, or benefit.
