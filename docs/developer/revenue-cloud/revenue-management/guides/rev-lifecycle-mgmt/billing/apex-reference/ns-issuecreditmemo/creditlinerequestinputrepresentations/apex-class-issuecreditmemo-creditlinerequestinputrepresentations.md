---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 42a6a6bcf81f37e9f11a887c731a563edb06512c0160465815827fffe9851a3a
title: CreditLineRequestInputRepresentations Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/apex-reference/ns-issuecreditmemo/creditlinerequestinputrepresentations/apex-class-issuecreditmemo-creditlinerequestinputrepresentations.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-class-issuecreditmemo-creditlinerequestinputrepresentations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2be51f3c1ad36ae203f78ce71565131032f25ea5653a87f74ba6abb3dc00779f
products:
  - Revenue Cloud
---

# CreditLineRequestInputRepresentations Class

Represents a single line-level credit request. Specifies the invoice line to credit, the amount to apply, and an optional description.

## Namespace

[IssueCreditMemo](https://developer.salesforce.com/docs/revenue/revenue-management/apex-namespace-issuecreditmemo.md)

-   **[CreditLineRequestInputRepresentations Constructors](#creditlinerequestinputrepresentations-constructors)**  

-   **[CreditLineRequestInputRepresentations Properties](#creditlinerequestinputrepresentations-properties)**  


## CreditLineRequestInputRepresentations Constructors

The `CreditLineRequestInputRepresentations` class includes these constructors.

-   **[CreditLineRequestInputRepresentations(invoiceLineId, creditLineAmount, description)](#creditlinerequestinputrepresentationsinvoicelineid-creditlineamount-description)**  


    Creates a credit line request for the specified invoice line, amount, and description.

-   **[CreditLineRequestInputRepresentations()](#creditlinerequestinputrepresentations)**  


    Creates an empty credit line request.


### `CreditLineRequestInputRepresentations(invoiceLineId, creditLineAmount, description)`

Creates a credit line request for the specified invoice line, amount, and description.

#### Signature

`public CreditLineRequestInputRepresentations(String invoiceLineId, Double creditLineAmount, String description)`



#### Parameters

**_invoiceLineId_**

Type: String

The ID of the invoice line to which the credit applies.

**_creditLineAmount_**

Type: Double

The monetary amount to credit for this invoice line.

**_description_**

Type: String

Optional description or reason for the credit line.

### `CreditLineRequestInputRepresentations()`

Creates an empty credit line request.

#### Signature

`public CreditLineRequestInputRepresentations()`



## CreditLineRequestInputRepresentations Properties

The `CreditLineRequestInputRepresentations` class includes these properties.

-   **[creditLineAmount](#creditlineamount)**  


    The monetary amount to credit for this invoice line.

-   **[description](#description)**  


    Optional description or reason for the credit line.

-   **[invoiceLineId](#invoicelineid)**  


    The ID of the invoice line to which the credit applies.


### `creditLineAmount`

The monetary amount to credit for this invoice line.

#### Signature

`public Double creditLineAmount {get; set;}`



#### Property Value

Type: Double

### `description`

Optional description or reason for the credit line.

#### Signature

`public String description {get; set;}`



#### Property Value

Type: String

### `invoiceLineId`

The ID of the invoice line to which the credit applies.

#### Signature

`public String invoiceLineId {get; set;}`



#### Property Value

Type: String

