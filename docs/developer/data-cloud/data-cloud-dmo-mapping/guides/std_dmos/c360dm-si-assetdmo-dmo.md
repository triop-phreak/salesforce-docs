---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5bc3b0b724fb4a39568aca051a4acdb273dd8d34af923d190b7ea99c399da74a
title: Asset DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-assetdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assetdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9ea88ce79812408fbc7be5f38e0e3b024a74b8c18da434e3b224539726421fa7
products:
  - Data 360
---
# Asset DMO

## Object Properties

**Object API Name:** `ssot__Asset__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ProductId** has a FOREIGNKEY relationship with the [Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productdmo-dmo.md) `Id` field.
- **LocationId** has a FOREIGNKEY relationship with the [Location DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-locationdmo-dmo.md) `Id` field.
- **VehicleId** has a FOREIGNKEY relationship with the [Vehicle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-vehicledmo-dmo.md) `Id` field.
- **SalesOrderProductId** has a FOREIGNKEY relationship with the [Sales Order Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-salesorderproductdmo-dmo.md) `Id` field.
- **ServicerAccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **PrimaryContactId** has a FOREIGNKEY relationship with the [Account Contact DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountcontactdmo-dmo.md) `Id` field.
- **BillToAccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **SupplierAccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **ServicePartnerId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **AccountContactId** has a FOREIGNKEY relationship with the [Account Contact DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountcontactdmo-dmo.md) `Id` field.
- **OwnerUserId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **LastModifiedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **CreatedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **AddressId** has a FOREIGNKEY relationship with the [Address DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-addressdmo-dmo.md) `Id` field.
- **ParentAssetId** has a FOREIGNKEY relationship with the [Asset DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assetdmo-dmo.md) `Id` field.
- **RootAssetId** has a FOREIGNKEY relationship with the [Asset DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assetdmo-dmo.md) `Id` field.


## Fields

- [AccountContactId](#accountcontactid)
- [ActivatedDateTime](#activateddatetime)
- [AddressId](#addressid)
- [AssetLevelNumber](#assetlevelnumber)
- [AssetQuantity](#assetquantity)
- [AssetStatus](#assetstatus)
- [AvailablePercent](#availablepercent)
- [AverageUptimePerDayMinutesQuantity](#averageuptimeperdayminutesquantity)
- [BillToAccountId](#billtoaccountid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CnsqncOfAssetFailure](#cnsqncofassetfailure)
- [ConsequenceOfAssetFailureId](#consequenceofassetfailureid)
- [CreatedById](#createdbyid)
- [CreatedDate](#createddate)
- [CurrentAmount](#currentamount)
- [CurrentMRRAmount](#currentmrramount)
- [CurrentQuantity](#currentquantity)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [DigitalAssetStatus](#digitalassetstatus)
- [DigitalAssetStatusReason](#digitalassetstatusreason)
- [DowntimeSumQuantity](#downtimesumquantity)
- [ExpectedTimeToFailureNumber](#expectedtimetofailurenumber)
- [ExpectedUptimePercent](#expecteduptimepercent)
- [ExternalRecordId](#externalrecordid)
- [ExternalSourceId](#externalsourceid)
- [GeocodeAccuracyType](#geocodeaccuracytype)
- [HasLifecycleManagement](#haslifecyclemanagement)
- [Id](#id)
- [InstallDateTime](#installdatetime)
- [InternalOrganizationId](#internalorganizationid)
- [IsCompetitorAsset](#iscompetitorasset)
- [IsDeleted](#isdeleted)
- [IsDevice](#isdevice)
- [IsIntangible](#isintangible)
- [isInternal](#isinternal)
- [IsItHardwareAsset](#isithardwareasset)
- [isProductArchived](#isproductarchived)
- [KQ_AccountContactId](#kq_accountcontactid)
- [KQ_AddressId](#kq_addressid)
- [KQ_BillToAccountId](#kq_billtoaccountid)
- [KQ_CreatedById](#kq_createdbyid)
- [KQ_Id](#kq_id)
- [KQ_LastModifiedById](#kq_lastmodifiedbyid)
- [KQ_LocationId](#kq_locationid)
- [KQ_OwnerUserId](#kq_owneruserid)
- [KQ_ParentAssetId](#kq_parentassetid)
- [KQ_PrimaryContactId](#kq_primarycontactid)
- [KQ_ProductId](#kq_productid)
- [KQ_RootAssetId](#kq_rootassetid)
- [KQ_SalesOrderProductId](#kq_salesorderproductid)
- [KQ_ServicePartnerId](#kq_servicepartnerid)
- [KQ_ServicerAccountId](#kq_serviceraccountid)
- [KQ_SupplierAccountId](#kq_supplieraccountid)
- [KQ_VehicleId](#kq_vehicleid)
- [LastModifiedById](#lastmodifiedbyid)
- [LastModifiedDate](#lastmodifieddate)
- [LastServicedDateTime](#lastserviceddatetime)
- [LastUseStatus](#lastusestatus)
- [LastUseStatusDateTime](#lastusestatusdatetime)
- [Latitude](#latitude)
- [LifecycleEndDate](#lifecycleenddate)
- [LifecycleStartDate](#lifecyclestartdate)
- [LocationId](#locationid)
- [Longitude](#longitude)
- [ManufactureDate](#manufacturedate)
- [ManufacturerName](#manufacturername)
- [MeanTimeBetweenFailuresHour](#meantimebetweenfailureshour)
- [MeanTimeToRepairHour](#meantimetorepairhour)
- [Name](#name)
- [NextServiceDateTime](#nextservicedatetime)
- [OwnerUserId](#owneruserid)
- [ParentAssetId](#parentassetid)
- [PriceAmount](#priceamount)
- [PrimaryContactId](#primarycontactid)
- [ProductCodeText](#productcodetext)
- [ProductDescription](#productdescription)
- [ProductFamilyName](#productfamilyname)
- [ProductId](#productid)
- [PurchaseAmount](#purchaseamount)
- [PurchaseAmountCurrency](#purchaseamountcurrency)
- [PurchaseCurrency](#purchasecurrency)
- [PurchaseDate](#purchasedate)
- [PurchaseQuantity](#purchasequantity)
- [RealEstatePropertyId](#realestatepropertyid)
- [RegisteredDateTime](#registereddatetime)
- [RenewalTermNumber](#renewaltermnumber)
- [RenewalTermUom](#renewaltermuom)
- [RootAssetId](#rootassetid)
- [SalesOrderProductId](#salesorderproductid)
- [SerialNumber](#serialnumber)
- [ServicePartnerId](#servicepartnerid)
- [ServicerAccountId](#serviceraccountid)
- [StatusCategory](#statuscategory)
- [StockKeepingUnit](#stockkeepingunit)
- [SupplierAccountId](#supplieraccountid)
- [SystemModstamp](#systemmodstamp)
- [TotalUsage](#totalusage)
- [TotalUsageUnitOfMeasure](#totalusageunitofmeasure)
- [UniqueIdentifier](#uniqueidentifier)
- [UnplannedDowntimeSumQuantity](#unplanneddowntimesumquantity)
- [UptimeRecordEndDateTime](#uptimerecordenddatetime)
- [UptimeRecordStartDateTime](#uptimerecordstartdatetime)
- [UsageEndDateTime](#usageenddatetime)
- [VehicleId](#vehicleid)
- [VersionNumber](#versionnumber)

### AccountContactId

- **Field API Name:** `ssot__AccountContactId__c`
- **Data Type:** TEXT
- **Description:** An individual who has a role specific to an Account.

### ActivatedDateTime

- **Field API Name:** `ssot__ActivatedDateTime__c`
- **Data Type:** DATETIME
- **Description:** Date and time the asset was activated.

### AddressId

- **Field API Name:** `ssot__AddressId__c`
- **Data Type:** TEXT
- **Description:** The particulars of the place where someone lives or an organization or asset is situated.

### AssetLevelNumber

- **Field API Name:** `ssot__AssetLevelNumber__c`
- **Data Type:** DOUBLE
- **Description:** The asset’s position in an asset hierarchy. If the asset has no parent or child assets, its level is 1. Assets that belong to a hierarchy have a level of 1 for the root asset, 2 for the child assets of the root asset, 3 for their children, and so forth. On assets created before the introduction of this field, the asset level defaults to –1. After the asset record is updated, the asset level is calculated and automatically updated.

### AssetQuantity

- **Field API Name:** `ssot__AssetQuantity__c`
- **Data Type:** DOUBLE
- **Description:** Count of the asset quantity purchased or installed. The Quantity field value isn’t set by Customer Asset Lifecycle Management. Instead, you can populate the field as you need.

### AssetStatus

- **Field API Name:** `ssot__AssetStatus__c`
- **Data Type:** TEXT
- **Description:** Required. Customizable picklist of values. The default picklist includes the following values: - Purchased - Shipped - Installed - Registered - Obsolete  Maximum size is 36 characters.

### AvailablePercent

- **Field API Name:** `ssot__AvailablePercent__c`
- **Data Type:** DOUBLE
- **Description:** The percentage of the time the Asset is expected to be available.

### AverageUptimePerDayMinutesQuantity

- **Field API Name:** `ssot__AverageUptimePerDayMinutesQuantity__c`
- **Data Type:** DOUBLE
- **Description:** The average daily availability of the asset in minutes.

### BillToAccountId

- **Field API Name:** `ssot__BillToAccountId__c`
- **Data Type:** TEXT
- **Description:** Required. ID of the Account associated with this asset. Must be a valid account ID. Required if ContactId isn’t specified. This field is a relationship field. Maximum size is 36 characters.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CnsqncOfAssetFailure

- **Field API Name:** `ssot__CnsqncOfAssetFailure__c`
- **Data Type:** TEXT
- **Description:** The business impact associated with the asset's failure.

### ConsequenceOfAssetFailureId

- **Field API Name:** `ssot__ConsequenceOfAssetFailureId__c`
- **Data Type:** DOUBLE
- **Description:** Unique ID for the consequence of an asset failure. This is the Text data type.

### CreatedById

- **Field API Name:** `ssot__CreatedById__c`
- **Data Type:** TEXT
- **Description:** User who created the record.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** Date and time when this record was created.

### CurrentAmount

- **Field API Name:** `ssot__CurrentAmount__c`
- **Data Type:** DOUBLE
- **Description:** Reserved for future use.

### CurrentMRRAmount

- **Field API Name:** `ssot__CurrentMRRAmount__c`
- **Data Type:** DOUBLE
- **Description:** The asset's monthly recurring revenue during the current asset state period. If no asset state period is current, the value is 0.

### CurrentQuantity

- **Field API Name:** `ssot__CurrentQuantity__c`
- **Data Type:** DOUBLE
- **Description:** The asset’s quantity during the current asset state period. System-populated field inherited from the quantity on the current asset state period. If no asset state period is current, the value is0.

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
- **Description:** Description of the asset.

### DigitalAssetStatus

- **Field API Name:** `ssot__DigitalAssetStatus__c`
- **Data Type:** TEXT
- **Description:** The status of digital tracking of the asset. The default picklist includes the following values: - On - Off - Warning - Error.

### DigitalAssetStatusReason

- **Field API Name:** `ssot__DigitalAssetStatusReason__c`
- **Data Type:** TEXT
- **Description:** The explanation of the Digital Asset Status. Values: Not Ready, Off, Offline, Online, Paused, Standby.

### DowntimeSumQuantity

- **Field API Name:** `ssot__DowntimeSumQuantity__c`
- **Data Type:** DOUBLE
- **Description:** Accumulated downtime (planned and unplanned), calculated from fields UptimeRecordStart and UptimeRecordEnd.

### ExpectedTimeToFailureNumber

- **Field API Name:** `ssot__ExpectedTimeToFailureNumber__c`
- **Data Type:** DOUBLE
- **Description:** The number of hours before the device is expected to fail.

### ExpectedUptimePercent

- **Field API Name:** `ssot__ExpectedUptimePercent__c`
- **Data Type:** DOUBLE
- **Description:** The expected reliability of the asset, expressed percentage of expected uptime where the asset wasn't subject to unplanned downtime.

### ExternalRecordId

- **Field API Name:** `ssot__ExternalRecordId__c`
- **Data Type:** TEXT
- **Description:** Corresponding record Id from external data source system.

### ExternalSourceId

- **Field API Name:** `ssot__ExternalSourceId__c`
- **Data Type:** TEXT
- **Description:** The system in which the ExternalRecordId was assigned.

### GeocodeAccuracyType

- **Field API Name:** `ssot__GeocodeAccuracyType__c`
- **Data Type:** TEXT
- **Description:** Accuracy Type provides more information about an Address or Geographic Region's Latitude & Longitude attributes.  For example, Zip/Postal Code means that the latitude and longitude indicate the point at the center of the ZIP or postal code area for an add.

### HasLifecycleManagement

- **Field API Name:** `ssot__HasLifecycleManagement__c`
- **Data Type:** TEXT
- **Description:** True if this asset is a lifecycle-managed asset, otherwise false. You can’t switch an asset to a lifecycle-managed asset or the reverse. This field is system populated.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this Asset record. Maximum size is 36 characters.

### InstallDateTime

- **Field API Name:** `ssot__InstallDateTime__c`
- **Data Type:** DATETIME
- **Description:** Date and time the asset was installed.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsCompetitorAsset

- **Field API Name:** `ssot__IsCompetitorAsset__c`
- **Data Type:** TEXT
- **Description:** Indicates this Asset represents a product sold by a competitor.

### IsDeleted

- **Field API Name:** `ssot__IsDeleted__c`
- **Data Type:** TEXT
- **Description:** Whether the Asset is deleted.

### IsDevice

- **Field API Name:** `ssot__IsDevice__c`
- **Data Type:** TEXT
- **Description:** Is this asset deemed an device. For example, phone, IoT sensor.

### IsIntangible

- **Field API Name:** `ssot__IsIntangible__c`
- **Data Type:** TEXT
- **Description:** Is this asset not physical. For example, software, phone app, subscription, service.

### isInternal

- **Field API Name:** `ssot__isInternal__c`
- **Data Type:** TEXT
- **Description:** True if the asset is produced or used internally, otherwise false.

### IsItHardwareAsset

- **Field API Name:** `IsItHardwareAsset__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether the asset is a hardware asset managed by the IT department.

