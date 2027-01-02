---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2ce0225f782133994d06018eb3f6ad505f9508fff21c3ce755a7251679c5c183
title: "SDK Example: Add to Cart with No Configuration Changes (Winter '20)"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme/guides/comms-t-sdk-exampleadd-to-cart-with-no-configuration-changeswinter20-.md
canonical_url: https://developer.salesforce.com/docs/industries/cme/guide/comms-t-sdk-exampleadd-to-cart-with-no-configuration-changeswinter20-.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3701613615d994aeb855e9aa44250420e8bf20f4453acb514a218cbec82665ea
products:
  - Industry Solutions
---
# SDK Example: Add to Cart with No Configuration Changes (Winter '20)

Use the example SDK code in this topic to add an already configured item to a cart.

```nolang
// Instantiate the input object for addToCart to specify parameters
const input = digitalCommerce.createAddToCartInput();
input.catalogCode = "Mobiles"; // use your Catalog Code
input.basketAction = "AddWithNoConfig"; // adding an offer that has not been configured (no change in its json structure from getOfferDetails) to cart
input.offerCode = "iPhone8Offer"; // use your Offer Code to be added to cart
input.customFields = ["customAttribute__c"]; // optional field which returns custom fields for given keys

// Invoke Cart API via method addToCart()
digitalCommerce
  .addToCart(input)
  .then(response => {
    Logger.info(
      "Vlocity digital commerce addToCart with basketAction=AddWithNoConfig for anonymous user: " +
        JSON.stringify(response)
    );
    return response;
  })
  .catch(error => {
    Logger.error(
      "addToCart() with basketAction=AddWithNoConfig failed" + error
    );
  });

```

Possible error conditions:

"AddTocartInput::getAPIPath() must have catalogCode."

"AddTocartInput::getAnonymousSiteRestUrl() must have catalogCode."

"AddTocartInput::getRequestPayload() must have basketAction."

"AddTocartInput::getRequestPayload() must have offerCode."

"AddTocartInput::getRequestPayload() must have offer when basketAction is 'AddWithNoConfig'."
