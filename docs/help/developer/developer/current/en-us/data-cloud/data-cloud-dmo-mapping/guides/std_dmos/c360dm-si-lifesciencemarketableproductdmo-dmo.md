---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f652691cf3f0dfcdf0011e1484e2b775c23e668ebb3b6b83e7ac45d152dfacca
title: Life Science Marketable Product DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-lifesciencemarketableproductdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-lifesciencemarketableproductdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5c76d72c7780a06a1fef4e86f812abfe1bd7057f595c1ed60d4c04c0f5978973
products:
  - Data 360
---
# Life Science Marketable Product DMO

## Object Properties

**Object API Name:** `ssot__LifeScienceMarketableProduct__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ProductId** has a FOREIGNKEY relationship with the [Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productdmo-dmo.md) `Id` field.
- **ParentTherapeuticAreaId** has a FOREIGNKEY relationship with the [Life Science Marketable Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-lifesciencemarketableproductdmo-dmo.md) `Id` field.
- **ParentProductId** has a FOREIGNKEY relationship with the [Life Science Marketable Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-lifesciencemarketableproductdmo-dmo.md) `Id` field.
- **ParentIndicationId** has a FOREIGNKEY relationship with the [Life Science Marketable Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-lifesciencemarketableproductdmo-dmo.md) `Id` field.
- **ParentBrandProductId** has a FOREIGNKEY relationship with the [Life Science Marketable Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-lifesciencemarketableproductdmo-dmo.md) `Id` field.


## Fields

- [AllowedDistributionMethod](#alloweddistributionmethod)
- [BoxInnerQuantity](#boxinnerquantity)
- [BoxOuterQuantity](#boxouterquantity)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DefaultDistributionQuantity](#defaultdistributionquantity)
- [Description](#description)
- [EndDate](#enddate)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [IsAvailableForSamplingAllocation](#isavailableforsamplingallocation)
- [IsCompetitorProduct](#iscompetitorproduct)
- [IsMessageRequiredforProviderVisit](#ismessagerequiredforprovidervisit)
- [IsSampleLotNumbersRequired](#issamplelotnumbersrequired)
- [KQ_Id](#kq_id)
- [KQ_ParentBrandProductId](#kq_parentbrandproductid)
- [KQ_ParentIndicationId](#kq_parentindicationid)
- [KQ_ParentProductId](#kq_parentproductid)
- [KQ_ParentTherapeuticAreaId](#kq_parenttherapeuticareaid)
- [KQ_ProductId](#kq_productid)
- [LaunchDate](#launchdate)
- [ManufacturerName](#manufacturername)
- [MaxSampleOrderQuantity](#maxsampleorderquantity)
- [MinSampleOrderQuantity](#minsampleorderquantity)
- [Name](#name)
- [NationalDrugCode](#nationaldrugcode)
- [ParentBrandProductId](#parentbrandproductid)
- [ParentIndicationId](#parentindicationid)
- [ParentProductId](#parentproductid)
- [ParentTherapeuticAreaId](#parenttherapeuticareaid)
- [ProductId](#productid)
- [ProductionCostAmount](#productioncostamount)
- [ProductMetadataText](#productmetadatatext)
- [ProductShortCode](#productshortcode)
- [SignatureRequirementLevel](#signaturerequirementlevel)
- [SortOrderNumber](#sortordernumber)
- [StartDate](#startdate)
- [StateDistributorLicenseCategory](#statedistributorlicensecategory)
- [TherapeuticArea](#therapeuticarea)
- [TherapeuticClass](#therapeuticclass)
- [Type](#type)

### AllowedDistributionMethod

- **Field API Name:** `ssot__AllowedDistributionMethod__c`
- **Data Type:** TEXT
- **Description:** The way in which a product is distributed to a provider.

### BoxInnerQuantity

- **Field API Name:** `ssot__BoxInnerQuantity__c`
- **Data Type:** DOUBLE
- **Description:** Number of units of the product contained in each box. For example, # of blister packs in the box.

### BoxOuterQuantity

- **Field API Name:** `ssot__BoxOuterQuantity__c`
- **Data Type:** DOUBLE
- **Description:** Whether the product is available to be allocated for sampling to healthcare providers.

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

### DefaultDistributionQuantity

- **Field API Name:** `ssot__DefaultDistributionQuantity__c`
- **Data Type:** DOUBLE
- **Description:** The default quantity of the product that's  distributed.

### Description

- **Field API Name:** `ssot__Description__c`
- **Data Type:** TEXT
- **Description:** The description of the Product.

### EndDate

- **Field API Name:** `ssot__EndDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when the product expires.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this LifeScienceMarketableProduct record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsActive

- **Field API Name:** `ssot__IsActive__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the product is active.

### IsAvailableForSamplingAllocation

- **Field API Name:** `ssot__IsAvailableForSamplingAllocation__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates that at least one product guidance message is required during a visit when the product is being detailed to a healthcare provider.

### IsCompetitorProduct