### isProductArchived

- **Field API Name:** `ssot__isProductArchived__c`
- **Data Type:** TEXT
- **Description:** True if the related product is archived, and no longer active.

### KQ_AccountContactId

- **Field API Name:** `KQ_AccountContactId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountContactId

### KQ_AddressId

- **Field API Name:** `KQ_AddressId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AddressId

### KQ_BillToAccountId

- **Field API Name:** `KQ_BillToAccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for BillToAccountId

### KQ_CreatedById

- **Field API Name:** `KQ_CreatedById__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CreatedById

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_LastModifiedById

- **Field API Name:** `KQ_LastModifiedById__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LastModifiedById

### KQ_LocationId

- **Field API Name:** `KQ_LocationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LocationId

### KQ_OwnerUserId

- **Field API Name:** `KQ_OwnerUserId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OwnerUserId

### KQ_ParentAssetId

- **Field API Name:** `KQ_ParentAssetId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ParentAssetId

### KQ_PrimaryContactId

- **Field API Name:** `KQ_PrimaryContactId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PrimaryContactId

### KQ_ProductId

- **Field API Name:** `KQ_ProductId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProductId

### KQ_RootAssetId

- **Field API Name:** `KQ_RootAssetId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RootAssetId

### KQ_SalesOrderProductId

- **Field API Name:** `KQ_SalesOrderProductId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SalesOrderProductId

