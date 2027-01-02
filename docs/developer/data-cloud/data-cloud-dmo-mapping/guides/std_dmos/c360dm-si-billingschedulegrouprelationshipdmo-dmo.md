---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 56d3fc49f587ae07a3185642dfea622064f3d29df3088e6c5ec7cecd8066c168
title: Billing Schedule Group Relationship DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-billingschedulegrouprelationshipdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-billingschedulegrouprelationshipdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 96e1ba4775e58fc7610b8858f6646e03845cb97af470d982b1f2e5748d32e5af
products:
  - Data 360
---
# Billing Schedule Group Relationship DMO

## Object Properties

**Object API Name:** `ssot__BillingScheduleGroupRelationship__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [AssociatedBillSchdGrpId](#associatedbillschdgrpid)
- [AssociatedBillSchdGrpPricingType](#associatedbillschdgrppricingtype)
- [AssociatedBillSchdGrpRole](#associatedbillschdgrprole)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [Name](#name)
- [PrimaryBillSchdGrpId](#primarybillschdgrpid)
- [PrimaryBillSchdGrpRole](#primarybillschdgrprole)
- [ProductRelationshipType](#productrelationshiptype)

### AssociatedBillSchdGrpId

- **Field API Name:** `ssot__AssociatedBillSchdGrpId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### AssociatedBillSchdGrpPricingType

- **Field API Name:** `ssot__AssociatedBillSchdGrpPricingType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the associated bill schd grp pricing type.

### AssociatedBillSchdGrpRole

- **Field API Name:** `ssot__AssociatedBillSchdGrpRole__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the associated bill schd grp role.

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

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The primary name or label for this record.

### PrimaryBillSchdGrpId

- **Field API Name:** `ssot__PrimaryBillSchdGrpId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### PrimaryBillSchdGrpRole

- **Field API Name:** `ssot__PrimaryBillSchdGrpRole__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the primary bill schd grp role.

### ProductRelationshipType

- **Field API Name:** `ssot__ProductRelationshipType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the product relationship type.
