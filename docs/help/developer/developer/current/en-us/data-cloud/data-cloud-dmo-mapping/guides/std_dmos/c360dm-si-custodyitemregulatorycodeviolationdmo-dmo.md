---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2f96e570ef332d932eebdf3f1995509572e584c4729720a427da14d54487919f
title: Custody Item Regulatory Code Violation DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-custodyitemregulatorycodeviolationdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-custodyitemregulatorycodeviolationdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6c0e67877a515fc3c3ebaca4d627a4cecba9aaf912233e854f52e2e6ca9e6d6b
products:
  - Data 360
---
# Custody Item Regulatory Code Violation DMO

## Object Properties

**Object API Name:** `ssot__CustodyItemRegulatoryCodeViolation__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **CustodyItemId** has a FOREIGNKEY relationship with the [Custody Item DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-custodyitemdmo-dmo.md) `Id` field.
- **RegulatoryCodeViolationId** has a FOREIGNKEY relationship with the [Regulatory Code Violation DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-regulatorycodeviolationdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CustodyItemId](#custodyitemid)
- [CustodyItemRgltyCodeVioStatus](#custodyitemrgltycodeviostatus)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_CustodyItemId](#kq_custodyitemid)
- [KQ_Id](#kq_id)
- [KQ_RegulatoryCodeViolationId](#kq_regulatorycodeviolationid)
- [Name](#name)
- [RegulatoryCodeViolationId](#regulatorycodeviolationid)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CustodyItemId

- **Field API Name:** `ssot__CustodyItemId__c`
- **Data Type:** TEXT
- **Description:** The custody item that's associated with the regulatory code violation.

### CustodyItemRgltyCodeVioStatus

- **Field API Name:** `ssot__CustodyItemRgltyCodeVioStatus__c`
- **Data Type:** TEXT
- **Description:** The status of the custody item with reference to the regulatory code violation.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Description

- **Field API Name:** `ssot__Description__c`
- **Data Type:** TEXT
- **Description:** The description of the custody item regulatory code violation record.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this CustodyItemRegulatoryCodeViolation record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_CustodyItemId

- **Field API Name:** `KQ_CustodyItemId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CustodyItemId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_RegulatoryCodeViolationId

- **Field API Name:** `KQ_RegulatoryCodeViolationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RegulatoryCodeViolationId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the custody item regulatory code violation record.

### RegulatoryCodeViolationId

- **Field API Name:** `ssot__RegulatoryCodeViolationId__c`
- **Data Type:** TEXT
- **Description:** The regulatory code violation that's associated with the custody item.
