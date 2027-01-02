---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ea086feda6373e5c6f8f74c0573b220d6803bc9f5d46c8a48a62216d7e1efdcc
title: OCAPI Flash
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/b2c-commerce/references/ocapi/current/flash.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-commerce-ocapi/flash.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0222dc71ff087cc6c547e54981f36af4aae5530ab16126ed1e44312be8d012dd
products:
  - B2C Commerce
---
# OCAPI Flash

Flash is a property of documents and contains special information about the document.




Such information could be:

- a message that the basket contains a product that is no more available.
- a message that the basket contains a product that has no price.
- ... and so on.

It’s currently only used at the basket document. The presence of a flash indicates a reason why the basket can’t yet be submitted. See examples of basket resource.




In the Scripting API, flashes can be read from, added to or removed from a document using the methods addFlash, removeFlash, and flashes or getFlashes(). Flashes can be added to any object within the structure of the document - for example a flash may be added to the baskets billing address with the path `$.post_code` or to one of the baskets product items with path `$.adjusted_price`. Before sending the response to the client, such flashes are aggregated to the document and their paths are adjusted appropriately, in our example to `$.billing_address.post_code` and `$.product_items[0].adjusted_price`.

Example usage showing addition, listing, and removal of flashes:

```javascript
exports.validateBasket = function(basketResponse) {
     basketResponse.addFlash({
       type: "MyType",
       message: "My message",
       path: "my_path",
       details: {
           "k1": "v1",
           "k2": "v2"
       }
    });
    var flashToRemove;
    for each(f in basketResponse.flashes) {
      if (f.type == "SomeOtherType") {
        flashToRemove = f;
      }
    }
    if (flashToRemove != null) {
       basketResponse.removeFlash(flashToRemove);
    }
}

```
