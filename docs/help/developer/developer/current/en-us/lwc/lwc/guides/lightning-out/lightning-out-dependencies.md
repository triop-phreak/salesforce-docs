---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 34174fbd612e377be63b9f9615f7448403f8fcecbbfa81b3fbac85d82c1641a0
title: Lightning Out (Beta) Dependencies
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/lightning-out/lightning-out-dependencies.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/lightning-out-dependencies.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6ab55d8d9a23765e04271365f4f1e22259269fd183bcae1f5a91f9c65c3c6379
products:
  - Salesforce Platform
---
# Lightning Out (Beta) Dependencies

**tip:** We recommend using [Lightning Out 2.0](https://developer.salesforce.com/docs/platform/lwc/guide/lightning-out-intro.md) instead of Lightning Out (beta). Lightning Out 2.0 is a new generally available feature that completely replaces–and isn’t an extension of–Lightning Out (beta), which is still subject to Beta Service Terms. See [How Lightning Out 2.0 Compares to Lightning Out (Beta)](https://developer.salesforce.com/docs/platform/lwc/guide/lightning-out-compare.md).

To describe the components that you want to deploy outside of Salesforce, create a Lightning Out (beta) app. A Lightning Out (beta) app is a special standalone Aura app defined with the `<aura:application>` tag. Add components to the app with the `<aura:dependency>` tag.

This example Lightning Out (beta) app uses the `myAppComponent` Lightning web component in the default `c` namespace.

```xml
<aura:application access="GLOBAL" extends="ltng:outApp">
    <aura:dependency resource="c:myAppComponent"/>
</aura:application>
```

**note:** To reference a Lightning web component in a Lightning Out (beta) app, use the naming convention `<namespace:camelCaseComponentName>`.

## Using a Lightning Out (Beta) App

In the Lightning Out (beta) app, you must:

- Set the access control to `GLOBAL`.
- Extend the app from either `ltng:outApp` or `ltng:outAppUnstyled`.
- List as a dependency every component that is referenced in a call to `$Lightning.createComponent()`.

In this example, `<c:myAppComponent>` is the top-level Lightning web component that you create on the origin server using `$Lightning.createComponent()`. Create a dependency for each component you add to the page with `$Lightning.createComponent()`.

**note:** Don’t worry about components used within the top-level component. The framework handles dependency resolution for child components.

A Lightning Out (beta) app isn’t a normal Aura app, and you shouldn’t treat it like one. Use it only to specify the components that you want to deploy externally.

In particular, note the following.

- You can’t add a template to a Lightning Out (beta) app.
- Content that you add to the body of the Lightning Out (beta) app won’t render.

## Defining a Styling Dependency

You have two options for styling your Lightning Out (beta) apps: Salesforce Lightning Design System and unstyled. Lightning Design System styling is the default, and Lightning Out (beta) automatically includes the current version of the Lightning Design System onto the page that’s using Lightning Out (beta). To omit Lightning Design System resources and take full control of your styles, perhaps to match the styling of the origin server, set your Lightning Out (beta) app to extend from `ltng:outAppUnstyled` instead of `ltng:outApp`.

**See Also**

- [_Salesforce Help_: Create a Connected App](https://help.salesforce.com/articleView?id=connected_app_create.htm)
- [_Salesforce Help_: Use CORS to Access Salesforce Resources from Web Browsers](https://help.salesforce.com/articleView?id=extend_code_cors.htm)
- [_Lightning Aura Components Developer Guide_: aura:dependency](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/ref_tag_dependency.htm)
- [Style Components with Lightning Design System](https://developer.salesforce.com/docs/platform/lwc/create/css/create-components-css-slds.md)
