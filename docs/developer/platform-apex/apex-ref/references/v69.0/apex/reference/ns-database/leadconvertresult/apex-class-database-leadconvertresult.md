---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4183abf82429793202a61a3b25bbf0823498a14728d3ced6f2648ffc562bc056
title: LeadConvertResult Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-database/leadconvertresult/apex-class-database-leadconvertresult.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-database-leadconvertresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cc809b1e056ed5b87e7a2ec267a44e96157e7b57ae1e04109cc4ba8643e8f3fc
products:
  - Salesforce Platform
---

# LeadConvertResult Class

The result of a lead conversion.

## Namespace

[Database](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-database.md)

## Usage

An array of LeadConvertResult objects is returned with the `convertLead` Database method. Each element in the LeadConvertResult array corresponds to the sObject array passed as the _SObject[]_ parameter in the `convertLead` Database method, that is, the first element in the LeadConvertResult array matches the first element passed in the SObject array, the second element corresponds to the second element, and so on. If only one sObject is passed in, the LeadConvertResult array contains a single element.

## LeadConvertResult Methods

The following are methods for `LeadConvertResult`. All are instance methods.

-   **[getAccountId()](#getaccountid)**  


    The ID of the new account (if a new account was specified) or the ID of the account specified when `convertLead` was invoked.

-   **[getContactId()](#getcontactid)**  


    The ID of the new contact (if a new contact was specified) or the ID of the contact specified when `convertLead` was invoked.

-   **[getErrors()](#geterrors)**  


    If an error occurred, an array of one or more database error objects providing the error code and description.

-   **[getLeadId()](#getleadid)**  


    The ID of the converted lead.

-   **[getOpportunityId()](#getopportunityid)**  


    The ID of the new opportunity, if one was created when `convertLead` was invoked.

-   **[getRelatedPersonAccountId()](#getrelatedpersonaccountid)**  


    The ID of the new or existing person account specified when `convertLead` was invoked.

-   **[isSuccess()](#issuccess)**  


    A Boolean value that is set to `true` if the DML operation was successful for this object, `false` otherwise


### getAccountId()

The ID of the new account (if a new account was specified) or the ID of the account specified when `convertLead` was invoked.

#### Signature

`public ID getAccountId()`



#### Return Value

Type: [ID](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/id/apex-methods-system-id.md#id-class)

### getContactId()

The ID of the new contact (if a new contact was specified) or the ID of the contact specified when `convertLead` was invoked.

#### Signature

`public ID getContactId()`



#### Return Value

Type: [ID](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/id/apex-methods-system-id.md#id-class)

### getErrors()

If an error occurred, an array of one or more database error objects providing the error code and description.

#### Signature

`public Database.Error[] getErrors()`



#### Return Value

Type: [Database.Error](https://developer.salesforce.com/docs/platform/apex-ref/references/error/apex-methods-system-database-error.md#error-class)[]

### getLeadId()

The ID of the converted lead.

#### Signature

`public ID getLeadId()`



#### Return Value

Type: [ID](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/id/apex-methods-system-id.md#id-class)

### getOpportunityId()

The ID of the new opportunity, if one was created when `convertLead` was invoked.

#### Signature

`public ID getOpportunityId()`



#### Return Value

Type: [ID](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/id/apex-methods-system-id.md#id-class)

### getRelatedPersonAccountId()

The ID of the new or existing person account specified when `convertLead` was invoked.

#### Signature

`public ID getRelatedPersonAccountId()`



#### Return Value

Type: [ID](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/id/apex-methods-system-id.md#id-class)

### isSuccess()

A Boolean value that is set to `true` if the DML operation was successful for this object, `false` otherwise

#### Signature

`public Boolean isSuccess()`



#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

