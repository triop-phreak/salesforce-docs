---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2a54f5bde763e23e544d625f8a6482f93367517297d4596818321c9374365deb
title: Product DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-productdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 31055c6d54afaf5e35cb97cfe027cdf20b18d64afcb51e93407f6b75ef1b9eba
products:
  - Data 360
---
# Product DMO

## Object Properties

**Object API Name:** `ssot__Product__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **PrimarySalesChannelId** has a FOREIGNKEY relationship with the [Sales Channel DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-saleschanneldmo-dmo.md) `Id` field.
- **ServiceProviderAccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **MasterProductId** has a FOREIGNKEY relationship with the [Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productdmo-dmo.md) `Id` field.


## Fields

- [Age](#age)
- [AllowCustomerReturn](#allowcustomerreturn)
- [AllowPartialRefund](#allowpartialrefund)
- [AvailabilityDate](#availabilitydate)
- [BasedOnProductClassId](#basedonproductclassid)
- [BrandId](#brandid)
- [BundledProductsDecidedAtUse](#bundledproductsdecidedatuse)
- [BundledProductsDecidesAvailability](#bundledproductsdecidesavailability)
- [BundledProductsSoldTogether](#bundledproductssoldtogether)
- [BundledProductsSubstitutional](#bundledproductssubstitutional)
- [BundleType](#bundletype)
- [BusinessUnitId](#businessunitid)
- [CanUseQuantitySchedule](#canusequantityschedule)
- [CanUseRevenueSchedule](#canuserevenueschedule)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [Color](#color)
- [ContainerSizeNumber](#containersizenumber)
- [ContainerSizeUOMId](#containersizeuomid)
- [ContainerType](#containertype)
- [CreatedById](#createdbyid)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Depth](#depth)
- [Description](#description)
- [Diameter](#diameter)
- [DiscontinuedDate](#discontinueddate)
- [DisposalType](#disposaltype)
- [DrainedWeight](#drainedweight)
- [EndOfLifeDateTime](#endoflifedatetime)
- [EvergreenCntrEstChargeAmount](#evergreencntrestchargeamount)
- [EvergreenCntrEstmtChargeAmtCurrency](#evergreencntrestmtchargeamtcurrency)
- [EvergreenContractEstimatedMonthCount](#evergreencontractestimatedmonthcount)
- [ExpectedLifespanNumber](#expectedlifespannumber)
- [ExpectedLifespanUOM](#expectedlifespanuom)
- [ExpectedLifetimeUsageNumber](#expectedlifetimeusagenumber)
- [ExpectedLifetimeUsageUOM](#expectedlifetimeusageuom)
- [ExpectedWasteCount](#expectedwastecount)
- [ExternalId](#externalid)
- [ExternalSourceRecordId](#externalsourcerecordid)
- [Fabric](#fabric)
- [FormType](#formtype)
- [Gender](#gender)
- [GrossWeight](#grossweight)
- [HarmonizedSystemCode](#harmonizedsystemcode)
- [HarmonizedTariffScheduleCode](#harmonizedtariffschedulecode)
- [Height](#height)
- [HelpText](#helptext)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [IsAssetizable](#isassetizable)
- [IsAutoProvisionable](#isautoprovisionable)
- [IsBackOrdered](#isbackordered)
- [IsCertified](#iscertified)
- [IsCompetitiveProduct](#iscompetitiveproduct)
- [IsConfigurableDuringSale](#isconfigurableduringsale)
- [IsConfigureDuringSale](#isconfigureduringsale)
- [IsCouponRedemptionAllowed](#iscouponredemptionallowed)
- [IsCustomerDiscountAllowed](#iscustomerdiscountallowed)
- [IsDynamicBundle](#isdynamicbundle)
- [IsEnvrProtectionRegulationCompliant](#isenvrprotectionregulationcompliant)
- [IsFoodstampPaymentAllowed](#isfoodstamppaymentallowed)
- [IsInstallable](#isinstallable)
- [IsIntellectualPropertyProtected](#isintellectualpropertyprotected)
- [IsMadeToOrder](#ismadetoorder)
- [IsManualPriceEntryRequired](#ismanualpriceentryrequired)
- [IsMultipleCouponsAllowed](#ismultiplecouponsallowed)
- [IsPartnerDiscountAllowed](#ispartnerdiscountallowed)
- [IsPerishable](#isperishable)
- [IsPreOrderable](#ispreorderable)
- [IsQualityVerificationRequired](#isqualityverificationrequired)
- [IsQuantityEntryRequired](#isquantityentryrequired)
- [IsRainCheckAllowed](#israincheckallowed)
- [IsReturnable](#isreturnable)
- [IsSellable](#issellable)
- [IsSellableIndependently](#issellableindependently)
- [IsSellableWithoutPrice](#issellablewithoutprice)
- [IsSerialized](#isserialized)
- [IsSoldOnlyWithOtherProds](#issoldonlywithotherprods)
- [IsWeightEntryRequired](#isweightentryrequired)
- [IsWorkerDiscountAllowed](#isworkerdiscountallowed)
- [KQ_Id](#kq_id)
- [KQ_MasterProductId](#kq_masterproductid)
- [KQ_PrimarySalesChannelId](#kq_primarysaleschannelid)
- [KQ_ServiceProviderAccountId](#kq_serviceprovideraccountid)
- [LotIdentifier](#lotidentifier)
- [MakeName](#makename)
- [ManufacturerName](#manufacturername)
- [ManufacturerPartNumber](#manufacturerpartnumber)
- [MasterProductId](#masterproductid)
- [MaxHoldingDayCount](#maxholdingdaycount)
- [MaximumOrderQuantityCount](#maximumorderquantitycount)
- [MinimumAdvertisementAmount](#minimumadvertisementamount)
- [MinimumAdvertisementAmountCurrency](#minimumadvertisementamountcurrency)
- [MinimumAdvertisementAmountStartDate](#minimumadvertisementamountstartdate)
- [MinimumOrderQuantityCount](#minimumorderquantitycount)
- [ModelName](#modelname)
- [ModelNumber](#modelnumber)
- [ModelYear](#modelyear)
- [MSRPAmount](#msrpamount)
- [MSRPAmountCurrency](#msrpamountcurrency)
- [Name](#name)
- [NationalStockNumber](#nationalstocknumber)
- [NetWeight](#netweight)
- [OwnerId](#ownerid)
- [PackagedInCountry](#packagedincountry)
- [PackageProductQuantity](#packageproductquantity)
- [PackageType](#packagetype)
- [Pattern](#pattern)
- [PriceChargeType](#pricechargetype)
- [PrimaryProductCategory](#primaryproductcategory)
- [PrimaryProductImageURL](#primaryproductimageurl)
- [PrimaryProductSubCategoryName](#primaryproductsubcategoryname)
- [PrimarySalesChannelId](#primarysaleschannelid)
- [ProducedInCountry](#producedincountry)
- [ProductCode](#productcode)
- [ProductFamily](#productfamily)
- [ProductLineCode](#productlinecode)
- [ProductMayExpand](#productmayexpand)
- [ProductSecurityRequirement](#productsecurityrequirement)
- [ProductSKU](#productsku)
- [ProductStatus](#productstatus)
- [ProductType](#producttype)
- [QuantityCount](#quantitycount)
- [QuantityInstallmentCount](#quantityinstallmentcount)
- [QuantityInstallmentPeriod](#quantityinstallmentperiod)
- [QuantityScheduleType](#quantityscheduletype)
- [QuantityUnitOfMeasure](#quantityunitofmeasure)
- [RentalCleanupFeeAmount](#rentalcleanupfeeamount)
- [RentalCleanupFeeAmountCurrency](#rentalcleanupfeeamountcurrency)
- [RentalTermViolationPenaltyAmount](#rentaltermviolationpenaltyamount)
- [RequiredCleanupProcess](#requiredcleanupprocess)
- [RequiredDepositAmount](#requireddepositamount)
- [RequiredDepositAmountCurrency](#requireddepositamountcurrency)
- [RequiredDepositPercentage](#requireddepositpercentage)
- [RequiredHumidityPercentage](#requiredhumiditypercentage)
- [RequiredTemperatureHighestNumber](#requiredtemperaturehighestnumber)
- [RequiredTemperatureLowestNumber](#requiredtemperaturelowestnumber)
- [RequiredTemperatureUOM](#requiredtemperatureuom)
- [RequiresInvididualUnitPricing](#requiresinvididualunitpricing)
- [RequiresUnitPriceLabel](#requiresunitpricelabel)
- [RevenueInstallmentCount](#revenueinstallmentcount)
- [RevenueInstallmentPeriod](#revenueinstallmentperiod)
- [RevenueScheduleType](#revenuescheduletype)
- [RewardProgramPointsCount](#rewardprogrampointscount)
- [RntlTermVioPentyAmtCurrency](#rntltermviopentyamtcurrency)
- [SellerName](#sellername)
- [SellInCode](#sellincode)
- [SellOutCode](#selloutcode)
- [ServicePeriodCount](#serviceperiodcount)
- [ServicePeriodUOM](#serviceperioduom)
- [ServiceProviderAccountId](#serviceprovideraccountid)
- [ServiceType](#servicetype)
- [ShelfFacingUnitCount](#shelffacingunitcount)
- [ShortCode](#shortcode)
- [SizeUOM](#sizeuom)
- [StandardWarrantyLengthMonth](#standardwarrantylengthmonth)
- [StockLedgerValuationAmount](#stockledgervaluationamount)
- [StockLedgerValuationAmountCurrency](#stockledgervaluationamountcurrency)
- [Style](#style)
- [TareWeight](#tareweight)
- [TaxClass](#taxclass)
- [UniversalProductCode](#universalproductcode)
- [UsedFor](#usedfor)
- [ValidForPeriodCount](#validforperiodcount)
- [ValidForPeriodUOM](#validforperioduom)
- [ValidFromDate](#validfromdate)
- [ValidToDate](#validtodate)
- [VersionName](#versionname)
- [VersionNumber](#versionnumber)
- [WeightNumber](#weightnumber)
- [WeightUOMId](#weightuomid)
- [Width](#width)

### Age

- **Field API Name:** `ssot__Age__c`
- **Data Type:** TEXT
- **Description:** Is product intended for. For example, newborns, teenagers.

### AllowCustomerReturn

- **Field API Name:** `ssot__AllowCustomerReturn__c`
- **Data Type:** TEXT
- **Description:** Can customer return this item or not. For example, no for underwear, swimsuits.

### AllowPartialRefund

- **Field API Name:** `ssot__AllowPartialRefund__c`
- **Data Type:** TEXT
- **Description:** Can customer get partial refund if returning item. For example, half a bag of dog food ok.

### AvailabilityDate

- **Field API Name:** `ssot__AvailabilityDate__c`
- **Data Type:** DATETIME
- **Description:** The date when the part is used in the vehicle or is made available for sale.

### BasedOnProductClassId

- **Field API Name:** `ssot__BasedOnProductClassId__c`
- **Data Type:** TEXT
- **Description:** Reference to the product classification from which this product inherits.

### BrandId

- **Field API Name:** `ssot__BrandId__c`
- **Data Type:** TEXT
- **Description:** What is the brand of the product. For example, Snike shoes.

### BundledProductsDecidedAtUse

- **Field API Name:** `ssot__BundledProductsDecidedAtUse__c`
- **Data Type:** TEXT
- **Description:** Is the content of a bundle only decided, dynamically, at point of bundle use or not.

### BundledProductsDecidesAvailability

- **Field API Name:** `ssot__BundledProductsDecidesAvailability__c`
- **Data Type:** TEXT
- **Description:** Is the bundled inventoried on its' own or is the availability based on bundled products availability.

### BundledProductsSoldTogether

- **Field API Name:** `ssot__BundledProductsSoldTogether__c`
- **Data Type:** TEXT
- **Description:** Can products in a bundle be partly chosen or all sold together as one unit. For example, mobile phone bundle consist of phone, call plan, data plan and goes together.

### BundledProductsSubstitutional

- **Field API Name:** `ssot__BundledProductsSubstitutional__c`
- **Data Type:** TEXT
- **Description:** Can products in a bundle be substituted by other products. For example, for mobile phone bundle customer can select other call plan (without it being declared as another bundle).

### BundleType

- **Field API Name:** `ssot__BundleType__c`
- **Data Type:** TEXT
- **Description:** Types of product bundles include: Sold as One Unit, Changeable/Configurable, and Sold Only as a Sub-Bundle.

### BusinessUnitId

- **Field API Name:** `ssot__BusinessUnitId__c`
- **Data Type:** TEXT
- **Description:** The logical Internal Organization to which product record belongs.

### CanUseQuantitySchedule

- **Field API Name:** `ssot__CanUseQuantitySchedule__c`
- **Data Type:** TEXT
- **Description:** Whether the product can have a quantity schedule.

### CanUseRevenueSchedule

- **Field API Name:** `ssot__CanUseRevenueSchedule__c`
- **Data Type:** TEXT
- **Description:** Whether the product can have a revenue schedule.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### Color

- **Field API Name:** `ssot__Color__c`
- **Data Type:** TEXT
- **Description:** What is the primary color of the product.

### ContainerSizeNumber

- **Field API Name:** `ssot__ContainerSizeNumber__c`
- **Data Type:** DOUBLE
- **Description:** The size or quantity of container which hold the product.

### ContainerSizeUOMId

- **Field API Name:** `ssot__ContainerSizeUOMId__c`
- **Data Type:** TEXT
- **Description:** The unit of measure of container size/quantity.

### ContainerType

- **Field API Name:** `ssot__ContainerType__c`
- **Data Type:** TEXT
- **Description:** The specific vessel or receptacle that holds the product.

### CreatedById

- **Field API Name:** `ssot__CreatedById__c`
- **Data Type:** TEXT
- **Description:** User who created the record.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** Date and time when this record was created.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Depth

- **Field API Name:** `ssot__Depth__c`
- **Data Type:** DOUBLE
- **Description:** What is the depth size of the product.

### Description

- **Field API Name:** `ssot__Description__c`
- **Data Type:** TEXT
- **Description:** Required. A text description of this record. Label is Product Description. Maximum size is 255 characters.

### Diameter

- **Field API Name:** `ssot__Diameter__c`
- **Data Type:** DOUBLE
- **Description:** What is the diameter size of the cylindracal product.

### DiscontinuedDate

- **Field API Name:** `ssot__DiscontinuedDate__c`
- **Data Type:** DATETIME
- **Description:** The date from when the part or product can't be used in the vehicle or sold.

### DisposalType

- **Field API Name:** `ssot__DisposalType__c`
- **Data Type:** TEXT
- **Description:** How is the product to be disposed of. For example, recycle, return, throw-away.

### DrainedWeight

- **Field API Name:** `ssot__DrainedWeight__c`
- **Data Type:** DOUBLE
- **Description:** What is the weigth of the product excluding packaging after drainage.

### EndOfLifeDateTime

- **Field API Name:** `EndOfLifeDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date when the product is retired and no longer supported, maintained, or offered.

