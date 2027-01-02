---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e3c8c6def07b434c1ccf245d22c21f860b0a68e69a7601588f1ecd5e6ca56c3c
title: Healthcare Payer Network DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-healthcarepayernetworkdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcarepayernetworkdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 096feb0964887869f3e30cccc57b36cc8731c7583bfabbefd806e5e0ab401812
products:
  - Data 360
---
# Healthcare Payer Network DMO

Represents a network of healthcare providers organized by a payer for a specific line of business. A payer network groups providers under a common contract scope and can be hierarchically nested via a parent network.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `HealthcarePayerNetwork_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 264 and later versions  
**Primary Key Field:** Id  

## Relationships

- **PayerId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **ParentPayerNetworkId** has a FOREIGNKEY relationship with the [Healthcare Payer Network DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcarepayernetworkdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceName](#datasourcename)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [EffectiveFromDate](#effectivefromdate)
- [EffectiveToDate](#effectivetodate)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [KQ_Id](#kq_id)
- [KQ_ParentPayerNetworkId](#kq_parentpayernetworkid)
- [KQ_PayerId](#kq_payerid)
- [LineofBusinessType](#lineofbusinesstype)
- [Name](#name)
- [NetworkCodeText](#networkcodetext)
- [NetworkType](#networktype)
- [ParentPayerNetworkId](#parentpayernetworkid)
- [PayerId](#payerid)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceName

- **Field API Name:** `DataSourceName__c`
- **Data Type:** TEXT
- **Description:** System from which the record was sourced.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Description

- **Field API Name:** `Description__c`
- **Data Type:** TEXT
- **Description:** Description of the payer network.

### EffectiveFromDate

- **Field API Name:** `EffectiveFromDate__c`
- **Data Type:** DATEONLY
- **Description:** The date from which this payer network is effective.

### EffectiveToDate

- **Field API Name:** `EffectiveToDate__c`
- **Data Type:** DATEONLY
- **Description:** The date on which this payer network is no longer effective.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Primary key identifier for the payer network record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsActive

- **Field API Name:** `IsActive__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether the payer network is active.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ParentPayerNetworkId

- **Field API Name:** `KQ_ParentPayerNetworkId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ParentPayerNetworkId

### KQ_PayerId

- **Field API Name:** `KQ_PayerId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PayerId

### LineofBusinessType

- **Field API Name:** `LineofBusinessType__c`
- **Data Type:** TEXT
- **Description:** The line of business associated with this payer network.

### Name

- **Field API Name:** `Name__c`
- **Data Type:** TEXT
- **Description:** Name of the payer network record.

### NetworkCodeText

- **Field API Name:** `NetworkCodeText__c`
- **Data Type:** TEXT
- **Description:** Code identifying the payer network.

### NetworkType

- **Field API Name:** `NetworkType__c`
- **Data Type:** TEXT
- **Description:** The type of the payer network.

### ParentPayerNetworkId

- **Field API Name:** `ParentPayerNetworkId__c`
- **Data Type:** TEXT
- **Description:** References the parent payer network record, when this network is part of a hierarchy.

### PayerId

- **Field API Name:** `PayerId__c`
- **Data Type:** TEXT
- **Description:** References the payer (account) that owns this payer network.
