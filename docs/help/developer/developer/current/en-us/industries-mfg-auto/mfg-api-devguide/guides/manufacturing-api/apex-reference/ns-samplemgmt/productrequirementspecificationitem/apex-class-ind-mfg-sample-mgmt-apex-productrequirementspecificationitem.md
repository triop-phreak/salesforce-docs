---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9f801c1cc9b3ae3669fa59ebb28a1d1837ffc2cf2d5437a58073f41514f3073f
title: ProductRequirementSpecificationItem Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/apex-reference/ns-samplemgmt/productrequirementspecificationitem/apex-class-ind-mfg-sample-mgmt-apex-productrequirementspecificationitem.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/apex-class-ind-mfg-sample-mgmt-apex-productrequirementspecificationitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 66c84e6acda805b2dd3def9892638edc881760da7fff46532a8a871c212b836e
products:
  - Manufacturing
---

# ProductRequirementSpecificationItem Class

A list of items for this specification version.

## Namespace

[ind_mfg_sample_mgmt_apex](https://developer.salesforce.com/docs/industries/mfg-api-devguide/apex-namespace-ind-mfg-sample-mgmt-apex.md)

-   **[ProductRequirementSpecificationItem Properties](#productrequirementspecificationitem-properties)**  


    Learn more about the properties available with the ProductRequirementSpecificationItem class.


## ProductRequirementSpecificationItem Properties

Learn more about the properties available with the ProductRequirementSpecificationItem class.

The following are properties for `ProductRequirementSpecificationItem`.

-   **[acceptanceCriteria](#acceptancecriteria)**  


    The measurable conditions for requirement fulfillment.

-   **[additionalInfo](#additionalinfo)**  


    Additional notes or instructions for this item.

-   **[category](#category)**  


    The type of requirement, such as Functional or Performance.

-   **[createdById](#createdbyid)**  


    The ID of the user who created the item.

-   **[createdDate](#createddate)**  


    The creation date and time of the item.

-   **[customAttributes](#customattributes)**  


    A JSON string containing custom fields and their values.

-   **[id](#id)**  


    The ID of the specification item.

-   **[lastModifiedById](#lastmodifiedbyid)**  


    The ID of the user who last modified the item.

-   **[lastModifiedDate](#lastmodifieddate)**  


    The last modified date and time of the item.

-   **[name](#name)**  


    The name of the specification item.

-   **[ownerId](#ownerid)**  


    The ID of the user who owns the item.

-   **[productRqmtSpecVersionId](#productrqmtspecversionid)**  


    The ID of the parent specification version.

-   **[riskLevel](#risklevel)**  


    The criticality of this requirement.

-   **[statement](#statement)**  


    A detailed, testable statement of the requirement.

-   **[targetValue](#targetvalue)**  


    The specific, desired value for this requirement.

-   **[tolerance](#tolerance)**  


    The acceptable range of deviation from the target value.

-   **[unitOfMeasureId](#unitofmeasureid)**  


    The ID of the unit of measure for the target value and tolerance.

-   **[verificationMethod](#verificationmethod)**  


    The method used to validate this requirement.


### `acceptanceCriteria`

The measurable conditions for requirement fulfillment.

#### Signature

`public String acceptanceCriteria {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

### `additionalInfo`

Additional notes or instructions for this item.

#### Signature

`public String additionalInfo {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

### `category`

The type of requirement, such as Functional or Performance.

#### Signature

`public String category {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

### `createdById`

The ID of the user who created the item.

#### Signature

`public String createdById {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

### `createdDate`

The creation date and time of the item.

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

### `id`

The ID of the specification item.

#### Signature

`public String id {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

### `lastModifiedById`

The ID of the user who last modified the item.

#### Signature

`public String lastModifiedById {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

### `lastModifiedDate`

The last modified date and time of the item.

#### Signature

`public String lastModifiedDate {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

### `name`

The name of the specification item.

#### Signature

`public String name {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

### `ownerId`

The ID of the user who owns the item.

#### Signature

`public String ownerId {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

### `productRqmtSpecVersionId`

The ID of the parent specification version.

#### Signature

`public String productRqmtSpecVersionId {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

### `riskLevel`

The criticality of this requirement.

#### Signature

`public String riskLevel {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

### `statement`

A detailed, testable statement of the requirement.

#### Signature

`public String statement {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

### `targetValue`

The specific, desired value for this requirement.

#### Signature

`public String targetValue {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

### `tolerance`

The acceptable range of deviation from the target value.

#### Signature

`public String tolerance {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

### `unitOfMeasureId`

The ID of the unit of measure for the target value and tolerance.

#### Signature

`public String unitOfMeasureId {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

### `verificationMethod`

The method used to validate this requirement.

#### Signature

`public String verificationMethod {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

