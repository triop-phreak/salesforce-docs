---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4918b3b7dc01e567fc440d3cfb861153c54c014b69ff834031f4519fe8da0f23
title: RulesApplicationResponse Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/apex-reference/ns-rulesappln/rulesapplicationresponse/apex-class-rulesappln-rulesapplicationresponse.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-class-rulesappln-rulesapplicationresponse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 272d0cfc38ab629056c64991c886b16b4eb12e9d0cb5889b2e7dd27ad7ba7cd7
products:
  - Revenue Cloud
---

# RulesApplicationResponse Class

Contains properties to store the response details for the rules application request.

## Namespace

[RulesAppln](https://developer.salesforce.com/docs/revenue/revenue-management/apex-namespace-rulesappln.md)

-   **[RulesApplicationResponse Constructors](#rulesapplicationresponse-constructors)**  


    Learn more about the constructors available with the RulesApplicationResponse class.

-   **[RulesApplicationResponse Properties](#rulesapplicationresponse-properties)**  


    Learn more about the properties available with the RulesApplicationResponse class.


## RulesApplicationResponse Constructors

Learn more about the constructors available with the RulesApplicationResponse class.

The `RulesApplicationResponse` class includes these constructors.

-   **[RulesApplicationResponse(isSuccess, appliedRules, rulesApplicationSummary, errors)](#rulesapplicationresponseissuccess-appliedrules-rulesapplicationsummary-errors)**  


    Initializes the RulesApplicationResponse class that stores the response details for the rules application request.

-   **[RulesApplicationResponse()](#rulesapplicationresponse)**  


    Initializes an empty instance of the RulesApplicationResponse class.


### `RulesApplicationResponse(isSuccess, appliedRules, rulesApplicationSummary, errors)`

Initializes the RulesApplicationResponse class that stores the response details for the rules application request.

#### Signature

`public RulesApplicationResponse(Boolean isSuccess, List<String> appliedRules, RulesAppln.RulesApplicationSummaryResponse rulesApplicationSummary, List<RulesAppln.RulesApplicationErrorResponse> errors)`



#### Parameters

**_isSuccess_**

Type: Boolean

Indicates whether the rules are applied (`true`) or not (`false`).

**_appliedRules_**

Type: List\<String>

Comma-delimited list of applied rules.

**_rulesApplicationSummary_**

Type: [RulesAppln.RulesApplicationSummaryResponse](https://developer.salesforce.com/docs/revenue/revenue-management/rulesapplicationsummaryresponse/apex-class-rulesappln-rulesapplicationsummaryresponse.md#rulesapplicationsummaryresponse-class)

Details of the rules application that includes these details.

-   Payment and credit memo count for the account
-   Payment and credit memo count that's applied to invoices or invoice lines
-   Details of rules

**_errors_**

Type: List\<[RulesAppln.RulesApplicationErrorResponse](https://developer.salesforce.com/docs/revenue/revenue-management/rulesapplicationerrorresponse/apex-class-rulesappln-rulesapplicationerrorresponse.md#rulesapplicationerrorresponse-class)>

List of error responses that occurred during the rules application.

### `RulesApplicationResponse()`

Initializes an empty instance of the RulesApplicationResponse class.

#### Signature

`public RulesApplicationResponse()`



## RulesApplicationResponse Properties

Learn more about the properties available with the RulesApplicationResponse class.

The `RulesApplicationResponse` class includes these properties.

-   **[appliedRules](#appliedrules)**  


    Get the comma-delimited list of rules that were applied.

-   **[errors](#errors)**  


    Get the list of error responses that occurred during the rules application.

-   **[isSuccess](#issuccess)**  


    Get the boolean value that indicates whether the rules were applied (true) or not (false).

-   **[rulesApplicationSummary](#rulesapplicationsummary)**  


    Get the details of the rules application that includes payment and credit memo count for the account, payment and credit memo count that's applied to invoices or invoice lines, and whether the exact amount rule is applied.


### `appliedRules`

Get the comma-delimited list of rules that were applied.

#### Signature

`public List<String> appliedRules {get; set;}`



#### Property Value

Type: List\<String>

### `errors`

Get the list of error responses that occurred during the rules application.

#### Signature

`public List<RulesAppln.RulesApplicationErrorResponse> errors {get; set;}`



#### Property Value

Type: List\<[RulesAppln.RulesApplicationErrorResponse](https://developer.salesforce.com/docs/revenue/revenue-management/rulesapplicationerrorresponse/apex-class-rulesappln-rulesapplicationerrorresponse.md#rulesapplicationerrorresponse-class)>

### `isSuccess`

Get the boolean value that indicates whether the rules were applied (true) or not (false).

#### Signature

`public Boolean isSuccess {get; set;}`



#### Property Value

Type: Boolean

### `rulesApplicationSummary`

Get the details of the rules application that includes payment and credit memo count for the account, payment and credit memo count that's applied to invoices or invoice lines, and whether the exact amount rule is applied.

#### Signature

`public RulesAppln.RulesApplicationSummaryResponse rulesApplicationSummary {get; set;}`



#### Property Value

Type: [RulesAppln.RulesApplicationSummaryResponse](https://developer.salesforce.com/docs/revenue/revenue-management/rulesapplicationsummaryresponse/apex-class-rulesappln-rulesapplicationsummaryresponse.md#rulesapplicationsummaryresponse-class)

