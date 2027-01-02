---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eb0cecf9df44573779d37401acc1dca95e2ed777fc1bc7175800fa1af051210f
title: Marketing Cloud Personalization Trends
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/guides/campaign-development/advanced-use-case-apis/is-trends.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/guide/is-trends.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6862814e040e5121fdcde9982150c31cc666390dfcb689f362d2b279ce9e4bc7
products:
  - Salesforce Personalization
---
# Marketing Cloud Personalization Trends

Marketing Cloud Personalization Trends (IS Trends) uses the power of social validation to increase conversions. Most consumers are overwhelmed by the product choices available to them and can find it challenging to confidently buy products online. Use the “wisdom of the crowd” to influence visitors on your site in real time and build confidence in products viewed by using view and purchase counters. These view and purchase counters drive both validation and urgency ultimately influencing conversions on your site.

**note:** By enabling this feature, you’re allowing Personalization to return catalog object purchase and view data via a public API.

## API Functionality

### What Does the API Do?

Given one or more catalog object IDs and a number of lookback minutes, the IS Trends API is designed to return the number of views and recent purchases for those catalog object IDs within that lookback period.

### How is the API Called?

Requests to the IS Trends API can be made to URL endpoints that adhere to the following basic structure.

```
https://<accountName>.<instance>.evergage.com/api/dataset/<dataset>/social/smartTrends/Product?itemIds=<string>&lookbackMins=<integer>
```

**note:** For your API requests to work correctly, your request URLs must include your Personalization account name and instance identifier.

The following table lists the required and optional request URL parameters included in the preceding example.

#### Request URL Parameters

| URL Parameter           | Required? | Description                                                                                                                                                                                                                                  |
| ----------------------- | --------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `accountName`           | Yes       | Your Personalization account name. You can retrieve it by accessing **Gears** from the Personalization UI and reviewing the URL. For example, if your Gears URL is `demo.us-1.evergage.com`, then your account name is `demo`.               |
| `instance`              | Yes       | Your Personalization instance identifier. You can retrieve it by accessing **Gears** from the Personalization UI and reviewing the URL. For example, if your Gears URL is `demo.us-1.evergage.com`, then your instance identifier is `us-1`. |
| `dataset`               | Yes       | The name or identifier of the Personalization dataset you’re sending data to.                                                                                                                                                                |
| `itemIds: string`       | Yes       | Provide either a singular item ID or a comma-separated list of item IDs.                                                                                                                                                                     |
| `lookbackMins: integer` | No        | An integer representing the number of minutes to be used for a lookback period. This value can’t exceed 2880 minutes (2 days).                                                                                                               |

#### Example Requests

Given parameters:

```
accountName = "example"
instance = "us-1"
dataset = "engage"
itemIds = "4100323" | "1010263,1050855,1031064,1050946"
lookbackMins = 120
```

- Single ID: `https://example.us-1.evergage.com/api/dataset/engage/social/smartTrends/Product?itemIds=4100323&lookbackMins=120`
- Multiple IDs: `https://example.us-1.evergage.com/api/dataset/engage/social/smartTrends/Product?itemIds=1010263,1050855,1031064,1050946&lookbackMins=120`

### What Data Can It Return?

Returns an object with keys representing the itemID(s). The value for these keys each have an object containing stats for `visitViews` and `purchases` within the lookback period provided in the request.

The stat values in the response reflect the stats that 's been tracked against _only the specific catalog objects_ within the lookback period, meaning that the stat values don’t account for views and/or purchases of the catalog object through a relationship to another catalog object. For instance, if a purchase is tracked for Product X and Category Y is related to it, a request to the IS Trends API with the `itemId` for Category Y results in a response with 0 `purchases`.

**note:** With the preceding note in mind, it is expected that the value for `purchases` is only greater than 0 when sending `itemIds` for the Product catalog object.

#### Example Responses

- Single ID: `{"4100323":{"visitViews":1,"purchases":0}}`
- Multiple IDs: `{"1050946":{"visitViews":0,"purchases":0},"1010263":{"visitViews":0,"purchases":0},"1050855":{"visitViews":0,"purchases":0},"1031064":{"visitViews":0,"purchases":0}}`

## Sample Template

Use one of the following links to download a ZIP file containing the sample IS Trends template for your SDK namespace.