### EvergreenCntrEstChargeAmount

- **Field API Name:** `ssot__EvergreenCntrEstChargeAmount__c`
- **Data Type:** DOUBLE
- **Description:** For contracts that are auto renewed what is the expected charge per month, used for revenue estimation.

### EvergreenCntrEstmtChargeAmtCurrency

- **Field API Name:** `ssot__EvergreenCntrEstmtChargeAmtCurrency__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the evergreen cntr estmt charge amt currency.

### EvergreenContractEstimatedMonthCount

- **Field API Name:** `ssot__EvergreenContractEstimatedMonthCount__c`
- **Data Type:** DOUBLE
- **Description:** For contracts that are auto renewed what is the expected number of month, used for revenue estimation.

### ExpectedLifespanNumber

- **Field API Name:** `ssot__ExpectedLifespanNumber__c`
- **Data Type:** DOUBLE
- **Description:** How many units of the Expected Lifespan  UOM the product is expected to achieve.

### ExpectedLifespanUOM

- **Field API Name:** `ssot__ExpectedLifespanUOM__c`
- **Data Type:** TEXT
- **Description:** Unit of Measure for the expected length of product life. For example,, Month or Year.

### ExpectedLifetimeUsageNumber

- **Field API Name:** `ssot__ExpectedLifetimeUsageNumber__c`
- **Data Type:** DOUBLE
- **Description:** How many units of the Expected Lifetime Usage UOM the product is expected to achieve.

### ExpectedLifetimeUsageUOM

- **Field API Name:** `ssot__ExpectedLifetimeUsageUOM__c`
- **Data Type:** TEXT
- **Description:** Unit of Measure for the expected lifetime usage of product. For example, Miles, kilometers, days or hour.

### ExpectedWasteCount

- **Field API Name:** `ssot__ExpectedWasteCount__c`
- **Data Type:** DOUBLE
- **Description:** How many products in the bundle is expected to be wasted. For example, 1 of 1000 cans spoil.

### ExternalId

- **Field API Name:** `ExternalId__c`
- **Data Type:** TEXT
- **Description:** The identifier for this product in an external system.

### ExternalSourceRecordId

- **Field API Name:** `ssot__ExternalSourceRecordId__c`
- **Data Type:** TEXT
- **Description:** Reference to the record id in the external system the product originated from.

### Fabric

- **Field API Name:** `ssot__Fabric__c`
- **Data Type:** TEXT
- **Description:** Is product mainly in one fabric. For example, cotton, leather.

### FormType

- **Field API Name:** `ssot__FormType__c`
- **Data Type:** TEXT
- **Description:** The physical state or form of the product. For example, Liquid, Solid, Gas.

### Gender

- **Field API Name:** `ssot__Gender__c`
- **Data Type:** TEXT
- **Description:** Is product intended for. For example, females, unisex.

### GrossWeight

- **Field API Name:** `ssot__GrossWeight__c`
- **Data Type:** DOUBLE
- **Description:** What is the weight of the product in its original packaging.

### HarmonizedSystemCode

- **Field API Name:** `ssot__HarmonizedSystemCode__c`
- **Data Type:** TEXT
- **Description:** The harmonized system code that's assigned to the vehicle or a part used in the vehicle.

### HarmonizedTariffScheduleCode

- **Field API Name:** `ssot__HarmonizedTariffScheduleCode__c`
- **Data Type:** TEXT
- **Description:** The harmonized tariff schedule code that's assigned to the vehicle or a part used in the vehicle.

### Height

- **Field API Name:** `ssot__Height__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the height. Do not include currency symbols or commas.

