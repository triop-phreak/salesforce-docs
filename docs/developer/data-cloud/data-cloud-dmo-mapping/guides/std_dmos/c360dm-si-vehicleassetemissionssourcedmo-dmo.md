---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 55d1db20f9926ebf9300476fb2cc54ca1c180793546c61af3b26dafefbb0d429
title: Vehicle Asset Emissions Source DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-vehicleassetemissionssourcedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-vehicleassetemissionssourcedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b954816c61a37f153b26fe42d9aeafba53fc0e403211b4b52e4564179e161bc9
products:
  - Data 360
---
# Vehicle Asset Emissions Source DMO

## Object Properties

**Object API Name:** `ssot__VehicleAssetEmissionsSource__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **StateId** has a FOREIGNKEY relationship with the [State Province DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-stateprovincedmo-dmo.md) `Id` field.
- **OtherEmssnFctrId** has a FOREIGNKEY relationship with the [Other Emission Factor Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-otheremissionsfactorsetdmo-dmo.md) `Id` field.
- **AccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **OthrLifecyclEmssnFctrSetId** has a FOREIGNKEY relationship with the [Othr Lifecycl Emssn Fctr Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-othrlifecyclemssnfctrsetdmo-dmo.md) `Id` field.
- **ParentEmissionSourceId** has a FOREIGNKEY relationship with the [Vehicle Asset Emissions Source DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-vehicleassetemissionssourcedmo-dmo.md) `Id` field.


## Fields

- [AccountId](#accountid)
- [BusinessRegion](#businessregion)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CityName](#cityname)
- [Country](#country)
- [CrbnEmssnScopeAlloc](#crbnemssnscopealloc)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [FleetVehicleType](#fleetvehicletype)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsCompanyOwnedAsset](#iscompanyownedasset)
- [KQ_AccountId](#kq_accountid)
- [KQ_Id](#kq_id)
- [KQ_OtherEmssnFctrId](#kq_otheremssnfctrid)
- [KQ_OthrLifecyclEmssnFctrSetId](#kq_othrlifecyclemssnfctrsetid)
- [KQ_ParentEmissionSourceId](#kq_parentemissionsourceid)
- [KQ_StateId](#kq_stateid)
- [LeaseExpirationDate](#leaseexpirationdate)
- [LeaseIdentifier](#leaseidentifier)
- [Name](#name)
- [OtherEmssnFctrId](#otheremssnfctrid)
- [OthrLifecyclEmssnFctrSetId](#othrlifecyclemssnfctrsetid)
- [ParentEmissionSourceId](#parentemissionsourceid)
- [PostalCode](#postalcode)
- [StateId](#stateid)
- [StreetAddress2Text](#streetaddress2text)
- [StreetAddressText](#streetaddresstext)
- [VehicleIdentifier](#vehicleidentifier)
- [VehicleType](#vehicletype)

### AccountId

- **Field API Name:** `AccountId__c`
- **Data Type:** TEXT
- **Description:** Name of the company, it's subsidiary, or it's business unit for which you are doing carbon accounting.

### BusinessRegion

- **Field API Name:** `ssot__BusinessRegion__c`
- **Data Type:** TEXT
- **Description:** The business region where this asset is located.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CityName

- **Field API Name:** `ssot__CityName__c`
- **Data Type:** TEXT
- **Description:** The city where this asset is located.

### Country

- **Field API Name:** `ssot__Country__c`
- **Data Type:** TEXT
- **Description:** The country where this asset is located.

### CrbnEmssnScopeAlloc

- **Field API Name:** `ssot__CrbnEmssnScopeAlloc__c`
- **Data Type:** TEXT
- **Description:** The carbon emissions scope allocation record to override default scope assignments for all the fuel types.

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
- **Description:** Description of the vehicle asset emissions source. Maximum size is 255 characters.

### FleetVehicleType

- **Field API Name:** `ssot__FleetVehicleType__c`
- **Data Type:** TEXT
- **Description:** The type of fleet vehicle.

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
- **Description:** Whether the vehicle is owned by your company (true) or not (false). Vehicle ownership by the company impacts the scope allocation of associated emissions.

### KQ_AccountId

- **Field API Name:** `KQ_AccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_OtherEmssnFctrId

- **Field API Name:** `KQ_OtherEmssnFctrId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OtherEmssnFctrId

### KQ_OthrLifecyclEmssnFctrSetId

- **Field API Name:** `KQ_OthrLifecyclEmssnFctrSetId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OthrLifecyclEmssnFctrSetId

### KQ_ParentEmissionSourceId

- **Field API Name:** `KQ_ParentEmissionSourceId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ParentEmissionSourceId

### KQ_StateId

- **Field API Name:** `KQ_StateId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for StateId

### LeaseExpirationDate

- **Field API Name:** `ssot__LeaseExpirationDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when the lease of the vehicle expires.

### LeaseIdentifier

- **Field API Name:** `ssot__LeaseIdentifier__c`
- **Data Type:** TEXT
- **Description:** The unique external identifier for the vehicle lease.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the record.

### OtherEmssnFctrId

- **Field API Name:** `ssot__OtherEmssnFctrId__c`
- **Data Type:** TEXT
- **Description:** The other emissions factor set record that's associated with the vehicle.

### OthrLifecyclEmssnFctrSetId

- **Field API Name:** `OthrLifecyclEmssnFctrSetId__c`
- **Data Type:** TEXT
- **Description:** The other lifecycle emission factor set record related to the energy use.

### ParentEmissionSourceId

- **Field API Name:** `ssot__ParentEmissionSourceId__c`
- **Data Type:** TEXT
- **Description:** The parent asset that stores the aggregated emissions data of all the related assets.

### PostalCode

- **Field API Name:** `ssot__PostalCode__c`
- **Data Type:** TEXT
- **Description:** The postal code of this asset.

### StateId

- **Field API Name:** `ssot__StateId__c`
- **Data Type:** TEXT
- **Description:** The state where this asset is located.

### StreetAddress2Text

- **Field API Name:** `ssot__StreetAddress2Text__c`
- **Data Type:** TEXT
- **Description:** The second line of the street address where this asset is located.

### StreetAddressText

- **Field API Name:** `ssot__StreetAddressText__c`
- **Data Type:** TEXT
- **Description:** The street address where this asset is located.

### VehicleIdentifier

- **Field API Name:** `ssot__VehicleIdentifier__c`
- **Data Type:** TEXT
- **Description:** The unique external identifier for the vehicle.

### VehicleType

- **Field API Name:** `ssot__VehicleType__c`
- **Data Type:** TEXT
- **Description:** The type of vehicle. The type of vehicle impacts emission calculations.
