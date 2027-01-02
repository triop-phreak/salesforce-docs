---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8e8ffb76f3c8cefe1fb1c6b694caebf4f031064ca7c2233ac8f1322526186d5d
title: "SDK Example: Checkout Cart (Winter '20)"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme/guides/comms-t-sdk-examplecheckout-cartwinter20-.md
canonical_url: https://developer.salesforce.com/docs/industries/cme/guide/comms-t-sdk-examplecheckout-cartwinter20-.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: af80527b9c8518158a348b7a5e12ccda5e969249e52292519ad3b0f47b30a32e
products:
  - Industry Solutions
---
# SDK Example: Checkout Cart (Winter '20)

Use the example SDK code in this topic to check out a cart.

```nolang
// Instantiate the input object for checkoutCart to specify parameters
const input = digitalCommerce.checkoutCartInput();
input.catalogCode = "Mobiles"; // use your Catalog Code
input.accountId = "001f200001eSlhe"; // use your account Id
input.cartContextKey = "d5ff11cccd19472ca7c21fa80bc93d2a";

// Used in Checkout process to persist shopping cart content into SF Database
digitalCommerce
  .checkoutCart(input)
  .then(response => {
    Logger.info(
      "Vlocity digital commerce checkout cart for anonymous user: " +
        JSON.stringify(response)
    );
  })
  .catch(error => {
    Logger.info("checkout cart for anonymous user rest call failed" + error);
  });


```

Possible error conditions:

"checkoutCartInput::getAPIPath() must have catalogCode."

"checkoutCartInput::getAPIPath() must have accountId."

"checkoutCartInput::getAnonymousSiteRestUrl() must have catalogCode."

"checkoutCartInput::getAnonymousSiteRestUrl() must have accountId."

"checkoutCartInput::getRequestPayload() must have cartContextKey."