### KQ_ServicePartnerId

- **Field API Name:** `KQ_ServicePartnerId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ServicePartnerId

### KQ_ServicerAccountId

- **Field API Name:** `KQ_ServicerAccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ServicerAccountId

### KQ_SupplierAccountId

- **Field API Name:** `KQ_SupplierAccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SupplierAccountId

### KQ_VehicleId

- **Field API Name:** `KQ_VehicleId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for VehicleId

### LastModifiedById

- **Field API Name:** `ssot__LastModifiedById__c`
- **Data Type:** TEXT
- **Description:** User who most recently changed the record.

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** Date and time when a user last modified this record.

### LastServicedDateTime

- **Field API Name:** `ssot__LastServicedDateTime__c`
- **Data Type:** DATETIME
- **Description:** Date and time the asset was last serviced.

### LastUseStatus

- **Field API Name:** `ssot__LastUseStatus__c`
- **Data Type:** TEXT
- **Description:** The status of the asset usage the last time it was checked, for example In Use, In Storage or In Repair.

### LastUseStatusDateTime

- **Field API Name:** `ssot__LastUseStatusDateTime__c`
- **Data Type:** DATETIME
- **Description:** Date and time the status of the asset was last known/checked.

### Latitude

- **Field API Name:** `ssot__Latitude__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the latitude. Do not include currency symbols or commas.

### LifecycleEndDate

- **Field API Name:** `ssot__LifecycleEndDate__c`
- **Data Type:** DATETIME
- **Description:** The end of the asset’s lifecycle. System-populated field inherited from the end date of the final asset state period. If that field is empty, as with an evergreen subscription, the lifecycle has no end date. This field is available in API version 50.0 and later. This field is available when CPQ Plus, Salesforce Billing, or Subscription Management is enabled.

### LifecycleStartDate

- **Field API Name:** `ssot__LifecycleStartDate__c`
- **Data Type:** DATETIME
- **Description:** The beginning of the asset’s lifecycle. System-populated field inherited from the start date of the earliest asset state period. This field can’t be edited. When a new asset action affects the start date of an asset state period, the period is deleted and a new one is generated. This field is available in API version 50.0 and later. This field is available when CPQ Plus, Salesforce Billing, or Subscription Management is enabled.

### LocationId

- **Field API Name:** `ssot__LocationId__c`
- **Data Type:** TEXT
- **Description:** The asset’s location. Typically, this location is the place where the asset is stored, such as a warehouse or van.

### Longitude

- **Field API Name:** `ssot__Longitude__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the longitude. Do not include currency symbols or commas.

