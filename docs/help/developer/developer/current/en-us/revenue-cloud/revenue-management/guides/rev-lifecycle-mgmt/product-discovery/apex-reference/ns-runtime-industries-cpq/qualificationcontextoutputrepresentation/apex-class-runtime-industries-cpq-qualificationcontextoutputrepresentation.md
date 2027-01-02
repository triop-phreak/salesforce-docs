---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8fa0a3cac23c7f65fb874fba72b93df9e0e80ebb12466206d4418b781c2fc9aa
title: QualificationContextOutputRepresentation Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-discovery/apex-reference/ns-runtime-industries-cpq/qualificationcontextoutputrepresentation/apex-class-runtime-industries-cpq-qualificationcontextoutputrepresentation.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-class-runtime-industries-cpq-qualificationcontextoutputrepresentation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b25ed8cbcda28c6c0dc21b15605d5108150f951fedaa1a44ec41b6e75a6b3372
products:
  - Revenue Cloud
---

# QualificationContextOutputRepresentation Class

Represents the context information used for product qualification, including account, opportunity, and other relevant context data for determining product eligibility.

## Namespace

[runtime_industries_cpq](https://developer.salesforce.com/docs/revenue/revenue-management/apex-namespace-runtime-industries-cpq.md)

-   **[QualificationContextOutputRepresentation Properties](#qualificationcontextoutputrepresentation-properties)**  


    Learn more about the properties available with the QualificationContextOutputRepresentation class.


## QualificationContextOutputRepresentation Properties

Learn more about the properties available with the QualificationContextOutputRepresentation class.

The `QualificationContextOutputRepresentation` class includes these properties.

-   **[isQualified](#isqualified)**  


    Get or set whether the product is qualified based on the qualification rules.

-   **[reason](#reason)**  


    Get or set the reason for the qualification result, explaining why the product is qualified or not qualified.


### `isQualified`

Get or set whether the product is qualified based on the qualification rules.

#### Signature

`public Boolean isQualified {get; set;}`



#### Property Value

Type: Boolean

### `reason`

Get or set the reason for the qualification result, explaining why the product is qualified or not qualified.

#### Signature

`public String reason {get; set;}`



#### Property Value

Type: String

