---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 939cd093cc655d5b9b416d4d12162bfde1a7a9bbc1debbbc8d33c57486449ce8
title: Comparison Shopping
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/guides/web-integration/comparison-shopping.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/guide/comparison-shopping.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a18b29f084b3980d619486194a698087dfdebdb78ea8463ff48b0efd50fccb53
products:
  - Salesforce Personalization
---
# Comparison Shopping

Comparison Shopping is a specific type of action that occurs whenever a visitor copies a product name onto their clipboard and then leaves the page. By tracking this action, you can identify visitors who look up a product's price on your website and then compares it with prices of the same or similar products across other websites and online suppliers. While there are a number of ways to implement tracking for comparison shopping behavior for business users of Marketing Cloud Personalization, we highly recommend doing so in the Sitemap for a Personalization dataset.

After it is implemented, business users can then track comparison shopping actions either for segmentation or to render campaigns triggered by comparison shopping actions (as long as those actions contain the necessary content zone used by the Template in that Campaign).

**note:** To know more about the business uses of Comparison Shopping, see [Comparison Shopping](https://help.salesforce.com/s/articleView?id=mc_pers_web_campaign_comparison_shopping) on Salesforce Help.

This article explains how you can implement the tracking of Comparison Shopping actions in a Personalization Sitemap.

## Prerequisites

Before implementing Comparison Shopping tracking using the following example as reference, ensure that your Personalization Sitemap is functional and has at least one working `pageType`.

For more information, refer to the [Personalization Web Integration](https://developer.salesforce.com/docs/marketing/personalization/web-integration.md) documentation.

### Comparison Shopping as a Listener

Although there are other ways to set up a Comparison Shopping action, we advise using a [Listener](https://developer.salesforce.com/docs/marketing/personalization/guide/sitemapping-getting-started.md#listeners). The following are namespace-specific examples of setting up a listener that targets the element containing the product name.

```javascript
// definition of SalesforceInteractions.ComparisonShopping
SalesforceInteractions.ComparisonShopping = (() => {
  let productNameCopied = false;

  const bindComparisonShoppingCopy = (event) => {
    SalesforceInteractions.cashDom(event.currentTarget).on("copy.evgComparisonShopping", () => {
      try {
        productNameCopied = true;
      } catch (e) {
        SalesforceInteractions.sendException(e, "bindComparisonShopping: copy event");
      }
    });
  };

  const bindComparisonShoppingBlur = () => {
    try {
      SalesforceInteractions.cashDom(window).on("blur.evgComparisonShopping", () => {
        if (productNameCopied) {
          SalesforceInteractions.sendEvent({
            interaction: {
              name: "Comparison Shopping",
            },
            source: {
              contentZones:
                SalesforceInteractions.mcis.getSitemapResult().currentPage.source.contentZones,
            },
          });
          productNameCopied = false;
        }
      });
    } catch (e) {
      SalesforceInteractions.sendException(e, "handleComparisonShopping");
    }
  };

  return {
    handleComparisonShopping: (event) => {
      SalesforceInteractions.cashDom(window).off(".evgComparisonShopping");
      bindComparisonShoppingCopy(event);
      bindComparisonShoppingBlur();
    },
  };
})();

SalesforceInteractions.init().then(() => {
  // sitemap
  const config = {
    pageTypes: [
      {
        // ...
        listeners: [
          SalesforceInteractions.listener(
            "mouseup.initComparisonShopping touchend.initComparisonShopping",
            ".pdp-primary-info .product-name",
            SalesforceInteractions.ComparisonShopping.handleComparisonShopping,
          ),
        ],
      },
    ],
  };

  // ...
});
```

```javascript
// definition of Evergage.ComparisonShopping
Evergage.ComparisonShopping = (() => {
  let productNameCopied = false;

  const bindComparisonShoppingCopy = (event) => {
    Evergage.cashDom(event.currentTarget).on("copy.evgComparisonShopping", () => {
      try {
        productNameCopied = true;
      } catch (e) {
        Evergage.sendException(e, "bindComparisonShopping: copy event");
      }
    });
  };

  const bindComparisonShoppingBlur = () => {
    try {
      Evergage.cashDom(window).on("blur.evgComparisonShopping", () => {
        if (productNameCopied) {
          Evergage.sendEvent({
            action: "Comparison Shopping",
            source: {
              contentZones: Evergage.getCurrentPage().source.contentZones,
            },
          });
          productNameCopied = false;
        }
      });
    } catch (e) {
      Evergage.sendException(e, "handleComparisonShopping");
    }
  };

  return {
    handleComparisonShopping: (event) => {
      Evergage.cashDom(window).off(".evgComparisonShopping");
      bindComparisonShoppingCopy(event);
      bindComparisonShoppingBlur();
    },
  };
})();

Evergage.init().then(() => {
  // sitemap
  const config = {
    pageTypes: [
      {
        // ...
        listeners: [
          Evergage.listener(
            "mouseup.initComparisonShopping touchend.initComparisonShopping",
            ".pdp-primary-info .product-name",
            Evergage.ComparisonShopping.handleComparisonShopping,
          ),
        ],
      },
    ],
  };

  // ...
});
```

**important:** When leveraging a comparison shopping action to trigger a Campaign, the event must include the content zone used by the Template in that Campaign for it to be included in the response from the `sendEvent` call. Otherwise, events that do not include the content zones targeted by the Campaign do not trigger it.

## See Also

- [_Salesforce Help_: Comparison Shopping Web Campaigns](https://help.salesforce.com/s/articleView?id=mc_pers_web_campaign_comparison_shopping)