- **Field API Name:** `ssot__IsCompetitorProduct__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the product is a competitor product.

### IsMessageRequiredforProviderVisit

- **Field API Name:** `ssot__IsMessageRequiredforProviderVisit__c`
- **Data Type:** BOOLEAN
- **Description:** Whether a lot/production batch number is required to be tracked for the product to support sample lot disbursement tracking.

### IsSampleLotNumbersRequired

- **Field API Name:** `ssot__IsSampleLotNumbersRequired__c`
- **Data Type:** BOOLEAN
- **Description:** The maximum quantity of a sample that can be ordered.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ParentBrandProductId

- **Field API Name:** `KQ_ParentBrandProductId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ParentBrandProductId

### KQ_ParentIndicationId

- **Field API Name:** `KQ_ParentIndicationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ParentIndicationId

### KQ_ParentProductId

- **Field API Name:** `KQ_ParentProductId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ParentProductId

### KQ_ParentTherapeuticAreaId

- **Field API Name:** `KQ_ParentTherapeuticAreaId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ParentTherapeuticAreaId

### KQ_ProductId

- **Field API Name:** `KQ_ProductId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProductId

### LaunchDate

- **Field API Name:** `ssot__LaunchDate__c`
- **Data Type:** DATEONLY
- **Description:** Number of units of the product contained in each item in the box. For example, # of pills in a blister pack.

### ManufacturerName

- **Field API Name:** `ssot__ManufacturerName__c`
- **Data Type:** TEXT
- **Description:** The company that manufactures the product.

### MaxSampleOrderQuantity

- **Field API Name:** `ssot__MaxSampleOrderQuantity__c`
- **Data Type:** DOUBLE
- **Description:** The minimum quantity of a sample that can be ordered.

### MinSampleOrderQuantity

- **Field API Name:** `ssot__MinSampleOrderQuantity__c`
- **Data Type:** DOUBLE
- **Description:** The National Drug Code of the Product. This is a unique identifier, defined at the national lever typically by a government authority.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the marketable product.

### NationalDrugCode

- **Field API Name:** `ssot__NationalDrugCode__c`
- **Data Type:** TEXT
- **Description:** Manufacturer's production cost to make the product.

### ParentBrandProductId

- **Field API Name:** `ssot__ParentBrandProductId__c`
- **Data Type:** TEXT
- **Description:** The product Id of parent product of type Brand in the product hierarchy.

### ParentIndicationId

- **Field API Name:** `ssot__ParentIndicationId__c`
- **Data Type:** TEXT
- **Description:** The Indication of the parent product of type Brand in the product hierarchy.  This field is used to link Brand-Indication to its parent indication.

### ParentProductId

- **Field API Name:** `ssot__ParentProductId__c`
- **Data Type:** TEXT
- **Description:** Reference to a parent product, if applicable.

### ParentTherapeuticAreaId

- **Field API Name:** `ssot__ParentTherapeuticAreaId__c`
- **Data Type:** TEXT
- **Description:** The Indication of the parent product of type Brand in the product hierarchy.  Field is used to link products to parent Therapeutic Area.

### ProductId

- **Field API Name:** `ssot__ProductId__c`
- **Data Type:** TEXT
- **Description:** Reference to a corresponding Product2 record. This is an optional field only used when the marketable product is also a tangible and/or sellable product.

### ProductionCostAmount

- **Field API Name:** `ssot__ProductionCostAmount__c`
- **Data Type:** DOUBLE
- **Description:** Determines the signature requirement level for the product when it is discussed during a visit with a healthcare provider.

### ProductMetadataText

- **Field API Name:** `ssot__ProductMetadataText__c`
- **Data Type:** TEXT
- **Description:** Stores additional information about products which are related to this product but may not be aligned to a terrtiory. This helps to identify on-label/off-label discussions.

### ProductShortCode

- **Field API Name:** `ssot__ProductShortCode__c`
- **Data Type:** TEXT
- **Description:** The Product code for the Product, which is typically a shortened version of the Product's name.

### SignatureRequirementLevel

- **Field API Name:** `ssot__SignatureRequirementLevel__c`
- **Data Type:** TEXT
- **Description:** Indicates the default priority/sort order of products, for example when displaying products in the visit.

### SortOrderNumber

- **Field API Name:** `ssot__SortOrderNumber__c`
- **Data Type:** DOUBLE
- **Description:** Indicates the SDL (State Distributor License) category of the product.

### StartDate

- **Field API Name:** `ssot__StartDate__c`
- **Data Type:** DATEONLY
- **Description:** The start date from which the product is valid.

### StateDistributorLicenseCategory

- **Field API Name:** `ssot__StateDistributorLicenseCategory__c`
- **Data Type:** TEXT
- **Description:** The therapeutic area the product is intended for, such as cardiology, dermatology,

### TherapeuticArea

- **Field API Name:** `ssot__TherapeuticArea__c`
- **Data Type:** TEXT
- **Description:** The therapeutic class the Product is intended for, such as narcotics or pain relief. This is controlled by the Therapeutic Area.

### TherapeuticClass

- **Field API Name:** `ssot__TherapeuticClass__c`
- **Data Type:** TEXT
- **Description:** The therapeutic class the Product is intended for, such as narcotics or pain relief. This is controlled by the Therapeutic Area.

### Type

- **Field API Name:** `ssot__Type__c`
- **Data Type:** TEXT
- **Description:** Type of the marketable product.
