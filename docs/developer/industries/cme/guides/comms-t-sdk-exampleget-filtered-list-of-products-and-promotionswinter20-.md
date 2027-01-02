---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0d0f0cf96b2b12d1b8281d3f4ad374e246d72d3835149367aa70df378511b6c9
title: "SDK Example: Get Filtered List of Products and Promotions (Winter '20)"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme/guides/comms-t-sdk-exampleget-filtered-list-of-products-and-promotionswinter20-.md
canonical_url: https://developer.salesforce.com/docs/industries/cme/guide/comms-t-sdk-exampleget-filtered-list-of-products-and-promotionswinter20-.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c19da8f30202dab1377f145acfdaade410aa4e44e7ae3e6279ae00d9051fdc34
products:
  - Industry Solutions
---
# SDK Example: Get Filtered List of Products and Promotions (Winter '20)

Use the example SDK code in this topic to retrieve a filtered list of products and promotions.

```nolang
// Instantiate the input object for getOffers to specify parameters.
const input = digitalCommerce.createGetOffersInput();
input.catalogCode = "Phones"; // use your Catalog Code
input.returnPromotion = true; //  If undefined return both products and promotions, If true return only promotions, If false return only products - optional

// Invoke GetOffersByCatalog API via method getFilteredOffersList()
digitalCommerce
  .getFilteredOffersList(input)
  .then(result => {
    Logger.info(
      "vlocity get catalog filtered offers list anonymous user rest call" +
        result
    );
  })
  .catch(error => {
    Logger.info("get catalog offers anonymous user rest call failed" + error);
  });
```

Possible error conditions:

"GetCatalogOffersInput::getAPIPath() must have catalogCode."

"GetCatalogOffersInput::getAnonymousRestUrl() must have anonymousSiteUrl."

"GetCatalogOffersContainsInput::getAPIPath() should not have both sortBy and contains."

"GetCatalogOffersContainsInput::getAnonymousRestUrl() should not have both sortBy and contains."
