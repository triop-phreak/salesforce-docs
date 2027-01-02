---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ef228ffec22f2f3e201a0cba031ed1a449dbb5b1acaed2f384101c6640c5286b
title: Financial Holding DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/dmos/c360dm-financial-holding-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-financial-holding-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a33d6461bd284164126aea096d5dbf68fc62cc86a6328b66e5636eea8c86863b
products:
  - Data 360
---
# Financial Holding DMO

The Financial Holding DMO represents the financial holdings associated with an account or a financial account.

## API Name

`ssot__FinancialHolding__dlm`

## Category

Profile

## Primary Subject Area

Financial Account

## Primary Key Label

Financial Holding ID (`ssot_Id_c`).

## Relationships

| DMO Label         | DMO Field Label       | Cardinality       | Related DMO Label  | Related DMO Field Label | Data Bundle or Origin    |
| ----------------- | --------------------- | ----------------- | ------------------ | ----------------------- | ------------------------ |
| Financial Holding | Account ID            | Many To One (N:1) | Account            | ID                      | Financial Services Cloud |
| Financial Holding | Financial Account ID  | Many To One (N:1) | Financial Account  | ID                      | Financial Services Cloud |
| Financial Holding | Financial Security ID | Many To One (N:1) | Financial Security | ID                      | Financial Services Cloud |

## Fields

| Label                       | API Name                            | Description                                                             | Data Type | Data Bundle or Origin    |
| --------------------------- | ----------------------------------- | ----------------------------------------------------------------------- | --------- | ------------------------ |
| Account ID                  | `ssot__AccountId__c`                | The associated account.                                                 | Text      | Financial Services Cloud |
| Change Percent              | `ssot__ChangePercent__c`            | The percentage change in price.                                         | Number    | Financial Services Cloud |
| Currency                    | `ssot__Currency__c`                 | The currency associated with the price.                                 | Text      | Financial Services Cloud |
| Description                 | `ssot__Description__c`              | The financial holding description.                                      | Text      | Financial Services Cloud |
| Equity Category             | `ssot__EquityCategory__c`           | The financial holding category.                                         | Text      | Financial Services Cloud |
| Financial Account Id        | `ssot__FinancialAccountId__c`       | The associated financial account.                                       | Text      | Financial Services Cloud |
| Financial Holding Class     | `ssot__FinancialHoldingClass__c`    | The financial holding class.                                            | Text      | Financial Services Cloud |
| Financial Holding Sub Class | `ssot__FinancialHoldingSubClass__c` | The financial holding sub class.                                        | Text      | Financial Services Cloud |
| Financial Security ID       | `ssot__FinancialSecurityId__c`      | The associated security.                                                | Text      | Financial Services Cloud |
| Gain Loss Amount            | `ssot__GainLossAmount__c`           | The gain or loss amount.                                                | Number    | Financial Services Cloud |
| Holding Count               | `ssot__HoldingCount__c`             | The number of holdings purchased.                                       | Number    | Financial Services Cloud |
| Financial Holding ID        | `ssot__Id__c`                       | The primary key.                                                        | Text      | Financial Services Cloud |
| Market Value Amount         | `ssot__MarketValueAmount__c`        | The holding market value.                                               | Number    | Financial Services Cloud |
| Name                        | `ssot__Name__c`                     | The financial holding name.                                             | Text      | Financial Services Cloud |
| Purchase Price Amount       | `ssot__PurchasePriceAmount__c`      | The holding purchase price.                                             | Number    | Financial Services Cloud |
| Source System Identifier    | `ssot__SourceSystemIdentifier__c`   | The ID that uniquely identifies the holding in an external data source. | Text      | Financial Services Cloud |