### HelpText

- **Field API Name:** `ssot__HelpText__c`
- **Data Type:** TEXT
- **Description:** Help text that appears at runtime for the product.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Primary key of product.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsActive

- **Field API Name:** `ssot__IsActive__c`
- **Data Type:** TEXT
- **Description:** Indicates whether this record is active (true) or not (false). Inactive Product2 records are hidden in many areas in the user interface. You can change the IsActive flag on a Product2 object as often as necessary. Label is Active.

### IsAssetizable

- **Field API Name:** `ssot__IsAssetizable__c`
- **Data Type:** TEXT
- **Description:** Whether the product instance when purchased should persists as customer assets.

### IsAutoProvisionable

- **Field API Name:** `ssot__IsAutoProvisionable__c`
- **Data Type:** TEXT
- **Description:** Can the product be auto installed or not.

### IsBackOrdered

- **Field API Name:** `ssot__IsBackOrdered__c`
- **Data Type:** TEXT
- **Description:** If product is not in stock has it been backordered (planned to be in stock and cross all inventory locations).

### IsCertified

- **Field API Name:** `ssot__IsCertified__c`
- **Data Type:** TEXT
- **Description:** Whether the part that's installed as an accessory in the vehicle is certified (true) or not (false).

### IsCompetitiveProduct

