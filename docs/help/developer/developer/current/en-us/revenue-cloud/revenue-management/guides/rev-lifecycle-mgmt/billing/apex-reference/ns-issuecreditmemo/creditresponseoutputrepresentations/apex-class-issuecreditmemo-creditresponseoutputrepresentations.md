---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 660638b63b06e475b3982531ee1f790c78991bbbde7d28859adaf419e7d79dbb
title: CreditResponseOutputRepresentations Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/apex-reference/ns-issuecreditmemo/creditresponseoutputrepresentations/apex-class-issuecreditmemo-creditresponseoutputrepresentations.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-class-issuecreditmemo-creditresponseoutputrepresentations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 46ee5c3e7cf6530e584217db81a179ae4213d5cd4a3255912ff3364f4fdd89a0
products:
  - Revenue Cloud
---

# CreditResponseOutputRepresentations Class

Represents the result of a credit memo operation. Indicates success or failure and any additional information or message.

## Namespace

[IssueCreditMemo](https://developer.salesforce.com/docs/revenue/revenue-management/apex-namespace-issuecreditmemo.md)

## Usage

## Example

-   **[CreditResponseOutputRepresentations Constructors](#creditresponseoutputrepresentations-constructors)**  

-   **[CreditResponseOutputRepresentations Properties](#creditresponseoutputrepresentations-properties)**  


## CreditResponseOutputRepresentations Constructors

The `CreditResponseOutputRepresentations` class includes these constructors.

-   **[CreditResponseOutputRepresentations(success, additionalInformation)](#creditresponseoutputrepresentationssuccess-additionalinformation)**  


    Creates a response with the given success flag and additional information.


### `CreditResponseOutputRepresentations(success, additionalInformation)`

Creates a response with the given success flag and additional information.

#### Signature

`public CreditResponseOutputRepresentations(Boolean success, String additionalInformation)`



#### Parameters

**_success_**

Type: Boolean

Indicates whether the credit memo is issued successfully (`true`) or not (`false`).

**_additionalInformation_**

Type: String

Additional information or message, such as error details or confirmation.

## CreditResponseOutputRepresentations Properties

The `CreditResponseOutputRepresentations` class includes these properties.

-   **[additionalInformation](#additionalinformation)**  


    Additional information or message, such as error details or confirmation.

-   **[success](#success)**  


    Indicates whether the credit memo is issued successfully (true) or not (false).


### `additionalInformation`

Additional information or message, such as error details or confirmation.

#### Signature

`public String additionalInformation {get; set;}`



#### Property Value

Type: String

### `success`

Indicates whether the credit memo is issued successfully (true) or not (false).

#### Signature

`public Boolean success {get; set;}`



#### Property Value

Type: Boolean

