---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2c4268df8386c8132770a757cc618e26f551206968bc6b921a6d316e17a99655
title: Order Management Web Store Records for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_impl_webstores.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_impl_webstores.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cfd6789ed5b23ec7ccb0f086e1abc603b27413524bfde15dbcd22a3a7d66b093
description: Both the Even Exchange and the Order on Behalf Of flows require users to select a web store record that represents their B2C Commerce storefront. Order Management creates the required web store records for you. These system-generated web store records set the LocationType to Virtual. If you want to control the location or change other fields, you can create your own web store records.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Order Management Web Store Records for B2C Commerce

Both the Even Exchange and the Order on Behalf Of flows require users to select a web store record that represents their B2C Commerce storefront. Order Management creates the required web store records for you. These system-generated web store records set the LocationType to Virtual. If you want to control the location or change other fields, you can create your own web store records.

If your store supports multiple currencies, create a web store record for each possible combination of currency and locale that can appear in order data.

An order’s currency code and locale ID are matched with the web store IsoCurrencyCode and DefaultLanguage fields, respectively. Thus, in Business Manager Site Settings, you can select only locales that match valid values for the web store DefaultLanguage. You can’t select “default.” For details about supported languages, see [WebStore](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_webstore.htm) in the Object Reference for Salesforce and Lightning Platform.

To create a web store record, you must be assigned the Operations Manager permission set. You can’t create a web store with the required values in the Salesforce UI, so use a tool like Postman or Apex code. Define these properties.

- Name: Any unique name
- CurrencyIsoCode: Required for storefronts that support multiple currencies. This value matches the currency code in order data.
- DefaultLanguage: Required for storefronts that support multiple languages. This value matches the locale ID in order data.
- DefaultTaxLocaleType: NET or GROSS
- ExternalReference: Use the format instanceId + @ + siteId. For example, abc\_123@SiteGenesis
- LocationId: Optional. If you don’t specify a location, the system creates a location and sets this value to its ID. In that case, it sets the new location’s LocationType field to Virtual and its ExternalReference field to null. If you include any custom validations for the Location object, they must account for these values.
- SupportedCurrencies: Required for storefronts that support multiple currencies. Include only one value, which must match CurrencyIsoCode.
- SupportedLanguages: Required for storefronts that support multiple languages. Include only one value, which must match DefaultLanguage.
- Type: B2CE

Here’s an Apex code example for creating a web store.

```java
WebStore createWebStore( String name, String instanceId, String siteId ) {
    WebStore store = new WebStore(
        Name = name, 
        // Either NET or GROSS
        DefaultTaxLocaleType = 'NET',
        // Format expected is instanceId@siteId; example abc_123@SiteGenesis
        // If multicurrency is enabled then uncomment these lines:
        //CurrencyIsoCode = 'USD',
        //DefaultLanguage = 'en_US',
        //SupportedCurrencies = 'USD',
        //SupportedLanguages 'en_US',
        ExternalReference = instanceId + '@' + siteId,
        Type = 'B2CE');
            
    return store;
} 

WebStore webStoreRecord = createWebStore('Apex1 WebStore', 'abc_123', 'SiteGenesis');
insert webStoreRecord;
```

Here’s a multicurrency example. Let’s say that you have one site that supports US orders in US dollars. A second site supports UK orders in pounds or euros, and also supports French orders in euros. Create four web stores with these values.

       
| Name | External​Reference | Currency​IsoCode | Default​Language | DefaultTax​LocaleType | Supported​Currencies | Supported​Languages | Type |
| --- | --- | --- | --- | --- | --- | --- | --- |
| SiteGenesis USD | abc\_123@​SiteGenesis | USD | en\_US | NET | USD | en\_US | B2CE |
| SiteGenesis​Global GBP en | abc\_123@​SiteGenesis​Global | GBP | en\_GB | GROSS | GBP | en\_GB | B2CE |
| SiteGenesis​Global EUR fr | abc\_123@​SiteGenesis​Global | EUR | fr\_FR | GROSS | EUR | fr\_FR | B2CE |
| SiteGenesis​Global EUR en | abc\_123@​SiteGenesis​Global | EUR | en\_GB | GROSS | EUR | en\_GB | B2CE |

#### See Also

- [Implement Order Management](https://help.salesforce.com/s/articleView?id=commerce.om_impl_intro.htm&release=264.0.0&type=5 "Order Management can run with all Commerce products. After configuration, there are some additional steps B2C Commerce orgs must take to link their stores with Order Management.")