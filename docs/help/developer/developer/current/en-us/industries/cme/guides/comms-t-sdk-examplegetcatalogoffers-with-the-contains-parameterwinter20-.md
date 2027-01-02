---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4c41d9764b050cef28f9e3e8ac3ff8dbb959be8e5019bd71b8fcfce4650b51ae
title: "SDK Example: getCatalogOffers with the contains parameter (Winter '20)"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme/guides/comms-t-sdk-examplegetcatalogoffers-with-the-contains-parameterwinter20-.md
canonical_url: https://developer.salesforce.com/docs/industries/cme/guide/comms-t-sdk-examplegetcatalogoffers-with-the-contains-parameterwinter20-.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 453a14702d9f7110329627153e6f93be7f903fe2ccfe57c58f5568038bb52237
products:
  - Industry Solutions
---
# SDK Example: getCatalogOffers with the `contains` parameter (Winter '20)

Use the example SDK code in this topic to get catalog offers with the `contains` parameter.

```nolang
// Instantiate the input object for getOffers to specify parameters
const input = digitalCommerce.createGetOffersInput();
input.catalogCode = "Phones"; // use your Catalog Code
input.offset = 0; // use for pagination - optional
input.pageSize = 5; // use for pagination - optional
input.contains = "iPhone8"; // find all offers that CONTAIN "iPhone8" - optional
input.customFields = ["customAttribute__c"]; // optional field which returns custom fields for given keys
input.secureApiCall = false; // set to true if needs secure api calls without context parameters and session key.

// Invoke GetContainsProducts API via method getOffers()
digitalCommerce
 .getOffers(input)
 .then(result => {
   Logger.info("vlocity get offers anonymous user rest call" + result);
 })
 .catch(error => {
   Logger.info("get offers anonymous user rest call failed" + error);
 });
```

Possible error conditions:

"GetOffersInput::getAPIPath() must have catalogCode."

"GetOffersContainsInput::getAPIPath() should not have both sortBy and contains."

"GetOffersInput::getAnonymousRestUrl() must have catalogCode."

"GetOffersContainsInput::getAnonymousRestUrl() should not have both sortBy and contains."
