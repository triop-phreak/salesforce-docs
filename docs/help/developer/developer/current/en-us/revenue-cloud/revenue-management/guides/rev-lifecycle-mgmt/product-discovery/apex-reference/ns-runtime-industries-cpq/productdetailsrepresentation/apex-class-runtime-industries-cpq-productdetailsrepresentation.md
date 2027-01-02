---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c2421e6a5cc6808a80c6f7c0166ce552984999641d74665bbd5366cf4f25f1b3
title: ProductDetailsRepresentation Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-discovery/apex-reference/ns-runtime-industries-cpq/productdetailsrepresentation/apex-class-runtime-industries-cpq-productdetailsrepresentation.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-class-runtime-industries-cpq-productdetailsrepresentation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8fe24f8f94a6419c5ae8a9db213b7cd6bf5f5536cb5cbc79a11c3cdd409f0af8
products:
  - Revenue Cloud
---

# ProductDetailsRepresentation Class

Get the details of a product definition.

## Namespace

[runtime_industries_cpq](https://developer.salesforce.com/docs/revenue/revenue-management/apex-namespace-runtime-industries-cpq.md)

-   **[ProductDetailsRepresentation Constructor](#productdetailsrepresentation-constructor)**  


    Learn more about the constructor that's available with the ProductDetailsRepresentation class.

-   **[ProductDetailsRepresentation Properties](#productdetailsrepresentation-properties)**  


    Learn more about the properties available with the ProductDetailsRepresentation class.


## ProductDetailsRepresentation Constructor

Learn more about the constructor that's available with the ProductDetailsRepresentation class.

The `ProductDetailsRepresentation` class includes this constructor.

-   **[ProductDetailsRepresentation()](#productdetailsrepresentation)**  


    Constructor to get the product details for a product definition.


### `ProductDetailsRepresentation()`

Constructor to get the product details for a product definition.

#### Signature

`public ProductDetailsRepresentation()`



## ProductDetailsRepresentation Properties

Learn more about the properties available with the ProductDetailsRepresentation class.

The `ProductDetailsRepresentation` includes these properties.

-   **[additionalFields](#additionalfields)**  


    Get the key-value pair of additional standard or custom fields with their values.

-   **[attributeCategories](#attributecategories)**  


    Get the list of categorized attributes related to the product.

-   **[attributes](#attributes)**  


    Get the list of uncategorized attributes related to the product.

-   **[availabilityDate](#availabilitydate)**  


    Get the date when the part is used in the product or is made available for sale.

-   **[catalogs](#catalogs)**  


    Get the list of the associated catalogs returned with the Product List API (POST) response. The Product By ID API (GET) returns an empty catalog list in the response. Returns the name and id values only.

-   **[childProducts](#childproducts)**  


    Get the hierarchy of the child products.

-   **[childVariationIds](#childvariationids)**  


    Get the list of IDs of the child variations of the product.

-   **[configureDuringSale](#configureduringsale)**  


    Determines whether to allow or prevent configuration when a bundle is sold.

-   **[description](#description)**  


    Get the description of the product.

-   **[discontinuedDate](#discontinueddate)**  


    Get the date from when the part can’t be used in the product or sold.

-   **[displayUrl](#displayurl)**  


    Get the display image URL of the product.

-   **[endOfLifeDate](#endoflifedate)**  


    Get the date after which a product isn’t supported, ordered, or maintained.

-   **[id](#id)**  


    Get the ID of the product.

-   **[isActive](#isactive)**  


    Indicates whether the product is active (true) or not (false).

-   **[isAssetizable](#isassetizable)**  


    Indicates whether the product instance remains a customer asset after it's purchased (true) or not (false).

-   **[isComponentRequired](#iscomponentrequired)**  


    Indicates whether the product component is required (true) or not (false).

-   **[isDefaultComponent](#isdefaultcomponent)**  


    Indicates whether the product component is the default component (true) or not (false).

-   **[isQuantityEditable](#isquantityeditable)**  


    Indicates whether the product quantity is editable (true) or not (false).

-   **[isSoldOnlyWithOtherProds](#issoldonlywithotherprods)**  


    Indicates whether the product can't be sold separately (true) or not (false).

-   **[name](#name)**  


    Get the name of the product.

-   **[nodeType](#nodetype)**  


    Get the type of the node, such as a product or bundled product.

-   **[prices](#prices)**  


    Get the price details associated with the products.

-   **[productClass](#productclass)**  


    Get the class of the product.

-   **[productClassification](#productclassification)**  


    Get the details of the product classification that the product is based on.

-   **[productCode](#productcode)**  


    Get the universal product code that's used to track the part that’s used in the product.

-   **[productComponentGroups](#productcomponentgroups)**  


    Get the logical grouping of the component products in a bundle and the group cardinality for ordering the product components.

-   **[productInformation](#productinformation)**  


    Get the details of a product.

-   **[productPricingInformation](#productpricinginformation)**  


    Get the pricing details of a product.

-   **[productQuantity](#productquantity)**  


    Get the quantity of a product.

-   **[productRelatedComponent](#productrelatedcomponent)**  


    Get the details of the related components of a product.

-   **[productSellingModelOptions](#productsellingmodeloptions)**  


    Get the details of the product selling model options.

-   **[productSpecificationType](#productspecificationtype)**  


    Get the details of the product specification type.

-   **[productType](#producttype)**  


    Get the product type.

-   **[productUnitOfMeasures](#productunitofmeasures)**  


    Get the list of units of measure for the product.

-   **[qualificationContext](#qualificationcontext)**  


    Get the context details of a user, which are used for qualification rules.

-   **[status](#status)**  


    Get or set the status of the product, such as Active or Inactive.

-   **[unitOfMeasure](#unitofmeasure)**  


    Get details about the unit of measure for a specific set of records.

-   **[variationAttributeSet](#variationattributeset)**  


    Get the variation attribute set of the product.


### `additionalFields`

Get the key-value pair of additional standard or custom fields with their values.

#### Signature

`public List<runtime_industries_cpq.AdditionalFieldsWrapper> additionalFields {get; set;}`



#### Property Value

Type: List\<runtime_industries_cpq.AdditionalFieldsWrapper>

### `attributeCategories`

Get the list of categorized attributes related to the product.

#### Signature

`public List<runtime_industries_cpq.AttributeCategoryOutputRepresentation> attributeCategories {get; set;}`



#### Property Value

Type: List\<[runtime_industries_cpq.AttributeCategoryOutputRepresentation](https://developer.salesforce.com/docs/revenue/revenue-management/attributecategoryoutputrepresentation/apex-class-runtime-industries-cpq-attributecategoryoutputrepresentation.md#attributecategoryoutputrepresentation-class)>

### `attributes`

Get the list of uncategorized attributes related to the product.

#### Signature

`public List<runtime_industries_cpq.ProductAttributeOutputRepresentation> attributes {get; set;}`



#### Property Value

Type: List\<[runtime_industries_cpq.ProductAttributeOutputRepresentation](https://developer.salesforce.com/docs/revenue/revenue-management/productattributeoutputrepresentation/apex-class-runtime-industries-cpq-productattributeoutputrepresentation.md#productattributeoutputrepresentation-class)>

### `availabilityDate`

Get the date when the part is used in the product or is made available for sale.

#### Signature

`public Datetime availabilityDate {get; set;}`



#### Property Value

Type: Datetime

### `catalogs`

Get the list of the associated catalogs returned with the Product List API (POST) response. The Product By ID API (GET) returns an empty catalog list in the response. Returns the name and id values only.

#### Signature

`public List<runtime_industries_cpq.CatalogOutputRepresentation> catalogs {get; set;}`



#### Property Value

Type: List\<[runtime_industries_cpq.CatalogOutputRepresentation](https://developer.salesforce.com/docs/revenue/revenue-management/catalogoutputrepresentation/apex-class-runtime-industries-cpq-catalogoutputrepresentation.md#catalogoutputrepresentation-class)>

### `childProducts`

Get the hierarchy of the child products.

#### Signature

`public List<runtime_industries_cpq.ProductDetailsRepresentation> childProducts {get; set;}`



#### Property Value

Type: List\<[runtime_industries_cpq.ProductDetailsRepresentation](#productdetailsrepresentation-class)>

### `childVariationIds`

Get the list of IDs of the child variations of the product.

#### Signature

`public List<String> childVariationIds {get; set;}`



#### Property Value

Type: List\<String>

### `configureDuringSale`

Determines whether to allow or prevent configuration when a bundle is sold.

#### Signature

`public String configureDuringSale {get; set;}`



#### Property Value

Type: String

### `description`

Get the description of the product.

If data translation is set up and specified in the org, the translated description is available.

#### Signature

`public String description {get; set;}`



#### Property Value

Type: String

### `discontinuedDate`

Get the date from when the part can’t be used in the product or sold.

#### Signature

`public Datetime discontinuedDate {get; set;}`



#### Property Value

Type: Datetime

### `displayUrl`

Get the display image URL of the product.

#### Signature

`public String displayUrl {get; set;}`



#### Property Value

Type: String

### `endOfLifeDate`

Get the date after which a product isn’t supported, ordered, or maintained.

#### Signature

`public Datetime endOfLifeDate {get; set;}`



#### Property Value

Type: Datetime

### `id`

Get the ID of the product.

#### Signature

`public String id {get; set;}`



#### Property Value

Type: String

### `isActive`

Indicates whether the product is active (true) or not (false).

#### Signature

`public Boolean isActive {get; set;}`



#### Property Value

Type: Boolean

### `isAssetizable`

Indicates whether the product instance remains a customer asset after it's purchased (true) or not (false).

#### Signature

`public Boolean isAssetizable {get; set;}`



#### Property Value

Type: Boolean

### `isComponentRequired`

Indicates whether the product component is required (true) or not (false).

#### Signature

`public Boolean isComponentRequired {get; set;}`



#### Property Value

Type: Boolean

### `isDefaultComponent`

Indicates whether the product component is the default component (true) or not (false).

#### Signature

`public Boolean isDefaultComponent {get; set;}`



#### Property Value

Type: Boolean

### `isQuantityEditable`

Indicates whether the product quantity is editable (true) or not (false).

#### Signature

`public Boolean isQuantityEditable {get; set;}`



#### Property Value

Type: Boolean

### `isSoldOnlyWithOtherProds`

Indicates whether the product can't be sold separately (true) or not (false).

#### Signature

`public Boolean isSoldOnlyWithOtherProds {get; set;}`



#### Property Value

Type: Boolean

### `name`

Get the name of the product.

If data translation is set up and specified in the org, the translated name is available.

#### Signature

`public String name {get; set;}`



#### Property Value

Type: String

### `nodeType`

Get the type of the node, such as a product or bundled product.

#### Signature

`public String nodeType {get; set;}`



#### Property Value

Type: String

### `prices`

Get the price details associated with the products.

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

Get the details of the product classification that the product is based on.

#### Signature

`public runtime_industries_cpq.ProductClassificationOutputRepresentation productClassification {get; set;}`



#### Property Value

Type: [runtime_industries_cpq.ProductClassificationOutputRepresentation](https://developer.salesforce.com/docs/revenue/revenue-management/productclassificationoutputrepresentation/apex-class-runtime-industries-cpq-productclassificationoutputrepresentation.md#productclassificationoutputrepresentation-class)

### `productCode`

Get the universal product code that's used to track the part that’s used in the product.

#### Signature

`public String productCode {get; set;}`



#### Property Value

Type: String

### `productComponentGroups`

Get the logical grouping of the component products in a bundle and the group cardinality for ordering the product components.

#### Signature

`public List<runtime_industries_cpq.ProductComponentGroupOutputRepresentation> productComponentGroups {get; set;}`



#### Property Value

Type: List\<[runtime_industries_cpq.ProductComponentGroupOutputRepresentation](https://developer.salesforce.com/docs/revenue/revenue-management/productcomponentgroupoutputrepresentation/apex-class-runtime-industries-cpq-productcomponentgroupoutputrepresentation.md#productcomponentgroupoutputrepresentation-class)>

### `productInformation`

Get the details of a product.

#### Signature

`public String productInformation {get; set;}`



#### Property Value

Type: String

### `productPricingInformation`

Get the pricing details of a product.

#### Signature

`public String productPricingInformation {get; set;}`



#### Property Value

Type: String

### `productQuantity`

Get the quantity of a product.

#### Signature

`public runtime_industries_cpq.ProductQuantityOutputRepresentation productQuantity {get; set;}`



#### Property Value

Type: [runtime_industries_cpq.ProductQuantityOutputRepresentation](https://developer.salesforce.com/docs/revenue/revenue-management/productquantityoutputrepresentation/apex-class-runtime-industries-cpq-productquantityoutputrepresentation.md#productquantityoutputrepresentation-class)

### `productRelatedComponent`

Get the details of the related components of a product.

#### Signature

`public ConnectApi.CPQProductRelatedComponentOutputRepresentation productRelatedComponent {get; set;}`



#### Property Value

Type: ConnectApi.CPQProductRelatedComponentOutputRepresentation

### `productSellingModelOptions`

Get the details of the product selling model options.

#### Signature

`public List<runtime_industries_cpq.ProductSellingModelOptionOutputRepresentation> productSellingModelOptions {get; set;}`



#### Property Value

Type: List\<[runtime_industries_cpq.ProductSellingModelOptionOutputRepresentation](https://developer.salesforce.com/docs/revenue/revenue-management/productsellingmodeloptionoutputrepresentation/apex-class-ricpq-productsellingmodeloptionor.md#productsellingmodeloptionoutputrepresentation-class)>

### `productSpecificationType`

Get the details of the product specification type.

#### Signature

`public runtime_industries_cpq.ProductSpecificationTypeOutputRepresentation productSpecificationType {get; set;}`



#### Property Value

Type: [runtime_industries_cpq.ProductSpecificationTypeOutputRepresentation](https://developer.salesforce.com/docs/revenue/revenue-management/productspecificationtypeoutputrepresentation/apex-class-ricpq-productspecificationtypeor.md#productspecificationtypeoutputrepresentation-class)

### `productType`

Get the product type.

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

Get the context details of a user, which are used for qualification rules.

#### Signature

`public runtime_industries_cpq.QualificationContextOutputRepresentation qualificationContext {get; set;}`



#### Property Value

Type: [runtime_industries_cpq.QualificationContextOutputRepresentation](https://developer.salesforce.com/docs/revenue/revenue-management/qualificationcontextoutputrepresentation/apex-class-runtime-industries-cpq-qualificationcontextoutputrepresentation.md#qualificationcontextoutputrepresentation-class)

### `status`

Get or set the status of the product, such as Active or Inactive.

#### Signature

`public String status {get; set;}`



#### Property Value

Type: String

### `unitOfMeasure`

Get details about the unit of measure for a specific set of records.

#### Signature

`public ConnectApi.UnitOfMeasureOutputRepresentation unitOfMeasure {get; set;}`



#### Property Value

Type: ConnectApi.UnitOfMeasureOutputRepresentation

### `variationAttributeSet`

Get the variation attribute set of the product.

#### Signature

`public runtime_industries_cpq.ProductVariantAttributeSetOutputRepresentation variationAttributeSet {get; set;}`



#### Property Value

Type: [runtime_industries_cpq.ProductVariantAttributeSetOutputRepresentation](https://developer.salesforce.com/docs/revenue/revenue-management/productvariantattributesetoutputrepresentation/apex-class-runtime-industries-cpq-productvariantattributesetoutputrepresentat.md#productvariantattributesetoutputrepresentation-class)

