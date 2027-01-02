---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5c1e5acbaf73435f17489330324dc435b12f389201b79d845673d52ef7da1bde
title: Occupation DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-occupationdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-occupationdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 85b1054da09279206787502ef83b365e70a44bfc8230551600e7de9c54d5c9b8
products:
  - Data 360
---
# Occupation DMO

## Object Properties

**Object API Name:** `ssot__Occupation__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **OccupationGroupId** has a FOREIGNKEY relationship with the [Occupation Group DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-occupationgroupdmo-dmo.md) `Id` field.


## Fields

- [AdditionalInformationText](#additionalinformationtext)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CodeText](#codetext)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [ExternalReferenceURL](#externalreferenceurl)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_OccupationGroupId](#kq_occupationgroupid)
- [Name](#name)
- [NatureofWorkDescription](#natureofworkdescription)
- [OccupationGroupId](#occupationgroupid)
- [OccupationStatus](#occupationstatus)
- [TitlingPolicyDescription](#titlingpolicydescription)

### AdditionalInformationText

- **Field API Name:** `ssot__AdditionalInformationText__c`
- **Data Type:** TEXT
- **Description:** Additional information about the occupation.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CodeText

- **Field API Name:** `ssot__CodeText__c`
- **Data Type:** TEXT
- **Description:** The code for the occupation.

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
- **Description:** The description of the occupation.

### ExternalReferenceURL

- **Field API Name:** `ssot__ExternalReferenceURL__c`
- **Data Type:** TEXT
- **Description:** The link to an external source of information about the occupation.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this Occupation record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_OccupationGroupId

- **Field API Name:** `KQ_OccupationGroupId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OccupationGroupId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the occupation.

### NatureofWorkDescription

- **Field API Name:** `ssot__NatureofWorkDescription__c`
- **Data Type:** TEXT
- **Description:** The occupation's nature of work.

### OccupationGroupId

- **Field API Name:** `ssot__OccupationGroupId__c`
- **Data Type:** TEXT
- **Description:** The occupation group associated with the occupation.

### OccupationStatus

- **Field API Name:** `ssot__OccupationStatus__c`
- **Data Type:** TEXT
- **Description:** The status of the occupation. For example, Active, Inactive.

### TitlingPolicyDescription

- **Field API Name:** `ssot__TitlingPolicyDescription__c`
- **Data Type:** TEXT
- **Description:** Specifies how the positions associated with occupation must be titled.
