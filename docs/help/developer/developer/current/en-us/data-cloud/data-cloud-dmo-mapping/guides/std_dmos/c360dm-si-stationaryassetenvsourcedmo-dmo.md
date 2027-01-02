---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 15709fa34cd5cf29e5b36308186e0d91d23fa2a4e0748de6adef50eafb7331a2
title: Stationary Asset Environmental Source DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-stationaryassetenvsourcedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-stationaryassetenvsourcedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5ca52a54c6268371ebd779bc6782e8fbfaa4a2852bdae990d24cdeda5c416000
products:
  - Data 360
---
# Stationary Asset Environmental Source DMO

## Object Properties

**Object API Name:** `ssot__StationaryAssetEnvSource__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **TotalFloorAreaUnitId** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.
- **StateId** has a FOREIGNKEY relationship with the [State Province DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-stateprovincedmo-dmo.md) `Id` field.
- **RegionalBldgEnergyIntensityId** has a FOREIGNKEY relationship with the [Building Energy Intensity DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-buildingenergyintensitydmo-dmo.md) `Id` field.
- **RefrigerantEmssnFctrId** has a FOREIGNKEY relationship with the [Refrigerant Emission Factor DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-refrigerantemissionfactordmo-dmo.md) `Id` field.
- **OtherEmssnFctrId** has a FOREIGNKEY relationship with the [Other Emission Factor Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-otheremissionsfactorsetdmo-dmo.md) `Id` field.
- **OccupiedFloorAreaUnitId** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.
- **MktBsdElectrEmssnFctrId** has a FOREIGNKEY relationship with the [Electricity Emission Factor Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-electricityemissionsfactorsetdmo-dmo.md) `Id` field.
- **EnvironmentalRiskId** has a FOREIGNKEY relationship with the [Environmental Risk DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-environmentalriskdmo-dmo.md) `Id` field.
- **ElectricityEmssnFctrId** has a FOREIGNKEY relationship with the [Electricity Emission Factor Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-electricityemissionsfactorsetdmo-dmo.md) `Id` field.
- **CrbnEmssnScopeAllocId** has a FOREIGNKEY relationship with the [Carbon Emission Scope Allocation DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-carbonemissionscopeallocationdmo-dmo.md) `Id` field.
- **AccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **ElectrLifecyclEmssnFctrSetId** has a FOREIGNKEY relationship with the [Electr Lifecycl Emssn Fctr Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-electrlifecyclemssnfctrsetdmo-dmo.md) `Id` field.
- **OthrLifecyclEmssnFctrSetId** has a FOREIGNKEY relationship with the [Othr Lifecycl Emssn Fctr Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-othrlifecyclemssnfctrsetdmo-dmo.md) `Id` field.
- **ParentEnvironmentalSourceId** has a FOREIGNKEY relationship with the [Stationary Asset Environmental Source DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-stationaryassetenvsourcedmo-dmo.md) `Id` field.


## Fields

- [AccountId](#accountid)
- [BusinessRegion](#businessregion)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CityName](#cityname)
- [Country](#country)
- [CrbnEmssnScopeAllocId](#crbnemssnscopeallocid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [ElectricityEmssnFctrId](#electricityemssnfctrid)
- [ElectrLifecyclEmssnFctrSetId](#electrlifecyclemssnfctrsetid)
- [EnvironmentalRiskId](#environmentalriskid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsCompanyOwnedAsset](#iscompanyownedasset)
- [IsLeedCertified](#isleedcertified)
- [KQ_AccountId](#kq_accountid)
- [KQ_CrbnEmssnScopeAllocId](#kq_crbnemssnscopeallocid)
- [KQ_ElectricityEmssnFctrId](#kq_electricityemssnfctrid)
- [KQ_ElectrLifecyclEmssnFctrSetId](#kq_electrlifecyclemssnfctrsetid)
- [KQ_EnvironmentalRiskId](#kq_environmentalriskid)
- [KQ_Id](#kq_id)
- [KQ_MktBsdElectrEmssnFctrId](#kq_mktbsdelectremssnfctrid)
- [KQ_OccupiedFloorAreaUnitId](#kq_occupiedfloorareaunitid)
- [KQ_OtherEmssnFctrId](#kq_otheremssnfctrid)
- [KQ_OthrLifecyclEmssnFctrSetId](#kq_othrlifecyclemssnfctrsetid)
- [KQ_ParentEnvironmentalSourceId](#kq_parentenvironmentalsourceid)
- [KQ_RefrigerantEmssnFctrId](#kq_refrigerantemssnfctrid)
- [KQ_RegionalBldgEnergyIntensityId](#kq_regionalbldgenergyintensityid)
- [KQ_StateId](#kq_stateid)
- [KQ_TotalFloorAreaUnitId](#kq_totalfloorareaunitid)
- [LeaseExpirationDate](#leaseexpirationdate)
- [LeaseIdentifier](#leaseidentifier)
- [MktBsdElectrEmssnFctrId](#mktbsdelectremssnfctrid)
- [Name](#name)
- [OccupiedFloorAreaNumber](#occupiedfloorareanumber)
- [OccupiedFloorAreaUnitId](#occupiedfloorareaunitid)
- [OtherEmssnFctrId](#otheremssnfctrid)
- [OthrLifecyclEmssnFctrSetId](#othrlifecyclemssnfctrsetid)
- [ParentEnvironmentalSourceId](#parentenvironmentalsourceid)
- [PostalCode](#postalcode)
- [PremiseIdentifier](#premiseidentifier)
- [RefrigerantEmssnFctrId](#refrigerantemssnfctrid)
- [RegionalBldgEnergyIntensityId](#regionalbldgenergyintensityid)
- [StateId](#stateid)
- [StationaryAssetIdentifier](#stationaryassetidentifier)
- [StationaryAssetType](#stationaryassettype)
- [StreetAddress2Text](#streetaddress2text)
- [StreetAddressText](#streetaddresstext)
- [TotalFloorAreaNumber](#totalfloorareanumber)
- [TotalFloorAreaUnitId](#totalfloorareaunitid)
- [WstDispoEmssnFctrSetId](#wstdispoemssnfctrsetid)

### AccountId

- **Field API Name:** `AccountId__c`
- **Data Type:** TEXT
- **Description:** Name of the company, it's subsidiary, or it's business unit for which you are doing carbon accounting.

### BusinessRegion

- **Field API Name:** `ssot__BusinessRegion__c`
- **Data Type:** TEXT
- **Description:** The business region where this stationary asset is located. For example, AMER, APAC, Asia, EMEA.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CityName

- **Field API Name:** `ssot__CityName__c`
- **Data Type:** TEXT
- **Description:** The city where this stationary asset is located.

### Country

- **Field API Name:** `ssot__Country__c`
- **Data Type:** TEXT
- **Description:** The country where this stationary asset is located.

### CrbnEmssnScopeAllocId

- **Field API Name:** `ssot__CrbnEmssnScopeAllocId__c`
- **Data Type:** TEXT
- **Description:** The carbon emissions scope allocation record to override the default scope assignments for all the fuel types.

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
- **Description:** The description of the stationary asset environmental source.

### ElectricityEmssnFctrId

- **Field API Name:** `ssot__ElectricityEmssnFctrId__c`
- **Data Type:** TEXT
- **Description:** The electricity emissions factor set record that's used to calculate emissions associated with the electricity consumed by this stationary asset.

### ElectrLifecyclEmssnFctrSetId

- **Field API Name:** `ElectrLifecyclEmssnFctrSetId__c`
- **Data Type:** TEXT
- **Description:** The scope 3 greenhouse gas emissions that occur during the electricity lifecycle. This includes emissions from producing electricity and losses during the transmission and distribution of each kilowatt hour (kWh) of electricity.

### EnvironmentalRiskId

- **Field API Name:** `ssot__EnvironmentalRiskId__c`
- **Data Type:** TEXT
- **Description:** The risk that's associated with the stationary asset environmental source.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Id of the record.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsCompanyOwnedAsset

- **Field API Name:** `ssot__IsCompanyOwnedAsset__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the asset is owned by your company (true) or not (false). Asset ownership by the company impacts the scope allocation of associated emissions.

