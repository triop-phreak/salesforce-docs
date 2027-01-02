---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 714e19adafcee68536818a7926e5e2df908621f7854dbe9545ef9feae3b094f4
title: Party Financial Asset DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/dmos/c360dm-party-financial-asset-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-party-financial-asset-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5274fe33fbc57e0a4303d3d1be3570d5035b06e7cb9bb5385db70159e7a4a575
products:
  - Data 360
---
# Party Financial Asset DMO

The Party Financial Asset DMO represents a financial asset associated with an individual or an organization, such as owned property.

## API Name

`ssot__PartyFinancialAsset__dlm`

## Category

Profile

## Primary Subject Area

Financial Account

## Primary Key

Party Financial Asset ID (`ssot__Id__c`)

## Relationships

| DMO Label             | DMO Field Label | Cardinality       | Related DMO Label | Related DMO Field Label | Data Bundle or Origin    |
| --------------------- | --------------- | ----------------- | ----------------- | ----------------------- | ------------------------ |
| Party Financial Asset | Party ID        | Many To One (N:1) | Party             | ID                      | Financial Services Cloud |

## Fields

| Label                    | API Name                      | Description                                      | Data Type | Data Bundle or Origin    |
| ------------------------ | ----------------------------- | ------------------------------------------------ | --------- | ------------------------ |
| Currency                 | `ssot__Curency__c`            | The associated currency.                         | Text      | Financial Services Cloud |
| Description              | `ssot__Description__c`        | The description of the party financial asset.    | Text      | Financial Services Cloud |
| End Date                 | `ssot__EndDate__c`            | The effective end date of the market value.      | Date Time | Financial Services Cloud |
| Financial Asset Type     | `ssot__FinancialAssetType__c` | The type of financial asset.                     | Text      | Financial Services Cloud |
| Party Financial Asset Id | `ssot__Id__c`                 | The primary key.                                 | Text      | Financial Services Cloud |
| Market Value             | `ssot__MarketValue__c`        | The market value of the asset.                   | Number    | Financial Services Cloud |
| Name                     | `ssot__Name__c`               | The name of the party financial asset.           | Text      | Financial Services Cloud |
| Party ID                 | `ssot__PartyId__c`            | The party who owns the asset.                    | Text      | Financial Services Cloud |
| Start Date               | `ssot__StartDate__c`          | The effective start date of the market value.    | Date Time | Financial Services Cloud |
| Valuation Date           | `ssot__ValuationDate__c`      | The date on which the market value was captured. | Date Time | Financial Services Cloud |
