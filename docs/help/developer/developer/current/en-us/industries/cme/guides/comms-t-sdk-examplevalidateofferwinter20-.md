---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0c47bd8138ed2f03c2ebb1bc09b2806f9cc0bde568388026c9d2794da8633058
title: "SDK Example: ValidateOffer (Winter '20)"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme/guides/comms-t-sdk-examplevalidateofferwinter20-.md
canonical_url: https://developer.salesforce.com/docs/industries/cme/guide/comms-t-sdk-examplevalidateofferwinter20-.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7eba892c4d0f91a7fdddf626b6a131aa5da01b5962518412689f0dfb6f3b2c74
products:
  - Industry Solutions
---
# SDK Example: ValidateOffer (Winter '20)

Use the example SDK code in this topic to validate an offer.

```nolang
// Instantiate the input object for validateOffer to specify parameters
const input = digitalCommerce.createValidateOfferInput();
input.catalogCode = "Phones"; // use your Catalog Code
input.offerCode = "iPhoneX"; // use your Offer Code

// input.offerConfiguration: use digitalCommerce.getSelectedOffer(offerCode)
input.offerConfiguration = digitalCommerce.getSelectedOffer(offerCode);
input.customFields = ["customAttribute__c"]; // optional field which returns your custom attributes or any given keys
input.secureApiCall = false; // set to true if needs secure api calls without context parameters and session key.
// Invoke ConfigureOfferDetails API via method validateOffer()
digitalCommerce
  .validateOffer(input)
  .then(response => {
    Logger.info(
      "vlocity validate offer for anonymous user" + JSON.stringify(response)
    );
  })
  .catch(error => {
    Logger.info("vlocity validateOffer for anonymous user failed" + error);
  });

```

Possible error conditions:

"ValidateOfferInput::getAPIPath() must have catalogCode."

"ValidateOfferInput::getAPIPath() must have offerCode."

"ValidateOfferInput::getPostBody() must have productConfiguration."
