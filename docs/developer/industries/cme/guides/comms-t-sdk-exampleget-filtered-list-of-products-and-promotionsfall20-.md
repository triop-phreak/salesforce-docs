---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8c3da2dac4f6ac25c52f071ddc3aa359a6e663c054395801a332f69cadd5859b
title: "SDK Example: Get filtered list of products and promotions (Fall '20)"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme/guides/comms-t-sdk-exampleget-filtered-list-of-products-and-promotionsfall20-.md
canonical_url: https://developer.salesforce.com/docs/industries/cme/guide/comms-t-sdk-exampleget-filtered-list-of-products-and-promotionsfall20-.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cd9662cab637eeea63b10c2eeceec85d9f6862d19607a782a51905f5ee15b767
products:
  - Industry Solutions
---
# SDK Example: Get filtered list of products and promotions (Fall '20)

Use the example SDK code in this topic to retrieve a list of products and promotions.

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