- [`SalesforceInteractions` namespace](https://resources.docs.salesforce.com/rel1/doc/en-us/static/misc/ISTrends-SalesforceInteractions.zip)
- [`Evergage` namespace](https://resources.docs.salesforce.com/rel1/doc/en-us/static/misc/ISTrends-Evergage.zip)

While the default configuration of the example template is for Products, you can use it with other catalog types by making the following changes.

1. Change the value of `settings.id` to reference the desired Catalog Object type.
2. Change the URL string returned by `settings.url` to reference the desired Catalog Object type.

For example, if you’re customizing this template for Articles, you would make the following changes to the properties in `settings`.

```javascript
const settings = {
    ...
    id: (((SalesforceInteractions.mcis.getSitemapResult().currentPage || {}).interaction || {}).catalogObject || {})._id,
    ...
    url: () => `https://${settings.account}.evergage.com/api/dataset/${settings.dataset}/social/smartTrends/Article`
};
```

```javascript
const settings = {
    ...
    id: (((Evergage.getCurrentPage() || {}).catalog || {}).Article || {})._id,
    ...
    url: () => `https://${settings.account}.evergage.com/api/dataset/${settings.dataset}/social/smartTrends/Article`
};
```

### Full Sample Template Code

The sample IS Trends template consists of the following:

- Handlebars code
- CSS
- Server-side TypeScript code
- Client-side JavaScript code for the `SalesforceInteractions` and the `Evergage` SDK namespaces

```handlebars
{{!
    Template: IS Trends

    Requirements:
    1) Enable IS Trends for dataset (Settings > General Setup > Advanced Options > Enable IS Trends)
}}

<ul
  id="mcis-trends"
  class="mcis-trends"
  data-evg-campaign-id="{{campaign}}"
  data-evg-experience-id="{{experience}}"
  data-evg-user-group="{{userGroup}}"
>
</ul>
```

```css
#mcis-trends.mcis-trends {
  opacity: 0;
  padding: 0 15px;
  font-style: italic;
}

#mcis-trends.mcis-trends li {
  color: #ffa500;
  list-style-type: none;
}
```

```typescript
export class ISTrendsTemplate implements CampaignTemplateComponent {
  purchasesText: string;

  visitorsText: string;

