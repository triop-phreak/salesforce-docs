---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bf0857d092f99f2eb4e960bcbaf1c58c094aef88ac036a3ebd444a0ce8c66716
title: "SDK Example: Update Items in Basket (Winter '20)"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme/guides/comms-t-sdk-exampleupdate-items-in-basketwinter20-.md
canonical_url: https://developer.salesforce.com/docs/industries/cme/guide/comms-t-sdk-exampleupdate-items-in-basketwinter20-.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 79a7fc19bdc2bcb7739c5eacfb0bf864d458efd67ed6b19e4786107e085d015c
products:
  - Industry Solutions
---
# SDK Example: Update Items in Basket (Winter '20)

Use the example SDK code in this topic to update items in a basket.

```nolang
// Instantiate the input object for AddToCartInput to specify parameters
let input = Object.assign(
  this.digitalCommerceSDK.createUpdateItemsInCartInput(),
  {
    catalogCode: "Phones",
    basketkey: "01tf2000007Rb9JAAS",
    basketAction: "updateBasket",
    bundleContextKey: "",
    lineItemKey: "",
    quantity: 2,
    customFields: ["customAttribute__c"]
  }
);
this.digitalCommerceSDK
  .updateItemsInCart(input)
  .then(response => {
    Logger.info(
      "Vlocity digital commerce updateItemsInCart for anonymous user: " +
        JSON.stringify(response)
    );
  })
  .catch(error => {
    Logger.info("updateItemsInCart action failed: ", error);
  });

```

Possible error conditions:

"UpdateItemsInCart::getAPIPath() must have catalogCode."

"UpdateItemsInCart::getAnonymousSiteRestUrl() must have catalogCode."

"UpdateItemsInCart::getRequestPayload() must have basketAction."

"UpdateItemsInCart::getRequestPayload() must have lineItemKey when basketAction is 'updateBasket'."

"UpdateItemsInCart::getRequestPayload() must have basketkey when basketAction is 'updateBasket'."

"UpdateItemsInCart::getRequestPayload() must have bundleContextKey when basketAction is 'updateBasket'."