- **Field API Name:** `ssot__IsCompetitiveProduct__c`
- **Data Type:** TEXT
- **Description:** If true then represents the product is similar to or directly competes with another product in the marketplace.

### IsConfigurableDuringSale

- **Field API Name:** `ssot__IsConfigurableDuringSale__c`
- **Data Type:** TEXT
- **Description:** Whether a product is allowed to be configured or not during sale.

### IsConfigureDuringSale

- **Field API Name:** `ssot__IsConfigureDuringSale__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the is configure during sale.

### IsCouponRedemptionAllowed

- **Field API Name:** `ssot__IsCouponRedemptionAllowed__c`
- **Data Type:** TEXT
- **Description:** Can a coupon be used to redeem this item.

### IsCustomerDiscountAllowed

- **Field API Name:** `ssot__IsCustomerDiscountAllowed__c`
- **Data Type:** TEXT
- **Description:** Can customers be offered product at a discounted price.

### IsDynamicBundle

- **Field API Name:** `ssot__IsDynamicBundle__c`
- **Data Type:** TEXT
- **Description:** Is actual content of the product bunde derived at point of use or not.

### IsEnvrProtectionRegulationCompliant

- **Field API Name:** `ssot__IsEnvrProtectionRegulationCompliant__c`
- **Data Type:** TEXT
- **Description:** Whether the product is compliant with the environment protection regulations or not.

### IsFoodstampPaymentAllowed

- **Field API Name:** `ssot__IsFoodstampPaymentAllowed__c`
- **Data Type:** TEXT
- **Description:** Can this product be paid with food stamps.

### IsInstallable

- **Field API Name:** `ssot__IsInstallable__c`
- **Data Type:** TEXT
- **Description:** Can the product be installed or not.

### IsIntellectualPropertyProtected

- **Field API Name:** `ssot__IsIntellectualPropertyProtected__c`
- **Data Type:** TEXT
- **Description:** Is knowledge about the products intellectual property sensitive or not.

### IsMadeToOrder

- **Field API Name:** `ssot__IsMadeToOrder__c`
- **Data Type:** TEXT
- **Description:** Does product only exist once it was ordered. For example, monogrammed birth day cake.

### IsManualPriceEntryRequired

- **Field API Name:** `ssot__IsManualPriceEntryRequired__c`
- **Data Type:** TEXT
- **Description:** Must price be manually entered for this item.

### IsMultipleCouponsAllowed

- **Field API Name:** `ssot__IsMultipleCouponsAllowed__c`
- **Data Type:** TEXT
- **Description:** Can multiple coupons be applied to the same item.

### IsPartnerDiscountAllowed

- **Field API Name:** `ssot__IsPartnerDiscountAllowed__c`
- **Data Type:** TEXT
- **Description:** Can seller and supplier partners get a discount on this product.

### IsPerishable

- **Field API Name:** `ssot__IsPerishable__c`
- **Data Type:** TEXT
- **Description:** Is this a stable or perishable item.

### IsPreOrderable

- **Field API Name:** `ssot__IsPreOrderable__c`
- **Data Type:** TEXT
- **Description:** If the product is not yet for sale can product be pre ordered.

### IsQualityVerificationRequired

- **Field API Name:** `ssot__IsQualityVerificationRequired__c`
- **Data Type:** TEXT
- **Description:** Must visually inspection of quality of this item be done.

### IsQuantityEntryRequired

- **Field API Name:** `ssot__IsQuantityEntryRequired__c`
- **Data Type:** TEXT
- **Description:** Must quanitty be entered for this item at checkout.

### IsRainCheckAllowed

- **Field API Name:** `ssot__IsRainCheckAllowed__c`
- **Data Type:** TEXT
- **Description:** If product is not in stock can customer be promised get it later at todays price.

### IsReturnable

- **Field API Name:** `ssot__IsReturnable__c`
- **Data Type:** TEXT
- **Description:** Can the product be returned or not.

### IsSellable

- **Field API Name:** `ssot__IsSellable__c`
- **Data Type:** TEXT
- **Description:** Is this product intended to be sold or not (which may not be true if tracking external products or parts that make up the sellable product but need to be tracked for. For example, service purpose).

### IsSellableIndependently

- **Field API Name:** `ssot__IsSellableIndependently__c`
- **Data Type:** TEXT
- **Description:** Can product be sold by itself or only by being part of a bundle. For example, monogramming can ony be part of a bundle.

### IsSellableWithoutPrice

- **Field API Name:** `ssot__IsSellableWithoutPrice__c`
- **Data Type:** TEXT
- **Description:** Can product be sold without a price. For example, monogram added to a shirt for free.

### IsSerialized

- **Field API Name:** `ssot__IsSerialized__c`
- **Data Type:** TEXT
- **Description:** Indicates whether a product is a serialized product (true) or not (false). Label is Serialized.

### IsSoldOnlyWithOtherProds

- **Field API Name:** `ssot__IsSoldOnlyWithOtherProds__c`
- **Data Type:** TEXT
- **Description:** Whether a product is not sellable stand-alone or not.

### IsWeightEntryRequired

- **Field API Name:** `ssot__IsWeightEntryRequired__c`
- **Data Type:** TEXT
- **Description:** Must weight be entered for this item.

### IsWorkerDiscountAllowed

- **Field API Name:** `ssot__IsWorkerDiscountAllowed__c`
- **Data Type:** TEXT
- **Description:** Can employees and contractor get a discount on this product.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_MasterProductId

- **Field API Name:** `KQ_MasterProductId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for MasterProductId

