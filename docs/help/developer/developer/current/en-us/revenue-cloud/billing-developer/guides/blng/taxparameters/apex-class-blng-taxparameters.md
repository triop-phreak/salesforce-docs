---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5da45659897ae8e15331e561dbf1d5ab73bd5cd037d20d6329841b7939ce2632
title: TaxParameters Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/billing-developer/guides/blng/taxparameters/apex-class-blng-taxparameters.md
canonical_url: https://developer.salesforce.com/docs/revenue/billing-developer/guide/apex-class-blng-taxparameters.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7ceebbbad3df272f110d8f27dfaade1cb4477878641ef8298126858e12acb4d0
products:
  - Salesforce Billing
---

# TaxParameters Class

Contains a list of setters to populate the data needed for a tax calculation. The data is passed in the tax callout.

## Namespace

blng

-   **[TaxParameters Methods](#taxparameters-methods)**  


    Learn more about the methods available with the `TaxParameters` class.


## TaxParameters Methods

Learn more about the methods available with the `TaxParameters` class.

The `TaxParameters` class includes these methods.

-   **[getIsCommitOnGetTax()](#getiscommitongettax)**  


    Returns the value of the `isCommitOnGetTax` parameter.

-   **[getLegalEntityReferences()](#getlegalentityreferences)**  


    Returns the legal entity references.

-   **[getSObjectID()](#getsobjectid)**  


    Returns the ID of a single object that requires tax calculation, if any.

-   **[getSObjectListofIds()](#getsobjectlistofids)**  


    Returns the list of IDs for objects that require tax calculation.

-   **[getSObjectType()](#getsobjecttype)**  


    Returns the object type, which can be InvoiceLine, DebitNoteLine, CreditNoteLine, and OrderProduct object.

-   **[getTaxMethod()](#gettaxmethod)**  


    Returns the type of tax method, which is `POST` or `GET`.

-   **[setSObjectListofIds(listOfSobjectIds)](#setsobjectlistofidslistofsobjectids)**  


    Sets the list of IDs for objects that require tax calculation.

-   **[setSObjectID(sObjectId)](#setsobjectidsobjectid)**  


    Sets the ID of a single object that requires tax calculation., if any.

-   **[setLegalEntityReferences(legalEntityReference)](#setlegalentityreferenceslegalentityreference)**  


    Sets the legal entity for the tax treatment. For example, a company can create legal entities to represent their different branches.

-   **[setSObjectType(sObjectTypeInstance)](#setsobjecttypesobjecttypeinstance)**  


    Sets the object type to InvoiceLine, DebitNoteLine, CreditNoteLine, or OrderProduct object.

-   **[setTaxMethod(taxMethod)](#settaxmethodtaxmethod)**  


    Sets the method to `POST` or `GET`.

-   **[setIsCommitOnGetTax(isCommitOnGetTax)](#setiscommitongettaxiscommitongettax)**  


    Indicates to external tax providers whether to commit tax.


### getIsCommitOnGetTax()

Returns the value of the `isCommitOnGetTax` parameter.

#### Signature

`global Boolean getIsCommitOnGetTax()`

#### Parameters

**_isCommitOnGetTax_:** Type: Boolean

#### Return Value

Type: Void

### getLegalEntityReferences()

Returns the legal entity references.

#### Signature

`global static void getLegalEntityReferences()`

#### Parameters

**_legalEntityReference_:** Type: String

#### Return Value

Type: void

### getSObjectID()

Returns the ID of a single object that requires tax calculation, if any.

#### Signature

`global static void getSObjectID()`

#### Parameters

**_sObjectId_:** Type: Id

#### Return Value

Type: void

### getSObjectListofIds()

Returns the list of IDs for objects that require tax calculation.

#### Signature

`global List<Id> getSObjectListOfIds()`

#### Parameters

**_listOfSobjectIds_:** Type: List\<Id>

#### Return Value

Type: Void

### getSObjectType()

Returns the object type, which can be InvoiceLine, DebitNoteLine, CreditNoteLine, and OrderProduct object.

#### Signature

`global static void getSObjectType()`

#### Parameters

**_sObjectTypeInstance_:** Type: SObjectType

#### Return Value

Type: void

### getTaxMethod()

Returns the type of tax method, which is `POST` or `GET`.

#### Signature

`global static void setTaxMethod()`

#### Parameters

**_taxMethod_:** Type: String

#### Return Value

Type: void

### setSObjectListofIds(listOfSobjectIds)

Sets the list of IDs for objects that require tax calculation.

#### Signature

`global static Void setSObjectListofIds(List<Id> listOfSobjectIds)`



#### Parameters

**_listOfSobjectIds_:** Type: List\<Id>

#### Return Value

Type: Void

### setSObjectID(sObjectId)

Sets the ID of a single object that requires tax calculation., if any.

#### Signature

`global static void setSObjectID(Id sObjectId)`



#### Parameters

**_sObjectId_:** Type: Id

#### Return Value

Type: void

### setLegalEntityReferences(legalEntityReference)

Sets the legal entity for the tax treatment. For example, a company can create legal entities to represent their different branches.

#### Signature

`global static void setLegalEntityReferences(String legalEntityReference)`



#### Parameters

**_legalEntityReference_:** Type: String Unique identification number of the legal entity.

#### Return Value

Type: void

### setSObjectType(sObjectTypeInstance)

Sets the object type to InvoiceLine, DebitNoteLine, CreditNoteLine, or OrderProduct object.

#### Signature

`global static void setSObjectType(SObjectType sObjectTypeInstance)`



#### Parameters

**_sObjectTypeInstance_:** Type: SObjectType

#### Return Value

Type: void

### setTaxMethod(taxMethod)

Sets the method to `POST` or `GET`.

#### Signature

`global static void setTaxMethod(String taxMethod)`



#### Parameters

**_taxMethod_:** Type: String

#### Return Value

Type: void

### setIsCommitOnGetTax(isCommitOnGetTax)

Indicates to external tax providers whether to commit tax.

#### Usage

If the **Automatically Post Invoices** checkbox is selected on the Invoice Scheduler, tax providers examine the `isCommitOnGetTax` parameter to commit the tax.

The `isCommitOnGetTax` parameter value is configured within the `Taxparameter` instance and transmitted to the external tax provider implementation.

#### Signature

`global static Void setIsCommitOnGetTax(Boolean isCommitOnGetTax)`



#### Parameters

**_isCommitOnGetTax_:** Type: Boolean Indicates to external tax providers whether to commit tax on the Get Tax method (`true`) or not (`false`).

#### Return Value

Type: Void

