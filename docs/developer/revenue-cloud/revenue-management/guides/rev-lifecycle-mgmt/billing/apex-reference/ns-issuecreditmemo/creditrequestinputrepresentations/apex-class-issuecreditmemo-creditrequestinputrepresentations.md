---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 30794a7dd5ae54e24da9ecf1e6918f1d8f5bb2929285bc279f31511100c8049f
title: CreditRequestInputRepresentations Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/apex-reference/ns-issuecreditmemo/creditrequestinputrepresentations/apex-class-issuecreditmemo-creditrequestinputrepresentations.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-class-issuecreditmemo-creditrequestinputrepresentations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 762ad69abc006b142506530b2a61b8b207dc42a5190fa55f82e40d2636a99afa
products:
  - Revenue Cloud
---

# CreditRequestInputRepresentations Class

Represents a credit request for an invoice. Contains invoice and dispute identifiers, total credit amount, category, and line-level credit details for issuing a credit memo.

## Namespace

[IssueCreditMemo](https://developer.salesforce.com/docs/revenue/revenue-management/apex-namespace-issuecreditmemo.md)

-   **[CreditRequestInputRepresentations Constructors](#creditrequestinputrepresentations-constructors)**  

-   **[CreditRequestInputRepresentations Properties](#creditrequestinputrepresentations-properties)**  


## CreditRequestInputRepresentations Constructors

The `CreditRequestInputRepresentations` class includes these constructors.

-   **[CreditRequestInputRepresentations(invoiceId, creditAmount, description, disputeId, category, creditLineRequestInputRepresentations)](#creditrequestinputrepresentationsinvoiceid-creditamount-description-disputeid-category-creditlinerequestinputrepresentations)**  


    Creates a credit request with the given invoice, amount, description, dispute, category, and line-level credit details.

-   **[CreditRequestInputRepresentations(invoiceId, creditAmount, description, creditLineRequestInputRepresentations)](#creditrequestinputrepresentationsinvoiceid-creditamount-description-creditlinerequestinputrepresentations)**  


    Creates a credit request with the given invoice, amount, description, and line-level credit details.

-   **[CreditRequestInputRepresentations()](#creditrequestinputrepresentations)**  


    Creates an empty credit request.


### `CreditRequestInputRepresentations(invoiceId, creditAmount, description, disputeId, category, creditLineRequestInputRepresentations)`

Creates a credit request with the given invoice, amount, description, dispute, category, and line-level credit details.

#### Signature

`public CreditRequestInputRepresentations(String invoiceId, Double creditAmount, String description, String disputeId, String category, List<IssueCreditMemo.CreditLineRequestInputRepresentations> creditLineRequestInputRepresentations)`



#### Parameters

**_invoiceId_**

Type: String

ID of the invoice to credit.

**_creditAmount_**

Type: Double

Total credit amount to apply to the invoice.

**_description_**

Type: String

Optional description for the credit request.

**_disputeId_**

Type: String

ID of the billing dispute associated with this credit request.

**_category_**

Type: String

Category of the credit memo.

**_creditLineRequestInputRepresentations_**

Type: List\<[IssueCreditMemo.CreditLineRequestInputRepresentations](https://developer.salesforce.com/docs/revenue/revenue-management/creditlinerequestinputrepresentations/apex-class-issuecreditmemo-creditlinerequestinputrepresentations.md#creditlinerequestinputrepresentations-class)>

List of line-level credit requests for this invoice.

### `CreditRequestInputRepresentations(invoiceId, creditAmount, description, creditLineRequestInputRepresentations)`

Creates a credit request with the given invoice, amount, description, and line-level credit details.

#### Signature

`public CreditRequestInputRepresentations(String invoiceId, Double creditAmount, String description, List<IssueCreditMemo.CreditLineRequestInputRepresentations> creditLineRequestInputRepresentations)`



#### Parameters

**_invoiceId_**

Type: String

ID of the invoice to credit.

**_creditAmount_**

Type: Double

Total credit amount to apply to the invoice.

**_description_**

Type: String

Optional description for the credit request.

**_creditLineRequestInputRepresentations_**

Type: List\<[IssueCreditMemo.CreditLineRequestInputRepresentations](https://developer.salesforce.com/docs/revenue/revenue-management/creditlinerequestinputrepresentations/apex-class-issuecreditmemo-creditlinerequestinputrepresentations.md#creditlinerequestinputrepresentations-class)>

List of line-level credit requests for this invoice.

### `CreditRequestInputRepresentations()`

Creates an empty credit request.

#### Signature

`public CreditRequestInputRepresentations()`



## CreditRequestInputRepresentations Properties

The `CreditRequestInputRepresentations` class includes these properties.

-   **[category](#category)**  


    The credit memo category.

-   **[creditAmount](#creditamount)**  


    The total credit amount to apply to the invoice.

-   **[creditLineRequestInputRepresentations](#creditlinerequestinputrepresentations)**  


    List of line-level credit requests for this invoice.

-   **[description](#description)**  


    Optional description for the credit request.

-   **[disputeId](#disputeid)**  


    The ID of the billing dispute associated with this credit request.

-   **[invoiceId](#invoiceid)**  


    The ID of the invoice to credit.


### `category`

The credit memo category.

#### Signature

`public String category {get; set;}`



#### Property Value

Type: String

### `creditAmount`

The total credit amount to apply to the invoice.

#### Signature

`public Double creditAmount {get; set;}`



#### Property Value

Type: Double

### `creditLineRequestInputRepresentations`

List of line-level credit requests for this invoice.

#### Signature

`public List<IssueCreditMemo.CreditLineRequestInputRepresentations> creditLineRequestInputRepresentations {get; set;}`



#### Property Value

Type: List\<[IssueCreditMemo.CreditLineRequestInputRepresentations](https://developer.salesforce.com/docs/revenue/revenue-management/creditlinerequestinputrepresentations/apex-class-issuecreditmemo-creditlinerequestinputrepresentations.md#creditlinerequestinputrepresentations-class)>

### `description`

Optional description for the credit request.

#### Signature

`public String description {get; set;}`



#### Property Value

Type: String

### `disputeId`

The ID of the billing dispute associated with this credit request.

#### Signature

`public String disputeId {get; set;}`



#### Property Value

Type: String

### `invoiceId`

The ID of the invoice to credit.

#### Signature

`public String invoiceId {get; set;}`



#### Property Value

Type: String

