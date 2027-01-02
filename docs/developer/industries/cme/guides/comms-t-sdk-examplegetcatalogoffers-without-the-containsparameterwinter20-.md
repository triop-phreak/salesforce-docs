---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3b644b6df055d2dd05f4f3d53d9a69182b0b42ee324825dac3db1f3665e4724b
title: "SDK Example: getCatalogOffers without the contains parameter (Winter '20)"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme/guides/comms-t-sdk-examplegetcatalogoffers-without-the-containsparameterwinter20-.md
canonical_url: https://developer.salesforce.com/docs/industries/cme/guide/comms-t-sdk-examplegetcatalogoffers-without-the-containsparameterwinter20-.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2a9f1b94de3150b7fe6cf814fd346d5d37171ff7abc18f5c3cfc337e54f4542d
products:
  - Industry Solutions
---
# SDK Example: getCatalogOffers without the contains parameter (Winter '20)

Use the example SDK code in this topic to getCatalogOffers without the `contains` parameter.

```nolang
// Instantiate the input object for getCatalogOffers to specify parameters
const input = digitalCommerce.createGetOffersInput();
input.catalogCode = "Phones"; // use your Catalog Code
input.offset = 0; // use for pagination - optional
input.pageSize = 5; // use for pagination - optional
input.isLoggedIn = true; // use to fetch offers based on given accountId - optional
input.secureApiCall = false; // set to true if needs secure api calls without context parameters and session key.
input.context = '{"accountId":"ACCOUNT ID", "contractId":"CONTRACT ID"}'; // use to fetch offers based on context params - optional
input.includeAttributes = ["ishidden__c", "customAttribute__c"]; //includeExtraOfferAttributes as part of the query string of the API which includes extra passed attributes with default attributes in Offer - optional
input.customFields = ["customAttribute__c"]; // optional field which returns custom fields for given keys

// Invoke GetOffersByCatalog API via method getCatalogOffers()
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

"GetOffersInput::getAnonymousRestUrl() must have catalogCode."
