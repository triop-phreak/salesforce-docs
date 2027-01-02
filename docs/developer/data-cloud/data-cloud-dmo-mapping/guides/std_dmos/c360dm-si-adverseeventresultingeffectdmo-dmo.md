---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6115c69bf63c9bf3598c497997806f9c7a7e1c7f6a5da1d978a4a2955dcb2e98
title: Adverse Event Resulting Effect DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-adverseeventresultingeffectdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-adverseeventresultingeffectdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 33bc3c88edde8023fb0e6c986f71b33c058128f1d71dcf14dd2fdc885284ac4e
products:
  - Data 360
---
# Adverse Event Resulting Effect DMO

## Object Properties

**Object API Name:** `ssot__AdverseEventResultingEffect__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **EffectId** has a FOREIGNKEY relationship with the [Care Observation DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-careobservationdmo-dmo.md) `Id` field.
- **AdverseEventId** has a FOREIGNKEY relationship with the [Adverse Event DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-adverseeventdmo-dmo.md) `Id` field.
- **EffectId** has a FOREIGNKEY relationship with the [Patient Health Condition DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-patienthealthconditiondmo-dmo.md) `Id` field.


## Fields

- [AdverseEventId](#adverseeventid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EffectId](#effectid)
- [EffectObject](#effectobject)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AdverseEventId](#kq_adverseeventid)
- [KQ_EffectId](#kq_effectid)
- [KQ_Id](#kq_id)

### AdverseEventId

- **Field API Name:** `ssot__AdverseEventId__c`
- **Data Type:** TEXT
- **Description:** The ID of the Adverse Event associated with the Adverse Event Resulting Effect.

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

### EffectId

- **Field API Name:** `ssot__EffectId__c`
- **Data Type:** TEXT
- **Description:** The ID of the resulting effect for the Adverse Event.

### EffectObject

- **Field API Name:** `ssot__EffectObject__c`
- **Data Type:** TEXT
- **Description:** The object name of the Effect field record for the Adverse Event Resulting Effect.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for the AdverseEventResultingEffect record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AdverseEventId

- **Field API Name:** `KQ_AdverseEventId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AdverseEventId

### KQ_EffectId

- **Field API Name:** `KQ_EffectId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for EffectId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id