  run(context: CampaignComponentContext) {
    return {
      purchasesText: this.purchasesText || "recently purchased",
      visitorsText: this.visitorsText || "visitors currently viewing",
    };
  }
}
```

```javascript
(function () {
  const ISTrends = (function () {
    const settings = {
      account: SalesforceInteractions.mcis.getConfig().account,
      dataset: SalesforceInteractions.mcis.getConfig().dataset,
      delay: 3000,
      id: (
        ((SalesforceInteractions.mcis.getSitemapResult().currentPage || {}).interaction || {})
          .catalogObject || {}
      ).id,
      lookbackMins: 2 * 60, // maximum 2 day
      minPurchases: 1,
      minViews: 1,
      reloadInterval: 30 * 1000,
      shouldCycle: true,
      stopLoadingAfter: 10 * 60 * 1000,
      url: () =>
        `https://${settings.account}.evergage.com/api/dataset/${settings.dataset}/social/smartTrends/Product`,
    };

    const global = {
      context: null,
      template: null,
    };

    const actions = {
      handleResults: (results) => {
        const { id, minPurchases, minViews } = settings;
        const { purchasesText, visitorsText } = global.context;

        const mcisTrendsContainer = SalesforceInteractions.cashDom("ul.mcis-trends");
        mcisTrendsContainer.css({ opacity: "0" });
        mcisTrendsContainer.empty();
        if (results[id].purchases >= minPurchases) {
          mcisTrendsContainer.append(`
                        <li id="evg-trend-minPurchases">
                            ${results[id].purchases} ${purchasesText}
                        </li>
                    `);
        }
        if (results[id].visitViews >= minViews) {
          mcisTrendsContainer.append(`
                        <li id="evg-trend-minViews">
                            ${results[id].visitViews} ${visitorsText}
                        </li>
                    `);
        }
        mcisTrendsContainer.css({ opacity: "1" });
      },
      loadTrends: () => {
        const { id, lookbackMins, url } = settings;
        const requestUrl = `${url()}?itemIds=${id}&lookbackMins=${lookbackMins}`;

        return fetch(requestUrl)
          .then((resp) => {
            return resp.json();
          })
          .then((data) => {
            return actions.handleResults(data);
          })
          .catch((err) => {
            console.warn(err);
          });
      },
    };

    return {
      init: function ({ context, template }) {
        const { reloadInterval, stopLoadingAfter } = settings;
        const { loadTrends } = actions;

        Object.assign(global, { context, template });
        loadTrends();
        const timerId = window.setInterval(loadTrends, reloadInterval);
        window.setTimeout(() => {
          settings.shouldCycle = false;
          clearInterval(timerId);
        }, stopLoadingAfter);
      },
    };
  })();

  /**
   * @function buildBindId
   * @param {Object} context
   * @description Create unique bind ID based on the campaign and experience IDs.
   */
  function buildBindId(context) {
    return `${context.campaign}:${context.experience}`;
  }

  function apply(context, template) {
    const contentZoneSelector = SalesforceInteractions.mcis.getContentZoneSelector(
      context.contentZone,
    );
    return SalesforceInteractions.DisplayUtils.bind(buildBindId(context))
      .pageElementLoaded(contentZoneSelector)
      .then((element) => {
        if (SalesforceInteractions.cashDom("#mcis-trends").length > 0) return;

        const html = template(context);
        SalesforceInteractions.cashDom(element).html(html);
        ISTrends.init({ context, template });
      });
  }

  function reset(context, template) {
    SalesforceInteractions.DisplayUtils.unbind(buildBindId(context));
    SalesforceInteractions.cashDom("#mcis-trends").remove();
  }

  function control(context) {
    const contentZoneSelector = SalesforceInteractions.mcis.getContentZoneSelector(
      context.contentZone,
    );
    return SalesforceInteractions.DisplayUtils.bind(buildBindId(context))
      .pageElementLoaded(contentZoneSelector)
      .then((element) => {
        SalesforceInteractions.cashDom(element).attr({
          "data-evg-campaign-id": context.campaign,
          "data-evg-experience-id": context.experience,
          "data-evg-user-group": context.userGroup,
        });
      });
  }

  registerTemplate({
    apply: apply,
    reset: reset,
    control: control,
  });
})();
```

```javascript
(function () {
  const ISTrends = (function () {
    const settings = {
      account: Evergage.getConfig().account,
      dataset: Evergage.getConfig().dataset,
      delay: 3000,
      id: (((Evergage.getCurrentPage() || {}).catalog || {}).Product || {})._id,
      lookbackMins: 2 * 60, // maximum 2 day
      minPurchases: 1,
      minViews: 1,
      reloadInterval: 30 * 1000,
      shouldCycle: true,
      stopLoadingAfter: 10 * 60 * 1000,
      url: () =>
        `https://${settings.account}.evergage.com/api/dataset/${settings.dataset}/social/smartTrends/Product`,
    };

    const global = {
      context: null,
      template: null,
    };

    const actions = {
      handleResults: (results) => {
        const { id, minPurchases, minViews } = settings;
        const { purchasesText, visitorsText } = global.context;

        const mcisTrendsContainer = Evergage.cashDom("ul.mcis-trends");
        mcisTrendsContainer.css({ opacity: "0" });
        mcisTrendsContainer.empty();
        if (results[id].purchases >= minPurchases) {
          mcisTrendsContainer.append(`
                        <li id="evg-trend-minPurchases">
                            ${results[id].purchases} ${purchasesText}
                        </li>
                    `);
        }
        if (results[id].visitViews >= minViews) {
          mcisTrendsContainer.append(`
                        <li id="evg-trend-minViews">
                            ${results[id].visitViews} ${visitorsText}
                        </li>
                    `);
        }
        mcisTrendsContainer.css({ opacity: "1" });
      },
      loadTrends: () => {
        const { id, lookbackMins, url } = settings;
        const requestUrl = `${url()}?itemIds=${id}&lookbackMins=${lookbackMins}`;

        return fetch(requestUrl)
          .then((resp) => {
            return resp.json();
          })
          .then((data) => {
            return actions.handleResults(data);
          })
          .catch((err) => {
            console.warn(err);
          });
      },
    };

    return {
      init: function ({ context, template }) {
        const { reloadInterval, stopLoadingAfter } = settings;
        const { loadTrends } = actions;

        Object.assign(global, { context, template });
        loadTrends();
        const timerId = window.setInterval(loadTrends, reloadInterval);
        window.setTimeout(() => {
          settings.shouldCycle = false;
          clearInterval(timerId);
        }, stopLoadingAfter);
      },
    };
  })();

  /**
   * @function buildBindId
   * @param {Object} context
   * @description Create unique bind ID based on the campaign and experience IDs.
   */
  function buildBindId(context) {
    return `${context.campaign}:${context.experience}`;
  }

  function apply(context, template) {
    const contentZoneSelector = Evergage.getContentZoneSelector(context.contentZone);
    return Evergage.DisplayUtils.bind(buildBindId(context))
      .pageElementLoaded(contentZoneSelector)
      .then((element) => {
        if (Evergage.cashDom("#mcis-trends").length > 0) return;

        const html = template(context);
        Evergage.cashDom(element).html(html);
        ISTrends.init({ context, template });
      });
  }

  function reset(context, template) {
    Evergage.DisplayUtils.unbind(buildBindId(context));
    Evergage.cashDom("#mcis-trends").remove();
  }

  function control(context) {
    const contentZoneSelector = Evergage.getContentZoneSelector(context.contentZone);
    return Evergage.DisplayUtils.bind(buildBindId(context))
      .pageElementLoaded(contentZoneSelector)
      .then((element) => {
        Evergage.cashDom(element).attr({
          "data-evg-campaign-id": context.campaign,
          "data-evg-experience-id": context.experience,
          "data-evg-user-group": context.userGroup,
        });
      });
  }

  registerTemplate({
    apply: apply,
    reset: reset,
    control: control,
  });
})();
```