### KQ_PrimarySalesChannelId

- **Field API Name:** `KQ_PrimarySalesChannelId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PrimarySalesChannelId

### KQ_ServiceProviderAccountId

- **Field API Name:** `KQ_ServiceProviderAccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ServiceProviderAccountId

### LotIdentifier

- **Field API Name:** `ssot__LotIdentifier__c`
- **Data Type:** TEXT
- **Description:** If item was made same time as others the lot identifier state what manufacturer called that group.

### MakeName

- **Field API Name:** `ssot__MakeName__c`
- **Data Type:** TEXT
- **Description:** The make name of the product.

### ManufacturerName

- **Field API Name:** `ssot__ManufacturerName__c`
- **Data Type:** TEXT
- **Description:** Name of the manufacturer for this product.

### ManufacturerPartNumber

- **Field API Name:** `ssot__ManufacturerPartNumber__c`
- **Data Type:** TEXT
- **Description:** The unique number assigned by the manufacturer to identify the product.

### MasterProductId

- **Field API Name:** `ssot__MasterProductId__c`
- **Data Type:** TEXT
- **Description:** Reference to product that's  not sold but defines what is to be sold.

### MaxHoldingDayCount

- **Field API Name:** `ssot__MaxHoldingDayCount__c`
- **Data Type:** DOUBLE
- **Description:** How long. For example, drug or newspaper can be displayed before removal.