### ManufactureDate

- **Field API Name:** `ssot__ManufactureDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the manufacture date.

### ManufacturerName

- **Field API Name:** `ssot__ManufacturerName__c`
- **Data Type:** TEXT
- **Description:** Name of the manufacturer for this asset.

### MeanTimeBetweenFailuresHour

- **Field API Name:** `ssot__MeanTimeBetweenFailuresHour__c`
- **Data Type:** DOUBLE
- **Description:** The predicted elapsed time between inherent failures of a mechanical or electronic system during normal system operation. The unit of measure is hours.

### MeanTimeToRepairHour

- **Field API Name:** `ssot__MeanTimeToRepairHour__c`
- **Data Type:** DOUBLE
- **Description:** The average time required to repair a failed component or device. It measures the maintainability of repairable items. The unit of measure is Hours.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** (Required) Name of the asset. Label is Asset Name.

### NextServiceDateTime

- **Field API Name:** `ssot__NextServiceDateTime__c`
- **Data Type:** DATETIME
- **Description:** Date and time the asset is to be serviced next.

### OwnerUserId

- **Field API Name:** `ssot__OwnerUserId__c`
- **Data Type:** TEXT
- **Description:** Used for access control.

### ParentAssetId

- **Field API Name:** `ssot__ParentAssetId__c`
- **Data Type:** TEXT
- **Description:** Reference to the parent asset.

### PriceAmount

- **Field API Name:** `ssot__PriceAmount__c`
- **Data Type:** DOUBLE
- **Description:** Price of the asset.

### PrimaryContactId

- **Field API Name:** `ssot__PrimaryContactId__c`
- **Data Type:** TEXT
- **Description:** Reference to Contact associated with this asset.

### ProductCodeText

- **Field API Name:** `ssot__ProductCodeText__c`
- **Data Type:** TEXT
- **Description:** The product code of the asset. Maximum size is 255 characters.

### ProductDescription

- **Field API Name:** `ssot__ProductDescription__c`
- **Data Type:** TEXT
- **Description:** The product description of the related product.

### ProductFamilyName

- **Field API Name:** `ssot__ProductFamilyName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the product family name.

