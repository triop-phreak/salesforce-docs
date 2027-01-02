---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d1601965181045d98a9e35a9231fbcf1a3e149441290f1d6dc8d77ed84f1611f
title: Request Personalization Through the Sitemap
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/einstein-personalization/einstein-personalization/guides/web-integration/request-personalization-through-sitemap.md
canonical_url: https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/request-personalization-through-sitemap.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ff7d78096e748db45f921fcd7405a6629c38740c4148733c185e7e7658828250
products:
  - Salesforce Personalization
---
# Request Personalization Through the Sitemap

The Personalization property of the `SalesforceInteractions` object enables you to interact with the Decisioning API and request for one or more personalizations for personalization points on your Sitemap.

To fetch personalized data, call the `fetch` method on the `Personalization` property. The `fetch` method accepts an array of personalization point names as parameters.

If you have more than one data space, you must define a data space you'd like to use in the `fetch` method within the `SalesforceInteractions.init` function, as shown in the following example. If you don't define a data space, the `fetch` method uses the `default` dataspace.

```javascript
SalesforceInteractions.init({
  consents: [],
  personalization: {
    dataspace: "personalizationDemo",
  },
});
```

In the following example, we request personalizations for the `home_hero` and `home_recommendations` personalization points.

```javascript
SalesforceInteractions.Personalization.fetch(["home_recommendations", "home_hero"]).then(
  (personalizationResponse) => {
    // Custom logic to render personalization on the website
    console.log("Personalization Response", personalizationResponse);
  },
);
```

The `fetch` method returns a Promise. After the Promise is resolved, the arrow function `(personalizationResponse) => { ... }` is executed. Within the arrow function, you can implement your own custom logic to render the fetched personalized data on your website. In the preceding example, the code simply logs the `personalizationResponse` object to the console using `console.log()`.

The `personalizationResponse` object in the preceding example represents the response received from the Decisioning API. For successful personalizations, the response object contains personalized data for the personalization points specified in the request.

The following is an example of personalized data received from the Decisioning API.

```json
"personalizations": [
   {
      "personalizationId": "96c4a971-71f5-4779-a82d-2c72dfa964fe",
      "requestId": "c73e348d-3336-4ed4-90f5-c3ed63280e10",
      "individualId": "ba8f56683e2ca01c",
      "dataSpace": "default",
      "personalizationPointId": "9ppSG00000004I9YAI",
      "personalizationPointName": "home_recommendations",
      "dmoName": "ssot__GoodsProduct__dlm",
      "data": [
            {
               "ssot__IsSellable__c": "Y",
               "ssot__AgeId__c": "",
               "KQ_PrimaryProductCategory__c": " ",
               "ssot__BrandId__c": "NTO",
               "ssot__Id__c": "6010042",
               "ssot__DataSourceId__c": "nto_product_data",
               "KQ_Id__c": " ",
               "ImageUrl__c": "https://www.northerntrailoutfitters.com/dw/image/v2/BDPX_PRD/on/demandware.static/-/Sites-nto-alpine-nutrition/default/dwf19b5e9c/images/hi-res/go-brew.jpg",
               "ssot__ColorId__c": "",
               "ssot__FabricId__c": "",
               "personalizationContentId": "96c4a971-71f5-4779-a82d-2c72dfa964fe:0",
               "PurchaseUrl__c": "https://www.northerntrailoutfitters.com/default/gobrew-connected-coffee-machine-6010042.html",
               "ssot__PrimaryProductCategory__c": "Coffee Machines",
               "ssot__Name__c": "GoBrew Connected Coffee Machine",
               "ssot__GenderId__c": "",
               "ssot__ProductSKU__c": "6010042",
               "GoodsProductSales__cio": "[{TotalSoldUnits__c=43.0, ProductId__c=6010042}]"
            }
      ]
   }
]
```
