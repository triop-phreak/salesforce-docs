---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 17ffd9683042b9cc71db995cb5ee17e1982fe980b9d123fc60dc7223e20243af
title: RulesApplicationSummaryResponse Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/apex-reference/ns-rulesappln/rulesapplicationsummaryresponse/apex-class-rulesappln-rulesapplicationsummaryresponse.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-class-rulesappln-rulesapplicationsummaryresponse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 74730b53af3a58dafa0ae4e166ce43a17fae73f75d3178257f9292da4e740577
products:
  - Revenue Cloud
---

# RulesApplicationSummaryResponse Class

Contains properties to store the summary details of the rules application, including payment and credit memo counts and application statistics.

## Namespace

[RulesAppln](https://developer.salesforce.com/docs/revenue/revenue-management/apex-namespace-rulesappln.md)

-   **[RulesApplicationSummaryResponse Constructors](#rulesapplicationsummaryresponse-constructors)**  


    Learn more about the constructors available with the RulesApplicationSummaryResponse class.

-   **[RulesApplicationSummaryResponse Properties](#rulesapplicationsummaryresponse-properties)**  


    Learn more about the properties available with the RulesApplicationSummaryResponse class.


## RulesApplicationSummaryResponse Constructors

Learn more about the constructors available with the RulesApplicationSummaryResponse class.

The `RulesApplicationSummaryResponse` class includes these constructors.

-   **[RulesApplicationSummaryResponse(fetchedPaymentsCount, fetchedCreditMemosCount, totalPaymentApplications, totalCreditMemoApplications, areAllInvoicesConsidered)](#rulesapplicationsummaryresponsefetchedpaymentscount-fetchedcreditmemoscount-totalpaymentapplications-totalcreditmemoapplications-areallinvoicesconsidered)**  


    Initializes the RulesApplicationSummaryResponse class that stores the summary details of the rules application.

-   **[RulesApplicationSummaryResponse()](#rulesapplicationsummaryresponse)**  


    Initializes an empty instance of the RulesApplicationSummaryResponse class.


### `RulesApplicationSummaryResponse(fetchedPaymentsCount, fetchedCreditMemosCount, totalPaymentApplications, totalCreditMemoApplications, areAllInvoicesConsidered)`

Initializes the RulesApplicationSummaryResponse class that stores the summary details of the rules application.

#### Signature

`public RulesApplicationSummaryResponse(Integer fetchedPaymentsCount, Integer fetchedCreditMemosCount, Integer totalPaymentApplications, Integer totalCreditMemoApplications, Boolean areAllInvoicesConsidered)`



#### Parameters

**_fetchedPaymentsCount_**

Type: Integer

Number of payment records retrieved for an account.

**_fetchedCreditMemosCount_**

Type: Integer

Number of credit memo or credit memo line records retrieved for an account.

**_totalPaymentApplications_**

Type: Integer

Number of payments that are applied to invoices and invoice lines.

**_totalCreditMemoApplications_**

Type: Integer

Number of credit memos that are applied to the invoice or invoice lines.

**_areAllInvoicesConsidered_**

Type: Boolean

Indicates whether all invoices are considered (`true`) or not (`false`).

### `RulesApplicationSummaryResponse()`

Initializes an empty instance of the RulesApplicationSummaryResponse class.

#### Signature

`public RulesApplicationSummaryResponse()`



## RulesApplicationSummaryResponse Properties

Learn more about the properties available with the RulesApplicationSummaryResponse class.

The `RulesApplicationSummaryResponse` class includes these properties.

-   **[areAllInvoicesConsidered](#areallinvoicesconsidered)**  


    Indicates whether all invoices are considered (true) or not (false).

-   **[fetchedCreditMemosCount](#fetchedcreditmemoscount)**  


    Get the number of credit memo or credit memo line records retrieved for an account.

-   **[fetchedPaymentsCount](#fetchedpaymentscount)**  


    Get the number of payment records retrieved for an account.

-   **[totalCreditMemoApplications](#totalcreditmemoapplications)**  


    Get the number of credit memos that are applied to the invoice or invoice lines.

-   **[totalPaymentApplications](#totalpaymentapplications)**  


    Get the number of payments that are applied to invoices and invoice lines.


### `areAllInvoicesConsidered`

Indicates whether all invoices are considered (true) or not (false).

#### Signature

`public Boolean areAllInvoicesConsidered {get; set;}`



#### Property Value

Type: Boolean

### `fetchedCreditMemosCount`

Get the number of credit memo or credit memo line records retrieved for an account.

#### Signature

`public Integer fetchedCreditMemosCount {get; set;}`



#### Property Value

Type: Integer

### `fetchedPaymentsCount`

Get the number of payment records retrieved for an account.

#### Signature

`public Integer fetchedPaymentsCount {get; set;}`



#### Property Value

Type: Integer

### `totalCreditMemoApplications`

Get the number of credit memos that are applied to the invoice or invoice lines.

#### Signature

`public Integer totalCreditMemoApplications {get; set;}`



#### Property Value

Type: Integer

### `totalPaymentApplications`

Get the number of payments that are applied to invoices and invoice lines.

#### Signature

`public Integer totalPaymentApplications {get; set;}`



#### Property Value

Type: Integer

