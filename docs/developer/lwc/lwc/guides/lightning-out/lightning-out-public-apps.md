---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f1959bd6f20e26c6852eaeec8818b72d8243a19d1d0ab388cb4b86ffed3c11f0
title: Share Lightning Out (Beta) Apps with Unauthenticated Users
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/lightning-out/lightning-out-public-apps.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/lightning-out-public-apps.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 25c8cd1579d1511064f7bbebc0bfbce1b5f4f875a8fbd72f158492379ab1fc8b
products:
  - Salesforce Platform
---
# Share Lightning Out (Beta) Apps with Unauthenticated Users

**tip:** We recommend using [Lightning Out 2.0](https://developer.salesforce.com/docs/platform/lwc/guide/lightning-out-intro.md) instead of Lightning Out (beta). Lightning Out 2.0 is a new generally available feature that completely replaces–and isn’t an extension of–Lightning Out (beta), which is still subject to Beta Service Terms. See [How Lightning Out 2.0 Compares to Lightning Out (Beta)](https://developer.salesforce.com/docs/platform/lwc/guide/lightning-out-compare.md).

To make your Lightning Out (beta) app available to users without requiring them to authenticate with Salesforce, add the `ltng:allowGuestAccess` interface. With this interface, you can build your app with Lightning web components, and deploy it anywhere and to anyone.

**note:** If a user is authenticated with the Lightning Out (beta) endpoint, you must set the session in `$Lightning.use()`.

## Usage

You can add a Lightning Out (beta) app with the `ltng:allowGuestAccess` interface to a Visualforce page and to a page hosted outside Salesforce.

- Using Lightning Web Components for Visualforce, you can add your Lightning Out (beta) app to a Visualforce page, and then use that page in Salesforce Tabs + Visualforce sites. Then you can allow public access to that page.
- Using Lightning Out (beta), you can deploy your app anywhere Lightning Out (beta) is supported—which is almost anywhere!

The `ltng:allowGuestAccess` interface is only usable in orgs that have Digital Experiences enabled, and your Lightning Out (beta) app is associated with all site endpoints that you’ve defined in your org.

**important:** When you make a Lightning Out (beta) app accessible to guest users by adding the `ltng:allowGuestAccess` interface, it’s available through **every** Experience Cloud site in your org, whether that site is enabled for public access or not. You can’t prevent it from being accessible via site URLs, and you can’t make it available for some sites but not others.

**note:** Be careful about apps you open for guest access. Apps enabled for guest access bypass the object- and field-level security (FLS) you set for your site’s guest user profile. Components don’t automatically enforce CRUD and FLS in an Apex method when you reference or retrieve objects. The framework continues to display records and fields for which users don’t have CRUD access and FLS visibility. A mistake in code used in an app enabled for guest access can open your org’s data to the world.

## Example: Allow Guest Access to a Lightning Out (Beta) App

Add the `ltng:allowGuestAccess` interface to your Lightning Out (beta) app.

```xml
<aura:application access="GLOBAL" extends="ltng:outApp"
    implements="ltng:allowGuestAccess">

    <aura:dependency resource="c:storeLocatorMain"/>

</aura:application>
```

**note:** You can only add the `ltng:allowGuestAccess` interface to the Lightning Out (beta) app, not to individual components.

Next, add the Lightning Out (beta) JavaScript library to your page.

- With Lightning Web Components for Visualforce, simply add the `<apex:includeLightning />` tag anywhere on your page.
- With Lightning Out (beta), add a `<script>` tag that references the library directly, using a site endpoint URL.

  ```html
  <script src="https://SITE_DOMAIN/SITE_URL/lightning/lightning.out.js"></script>
  ```

  For example: `https://universalcontainers.force.com/ourstores/lightning/lightning.out.js`

Finally, add the JavaScript code to load and activate your Lightning Out (beta) app. This code is standard Lightning Out (beta), with the important addition that you must use one of your org’s site URLs for the endpoint. The endpoint URL takes the form `https://YOURSITEDOMAIN/SITEURL`, as shown by `https://universalcontainers.force.com/ourstores/` in this example.

```html
<script>
  $Lightning.use(
    "c:locatorApp", // name of the Lightning Out (beta) app
    function () {
      // Callback once framework and app loaded
      $Lightning.createComponent(
        "c:storeLocatorMain", // top-level component of your app
        {}, // attributes to set on the component when created
        "lightningLocator", // the DOM location to insert the component
        function (cmp) {
          // callback when component is created and active on the page
        },
      );
    },
    "https://universalcontainers.force.com/ourstores", // Site endpoint
  );
</script>
```

**See Also**

- [_Salesforce Help_: Create Communities](https://help.salesforce.com/articleView?id=networks_creating.htm)
- [Use Components in Visualforce Pages](https://developer.salesforce.com/docs/platform/lwc/use/use-visualforce.md)
