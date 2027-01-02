---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 38cf0d413839ef8071b3f6be023fa6f9aa833587f5f89ff564dadb7d6394d112
title: ReportCurrency Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-reports/reportcurrency/apex-class-reports-reportcurrency.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-reports-reportcurrency.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 27437a79d5fe8a02647cdff9363281c76011bb8ff0176de40d06e70e268cde95
products:
  - Salesforce Platform
---

# ReportCurrency Class

Contains information about a currency value, including the amount and currency code.

## Namespace

[Reports](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-reports.md)

## ReportCurrency Methods

The following are methods for `ReportCurrency`. All are instance methods.

-   **[getAmount()](#getamount)**  


    Returns the amount of the currency value.

-   **[getCurrencyCode()](#getcurrencycode)**  


    Returns the report currency code, such as USD, EUR, or GBP, for an organization that has multicurrency enabled. The value is `null` if the organization does not have multicurrency enabled.


### getAmount()

Returns the amount of the currency value.

#### Syntax

`public Decimal getAmount()`



#### Return Value

Type: [Decimal](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/decimal/apex-methods-system-decimal.md#decimal-class)

### getCurrencyCode()

Returns the report currency code, such as USD, EUR, or GBP, for an organization that has multicurrency enabled. The value is `null` if the organization does not have multicurrency enabled.

#### Syntax

`public String getCurrencyCode()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