### IsLeedCertified

- **Field API Name:** `ssot__IsLeedCertified__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the stationary asset is certified as a green building (true) or not (false).

### KQ_AccountId

- **Field API Name:** `KQ_AccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountId

### KQ_CrbnEmssnScopeAllocId

- **Field API Name:** `KQ_CrbnEmssnScopeAllocId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CrbnEmssnScopeAllocId

### KQ_ElectricityEmssnFctrId

- **Field API Name:** `KQ_ElectricityEmssnFctrId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ElectricityEmssnFctrId

### KQ_ElectrLifecyclEmssnFctrSetId

- **Field API Name:** `KQ_ElectrLifecyclEmssnFctrSetId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ElectrLifecyclEmssnFctrSetId

### KQ_EnvironmentalRiskId

- **Field API Name:** `KQ_EnvironmentalRiskId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for EnvironmentalRiskId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_MktBsdElectrEmssnFctrId

- **Field API Name:** `KQ_MktBsdElectrEmssnFctrId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for MktBsdElectrEmssnFctrId

### KQ_OccupiedFloorAreaUnitId

- **Field API Name:** `KQ_OccupiedFloorAreaUnitId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OccupiedFloorAreaUnitId

### KQ_OtherEmssnFctrId

- **Field API Name:** `KQ_OtherEmssnFctrId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OtherEmssnFctrId

### KQ_OthrLifecyclEmssnFctrSetId

- **Field API Name:** `KQ_OthrLifecyclEmssnFctrSetId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OthrLifecyclEmssnFctrSetId

### KQ_ParentEnvironmentalSourceId

