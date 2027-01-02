---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5fd6458ff981a8ebf93bb81aebb553901b6a43ce8defa2e5b78e22c7bce95032
title: Hcp Facility Network DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-hcpfacilitynetworkdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-hcpfacilitynetworkdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: af2432dfe8a2c6273229470fab9cfec2afdc12948190a7c065fa8e0dd1f9c76e
products:
  - Data 360
---
# Hcp Facility Network DMO

Represents a junction object identifying the insurance network that a location or business entity is a part of. Network participation records are also stored in this object

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `HcpFacilityNetwork_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **HealthcareFacilityId** has a FOREIGNKEY relationship with the [Healthcare Facility DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcarefacilitydmo-dmo.md) `Id` field.
- **HealthcarePractitionerFacilityId** has a FOREIGNKEY relationship with the [Healthcare Practitioner Facility DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcarepractitionerfacilitydmo-dmo.md) `Id` field.
- **HealthcarePractitionerId** has a FOREIGNKEY relationship with the [Account Contact DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountcontactdmo-dmo.md) `Id` field.
- **HealthcareProviderId** has a FOREIGNKEY relationship with the [Healthcare Provider DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcareproviderdmo-dmo.md) `Id` field.
- **HealthcareProviderNetworkContractId** has a FOREIGNKEY relationship with the [Hcp Network Contract DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-hcpnetworkcontractdmo-dmo.md) `Id` field.
- **HealthcareProviderNetworkTierId** has a FOREIGNKEY relationship with the [Healthcare Provider Network Tier DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcareprovidernetworktierdmo-dmo.md) `Id` field.


## Fields

- [AccountId](#accountid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceName](#datasourcename)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [EffectiveFromDate](#effectivefromdate)
- [EffectiveTo](#effectiveto)
- [GenderRestrictionType](#genderrestrictiontype)
- [HealthcareFacilityId](#healthcarefacilityid)
- [HealthcarePayerNetworkId](#healthcarepayernetworkid)
- [HealthcarePractitionerFacilityId](#healthcarepractitionerfacilityid)
- [HealthcarePractitionerId](#healthcarepractitionerid)
- [HealthcareProviderId](#healthcareproviderid)
- [HealthcareProviderNetworkContractId](#healthcareprovidernetworkcontractid)
- [HealthcareProviderNetworkTierId](#healthcareprovidernetworktierid)
- [HighestValidAge](#highestvalidage)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [KQ_AccountId](#kq_accountid)
- [KQ_HealthcareFacilityId](#kq_healthcarefacilityid)
- [KQ_HealthcarePractitionerFacilityId](#kq_healthcarepractitionerfacilityid)
- [KQ_HealthcarePractitionerId](#kq_healthcarepractitionerid)
- [KQ_HealthcareProviderId](#kq_healthcareproviderid)
- [KQ_HealthcareProviderNetworkContractId](#kq_healthcareprovidernetworkcontractid)
- [KQ_HealthcareProviderNetworkTierId](#kq_healthcareprovidernetworktierid)
- [KQ_Id](#kq_id)
- [LowestValidAge](#lowestvalidage)
- [PanelLimitNumber](#panellimitnumber)
- [PanelStatus](#panelstatus)
- [ProviderFacilityNetworkName](#providerfacilitynetworkname)

### AccountId

- **Field API Name:** `AccountId__c`
- **Data Type:** TEXT
- **Description:** The unique identifier for the related Account record.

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
- **Description:** Alphanumeric string representing the data source name.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Description

- **Field API Name:** `Description__c`
- **Data Type:** TEXT
- **Description:** Description of this record.

### EffectiveFromDate

- **Field API Name:** `EffectiveFromDate__c`
- **Data Type:** DATEONLY
- **Description:** Calendar date representing the effective from date in the YYYY-MM-DD format.

### EffectiveTo

- **Field API Name:** `EffectiveTo__c`
- **Data Type:** DATEONLY
- **Description:** Calendar date representing the effective to in the YYYY-MM-DD format.

### GenderRestrictionType

- **Field API Name:** `GenderRestrictionType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the gender restriction type.

### HealthcareFacilityId

- **Field API Name:** `HealthcareFacilityId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### HealthcarePayerNetworkId

- **Field API Name:** `HealthcarePayerNetworkId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### HealthcarePractitionerFacilityId

- **Field API Name:** `HealthcarePractitionerFacilityId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### HealthcarePractitionerId

- **Field API Name:** `HealthcarePractitionerId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### HealthcareProviderId

- **Field API Name:** `HealthcareProviderId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### HealthcareProviderNetworkContractId

- **Field API Name:** `HealthcareProviderNetworkContractId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### HealthcareProviderNetworkTierId

- **Field API Name:** `HealthcareProviderNetworkTierId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### HighestValidAge

- **Field API Name:** `HighestValidAge__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the highest valid age. Do not include currency symbols or commas.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsActive

- **Field API Name:** `IsActive__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether this record is active (true) or not (false).

### KQ_AccountId

- **Field API Name:** `KQ_AccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountId

### KQ_HealthcareFacilityId

- **Field API Name:** `KQ_HealthcareFacilityId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for HealthcareFacilityId

### KQ_HealthcarePractitionerFacilityId

- **Field API Name:** `KQ_HealthcarePractitionerFacilityId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for HealthcarePractitionerFacilityId

### KQ_HealthcarePractitionerId

- **Field API Name:** `KQ_HealthcarePractitionerId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for HealthcarePractitionerId

### KQ_HealthcareProviderId

- **Field API Name:** `KQ_HealthcareProviderId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for HealthcareProviderId

### KQ_HealthcareProviderNetworkContractId

- **Field API Name:** `KQ_HealthcareProviderNetworkContractId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for HealthcareProviderNetworkContractId

### KQ_HealthcareProviderNetworkTierId

- **Field API Name:** `KQ_HealthcareProviderNetworkTierId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for HealthcareProviderNetworkTierId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### LowestValidAge

- **Field API Name:** `LowestValidAge__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the lowest valid age. Do not include currency symbols or commas.

### PanelLimitNumber

- **Field API Name:** `PanelLimitNumber__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the panel limit number. Do not include currency symbols or commas.

### PanelStatus

- **Field API Name:** `PanelStatus__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the panel status.

### ProviderFacilityNetworkName

- **Field API Name:** `ProviderFacilityNetworkName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the provider facility network name.