### MaximumOrderQuantityCount

- **Field API Name:** `ssot__MaximumOrderQuantityCount__c`
- **Data Type:** DOUBLE
- **Description:** Maximum quantity allowed for purchase. For example, 5.

### MinimumAdvertisementAmount

- **Field API Name:** `ssot__MinimumAdvertisementAmount__c`
- **Data Type:** DOUBLE
- **Description:** What is the lowest price allowed (normally by manufacturer) to use in an ad.

### MinimumAdvertisementAmountCurrency

- **Field API Name:** `ssot__MinimumAdvertisementAmountCurrency__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the minimum advertisement amount currency.

### MinimumAdvertisementAmountStartDate

- **Field API Name:** `ssot__MinimumAdvertisementAmountStartDate__c`
- **Data Type:** DOUBLE
- **Description:** What is the earliest date the lowest manufactureres prices can be stated in an ad.

### MinimumOrderQuantityCount

- **Field API Name:** `ssot__MinimumOrderQuantityCount__c`
- **Data Type:** DOUBLE
- **Description:** Minimum quantity allowed for purchase. For example, 1.

### ModelName

- **Field API Name:** `ssot__ModelName__c`
- **Data Type:** TEXT
- **Description:** The model name of the product.

### ModelNumber

- **Field API Name:** `ssot__ModelNumber__c`
- **Data Type:** TEXT
- **Description:** Identifier the manufacturer use. For example, SHOE-123-RED-8.

### ModelYear

- **Field API Name:** `ssot__ModelYear__c`
- **Data Type:** DOUBLE
- **Description:** What is the marketed model year for this product.

### MSRPAmount

- **Field API Name:** `ssot__MSRPAmount__c`
- **Data Type:** DOUBLE
- **Description:** The default price for the product For example, Manufacturer Suggested Retail Price.

### MSRPAmountCurrency

- **Field API Name:** `ssot__MSRPAmountCurrency__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the msrpamount currency.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Required. Default name of this record. Label is Product Name. Maximum size is 255 characters.

### NationalStockNumber

- **Field API Name:** `NationalStockNumber__c`
- **Data Type:** TEXT
- **Description:** 16-character National Stock Number assigned by the Defense Logistics Information Service. Format: NNNN-NN-NNN-NNNN (FSC – NCB – NIIN).

### NetWeight

- **Field API Name:** `ssot__NetWeight__c`
- **Data Type:** DOUBLE
- **Description:** What is the weight of the product excluding packaging.

### OwnerId

- **Field API Name:** `ssot__OwnerId__c`
- **Data Type:** TEXT
- **Description:** The user who owns this record.

### PackagedInCountry

- **Field API Name:** `ssot__PackagedInCountry__c`
- **Data Type:** TEXT
- **Description:** In what country was the product packaged.

### PackageProductQuantity

- **Field API Name:** `ssot__PackageProductQuantity__c`
- **Data Type:** DOUBLE
- **Description:** The product quantity for a package.

### PackageType

- **Field API Name:** `ssot__PackageType__c`
- **Data Type:** TEXT
- **Description:** The overall style or format of how a product is packaged. For example, boxes, bags, clamshells, blister packs, shrink wrap.

### Pattern

- **Field API Name:** `ssot__Pattern__c`
- **Data Type:** TEXT
- **Description:** Is product in a certain pattern. For example, checkered, striped.

### PriceChargeType

- **Field API Name:** `ssot__PriceChargeType__c`
- **Data Type:** TEXT
- **Description:** Is the item to be sold based on weight, by units or by usage.

### PrimaryProductCategory

- **Field API Name:** `ssot__PrimaryProductCategory__c`
- **Data Type:** TEXT
- **Description:** Name of the primary product category. For example, family associated with this record.

### PrimaryProductImageURL

- **Field API Name:** `ssot__PrimaryProductImageURL__c`
- **Data Type:** TEXT
- **Description:** URL leading to a specific version of a record in the linked external data source.

### PrimaryProductSubCategoryName

- **Field API Name:** `ssot__PrimaryProductSubCategoryName__c`
- **Data Type:** TEXT
- **Description:** Primary Product Sub Category.

### PrimarySalesChannelId

- **Field API Name:** `ssot__PrimarySalesChannelId__c`
- **Data Type:** TEXT
- **Description:** The primary sales channel used to sell this product.

### ProducedInCountry

- **Field API Name:** `ssot__ProducedInCountry__c`
- **Data Type:** TEXT
- **Description:** In what country was the product produced.

### ProductCode

- **Field API Name:** `ssot__ProductCode__c`
- **Data Type:** TEXT
- **Description:** Default product code for this record. Your org defines the product’s code-naming pattern.

### ProductFamily

- **Field API Name:** `ssot__ProductFamily__c`
- **Data Type:** TEXT
- **Description:** Name of the product family associated with this record. Product families are configured as picklists in the user interface. To obtain a list of valid values, call describeSObjects() and process the result for the values associated with the Family field. Label is Product Family.

### ProductLineCode

