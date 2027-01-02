---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 28fb7aab0a81f288c6510ccfeabc2eb98f2b4aa5ce439b90fca150f87a3817df
title: Lightning Out (Beta) Markup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/lightning-out/lightning-out-markup.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/lightning-out-markup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 04d161e48b11937aa5e7ee097a59f57d445a82460bdb01324768069e868972ac
products:
  - Salesforce Platform
---
# Lightning Out (Beta) Markup

**tip:** We recommend using [Lightning Out 2.0](https://developer.salesforce.com/docs/platform/lwc/guide/lightning-out-intro.md) instead of Lightning Out (beta). Lightning Out 2.0 is a new generally available feature that completely replaces–and isn’t an extension of–Lightning Out (beta), which is still subject to Beta Service Terms. See [How Lightning Out 2.0 Compares to Lightning Out (Beta)](https://developer.salesforce.com/docs/platform/lwc/guide/lightning-out-compare.md).

To use Lightning Out (beta) with your external app or page, first add the Lightning Out (beta) Javascript library to the page. Then, load your Lightning Out (beta) app with the `$Lightning.use()` function. Finally, to insert a Lightning web component into the page, call `$Lightning.createComponent()` from the callback function defined in `$Lightning.use()`.

For example, here's the markup for an external page that contains a custom Lightning web component. The page is available to guest users, so an `authToken` isn't included as an argument in `$Lightning.use()`.

```html
<html lang="en">
    <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
    </head>
    <body>
        <h1>My External Page</h1>
        <div id="lightning-out"></div>
        <script src="https://SITE_DOMAIN/SITE_URL/lightning/lightning.out.js"></script>
        <script>
            $Lightning.use(
                'c:MyLightningOutApp', // name of the Lightning Out (beta) app
                function () { // callback after the framework and app load
                    $Lightning.createComponent(
                        'c:MyCustomComponent', // top-level component of the Lightning Out (beta) app
                        {}, // attributes to set on the component
                        'lightning-out', // DOM element ID where the component is inserted
                        function (cmp) { // callback after the component loads
                            console.log('The component was created.');
                        }
                    );
                },
                'https://SITE_DOMAIN/SITE_URL' // Experience Cloud site endpoint
            );
        </script>
    </body>
</html>
```

## Add the Lightning Out (Beta) Library to the Page

To enable an origin server for use with Lightning Out (beta), include the Lightning Out (beta) JavaScript library in the app or page that hosts your Lightning Out (beta) app. Including the library requires a single line of markup.

```html
<script src="https://MY_DOMAIN_NAME.my.salesforce.com/lightning/lightning.out.js"></script>
```

If you plan to use Lightning Out (beta) with an Experience Cloud site, use your site endpoint URL instead.

```html
<script src="https://SITE_DOMAIN/SITE_URL/lightning/lightning.out.js"></script>
```

**important:** The Salesforce instance from which you load the Lightning Out (beta) Javascript library must match the instance specified in the `lightningEndPointURI` parameter of the `$Lightning.use()` function.

## Load and Initialize Your Lightning Out (Beta) App

Within another `<script>` tag, add the `$Lightning.use()` function. This function loads and initializes the Lightning Component framework for your Lightning Out (beta) app.

The `$Lightning.use()` function takes four arguments.

| Name                   | Type     | Description                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| ---------------------- | -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `appName`              | string   | Required. The name of your Lightning Out (beta) app, including the namespace. For example, `"c:expenseAppDependencies"`.                                                                                                                                                                                                                                                                                                                           |
| `callback`             | function | Required. A function to call after the Lightning Component framework and your app have fully loaded. The callback receives no arguments. Call `$Lightning.createComponent()` from this callback function.                                                                                                                                                                                                                                          |
| `lightningEndPointURI` | string   | Required. The URL for the Lightning or Experience Cloud site domain on your Salesforce instance. For example, `https://myDomainName.lightning.force.com`.                                                                                                                                                                                                                                                                                          |
| `authToken`            | string   | Required. This argument is optional if you [share the Lightning Out (beta) app with unauthenticated users](https://developer.salesforce.com/docs/platform/lwc/lightning-out/lightning-out-public-apps.md). The session ID or OAuth access token for a valid, active Salesforce session. You must obtain this token in your own code. Lightning Out (beta) doesn’t handle authentication for you. See [Authentication from Lightning Out (Beta)](https://developer.salesforce.com/docs/platform/lwc/lightning-out/lightning-out-authentication.md). |

**note:** You can’t use more than one Lightning Out (beta) app on a page. You can call `$Lightning.use()` more than one time, but you must reference the same Lightning Out (beta) app in every call.

## Add Your Lightning Web Components to the Page

Add your components to the page with the `$Lightning.createComponent()` function. Call `$Lightning.createComponent()` from the callback function declared in `$Lightning.use()`.

The `$Lightning.createComponent()` function takes four arguments.

| Name            | Type              | Description                                                                                                                                                                                               |
| --------------- | ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `componentName` | string            | Required. The name of the Lightning web component to add to the page, including the namespace. For example, `"c:newExpenseForm"`.                                                                         |
| `attributes`    | Object            | Required. The attributes to set on the component when it’s created. For example, `{ name: theName, amount: theAmount }`. If the component doesn’t require any attributes, pass in an empty object, `{ }`. |
| `domLocator`    | Element or string | Required. The DOM element or element ID that indicates where on the page to insert the created component.                                                                                                 |
| `callback`      | function          | A function to call after the component is added to and active on the page. The callback receives the component created as its only argument.                                                              |

**note:** You can add more than one Lightning web component to a page. Within the callback function specified in `$Lightning.use()`, call `$Lightning.createComponent()` multiple times. To add the components to different parts of the page, use different DOM locators. You must specify each component in your Lightning Out (beta) app by using the `<aura:dependency>` tag.

Behind the scenes, `$Lightning.createComponent()` calls the standard Aura `$A.createComponent()` function. Except for the DOM locator, the arguments are the same. And except for wrapping the call in some Lightning Out (beta) semantics, the behavior is also the same.

**See Also**

- [_Lightning Aura Components Developer Guide_: Dynamically Creating Components](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/js_cb_dynamic_cmp_async.htm)
