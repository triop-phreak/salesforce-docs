---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ff1fe799f2ba9cf32c64bc7a068668145e24b1a2b77601a89f2824e8cf84b94b
title: "Commerce: Web Store Mapping"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/mappings/c360dm-commerce-webstore.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-commerce-webstore.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 16af0f330dff1cfee7102136b4e97ca8463896f60071286574ef77a754da335c
products:
  - Data 360
---
# Commerce: Web Store Mapping

After a data stream is deployed, the Commerce data bundle automatically maps data from Commerce Cloud to data model objects (DMO)s in Data 360. Web Store data represents a Direct-to-Consumer (D2C) commerce store selling products to the public.

## DLO to DMO Mapping

These data mappings relate to the WebStore object included in the Salesforce Commerce connector and how that data connects to DMOs.

| DLO Field                   | DLO Field Data Type | DMO      | DMO Field Name          |
| --------------------------- | ------------------- | -------- | ----------------------- |
| Id                          | ID                  | Webstore | id                      |
| Name                        | String              | Webstore | Name                    |
| CurrencylsoCode             | picklist            | Webstore | CurrencyId              |
| Description                 | textarea            | Webstore | Description             |
| Type                        | Picklist            | Webstore | WebStoreTypeId          |
| DefaultLanguage             | Picklist            | Webstore | DefaultLanguageId       |
| SupportedLanguages          | textarea            | Webstore | SupportedLanguagesText  |
| SupportedCurrencies         | textarea            | Webstore | SupportedCurrenciesText |
| OptionsGuestBrowsingEnabled | boolean             | Webstore | IsGuestBrowsingEnabled  |