- **Field API Name:** `ssot__ProductLineCode__c`
- **Data Type:** TEXT
- **Description:** The product line associated with the product.

### ProductMayExpand

- **Field API Name:** `ssot__ProductMayExpand__c`
- **Data Type:** TEXT
- **Description:** Indicates product may become bigger under certain circumstances. For example, heat.

### ProductSecurityRequirement

- **Field API Name:** `ssot__ProductSecurityRequirement__c`
- **Data Type:** TEXT
- **Description:** Any special security required for handling or selling. For example, need security guards.

### ProductSKU

- **Field API Name:** `ssot__ProductSKU__c`
- **Data Type:** TEXT
- **Description:** The SKU for the product. Use in tandem with or instead of the ProductCode field. For example, you can track the manufacturer’s identifying code in the Product Code field and assign the product a SKU when you resell it.

### ProductStatus

- **Field API Name:** `ssot__ProductStatus__c`
- **Data Type:** TEXT
- **Description:** Is the product In Design, In Test, Active or Inactive.

### ProductType

- **Field API Name:** `ssot__ProductType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the product type.

### QuantityCount

- **Field API Name:** `ssot__QuantityCount__c`
- **Data Type:** DOUBLE
- **Description:** Amount of Item in the package. For example, 10 bottles of water = 10 ea.

### QuantityInstallmentCount

- **Field API Name:** `ssot__QuantityInstallmentCount__c`
- **Data Type:** DOUBLE
- **Description:** If the product has a quantity schedule, the number of installments.

### QuantityInstallmentPeriod

- **Field API Name:** `ssot__QuantityInstallmentPeriod__c`
- **Data Type:** TEXT
- **Description:** If the product has a quantity schedule, the amount of time covered by the schedule.

### QuantityScheduleType

- **Field API Name:** `ssot__QuantityScheduleType__c`
- **Data Type:** TEXT
- **Description:** The type of the quantity schedule, if the product has one i.e. Divide, Repeat.

### QuantityUnitOfMeasure

- **Field API Name:** `ssot__QuantityUnitOfMeasure__c`
- **Data Type:** TEXT
- **Description:** Unit of the product, such as kilograms, liters, or cases. This field comes with only one value each, so consider creating your own. The QuantityUnitOfMeasure field on ProductItem inherits this field’s values.

### RentalCleanupFeeAmount

- **Field API Name:** `ssot__RentalCleanupFeeAmount__c`
- **Data Type:** DOUBLE
- **Description:** If cleanup of rental post use required what is the cost.

### RentalCleanupFeeAmountCurrency

- **Field API Name:** `ssot__RentalCleanupFeeAmountCurrency__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the rental cleanup fee amount currency.

### RentalTermViolationPenaltyAmount

- **Field API Name:** `ssot__RentalTermViolationPenaltyAmount__c`
- **Data Type:** DOUBLE
- **Description:** If terms not honored by customer what is the penalty amount.

### RequiredCleanupProcess

- **Field API Name:** `ssot__RequiredCleanupProcess__c`
- **Data Type:** TEXT
- **Description:** If product is spilled or leaking what is the cleanup process needed.

### RequiredDepositAmount

- **Field API Name:** `ssot__RequiredDepositAmount__c`
- **Data Type:** DOUBLE
- **Description:** Amount that must be paid as deposit to be able to pickup or use the product.

### RequiredDepositAmountCurrency

- **Field API Name:** `ssot__RequiredDepositAmountCurrency__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the required deposit amount currency.

### RequiredDepositPercentage

- **Field API Name:** `ssot__RequiredDepositPercentage__c`
- **Data Type:** DOUBLE
- **Description:** Percentage that must be paid up front as deposit to be able to pickup or use the product.

### RequiredHumidityPercentage

- **Field API Name:** `ssot__RequiredHumidityPercentage__c`
- **Data Type:** DOUBLE
- **Description:** Humidity required for product. For example, 50%.

### RequiredTemperatureHighestNumber

- **Field API Name:** `ssot__RequiredTemperatureHighestNumber__c`
- **Data Type:** DOUBLE
- **Description:** Highest temperature allowed for product. For example, +20.

### RequiredTemperatureLowestNumber

- **Field API Name:** `ssot__RequiredTemperatureLowestNumber__c`
- **Data Type:** DOUBLE
- **Description:** Lowest temperature allowed for product. For example, -1.

### RequiredTemperatureUOM

- **Field API Name:** `ssot__RequiredTemperatureUOM__c`
- **Data Type:** TEXT
- **Description:** Unit of Measure for a product storage. For example, Celcius.

### RequiresInvididualUnitPricing

- **Field API Name:** `ssot__RequiresInvididualUnitPricing__c`
- **Data Type:** TEXT
- **Description:** Indicates high priced items or variable weight items need individual price.

### RequiresUnitPriceLabel

- **Field API Name:** `ssot__RequiresUnitPriceLabel__c`
- **Data Type:** TEXT
- **Description:** Must a label of the price be visible for the product or not.

### RevenueInstallmentCount

- **Field API Name:** `ssot__RevenueInstallmentCount__c`
- **Data Type:** DOUBLE
- **Description:** If the product has a revenue schedule, the number of installments from 1 to 150.

### RevenueInstallmentPeriod

- **Field API Name:** `ssot__RevenueInstallmentPeriod__c`
- **Data Type:** TEXT
- **Description:** The period of time covered by the schedule i.e. Daily, Weekly, Monthly, Quarterly, Yearly.

### RevenueScheduleType

- **Field API Name:** `ssot__RevenueScheduleType__c`
- **Data Type:** TEXT
- **Description:** The type of the revenue schedule, if the product has one i.e. Divide, Repeat.

### RewardProgramPointsCount

- **Field API Name:** `ssot__RewardProgramPointsCount__c`
- **Data Type:** DOUBLE
- **Description:** How many points given for the purchase of this item.

### RntlTermVioPentyAmtCurrency

- **Field API Name:** `ssot__RntlTermVioPentyAmtCurrency__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the rntl term vio penty amt currency.