### ProductId

- **Field API Name:** `ssot__ProductId__c`
- **Data Type:** TEXT
- **Description:** ID of the Product2 associated with this asset. Must be a valid Product2 ID. Label is Product. This field is a relationship field. Maximum size is 36 characters.

### PurchaseAmount

- **Field API Name:** `ssot__PurchaseAmount__c`
- **Data Type:** DOUBLE
- **Description:** Price paid for this asset.

### PurchaseAmountCurrency

- **Field API Name:** `ssot__PurchaseAmountCurrency__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the purchase amount currency.

### PurchaseCurrency

- **Field API Name:** `ssot__PurchaseCurrency__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the purchase currency.

### PurchaseDate

- **Field API Name:** `ssot__PurchaseDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the purchase date.

### PurchaseQuantity

- **Field API Name:** `ssot__PurchaseQuantity__c`
- **Data Type:** DOUBLE
- **Description:** Quantity purchased or installed.

### RealEstatePropertyId

- **Field API Name:** `ssot__RealEstatePropertyId__c`
- **Data Type:** TEXT
- **Description:** Reference to the real estate property extnsion.

### RegisteredDateTime

- **Field API Name:** `ssot__RegisteredDateTime__c`
- **Data Type:** DATETIME
- **Description:** Date and time the asset was registered.

### RenewalTermNumber

- **Field API Name:** `RenewalTermNumber__c`
- **Data Type:** DOUBLE
- **Description:** The default subscription term for renewals. For example, if the Renewal Term Unit is months and you want a 6-month term, set the Renewal Term to 6.

### RenewalTermUom

- **Field API Name:** `RenewalTermUom__c`
- **Data Type:** TEXT
- **Description:** Unit of measure of the renewal term. For example, Months or Annual.

### RootAssetId

- **Field API Name:** `ssot__RootAssetId__c`
- **Data Type:** TEXT
- **Description:** The top-level asset in an asset hierarchy. Depending on where an asset lies in the hierarchy, its root can be the same as its parent. Its UI label is Root Asset. This field is read only.

### SalesOrderProductId

- **Field API Name:** `ssot__SalesOrderProductId__c`
- **Data Type:** TEXT
- **Description:** A component of a Sales Order that identifies a product or service that's  sold to the customer.

### SerialNumber

- **Field API Name:** `ssot__SerialNumber__c`
- **Data Type:** TEXT
- **Description:** Serial number for this asset.

### ServicePartnerId

- **Field API Name:** `ssot__ServicePartnerId__c`
- **Data Type:** TEXT
- **Description:** Reference to the primary partner that install or service the asset.

### ServicerAccountId

- **Field API Name:** `ssot__ServicerAccountId__c`
- **Data Type:** TEXT
- **Description:** Account of a person or organization that services the Asset.

### StatusCategory

- **Field API Name:** `StatusCategory__c`
- **Data Type:** TEXT
- **Description:** Category of the Status of the Asset: On order, In Transit, In Stock, In Use, In Maintenance, Retired and Missing. Each of these status categories maps to various status values.

### StockKeepingUnit

- **Field API Name:** `ssot__StockKeepingUnit__c`
- **Data Type:** TEXT
- **Description:** The SKU assigned to the related product.

### SupplierAccountId

- **Field API Name:** `ssot__SupplierAccountId__c`
- **Data Type:** TEXT
- **Description:** Account of a person or organization that provided the Asset.

### SystemModstamp

- **Field API Name:** `ssot__SystemModstamp__c`
- **Data Type:** DATETIME
- **Description:** Date and time when this record was last modified by a user or by an automated process.

### TotalUsage

- **Field API Name:** `ssot__TotalUsage__c`
- **Data Type:** DOUBLE
- **Description:** Total Usage of the Asset.

### TotalUsageUnitOfMeasure

- **Field API Name:** `ssot__TotalUsageUnitOfMeasure__c`
- **Data Type:** TEXT
- **Description:** Unit of Measure for Total Usage.

### UniqueIdentifier

- **Field API Name:** `ssot__UniqueIdentifier__c`
- **Data Type:** TEXT
- **Description:** Unique Identifier of an asset.

### UnplannedDowntimeSumQuantity

- **Field API Name:** `ssot__UnplannedDowntimeSumQuantity__c`
- **Data Type:** DOUBLE
- **Description:** Accumulated unplanned downtime (planned and unplanned), calculated from fields UptimeRecordStart and UptimeRecordEnd.

### UptimeRecordEndDateTime

- **Field API Name:** `ssot__UptimeRecordEndDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date until which SumDowntime and SumUnplannedDowntime are accumulated.

### UptimeRecordStartDateTime

- **Field API Name:** `ssot__UptimeRecordStartDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date from which SumDowntime and SumUnplannedDowntime are accumulated.

### UsageEndDateTime

- **Field API Name:** `ssot__UsageEndDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date until which the asset is used.

### VehicleId

- **Field API Name:** `ssot__VehicleId__c`
- **Data Type:** TEXT
- **Description:** The Vehicle record id that's associated with the asset.

### VersionNumber

- **Field API Name:** `ssot__VersionNumber__c`
- **Data Type:** TEXT
- **Description:** The external noted version number for this asset.
