---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e25d711ab229eb6e445322ec2f4831fcb66c178aee859dd293cf3ddba5077a26
title: QocQualificationOutputRepresentation Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-discovery/apex-reference/ns-runtime-industries-cpq/qocqualificationoutputrepresentation/apex-class-runtime-industries-cpq-qocqualificationoutputrepresentation.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-class-runtime-industries-cpq-qocqualificationoutputrepresentation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c00f2978f063820b879c589186d8751809f4199fbd2e79bdc13c4ff6d924e97f
products:
  - Revenue Cloud
---

# QocQualificationOutputRepresentation Class

Represents a quote, order, or contract qualification that determines whether a product can be sold based on specific business rules and conditions.

## Namespace

[runtime_industries_cpq](https://developer.salesforce.com/docs/revenue/revenue-management/apex-namespace-runtime-industries-cpq.md)

-   **[QocQualificationOutputRepresentation Constructors](#qocqualificationoutputrepresentation-constructors)**  

-   **[QocQualificationOutputRepresentation Properties](#qocqualificationoutputrepresentation-properties)**  


    Learn more about the properties available with the QocQualificationOutputRepresentation class.


## QocQualificationOutputRepresentation Constructors

The following are constructors for `QocQualificationOutputRepresentation`.

-   **[QocQualificationOutputRepresentation()](#qocqualificationoutputrepresentation)**  


    Constructs an empty QocQualificationOutputRepresentation instance.


### `QocQualificationOutputRepresentation()`

Constructs an empty QocQualificationOutputRepresentation instance.

#### Signature

`public QocQualificationOutputRepresentation()`



## QocQualificationOutputRepresentation Properties

Learn more about the properties available with the QocQualificationOutputRepresentation class.

The `QocQualificationOutputRepresentation` class includes these properties.

-   **[productId](#productid)**  


    Get or set the identifier of the product being qualified.

-   **[qualificationContext](#qualificationcontext)**  


    Get or set the qualification context that contains the qualification result and reason.


### `productId`

Get or set the identifier of the product being qualified.

#### Signature

`public String productId {get; set;}`



#### Property Value

Type: String

### `qualificationContext`

Get or set the qualification context that contains the qualification result and reason.

#### Signature

`public runtime_industries_cpq.QualificationContextOutputRepresentation qualificationContext {get; set;}`



#### Property Value

Type: runtime_industries_cpq.QualificationContextOutputRepresentation

