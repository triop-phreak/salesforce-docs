---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 09a06fe060df0a6dab253e08de09547fe14c006a0ecd9ae25397e2e7bfe0086b
title: ProductRequirementSpecificationVersion Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/apex-reference/ns-samplemgmt/productrequirementspecificationversion/apex-class-ind-mfg-sample-mgmt-apex-productrequirementspecificationversion.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/apex-class-ind-mfg-sample-mgmt-apex-productrequirementspecificationversion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e27ffd2fd7686ded47961640302c5b5b78a1de81f5ffe6be768089088288c5a3
products:
  - Manufacturing
---

# ProductRequirementSpecificationVersion Class

A list of versions for this specification.

## Namespace

[ind_mfg_sample_mgmt_apex](https://developer.salesforce.com/docs/industries/mfg-api-devguide/apex-namespace-ind-mfg-sample-mgmt-apex.md)

-   **[ProductRequirementSpecificationVersion Properties](#productrequirementspecificationversion-properties)**  


    Learn more about the properties available with the ProductRequirementSpecificationVersion class.


## ProductRequirementSpecificationVersion Properties

Learn more about the properties available with the ProductRequirementSpecificationVersion class.

-   **[additionalInfo](#additionalinfo)**  


    Additional notes or instructions for this version.

-   **[assumptions](#assumptions)**  


    Conditions or beliefs assumed to be true for the design.

-   **[constraints](#constraints)**  


    Limitations, such as cost or time, that must be met.

-   **[contentDocumentId](#contentdocumentid)**  


    The ID of an attached document.

-   **[createdById](#createdbyid)**  


    The ID of the user who created the version.

-   **[createdDate](#createddate)**  


    The creation date and time of the version.

-   **[customAttributes](#customattributes)**  


    A JSON string containing custom fields and their values.

-   **[effectiveDate](#effectivedate)**  


    The date this specification version becomes valid.

-   **[expiryDate](#expirydate)**  


    The date this specification version becomes obsolete.

-   **[id](#id)**  


    The ID of the specification version.

-   **[intendedUse](#intendeduse)**  


    The business or functional goal of the product.

-   **[lastModifiedById](#lastmodifiedbyid)**  


    The ID of the user who last modified the version.

-   **[lastModifiedDate](#lastmodifieddate)**  


    The last modified date and time of the version.

-   **[name](#name)**  


    The name of the specification version.

-   **[ownerId](#ownerid)**  


    The ID of the user who owns the version.

-   **[productRequirementSpecificationItems](#productrequirementspecificationitems)**  


    A list of items for this specification version.

-   **[productRqmtSpecId](#productrqmtspecid)**  


    The ID of the parent specification.

-   **[purpose](#purpose)**  


    The business reason for the requirement.

-   **[refProductCategoryId](#refproductcategoryid)**  


    The ID of the category for the reference product.

-   **[refProductId](#refproductid)**  


    The ID of a reference or baseline product.

-   **[scope](#scope)**  


    The defined boundaries for the product or project.

-   **[verificationMethod](#verificationmethod)**  


    The method used to confirm the requirement is met.

-   **[version](#version)**  


    The version number.


### `additionalInfo`

Additional notes or instructions for this version.

#### Signature

`public String additionalInfo {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

### `assumptions`

Conditions or beliefs assumed to be true for the design.

#### Signature

`public String assumptions {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

### `constraints`

Limitations, such as cost or time, that must be met.

#### Signature

`public String constraints {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

### `contentDocumentId`

The ID of an attached document.

#### Signature

`public String contentDocumentId {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

### `createdById`

The ID of the user who created the version.

#### Signature

`public String createdById {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

### `createdDate`

The creation date and time of the version.

#### Signature

`public String createdDate {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

### `customAttributes`

A JSON string containing custom fields and their values.

#### Signature

`public String customAttributes {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

### `effectiveDate`

The date this specification version becomes valid.

#### Signature

`public String effectiveDate {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

### `expiryDate`

The date this specification version becomes obsolete.

#### Signature

`public String expiryDate {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

### `id`

The ID of the specification version.

#### Signature

`public String id {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

### `intendedUse`

The business or functional goal of the product.

#### Signature

`public String intendedUse {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

### `lastModifiedById`

The ID of the user who last modified the version.

#### Signature

`public String lastModifiedById {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

### `lastModifiedDate`

The last modified date and time of the version.

#### Signature

`public String lastModifiedDate {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

### `name`

The name of the specification version.

#### Signature

`public String name {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

### `ownerId`

The ID of the user who owns the version.

#### Signature

`public String ownerId {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

### `productRequirementSpecificationItems`

A list of items for this specification version.

#### Signature

`public List<ind_mfg_sample_mgmt_apex.ProductRequirementSpecificationItem> productRequirementSpecificationItems {get; set;}`



#### Property Value

Type: List [ind_mfg_sample_mgmt_apex.ProductRequirementSpecificationItem](https://developer.salesforce.com/docs/industries/mfg-api-devguide/productrequirementspecificationitem/apex-class-ind-mfg-sample-mgmt-apex-productrequirementspecificationitem.md#productrequirementspecificationitem-class)

### `productRqmtSpecId`

The ID of the parent specification.

#### Signature

`public String productRqmtSpecId {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

### `purpose`

The business reason for the requirement.

#### Signature

`public String purpose {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

### `refProductCategoryId`

The ID of the category for the reference product.

#### Signature

`public String refProductCategoryId {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

### `refProductId`

The ID of a reference or baseline product.

#### Signature

`public String refProductId {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

### `scope`

The defined boundaries for the product or project.

#### Signature

`public String scope {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

### `verificationMethod`

The method used to confirm the requirement is met.

#### Signature

`public String verificationMethod {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

### `version`

The version number.

#### Signature

`public Integer version {get; set;}`



#### Property Value

Type: [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_integer.htm#apex_methods_system_integer)

