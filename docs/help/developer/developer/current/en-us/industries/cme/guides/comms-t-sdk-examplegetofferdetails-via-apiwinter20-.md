---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f54da46d51604bee49e38503f08a890dd646a374c5b11ce13cee3ab2f81a10fe
title: "SDK Example: getOfferDetails via API (Winter '20)"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme/guides/comms-t-sdk-examplegetofferdetails-via-apiwinter20-.md
canonical_url: https://developer.salesforce.com/docs/industries/cme/guide/comms-t-sdk-examplegetofferdetails-via-apiwinter20-.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 58bedb07a5cf25ed96e96785168b2d7707a590b3cb61ef8b78b6d5f46f6d4a43
products:
  - Industry Solutions
---
# SDK Example: getOfferDetails via API (Winter '20)

Use the example SDK code in this topic to get offer details through the AP.

```nolang
// Instantiate the input object for getOfferDetails to specify parameters
const input = digitalCommerce.createGetOfferInput();
input.catalogCode = "Phones"; // use your Catalog Code
input.offerCode = "iPhoneXS"; // use your Offer Code
input.cacheable = false; // Optional Flag to indicate if the sdk call should be cached. Default is false.
input.reload = false; // Optional Boolean flag to discard cache and call the api again. Default is false.
input.isLoggedIn = true; // use to fetch offers based on given accountId - optional
input.context = '{"accountId":"ACCOUNT ID"}'; // use to fetch offers based on given context params - optional
input.customFields = ["customAttribute__c"]; // optional field which returns your custom attributes or any given keys

// Invoke GetOfferDetails API via method getOfferDetails()
digitalCommerce
  .getOffer(input)
  .then(response => {
    Logger.info("vlocity get offer anonymous user rest call" + response);
  })
  .catch(error => {
    Logger.info("get offer anonymous user rest call failed" + error);
  });

```

Possible error conditions:

"GetOfferInput::getAPIPath() must have catalogCode."

"GetOfferInput::getAPIPath() must have offerCode."
