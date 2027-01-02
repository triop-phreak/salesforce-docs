---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9bf46c1348f4a11afa88c898ecf0a75de753fe74f8d3947bb176c2b44acefd84
title: Affiliation DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-affiliationdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-affiliationdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 28f7c24fd63db96f3ef24476bed74b53fd9c3c04d97e3043e63d0761f529de05
products:
  - Data 360
---
# Affiliation DMO

## Object Properties

**Object API Name:** `ssot__Affiliation__dlm`  
**Category:** Related  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **PartyId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.


## Fields

- [AffiliatedTo](#affiliatedto)
- [AffiliationType](#affiliationtype)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [ExternalRecordId](#externalrecordid)
- [ExternalSourceId](#externalsourceid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_PartyId](#kq_partyid)
- [PartyId](#partyid)

### AffiliatedTo

- **Field API Name:** `ssot__AffiliatedTo__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the affiliated to.

### AffiliationType

- **Field API Name:** `ssot__AffiliationType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the affiliation type.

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
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_PartyId

- **Field API Name:** `KQ_PartyId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PartyId

### PartyId

- **Field API Name:** `ssot__PartyId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.
