---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a8acd71d69a9b7b0ed1ad2eef5bd1d783bba2496cac5afc4b74d605e63c11f85
title: Legal Entity DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-legalentydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-legalentydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d162a49db7bf0a26c7f6ec2d4e2ecd8a48ca361a1ebfe9798ae54c10ba379e89
products:
  - Data 360
---
# Legal Entity DMO

## Object Properties

**Object API Name:** `ssot__LegalEntity__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CompanyName](#companyname)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [LegalEntityAddress](#legalentityaddress)
- [LegalEntityStatus](#legalentitystatus)
- [Name](#name)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CompanyName

- **Field API Name:** `ssot__CompanyName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the company name.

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
- **Description:** Description of this record.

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

### LegalEntityAddress

- **Field API Name:** `ssot__LegalEntityAddress__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the legal entity address.

### LegalEntityStatus

- **Field API Name:** `ssot__LegalEntityStatus__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the legal entity status.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The primary name or label for this record.