### SellerName

- **Field API Name:** `ssot__SellerName__c`
- **Data Type:** TEXT
- **Description:** The supplier or manufacturer providing the product.

### SellInCode

- **Field API Name:** `ssot__SellInCode__c`
- **Data Type:** TEXT
- **Description:** The product code or identifier associated with the sale of products from a manufacturer or distributor to a retailer or intermediary (sell-in).

### SellOutCode

- **Field API Name:** `ssot__SellOutCode__c`
- **Data Type:** TEXT
- **Description:** The code or identifier associated with the sale of products from a retailer to end consumers (sell-out).

### ServicePeriodCount

- **Field API Name:** `ssot__ServicePeriodCount__c`
- **Data Type:** DOUBLE
- **Description:** How long the service period is valid for. For example, 1, 2, 3.

### ServicePeriodUOM

- **Field API Name:** `ssot__ServicePeriodUOM__c`
- **Data Type:** TEXT
- **Description:** Time product available. For example, minutes, hours, days, weeks, years.

### ServiceProviderAccountId

- **Field API Name:** `ssot__ServiceProviderAccountId__c`
- **Data Type:** TEXT
- **Description:** The account of the party of type supplier that provides the service.

### ServiceType

- **Field API Name:** `ssot__ServiceType__c`
- **Data Type:** TEXT
- **Description:** What type of service is this. For example, rental, subscription, labor.

### ShelfFacingUnitCount

- **Field API Name:** `ssot__ShelfFacingUnitCount__c`
- **Data Type:** DOUBLE
- **Description:** How many units per facing (row) displayed of a product on a shelf.

### ShortCode

- **Field API Name:** `ssot__ShortCode__c`
- **Data Type:** TEXT
- **Description:** The product short code defined for the product.

### SizeUOM

- **Field API Name:** `ssot__SizeUOM__c`
- **Data Type:** TEXT
- **Description:** What is the unit of measure for stating the size of the product.

### StandardWarrantyLengthMonth

- **Field API Name:** `ssot__StandardWarrantyLengthMonth__c`
- **Data Type:** DOUBLE
- **Description:** How long is warranty included from the seller (not manufacturer). For example, 24 months.

### StockLedgerValuationAmount

- **Field API Name:** `ssot__StockLedgerValuationAmount__c`
- **Data Type:** DOUBLE
- **Description:** What is the total value of this goods as we hold it in stock.

### StockLedgerValuationAmountCurrency

- **Field API Name:** `ssot__StockLedgerValuationAmountCurrency__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the stock ledger valuation amount currency.

### Style

- **Field API Name:** `ssot__Style__c`
- **Data Type:** TEXT
- **Description:** Is product generally deemed. For example, slim, regular.

### TareWeight

- **Field API Name:** `ssot__TareWeight__c`
- **Data Type:** DOUBLE
- **Description:** What is the weigth of the product bundle packaging without product content.

### TaxClass

- **Field API Name:** `ssot__TaxClass__c`
- **Data Type:** TEXT
- **Description:** The status category of the product service campaign: New, In Progress, On Hold, Completed, Cannot Complete, Closed,  Canceled.

### UniversalProductCode

- **Field API Name:** `ssot__UniversalProductCode__c`
- **Data Type:** DOUBLE
- **Description:** The unique 12-digit number/code assigned to each individual product which is universal across systems.

### UsedFor

- **Field API Name:** `ssot__UsedFor__c`
- **Data Type:** TEXT
- **Description:** The intended purpose for which the product is being used. For example, Service Process.

### ValidForPeriodCount

- **Field API Name:** `ssot__ValidForPeriodCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of valid for periods for the product by period count. For example, valid for 1, 2 or 3.

### ValidForPeriodUOM

- **Field API Name:** `ssot__ValidForPeriodUOM__c`
- **Data Type:** TEXT
- **Description:** The number of valid for periods by unit of measure. For example, valid for hours, days, months.

### ValidFromDate

- **Field API Name:** `ssot__ValidFromDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the valid from date.

### ValidToDate

- **Field API Name:** `ssot__ValidToDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the valid to date.

### VersionName

- **Field API Name:** `ssot__VersionName__c`
- **Data Type:** TEXT
- **Description:** The version name associated with the product model.

### VersionNumber

- **Field API Name:** `ssot__VersionNumber__c`
- **Data Type:** TEXT
- **Description:** The version of the product. For example, 1.3.5.

### WeightNumber

- **Field API Name:** `ssot__WeightNumber__c`
- **Data Type:** DOUBLE
- **Description:** The weight number for this record.

### WeightUOMId

- **Field API Name:** `ssot__WeightUOMId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Width

- **Field API Name:** `ssot__Width__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the width. Do not include currency symbols or commas.
