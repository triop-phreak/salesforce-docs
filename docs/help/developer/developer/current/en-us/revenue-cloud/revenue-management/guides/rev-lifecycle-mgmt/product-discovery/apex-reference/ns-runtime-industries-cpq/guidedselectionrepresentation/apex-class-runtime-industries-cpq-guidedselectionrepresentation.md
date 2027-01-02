---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 976e6c5cbc8a899b3cc7084a451c3857ad80112ff237340992028c502fecfaa6
title: GuidedSelectionRepresentation Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-discovery/apex-reference/ns-runtime-industries-cpq/guidedselectionrepresentation/apex-class-runtime-industries-cpq-guidedselectionrepresentation.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-class-runtime-industries-cpq-guidedselectionrepresentation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f845b38ac0d2f7b726d4e277bcb0fad0b1c2e9f33bc6cd3d6417717d5bca8b1e
products:
  - Revenue Cloud
---

# GuidedSelectionRepresentation Class

Contains properties to represent a product in a guided selection flow. This class is used in Product Discovery to provide structured product information during guided product selection processes.

## Namespace

[runtime_industries_cpq](https://developer.salesforce.com/docs/revenue/revenue-management/apex-namespace-runtime-industries-cpq.md)

-   **[GuidedSelectionRepresentation Properties](#guidedselectionrepresentation-properties)**  


    Contains properties to include details of a product in a guided selection flow.


## GuidedSelectionRepresentation Properties

Contains properties to include details of a product in a guided selection flow.

The `GuidedSelectionRepresentation` class includes these properties.

-   **[additionalFields](#additionalfields)**  


    Get the list of additionalfield.

-   **[attributeCategories](#attributecategories)**  


    Get the list of attributecategorie.

-   **[availabilityDate](#availabilitydate)**  


    Get the availability date.

-   **[catalogs](#catalogs)**  


    Get the list of catalog.

-   **[categories](#categories)**  


    Get the list of categorie.

-   **[childProducts](#childproducts)**  


    Get the list of childproduct.

-   **[childVariationIds](#childvariationids)**  


    Get the list of IDs of the child variations of the product.

-   **[configureDuringSale](#configureduringsale)**  


    Get the configureduringsale value.

-   **[description](#description)**  


    Get the description of the guidedselection.

-   **[discontinuedDate](#discontinueddate)**  


    Get the discontinued date.

-   **[displayUrl](#displayurl)**  


    Get the displayurl value.

-   **[endOfLifeDate](#endoflifedate)**  


    Get the endoflife date.

-   **[id](#id)**  


    Get the ID of the guidedselection.

-   **[isActive](#isactive)**  


    Indicates whether the item is active.

-   **[isAssetizable](#isassetizable)**  


    Indicates whether assetizable is true or false.

-   **[isComponentRequired](#iscomponentrequired)**  


    Indicates whether componentrequired is true or false.

-   **[isDefaultComponent](#isdefaultcomponent)**  


    Indicates whether defaultcomponent is true or false.

-   **[isQuantityEditable](#isquantityeditable)**  


    Indicates whether quantityeditable is true or false.

-   **[isSoldOnlyWithOtherProds](#issoldonlywithotherprods)**  


    Indicates whether soldonlywithotherprods is true or false.

-   **[name](#name)**  


    Get the name of the guidedselection.

-   **[nodeType](#nodetype)**  


    Get the nodetype value.

-   **[prices](#prices)**  


    Get the list of price.

-   **[productClass](#productclass)**  


    Get the class of the product.

-   **[productClassification](#productclassification)**  


    Get the productclassification value.

-   **[productCode](#productcode)**  


    Get the productcode value.

-   **[productComponentGroups](#productcomponentgroups)**  


    Get the list of productcomponentgroup.

-   **[productInformation](#productinformation)**  


    Get the productinformation value.

-   **[productPricingInformation](#productpricinginformation)**  


    Get the productpricinginformation value.

-   **[productQuantity](#productquantity)**  


    Get the productquantity value.

-   **[productRelatedComponent](#productrelatedcomponent)**  


    Get the productrelatedcomponent value.

-   **[productSellingModelOptions](#productsellingmodeloptions)**  


    Get the list of productsellingmodeloption.

-   **[productSpecificationType](#productspecificationtype)**  


    Get the productspecificationtype value.

-   **[productType](#producttype)**  


    Get the producttype value.

-   **[productUnitOfMeasures](#productunitofmeasures)**  


    Get the list of units of measure for the product.

-   **[qualificationContext](#qualificationcontext)**  


    Get the qualificationcontext value.

-   **[status](#status)**  


    Get the status of the guidedselection.

-   **[unitOfMeasure](#unitofmeasure)**  


    Get the unitofmeasure value.

-   **[variationAttributeSet](#variationattributeset)**  


    Get the variation attribute set of the product.

-   **[variationsCount](#variationscount)**  


    Get the number of variations of the product.


### `additionalFields`

Get the list of additionalfield.

#### Signature

`public List<runtime_industries_cpq.AdditionalFieldsWrapper> additionalFields {get; set;}`



#### Property Value

Type: List\<runtime_industries_cpq.AdditionalFieldsWrapper>

### `attributeCategories`

Get the list of attributecategorie.

#### Signature

`public List<runtime_industries_cpq.AttributeCategoryOutputRepresentation> attributeCategories {get; set;}`



#### Property Value

Type: List\<[runtime_industries_cpq.AttributeCategoryOutputRepresentation](https://developer.salesforce.com/docs/revenue/revenue-management/attributecategoryoutputrepresentation/apex-class-runtime-industries-cpq-attributecategoryoutputrepresentation.md#attributecategoryoutputrepresentation-class)>

### `availabilityDate`

Get the availability date.

#### Signature

`public Datetime availabilityDate {get; set;}`



#### Property Value

Type: Datetime

### `catalogs`

Get the list of catalog.

#### Signature

`public List<runtime_industries_cpq.CatalogOutputRepresentation> catalogs {get; set;}`



#### Property Value

Type: List\<[runtime_industries_cpq.CatalogOutputRepresentation](https://developer.salesforce.com/docs/revenue/revenue-management/catalogoutputrepresentation/apex-class-runtime-industries-cpq-catalogoutputrepresentation.md#catalogoutputrepresentation-class)>

### `categories`

Get the list of categorie.

#### Signature

`public List<runtime_industries_cpq.CategoryOutputRepresentation> categories {get; set;}`



#### Property Value

Type: List\<[runtime_industries_cpq.CategoryOutputRepresentation](https://developer.salesforce.com/docs/revenue/revenue-management/categoryoutputrepresentation/apex-class-runtime-industries-cpq-categoryoutputrepresentation.md#categoryoutputrepresentation-class)>

### `childProducts`

Get the list of childproduct.

#### Signature

`public List<runtime_industries_cpq.ProductListRepresentation> childProducts {get; set;}`



#### Property Value

Type: List\<[runtime_industries_cpq.ProductListRepresentation](https://developer.salesforce.com/docs/revenue/revenue-management/productlistrepresentation/apex-class-runtime-industries-cpq-productlistrepresentation.md#productlistrepresentation-class)>

### `childVariationIds`

Get the list of IDs of the child variations of the product.

#### Signature

`public List<String> childVariationIds {get; set;}`



#### Property Value

Type: List\<String>

### `configureDuringSale`

Get the configureduringsale value.

#### Signature

`public String configureDuringSale {get; set;}`



#### Property Value

Type: String

### `description`

Get the description of the guidedselection.

#### Signature

`public String description {get; set;}`



#### Property Value

Type: String

### `discontinuedDate`

Get the discontinued date.

#### Signature

`public Datetime discontinuedDate {get; set;}`



#### Property Value

Type: Datetime

### `displayUrl`

Get the displayurl value.

#### Signature

`public String displayUrl {get; set;}`



#### Property Value

Type: String

### `endOfLifeDate`

Get the endoflife date.

#### Signature

`public Datetime endOfLifeDate {get; set;}`



#### Property Value

Type: Datetime

### `id`

Get the ID of the guidedselection.

#### Signature

`public String id {get; set;}`



#### Property Value

Type: String

### `isActive`

Indicates whether the item is active.

#### Signature

`public Boolean isActive {get; set;}`



#### Property Value

Type: Boolean

### `isAssetizable`

Indicates whether assetizable is true or false.

#### Signature

`public Boolean isAssetizable {get; set;}`



#### Property Value

Type: Boolean

### `isComponentRequired`

Indicates whether componentrequired is true or false.

#### Signature

`public Boolean isComponentRequired {get; set;}`



#### Property Value

Type: Boolean

### `isDefaultComponent`

Indicates whether defaultcomponent is true or false.

#### Signature

`public Boolean isDefaultComponent {get; set;}`



#### Property Value

Type: Boolean

### `isQuantityEditable`

Indicates whether quantityeditable is true or false.

#### Signature

`public Boolean isQuantityEditable {get; set;}`



#### Property Value

Type: Boolean

### `isSoldOnlyWithOtherProds`

Indicates whether soldonlywithotherprods is true or false.

#### Signature

`public Boolean isSoldOnlyWithOtherProds {get; set;}`



#### Property Value

Type: Boolean

### `name`

Get the name of the guidedselection.

#### Signature

`public String name {get; set;}`



#### Property Value

Type: String

### `nodeType`

Get the nodetype value.

#### Signature

`public String nodeType {get; set;}`



#### Property Value

Type: String

### `prices`

Get the list of price.

#### Signature

`public List<runtime_industries_cpq.ProductPricesOutputRepresentation> prices {get; set;}`



#### Property Value

Type: List\<[runtime_industries_cpq.ProductPricesOutputRepresentation](https://developer.salesforce.com/docs/revenue/revenue-management/productpricesoutputrepresentation/apex-class-runtime-industries-cpq-productpricesoutputrepresentation.md#productpricesoutputrepresentation-class)>

### `productClass`

Get the class of the product.

#### Signature

`public String productClass {get; set;}`



#### Property Value

Type: String

### `productClassification`

Get the productclassification value.

#### Signature

`public runtime_industries_cpq.ProductClassificationOutputRepresentation productClassification {get; set;}`



#### Property Value

Type: [runtime_industries_cpq.ProductClassificationOutputRepresentation](https://developer.salesforce.com/docs/revenue/revenue-management/productclassificationoutputrepresentation/apex-class-runtime-industries-cpq-productclassificationoutputrepresentation.md#productclassificationoutputrepresentation-class)

### `productCode`

Get the productcode value.

#### Signature

`public String productCode {get; set;}`



#### Property Value

Type: String

### `productComponentGroups`

Get the list of productcomponentgroup.

#### Signature

`public List<runtime_industries_cpq.ProductComponentGroupOutputRepresentation> productComponentGroups {get; set;}`



#### Property Value

Type: List\<[runtime_industries_cpq.ProductComponentGroupOutputRepresentation](https://developer.salesforce.com/docs/revenue/revenue-management/productcomponentgroupoutputrepresentation/apex-class-runtime-industries-cpq-productcomponentgroupoutputrepresentation.md#productcomponentgroupoutputrepresentation-class)>

### `productInformation`

Get the productinformation value.

#### Signature

`public String productInformation {get; set;}`



#### Property Value

Type: String

### `productPricingInformation`

Get the productpricinginformation value.

#### Signature

`public String productPricingInformation {get; set;}`



#### Property Value

Type: String

### `productQuantity`

Get the productquantity value.

#### Signature

`public runtime_industries_cpq.ProductQuantityOutputRepresentation productQuantity {get; set;}`



#### Property Value

Type: [runtime_industries_cpq.ProductQuantityOutputRepresentation](https://developer.salesforce.com/docs/revenue/revenue-management/productquantityoutputrepresentation/apex-class-runtime-industries-cpq-productquantityoutputrepresentation.md#productquantityoutputrepresentation-class)

### `productRelatedComponent`

Get the productrelatedcomponent value.

#### Signature

`public ConnectApi.CPQProductRelatedComponentOutputRepresentation productRelatedComponent {get; set;}`



#### Property Value

Type: ConnectApi.CPQProductRelatedComponentOutputRepresentation

### `productSellingModelOptions`

Get the list of productsellingmodeloption.

#### Signature

`public List<runtime_industries_cpq.ProductSellingModelOptionOutputRepresentation> productSellingModelOptions {get; set;}`



#### Property Value

Type: List\<[runtime_industries_cpq.ProductSellingModelOptionOutputRepresentation](https://developer.salesforce.com/docs/revenue/revenue-management/productsellingmodeloptionoutputrepresentation/apex-class-ricpq-productsellingmodeloptionor.md#productsellingmodeloptionoutputrepresentation-class)>

### `productSpecificationType`

Get the productspecificationtype value.

#### Signature

`public runtime_industries_cpq.ProductSpecificationTypeOutputRepresentation productSpecificationType {get; set;}`



#### Property Value

Type: [runtime_industries_cpq.ProductSpecificationTypeOutputRepresentation](https://developer.salesforce.com/docs/revenue/revenue-management/productspecificationtypeoutputrepresentation/apex-class-ricpq-productspecificationtypeor.md#productspecificationtypeoutputrepresentation-class)

### `productType`

Get the producttype value.

#### Signature

`public String productType {get; set;}`



#### Property Value

Type: String

### `productUnitOfMeasures`

Get the list of units of measure for the product.

#### Signature

`public List<runtime_industries_cpq.ProductUnitOfMeasureOutputRepresentation> productUnitOfMeasures {get; set;}`



#### Property Value

Type: List\<[runtime_industries_cpq.ProductUnitOfMeasureOutputRepresentation](https://developer.salesforce.com/docs/revenue/revenue-management/productunitofmeasureoutputrepresentation/apex-class-runtime-industries-cpq-productunitofmeasureoutputrepresentation.md#productunitofmeasureoutputrepresentation-class)>

### `qualificationContext`

Get the qualificationcontext value.

#### Signature

`public runtime_industries_cpq.QualificationContextOutputRepresentation qualificationContext {get; set;}`



#### Property Value

Type: [runtime_industries_cpq.QualificationContextOutputRepresentation](https://developer.salesforce.com/docs/revenue/revenue-management/qualificationcontextoutputrepresentation/apex-class-runtime-industries-cpq-qualificationcontextoutputrepresentation.md#qualificationcontextoutputrepresentation-class)

### `status`

Get the status of the guidedselection.

#### Signature

`public String status {get; set;}`



#### Property Value

Type: String

### `unitOfMeasure`

Get the unitofmeasure value.

#### Signature

`public runtime_industries_cpq.UnitOfMeasureOutputRepresentation unitOfMeasure {get; set;}`



#### Property Value

Type: [runtime_industries_cpq.UnitOfMeasureOutputRepresentation](https://developer.salesforce.com/docs/revenue/revenue-management/unitofmeasureoutputrepresentation/apex-class-runtime-industries-cpq-unitofmeasureoutputrepresentation.md#unitofmeasureoutputrepresentation-class)

### `variationAttributeSet`

Get the variation attribute set of the product.

#### Signature

`public runtime_industries_cpq.ProductVariantAttributeSetOutputRepresentation variationAttributeSet {get; set;}`



#### Property Value

Type: [runtime_industries_cpq.ProductVariantAttributeSetOutputRepresentation](https://developer.salesforce.com/docs/revenue/revenue-management/productvariantattributesetoutputrepresentation/apex-class-runtime-industries-cpq-productvariantattributesetoutputrepresentat.md#productvariantattributesetoutputrepresentation-class)

### `variationsCount`

Get the number of variations of the product.

#### Signature

`public Integer variationsCount {get; set;}`



#### Property Value

Type: Integer