- **Field API Name:** `KQ_ParentEnvironmentalSourceId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ParentEnvironmentalSourceId

### KQ_RefrigerantEmssnFctrId

- **Field API Name:** `KQ_RefrigerantEmssnFctrId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RefrigerantEmssnFctrId

### KQ_RegionalBldgEnergyIntensityId

- **Field API Name:** `KQ_RegionalBldgEnergyIntensityId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RegionalBldgEnergyIntensityId

### KQ_StateId

- **Field API Name:** `KQ_StateId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for StateId

### KQ_TotalFloorAreaUnitId

- **Field API Name:** `KQ_TotalFloorAreaUnitId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for TotalFloorAreaUnitId

### LeaseExpirationDate

- **Field API Name:** `ssot__LeaseExpirationDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when the lease of the stationary asset expires.

### LeaseIdentifier

- **Field API Name:** `ssot__LeaseIdentifier__c`
- **Data Type:** TEXT
- **Description:** The unique external identifier for the lease of the stationary asset.

### MktBsdElectrEmssnFctrId

- **Field API Name:** `ssot__MktBsdElectrEmssnFctrId__c`
- **Data Type:** TEXT
- **Description:** The electricity emissions factor set record that's used to calculate market-based emissions associated with the electricity consumed by this stationary asset.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the record.

### OccupiedFloorAreaNumber

- **Field API Name:** `ssot__OccupiedFloorAreaNumber__c`
- **Data Type:** DOUBLE
- **Description:** The building floor area occupied by your organization. This value is used in associated carbon footprint or energy use records.

### OccupiedFloorAreaUnitId

- **Field API Name:** `ssot__OccupiedFloorAreaUnitId__c`
- **Data Type:** TEXT
- **Description:** The unit of measure for the occupied floor area.

### OtherEmssnFctrId

- **Field API Name:** `ssot__OtherEmssnFctrId__c`
- **Data Type:** TEXT
- **Description:** The other emissions factor set record containing emissions factors for the consumption of other fuel types.

### OthrLifecyclEmssnFctrSetId

- **Field API Name:** `OthrLifecyclEmssnFctrSetId__c`
- **Data Type:** TEXT
- **Description:** The other lifecycle emission factor set record related to the energy use.

### ParentEnvironmentalSourceId

- **Field API Name:** `ssot__ParentEnvironmentalSourceId__c`
- **Data Type:** TEXT
- **Description:** The parent asset that stores the aggregated emissions data of all the related assets.

### PostalCode

- **Field API Name:** `ssot__PostalCode__c`
- **Data Type:** TEXT
- **Description:** The postal code of this stationary asset.

### PremiseIdentifier

- **Field API Name:** `ssot__PremiseIdentifier__c`
- **Data Type:** TEXT
- **Description:** The unique external identifier for the building.

### RefrigerantEmssnFctrId

- **Field API Name:** `ssot__RefrigerantEmssnFctrId__c`
- **Data Type:** TEXT
- **Description:** The refrigerant emissions factor record that's used to calculate emissions based on the refrigerant values.

### RegionalBldgEnergyIntensityId

- **Field API Name:** `ssot__RegionalBldgEnergyIntensityId__c`
- **Data Type:** TEXT
- **Description:** The building energy intensity record is automatically populated when the country is the United States, the postal code is valid, and the total building floor area is entered.

### StateId

- **Field API Name:** `ssot__StateId__c`
- **Data Type:** TEXT
- **Description:** The state where this stationary asset is located.

### StationaryAssetIdentifier

- **Field API Name:** `ssot__StationaryAssetIdentifier__c`
- **Data Type:** TEXT
- **Description:** The unique external identifier for the stationary asset.

### StationaryAssetType

- **Field API Name:** `ssot__StationaryAssetType__c`
- **Data Type:** TEXT
- **Description:** The type of stationary asset. You can enter the selected asset type as the building asset type in the associated building energy intensity record.

### StreetAddress2Text

- **Field API Name:** `ssot__StreetAddress2Text__c`
- **Data Type:** TEXT
- **Description:** The second line of the street address where this stationary asset is located.

### StreetAddressText

- **Field API Name:** `ssot__StreetAddressText__c`
- **Data Type:** TEXT
- **Description:** The street address where this stationary asset is located.

### TotalFloorAreaNumber

- **Field API Name:** `ssot__TotalFloorAreaNumber__c`
- **Data Type:** DOUBLE
- **Description:** The total building floor area of your organization. This value is used in associated carbon footprint or energy use records.

### TotalFloorAreaUnitId

- **Field API Name:** `ssot__TotalFloorAreaUnitId__c`
- **Data Type:** TEXT
- **Description:** The unit of measure for the total floor area.

### WstDispoEmssnFctrSetId

- **Field API Name:** `ssot__WstDispoEmssnFctrSetId__c`
- **Data Type:** TEXT
- **Description:** The waste disposal emissions factors set that's associated with the stationary asset environmental source.
