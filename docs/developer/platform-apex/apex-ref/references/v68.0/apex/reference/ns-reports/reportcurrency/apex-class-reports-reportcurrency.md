---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e8c836bf9bd00a30551402c1c422115ba5fef149e52ac240828c244a8ca2ed84
title: ReportCurrency Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-reports/reportcurrency/apex-class-reports-reportcurrency.md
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

