---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d6e5b24457574357c7c0e10387ce5e7d6af08cb2627934a21e2def8609b87c62
title: Gift Default Designation DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-giftdefaultdesignationdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-giftdefaultdesignationdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2979c439c45a3d2a55346c058d5be95d9034b9c55701eb9acf8ca9df480a87df
products:
  - Data 360
---
# Gift Default Designation DMO

## Object Properties

**Object API Name:** `ssot__GiftDefaultDesignation__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ParentRecordId** has a FOREIGNKEY relationship with the [Gift Commitment DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-giftcommitmentdmo-dmo.md) `Id` field.
- **ParentRecordId** has a FOREIGNKEY relationship with the [Campaign DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-campaigndmo-dmo.md) `Id` field.
- **ParentRecordId** has a FOREIGNKEY relationship with the [Opportunity DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-opportunitydmo-dmo.md) `Id` field.
- **GiftDesignationId** has a FOREIGNKEY relationship with the [Gift Designation DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-giftdesignationdmo-dmo.md) `Id` field.


## Fields

- [AllocatedPercentage](#allocatedpercentage)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [GiftDesignationId](#giftdesignationid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_GiftDesignationId](#kq_giftdesignationid)
- [KQ_Id](#kq_id)
- [KQ_ParentRecordId](#kq_parentrecordid)
- [Name](#name)
- [ParentRecordId](#parentrecordid)
- [ParentRecordObject](#parentrecordobject)

### AllocatedPercentage

- **Field API Name:** `ssot__AllocatedPercentage__c`
- **Data Type:** DOUBLE
- **Description:** The percentage of the gift that's allocated to this designation.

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

### GiftDesignationId

- **Field API Name:** `ssot__GiftDesignationId__c`
- **Data Type:** TEXT
- **Description:** The gift designation associated with this gift default designation.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this GiftDefaultDesignation record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_GiftDesignationId

- **Field API Name:** `KQ_GiftDesignationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for GiftDesignationId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ParentRecordId

- **Field API Name:** `KQ_ParentRecordId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ParentRecordId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the gift default designation.

### ParentRecordId

- **Field API Name:** `ssot__ParentRecordId__c`
- **Data Type:** TEXT
- **Description:** The parent record of this gift default designation.

### ParentRecordObject

- **Field API Name:** `ssot__ParentRecordObject__c`
- **Data Type:** TEXT
- **Description:** The domain value for polymorphic field Parent Record.
