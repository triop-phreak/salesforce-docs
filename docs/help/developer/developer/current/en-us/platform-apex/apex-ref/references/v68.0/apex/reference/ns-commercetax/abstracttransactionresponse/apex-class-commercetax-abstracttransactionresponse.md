---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1075d3381c6d0ed5ed1cf7eb8f82bca9b57b142ccc5c1b707f06d3983dc08c14
title: AbstractTransactionResponse Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-commercetax/abstracttransactionresponse/apex-class-commercetax-abstracttransactionresponse.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-commercetax-abstracttransactionresponse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aca9069649488b3bb8067bfe683222d411b50b4e6bb9d2e31bd9d3460a3cb125
products:
  - Salesforce Platform
---

# AbstractTransactionResponse Class

Abstract class that contains methods for setting tax fields based on the external tax provider's response. Response classes that extend `AbstractTransactionResponse` inherit these methods.

## Namespace

[CommerceTax](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-commercetax.md)

-   **[AbstractTransactionResponse Methods](#abstracttransactionresponse-methods)**  


    Learn more about the methods for AbstractTransactionResponse class.


## AbstractTransactionResponse Methods

Learn more about the methods for AbstractTransactionResponse class.

The `AbstractTransactionResponse` class includes these methods.

-   **[setAddresses(addresses)](#setaddressesaddresses)**  


    Uses an instance of `AddressesResponse` to set the values of tax address fields.

-   **[setAmountDetails(amountDetails)](#setamountdetailsamountdetails)**  


    Uses an instance of `AmountDetailsResponse` to set tax amount fields such as exemption amount and tax amount.

-   **[setCurrencyIsoCode(currencyIsoCode)](#setcurrencyisocodecurrencyisocode)**  


    Sets the currencyIsoCode field.

-   **[setCustomTaxAttributes(customTaxAttributes)](#setcustomtaxattributescustomtaxattributes)**  


    Uses an instance of `CustomTaxAttributesResponse` class to include additional attributes in the tax response at the header level.

-   **[setDescription(dscptn)](#setdescriptiondscptn)**  


    Sets the Description field.

-   **[setDocumentCode(documentCode)](#setdocumentcodedocumentcode)**  


    Sets the DocumentCode field. Document codes are often used to reference tax documents that the external tax engine uses in the tax calculation process. Document code acts as a unique link to chain-related transactions, such as amendment or refunds.

-   **[setEffectiveDate(effectiveDate)](#seteffectivedateeffectivedate)**  


    Sets the EffectiveDate field. Effective Date fields are optional fields that store the date that a transaction takes effect. We provide these fields only for recordkeeping purposes – for example, if you must report an effective date to an external general ledger system. Salesforce doesn't use them to calculate any tax or payment values.

-   **[setLineItems(lineItems)](#setlineitemslineitems)**  


    Uses an instance of the `LineItemResponse` class to set a list of line items. Each line item represents an item sent to an external tax engine for tax calculation.

-   **[setReferenceDocumentCode(referenceDocumentCode)](#setreferencedocumentcodereferencedocumentcode)**  


    Sets the ReferenceDocumentCode field. Use this field to store the code of an additional document used in the tax calculation process. For example, use this field in case of a refund for a previously taxed purchase.

-   **[setReferenceEntityId(referenceEntityId)](#setreferenceentityidreferenceentityid)**  


    Sets the ID of a reference entity. In Commerce Tax, a reference entity represents a record related to the items sent to the external tax engine for tax calculation. For example, if you sent order items for tax calculation, you could define the parent order as the reference entity.

-   **[setTaxTransactionId(taxTrxnId)](#settaxtransactionidtaxtrxnid)**  


    Sets the TaxTransactionId field using the ID of a tax transaction record. In Commerce Tax, a tax transaction record stores information about a specific tax calculation process.

-   **[setTransactionDate(transactionDate)](#settransactiondatetransactiondate)**  


    Sets the TransactionDate field.


### `setAddresses(addresses)`

Uses an instance of `AddressesResponse` to set the values of tax address fields.

#### Signature

`global void setAddresses(commercetax.AddressesResponse addresses)`



#### Parameters

-   **_addresses_**:

    Type: [AddressesResponse](https://developer.salesforce.com/docs/platform/apex-ref/references/addressesresponse/apex-class-commercetax-addressesresponse.md#addressesresponse-class)

    Class that contains methods to set the Ship To, Ship From, and Sold To address information.


#### Return Value

Type: void

### `setAmountDetails(amountDetails)`

Uses an instance of `AmountDetailsResponse` to set tax amount fields such as exemption amount and tax amount.

#### Signature

`global void setAmountDetails(commercetax.AmountDetailsResponse amountDetails)`



#### Parameters

-   **_amountDetails_**:

    Type: [AmountDetailsResponse](https://developer.salesforce.com/docs/platform/apex-ref/references/amountdetailsresponse/apex-class-commercetax-amountdetailsresponse.md#amountdetailsresponse-class)

    Class that contains methods to set the tax exemption amount, tax amount, total amount, and total amount with tax.


#### Return Value

Type: void

### `setCurrencyIsoCode(currencyIsoCode)`

Sets the currencyIsoCode field.

#### Signature

`global void setCurrencyIsoCode(String currencyIsoCode)`



#### Parameters

-   **_currencyIsoCode_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Three-letter ISO 4217 currency code associated with a tax object.


#### Return Value

Type: void

### `setCustomTaxAttributes(customTaxAttributes)`

Uses an instance of `CustomTaxAttributesResponse` class to include additional attributes in the tax response at the header level.

#### Signature

`global void setCustomTaxAttributes(commercetax.CustomTaxAttributesResponse customTaxAttributes)`



#### Parameters

-   **_customTaxAttributes_**:

    Type: [CustomTaxAttributesResponse](https://developer.salesforce.com/docs/platform/apex-ref/references/customtaxattributesresponse/apex-class-commercetax-customtaxattributesresponse.md#customtaxattributesresponse-class)

    Additional

    data or custom attributes to include in the tax response.


#### Return Value

Type: void

### `setDescription(dscptn)`

Sets the Description field.

#### Signature

`global void setDescription(String dscptn)`



#### Parameters

-   **_dscptn_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Optional field for providing additional information about a record.


#### Return Value

Type: void

### `setDocumentCode(documentCode)`

Sets the DocumentCode field. Document codes are often used to reference tax documents that the external tax engine uses in the tax calculation process. Document code acts as a unique link to chain-related transactions, such as amendment or refunds.

#### Signature

`global void setDocumentCode(String documentCode)`



#### Parameters

-   **_documentCode_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Code

    for a tax document used in the tax calculation process.


#### Return Value

Type: void

### `setEffectiveDate(effectiveDate)`

Sets the EffectiveDate field. Effective Date fields are optional fields that store the date that a transaction takes effect. We provide these fields only for recordkeeping purposes – for example, if you must report an effective date to an external general ledger system. Salesforce doesn't use them to calculate any tax or payment values.

#### Signature

`global void setEffectiveDate(Datetime effectiveDate)`



#### Parameters

-   **_effectiveDate_**:

    Type: [Datetime](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/datetime/apex-methods-system-datetime.md#datetime-class)

    Optional field that stores the date that a transaction takes effect.


#### Return Value

Type: void

### `setLineItems(lineItems)`

Uses an instance of the `LineItemResponse` class to set a list of line items. Each line item represents an item sent to an external tax engine for tax calculation.

#### Signature

`global void setLineItems(List<commercetax.LineItemResponse> lineItems)`



#### Parameters

-   **_lineItems_**:

    Type: List\<[LineItemResponse](https://developer.salesforce.com/docs/platform/apex-ref/references/lineitemresponse/apex-class-commercetax-lineitemresponse.md#lineitemresponse-class)\>

    A list of line items sent to an external tax engine for tax calculation.


#### Return Value

Type: void

### `setReferenceDocumentCode(referenceDocumentCode)`

Sets the ReferenceDocumentCode field. Use this field to store the code of an additional document used in the tax calculation process. For example, use this field in case of a refund for a previously taxed purchase.

#### Signature

`global void setReferenceDocumentCode(String referenceDocumentCode)`



#### Parameters

-   **_referenceDocumentCode_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The code for a document used in the tax calculation process.


#### Return Value

Type: void

### `setReferenceEntityId(referenceEntityId)`

Sets the ID of a reference entity. In Commerce Tax, a reference entity represents a record related to the items sent to the external tax engine for tax calculation. For example, if you sent order items for tax calculation, you could define the parent order as the reference entity.

#### Signature

`global void setReferenceEntityId(String referenceEntityId)`



#### Parameters

-   **_referenceEntityId_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    ID of a record related to the items sent for tax calculation.


#### Return Value

Type: void

### `setTaxTransactionId(taxTrxnId)`

Sets the TaxTransactionId field using the ID of a tax transaction record. In Commerce Tax, a tax transaction record stores information about a specific tax calculation process.

#### Signature

`global void setTaxTransactionId(String taxTrxnId)`



#### Parameters

-   **_taxTrxnId_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The ID of a tax transaction record in Commerce Tax.


#### Return Value

Type: void

### `setTransactionDate(transactionDate)`

Sets the TransactionDate field.

#### Signature

`global void setTransactionDate(Datetime transactionDate)`



#### Parameters

-   **_transactionDate_**:

    Type: [Datetime](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/datetime/apex-methods-system-datetime.md#datetime-class)

    Date that a tax transaction occurred.


#### Return Value

Type: void

