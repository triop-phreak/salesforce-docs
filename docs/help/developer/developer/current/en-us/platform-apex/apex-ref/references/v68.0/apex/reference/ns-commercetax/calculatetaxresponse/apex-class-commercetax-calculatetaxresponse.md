---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7782af06017ae56d37006fd52a96af327c9638cf0ac6345833661e276b2c44fc
title: CalculateTaxResponse Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-commercetax/calculatetaxresponse/apex-class-commercetax-calculatetaxresponse.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-commercetax-calculatetaxresponse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 351363d8e548831e980b23c869f6feb3aabef0cc5de3798de8c607f6b5bab08a
products:
  - Salesforce Platform
---

# CalculateTaxResponse Class

Sets the values of the tax transaction following a response from the external tax engine. Extends the [AbstractTransactionResponse](https://developer.salesforce.com/docs/platform/apex-ref/references/abstracttransactionresponse/apex-class-commercetax-abstracttransactionresponse.md#abstracttransactionresponse-class) class and is the top-level response class.

## Namespace

[CommerceTax](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-commercetax.md)

## Example


```apex
if(requestType == commercetax.RequestType.CalculateTax){
             commercetax.calculatetaxtype type = request.taxtype;
             String docCode='';
             if(request.DocumentCode == 'simulateEmptyDocumentCode')
                 docCode = '';
             else if(request.DocumentCode != null)
                 docCode =request.DocumentCode;
             else if(request.ReferenceEntityId != null) docCode = request.ReferenceEntityId;
             else docCode =  String.valueOf(getRandomInteger(0,2147483647));
             commercetax.CalculateTaxResponse response = new commercetax.CalculateTaxResponse();
             if(request.isCommit == true) {
                 response.setStatus(commercetax.TaxTransactionStatus.Committed);
             } else {
                 response.setStatus(commercetax.TaxTransactionStatus.Uncommitted);
             }
             response.setDocumentCode(docCode);
             response.setReferenceDocumentCode(request.referenceDocumentCode);
             response.setTaxType(type);
             response.setStatusDescription('statusDescription');
             if(request.sellerDetails.code == 'testSellerCode') {
                 response.setDescription('SellerCode fetched from TaxEngine entity');
             }
             else {
                 response.setDescription('description');
             }
            response.setEffectiveDate(system.now());
            if(request.transactionDate == null) {
               response.setTransactionDate(system.now());
            } else {
               response.setTransactionDate(request.transactionDate);
            }
            if(request.taxTransactionType == null) {
                response.setTaxTransactionType(commercetax.TaxTransactionType.Debit);
            } else {
                response.setTaxTransactionType(request.taxTransactionType);
            }
             if(request.currencyIsoCode == null || request.currencyIsoCode == '') {
                response.setCurrencyIsoCode('USD');
             } else {
                response.setCurrencyIsoCode(request.currencyIsoCode);
             }
             response.setReferenceEntityId(request.ReferenceEntityId);
}
```

-   **[CalculateTaxResponse Methods](#calculatetaxresponse-methods)**  


    Learn more about the available methods with the `CalculateTaxResponse` class.


## CalculateTaxResponse Methods

Learn more about the available methods with the `CalculateTaxResponse` class.

The `CalculateTaxResponse` class includes these methods.

-   **[setAddresses(addresses)](#setaddressesaddresses)**  


    Sets the value of the Addresses field using the addresses contained in an instance of the [AddressesResponse](https://developer.salesforce.com/docs/platform/apex-ref/references/addressesresponse/apex-class-commercetax-addressesresponse.md#addressesresponse-class) class.

-   **[setAmountDetails(amountDetails)](#setamountdetailsamountdetails)**  


    Sets the value of the AmountDetails field using an instance of [`AmountDetailsResponse`](https://developer.salesforce.com/docs/platform/apex-ref/references/amountdetailsresponse/apex-class-commercetax-amountdetailsresponse.md#amountdetailsresponse-class).

-   **[setCurrencyIsoCode(currencyIsoCode)](#setcurrencyisocodecurrencyisocode)**  


    Sets the value of the CurrencyIsoCode field of the `CalculateTaxResponse` object.

-   **[setDescription(dscptn)](#setdescriptiondscptn)**  


    Sets the value of the Description field of the `CalculateTaxResponse` object.

-   **[setDocumentCode(documentCode)](#setdocumentcodedocumentcode)**  


    Sets the value of the DocumentCode field of the `CalculateTaxResponse` object.

-   **[setEffectiveDate(effectiveDate)](#seteffectivedateeffectivedate)**  


    Sets the value of the EffectiveDate field of the `CalculateTaxResponse` object.

-   **[setLineItems(lineItems)](#setlineitemslineitems)**  


    Sets the value of the LineItems field of the `CalculateTaxResponse` object.

-   **[setReferenceDocumentCode(referenceDocumentCode)](#setreferencedocumentcodereferencedocumentcode)**  


    Sets the value of the ReferenceDocumentCode field of the `CalculateTaxResponse` object.

-   **[setReferenceEntityId(referenceEntityId)](#setreferenceentityidreferenceentityid)**  


    Sets the value of the ReferenceEntityId field of the `CalculateTaxResponse` object.

-   **[setStatus(status)](#setstatusstatus)**  


    Sets the value of the Status field of the `CalculateTaxResponse` object.

-   **[setStatusDescription(statusDescription)](#setstatusdescriptionstatusdescription)**  


    Sets the value of the StatusDescription field of the `CalculateTaxResponse` object.

-   **[setTaxTransactionId(taxTrxnId)](#settaxtransactionidtaxtrxnid)**  


    Sets the value of the TaxTransactionId field of the `CalculateTaxResponse` object.

-   **[setTaxTransactionType(taxTransactionType)](#settaxtransactiontypetaxtransactiontype)**  


    Sets the value of the TaxTransactionType field of the `CalculateTaxResponse` object.

-   **[setTaxType(taxType)](#settaxtypetaxtype)**  


    Sets the value of the TaxType field of the `CalculateTaxResponse` object.

-   **[setTransactionDate(transactionDate)](#settransactiondatetransactiondate)**  


    Sets the value of the TransactionDate field of the `CalculateTaxResponse` object.


### `setAddresses(addresses)`

Sets the value of the Addresses field using the addresses contained in an instance of the [AddressesResponse](https://developer.salesforce.com/docs/platform/apex-ref/references/addressesresponse/apex-class-commercetax-addressesresponse.md#addressesresponse-class) class.

#### Signature

`global void setAddresses(commercetax.AddressesResponse addresses)`



#### Parameters

-   **_addresses_**:

    Type: [AddressesResponse](https://developer.salesforce.com/docs/platform/apex-ref/references/addressesresponse/apex-class-commercetax-addressesresponse.md#addressesresponse-class)

    Contains Ship To, Ship From, and Sold To addresses.


#### Return Value

Type: void

### `setAmountDetails(amountDetails)`

Sets the value of the AmountDetails field using an instance of [`AmountDetailsResponse`](https://developer.salesforce.com/docs/platform/apex-ref/references/amountdetailsresponse/apex-class-commercetax-amountdetailsresponse.md#amountdetailsresponse-class).

#### Signature

`global void setAmountDetails(commercetax.AmountDetailsResponse amountDetails)`



#### Parameters

-   **_amountDetails_**:

    Type: [AmountDetailsResponse](https://developer.salesforce.com/docs/platform/apex-ref/references/amountdetailsresponse/apex-class-commercetax-amountdetailsresponse.md#amountdetailsresponse-class)

    The tax amount details for a line item on which tax was calculated.


#### Return Value

Type: void

### `setCurrencyIsoCode(currencyIsoCode)`

Sets the value of the CurrencyIsoCode field of the `CalculateTaxResponse` object.

#### Signature

`global void setCurrencyIsoCode(String currencyIsoCode)`



#### Parameters

-   **_currencyIsoCode_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Three-letter ISO 4217 currency code associated with a tax object.


#### Return Value

Type: void

### `setDescription(dscptn)`

Sets the value of the Description field of the `CalculateTaxResponse` object.

#### Signature

`global void setDescription(String dscptn)`



#### Parameters

-   **_dscptn_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Optional description for providing more information about the calculate tax response.


#### Return Value

Type: void

### `setDocumentCode(documentCode)`

Sets the value of the DocumentCode field of the `CalculateTaxResponse` object.

#### Signature

`global void setDocumentCode(String documentCode)`



#### Parameters

-   **_documentCode_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Code

    for a tax document that’s created by the tax engine for the calculation process.


#### Return Value

Type: void

### `setEffectiveDate(effectiveDate)`

Sets the value of the EffectiveDate field of the `CalculateTaxResponse` object.

#### Signature

`global void setEffectiveDate(Datetime effectiveDate)`



#### Parameters

-   **_effectiveDate_**:

    Type: [Datetime](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/datetime/apex-methods-system-datetime.md#datetime-class)

    The date a tax calculation action takes effect. This parameter is optional and is provided only for recordkeeping purpose. Additionally, this parameter is used to determine the tax rates or rules and overrides the transaction date. For example, if the tax calculation request is placed on January 3 and the transaction date is January 1, you can set the effective date as January 1.


#### Return Value

Type: void

### `setLineItems(lineItems)`

Sets the value of the LineItems field of the `CalculateTaxResponse` object.

#### Signature

`global void setLineItems(List<commercetax.LineItemResponse> lineItems)`



#### Parameters

-   **_lineItems_**:

    Type: List\<[LineItemResponse](https://developer.salesforce.com/docs/platform/apex-ref/references/lineitemresponse/apex-class-commercetax-lineitemresponse.md#lineitemresponse-class)\>

    Response object that the tax adapter populates from the response of the external tax engine.


#### Return Value

Type: void

### `setReferenceDocumentCode(referenceDocumentCode)`

Sets the value of the ReferenceDocumentCode field of the `CalculateTaxResponse` object.

#### Signature

`global void setReferenceDocumentCode(String referenceDocumentCode)`



#### Parameters

-   **_referenceDocumentCode_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Code

    for a reference document used in the tax calculation process.


#### Return Value

Type: void

### `setReferenceEntityId(referenceEntityId)`

Sets the value of the ReferenceEntityId field of the `CalculateTaxResponse` object.

#### Signature

`global void setReferenceEntityId(String referenceEntityId)`



#### Parameters

-   **_referenceEntityId_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    ID of an entity related to the line items submitted for tax calculation. For example, if order items were sent for tax calculation, you could use the ID of their parent order.


#### Return Value

Type: void

### `setStatus(status)`

Sets the value of the Status field of the `CalculateTaxResponse` object.

#### Signature

`global void setStatus(commercetax.TaxTransactionStatus status)`



#### Parameters

-   **_status_**:

    Type: [TaxTransactionStatus](https://developer.salesforce.com/docs/platform/apex-ref/references/taxtransactionstatus/apex-enum-commercetax-taxtransactionstatus.md)

    Indicates whether a tax transaction has been committed.


#### Return Value

Type: void

### `setStatusDescription(statusDescription)`

Sets the value of the StatusDescription field of the `CalculateTaxResponse` object.

#### Signature

`global void setStatusDescription(String statusDescription)`



#### Parameters

-   **_statusDescription_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Optional value for providing more information about a tax transaction's status.


#### Return Value

Type: void

### `setTaxTransactionId(taxTrxnId)`

Sets the value of the TaxTransactionId field of the `CalculateTaxResponse` object.

#### Signature

`public void setTaxTransactionId(String taxTrxnId)`



#### Parameters

-   **_taxTrxnId_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The ID of the Salesforce tax transaction entity that stores information about the tax calculation transaction.


#### Return Value

Type: void

### `setTaxTransactionType(taxTransactionType)`

Sets the value of the TaxTransactionType field of the `CalculateTaxResponse` object.

#### Signature

`global void setTaxTransactionType(commercetax.TaxTransactionType taxTransactionType)`



#### Parameters

-   **_taxTransactionType_**:

    Type: [TaxTransactionType](https://developer.salesforce.com/docs/platform/apex-ref/references/taxtransactiontype/apex-enum-commercetax-taxtransactiontype.md)

    Whether the tax transaction was for a credit, debit, or voided transaction.


#### Return Value

Type: void

### `setTaxType(taxType)`

Sets the value of the TaxType field of the `CalculateTaxResponse` object.

#### Signature

`global void setTaxType(commercetax.CalculateTaxType taxType)`



#### Parameters

-   **_taxType_**:

    Type: [CalculateTaxType](https://developer.salesforce.com/docs/platform/apex-ref/references/calculatetaxtype/apex-enum-commercetax-calculatetaxtype.md)

    Indicates whether a tax calculation request is for estimated or actual tax.


#### Return Value

Type: void

### `setTransactionDate(transactionDate)`

Sets the value of the TransactionDate field of the `CalculateTaxResponse` object.

#### Signature

`global void setTransactionDate(Datetime transactionDate)`



#### Parameters

-   **_transactionDate_**:

    Type: [Datetime](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/datetime/apex-methods-system-datetime.md#datetime-class)

    The date that the tax transaction occurred.


#### Return Value

Type: void

