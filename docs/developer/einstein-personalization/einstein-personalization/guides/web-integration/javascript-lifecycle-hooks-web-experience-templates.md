---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 699e81fd612186e19d5f0211d1b5ddda64e515034eadda89df5f2f334cc18e5c
title: JavaScript Lifecycle Hooks for Web Experience Templates
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/einstein-personalization/einstein-personalization/guides/web-integration/javascript-lifecycle-hooks-web-experience-templates.md
canonical_url: https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/javascript-lifecycle-hooks-web-experience-templates.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f67a7a6cb39b56dc5a82c8e74de9d7d1788e9d743f3b65a9d52717245eb9278e
products:
  - Salesforce Personalization
---
# JavaScript Lifecycle Hooks for Web Experience Templates

A **Handlebars with JavaScript** experience template in Salesforce Personalization combines HTML and optional lifecycle JavaScript in a single transformer (`TransformerType.EnhancedHandlebars`. The transformer can have HTML only or HTML with JavaScript.

The JavaScript defines lifecycle hooks, which are functions that run at specified points in an experience: `preRender()`, `postRender()`, and `revert()`. This transformer type supports wildcard substitution variable names, such as `Recs.*.ImageUrl`, for repeating content like carousels and recommendation grids.

For template creation, see [Create an Experience Template](https://help.salesforce.com/s/articleView?id=mktg.persnl_experience_template_create.htm&type=5). For the variables that supply data to the template, see [Substitution Variables in Web Experience Templates](https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/substitution-variables-web-experience-templates.md) and [How Variable Mapping Works in Handlebars with JavaScript Templates](https://help.salesforce.com/s/articleView?id=mktg.persnl_experience_template_variable_mapping.htm).

## Lifecycle Hook Reference

Each hook returns `void` or a `Promise`.

| Hook           | Runs                                                                                                                                                                                              | Typical Uses                                                                                                                                                                                             |
| :------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `preRender()`  | Before the personalized content is injected into the page.                                                                                                                                        | Prepare resources before rendering. For example, fetch data from content management systems (CMS) or a product API, enrich variable values, or set up state for `postRender()`.                          |
| `postRender()` | After the SDK adds the personalized content to the page.                                                                                                                                          | Run setup that depends on the rendered page, such as attaching event listeners, initializing third-party widgets such as carousels and video players, starting animations, or logging impressions.       |
| `revert()`     | In Web Personalization Manager, when an active preview is canceled, the editor panel is closed while a preview is running, the editor panel is hidden, or a brand-new, empty decision is selected | Clean up, such as canceling in-flight fetches by using an `AbortController`, removing listeners that `postRender()` added, clearing timers, and restoring page state that the HTML template doesn't own. |

## Context Object

When the SDK runs a template's JavaScript, it calls the template function once with a `context` object. The function returns the lifecycle hooks that the template uses. The same `context` object is available to `preRender()`, `postRender()`, and `revert()` for one personalization render.

Use the context to access the resolved template data, information about the decision that supplied the data, and the page element where the experience renders.

| Context property           | Description                                                                                                                                |
| :------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------- |
| `element`                  | The root HTML element that the personalization experience injects into the page. Use this property only in `postRender()`.                 |
| `anchorElement`            | The original target HTML element selected in WPM.                                                                                          |
| `data`                     | The resolved substitution-variable data that Handlebars renders. If the template has no substitution variables, `data` is an empty object. |
| `personalizationId`        | The identifier for the personalization request, when available.                                                                            |
| `personalizationPointName` | The name of the Personalization Point that triggered the experience, when available.                                                       |
| `decisionId`               | The identifier of the decision that returned the personalized content, when available.                                                     |
| `status`                   | An internal SDK handle for logging and diagnostics.                                                                                        |

## Simple Lifecycle Example

This example uses all three hooks. `preRender()` runs custom code before personalized content renders. It retrieves a site-provided tax rate, `postRender()` applies that rate to prices in the rendered content, and `revert()` restores the original prices when the preview ends.

The example requires a site-provided `/api/tax-rate` endpoint and price elements that match `.sfdcep-recs-item-price`.

```js
(context) => {
  let taxRate = 0;
  let originalPrices = [];

  return {
    async preRender() {
      const response = await fetch("/api/tax-rate");
      const data = await response.json();
      taxRate = data.rate;
    },

    postRender() {
      const priceEls = document.querySelectorAll(".sfdcep-recs-item-price");
      originalPrices = Array.from(priceEls, (el) => el.textContent);

      priceEls.forEach((el) => {
        const base = parseFloat(el.textContent.replace("$", "").trim());
        el.textContent = `$${(base * (1 + taxRate)).toFixed(2)}`;
      });
    },

    revert() {
      document.querySelectorAll(".sfdcep-recs-item-price").forEach((el, index) => {
        el.textContent = originalPrices[index];
      });
      taxRate = 0;
      originalPrices = [];
    },
  };
};
```

`originalPrices` preserves the text before the tax calculation so that `revert()` can restore the rendered content. Resetting the shared values in `revert()` keeps the template ready if you start another preview.

## Site-Integration Lifecycle Example

This advanced example uses `preRender()` to run custom code before the recommendations render, `postRender()` to add content to the rendered recommendation HTML, and `revert()` to clean up the changes.

The example requires a site-provided `/api/recommendations` endpoint that returns a JSON array of objects with a `name` property. It also requires a page element that matches `.sfdcep-recs-carousel` when `postRender()` runs. These are site-specific dependencies.

```js
(context) => {
  let items = [];
  let injectedEl = null;

  return {
    async preRender() {
      const response = await fetch("/api/recommendations");
      if (!response.ok) {
        throw new Error("Failed to fetch recommendations");
      }
      items = await response.json();
    },

    postRender() {
      const container = document.querySelector(".sfdcep-recs-carousel");
      if (!container) return;

      injectedEl = document.createElement("ul");
      items.forEach((item) => {
        const li = document.createElement("li");
        li.textContent = item.name;
        injectedEl.appendChild(li);
      });
      container.appendChild(injectedEl);
    },

    revert() {
      injectedEl?.remove();
      injectedEl = null;
      items = [];
    },
  };
};
```

## Returned Promises and Failures

A hook can return a promise. The SDK treats the promise differently for each hook.

| Hook           | How the SDK Handles a Returned Promise                                                            | If the Promise Rejects                                                                                      |
| :------------- | :------------------------------------------------------------------------------------------------ | :---------------------------------------------------------------------------------------------------------- |
| `preRender()`  | Waits for the promise before rendering proceeds, so you can use an asynchronous pre-fetch pattern | The experience doesn't render. The failure appears in the preview status (`status.finished`).               |
| `postRender()` | Doesn't wait for the promise.                                                                     | The preview status doesn't report the rejection.                                                            |
| `revert()`     | Waits for the promise.                                                                            | The preview shows the rejection as an error notification through `status.finished.catch` in `stopPreview()` |

**note:** Because the SDK doesn't wait for `postRender()`, handle errors inside the function itself.

Lifecycle hooks have no execution timeout. In Web Personalization Manager, click Cancel Preview to stop execution. Other content remains unaffected.

## See Also

- [Substitution Variables in Web Experience Templates](https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/substitution-variables-web-experience-templates.md)
- [Substitution Variable Reference for Web Experience Templates](https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/substitution-variable-reference-web-experience-templates.md)
- [_Salesforce Help_: Preview the Experience](https://help.salesforce.com/s/articleView?id=mktg.persnl_wpm_preview_the_experience.htm)
