---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 85a5d5ea2f779cee59c9e4e8b1d3dc688ca7e3cbca21248159e72ef2acc0e397
title: Party Financial Liability DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/dmos/c360dm-party-financial-liability-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-party-financial-liability-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c71fe6003f76453d983baa79142cf9f45b53b731d995fdf6cc4c30a218eade73
products:
  - Data 360
---
# Party Financial Liability DMO

The Party Financial Liability DMO represents a financial liability associated with an individual or an organization, such as a mortgage or loan.

## API Name

`ssot__PartyFinancialLiability__dlm`

## Category

Profile

## Primary Subject Area

Financial Account

## Primary Key Label

Party Financial Liability ID (`ssot_Id_c`).

## Relationships

| DMO Label                 | DMO Field Label | Cardinality       | Related DMO Label | Related DMO Field Label | Data Bundle or Origin    |
| ------------------------- | --------------- | ----------------- | ----------------- | ----------------------- | ------------------------ |
| Party Financial Liability | Party ID        | Many To One (N:1) | Party             | ID                      | Financial Services Cloud |

## Fields

| Label                        | API Name                             | Description                                       | Data Type | Data Bundle or Origin    |
| ---------------------------- | ------------------------------------ | ------------------------------------------------- | --------- | ------------------------ |
| Currency                     | `ssot__Currency__c`                  | The associated currency.                          | Text      | Financial Services Cloud |
| Description                  | `ssot__Description__c`               | The description of the party financial liability. | Text      | Financial Services Cloud |
| End Date                     | `ssot__EndDate__c`                   | The effective end date of the market value.       | Date Time | Financial Services Cloud |
| Financial Liability Type     | `ssot__FinancialLiabilityType__c`    | The type of the financial liability.              | Text      | Financial Services Cloud |
| Party Financial Liability Id | `ssot__PartyFinancialLiabilityId__c` | The primary key.                                  | Text      | Financial Services Cloud |
| Market Value                 | `ssot__MarketValue__c`               | The market value of the liability.                | Number    | Financial Services Cloud |
| Name                         | `ssot__Name__c`                      | The name of the party financial liability.        | Text      | Financial Services Cloud |
| Party ID                     | `ssot__PartyId__c`                   | The associated party who owns the liability.      | Text      | Financial Services Cloud |
| Start Date                   | `ssot__StartDate__c`                 | The effective start date of the market value.     | Date Time | Financial Services Cloud |
| Valuation Date               | `ssot__ValuationDate__c`             | The date on which the market value was captured.  | Date Time | Financial Services Cloud |
