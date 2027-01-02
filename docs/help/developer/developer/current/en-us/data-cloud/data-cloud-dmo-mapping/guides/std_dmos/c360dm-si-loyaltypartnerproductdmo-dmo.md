---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 98ed9b8a6b33e671ec848813961e6780a99e9fb33d4ca1bdeab62c4a4f91f1eb
title: Loyalty Partner Product DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-loyaltypartnerproductdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltypartnerproductdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 68cd5dbff96725b50d76ba614b437b766b978ffcc4ff3f84795d2f0060b0ebeb
products:
  - Data 360
---
# Loyalty Partner Product DMO

A product offered by a partner in a loyalty program that is co-marketed with product(s) being marketed to members of the loyalty program.

## Object Properties

**Object API Name:** `ssot__LoyaltyPartnerProduct__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **LoyaltyProgramPartnerId** has a FOREIGNKEY relationship with the [Loyalty Program Partner DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltyprogrampartnerdmo-dmo.md) `Id` field.
- **ProductId** has a FOREIGNKEY relationship with the [Master Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-masterproductdmo-dmo.md) `Id` field.
- **ProductId** has a FOREIGNKEY relationship with the [Goods Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-goodsproductdmo-dmo.md) `Id` field.
- **ProductId** has a FOREIGNKEY relationship with the [Bundle Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-bundleproductdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EndDate](#enddate)
- [ExternalRecordId](#externalrecordid)
- [ExternalSourceId](#externalsourceid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_LoyaltyProgramPartnerId](#kq_loyaltyprogrampartnerid)
- [KQ_ProductId](#kq_productid)
- [LastModifiedDate](#lastmodifieddate)
- [LoyaltyProgramPartnerId](#loyaltyprogrampartnerid)
- [Name](#name)
- [ProductId](#productid)
- [StartDate](#startdate)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time the record was originally created.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EndDate

- **Field API Name:** `ssot__EndDate__c`
- **Data Type:** DATETIME
- **Description:** The date when partnership on the product ended.

### ExternalRecordId

- **Field API Name:** `ssot__ExternalRecordId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ExternalSourceId

- **Field API Name:** `ssot__ExternalSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this LoyaltyPartnerProduct record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_LoyaltyProgramPartnerId

- **Field API Name:** `KQ_LoyaltyProgramPartnerId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LoyaltyProgramPartnerId

### KQ_ProductId

- **Field API Name:** `KQ_ProductId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProductId

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the last modification to this record.

### LoyaltyProgramPartnerId

- **Field API Name:** `ssot__LoyaltyProgramPartnerId__c`
- **Data Type:** TEXT
- **Description:** Another organization that's  integrated into the Loyalty Program offering point redemption or co-marketing product lines.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of a Loyalty Partner Product.

### ProductId

- **Field API Name:** `ssot__ProductId__c`
- **Data Type:** TEXT
- **Description:** What is intended to be sold. For example, goods, services, bundles, made to order products.

### StartDate

- **Field API Name:** `ssot__StartDate__c`
- **Data Type:** DATETIME
- **Description:** The date when partnership on the product began.
