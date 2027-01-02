---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: edf35957cb702b221862fa6547b11bab1691c0c769d7440f8efe3bf457470c5c
title: Lightning Out 2.0 Limitations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/lightning-out/lightning-out-limitations.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/lightning-out-limitations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1bc8c5ecbd2b1676c5897fdce981dab899d311ed80864f3012e30daa227c25ae
products:
  - Salesforce Platform
---
# Lightning Out 2.0 Limitations

Be aware of current Lightning Out 2.0 limitations.

## Component Support

- Custom Lightning web components are the recommended entry point for Lightning Out 2.0. They let you wire data and handle events across the embedding boundary. Lightning Out 2.0 supports only a limited set of standard components, and a standard component may not be fully styled or behave as documented. Some standard components depend on Lightning Experience services, such as navigation, toasts, the Aura runtime, or flexipage composition. These services aren’t available in a Lightning Out 2.0 app.
- Lightning Out 2.0 doesn’t natively support embedding Aura components. For existing Lightning Out (beta) customers, Salesforce can enable limited support through Aura interoperability on a case-by-case basis, after review and approval. Aura interoperability isn’t available to new customers.
- The host page can’t call methods on an embedded component. Lightning Out 2.0 passes property values and events across the iframe boundary, but not method calls, so calling a method such as `submit()`, `reportValidity()`, or a custom `@api` method from the host page throws a `TypeError`. To trigger behavior from the host page, dispatch a custom event to the embedded component and call the method from an event handler in your custom LWC. See [Handle Lightning Out 2.0 App Events](https://developer.salesforce.com/docs/platform/lwc/guide/lightning-out-events.md).
- To view limitations specific to passing component styles and other properties, see [Set Component Styles and Properties in a Lightning Out 2.0 App](https://developer.salesforce.com/docs/platform/lwc/guide/lightning-out-component-properties.md).

## Supported APIs

- Lightning Out 2.0 doesn’t support `lightning/empApi` or Platform Event subscriptions. The API depends on Lightning Experience services that aren’t available in a Lightning Out 2.0 app, and its CometD SharedWorker model doesn’t work inside a cross-domain iframe.
- Lightning Out 2.0 doesn’t support page navigation for embedded LWC components. The `lightning/navigation` service isn’t supported.
- You can’t load the Lightning Out 2.0 JavaScript library from a Lightning web component because Lightning Web Security (LWS) blocks ‌the insertion of HTML script elements. Instead, load the Lightning Out 2.0 JavaScript library directly from the host page.

## Authentication & Access

- Lightning Out 2.0 doesn’t support authorization with the OAuth 2.0 client credentials flow because that flow doesn’t provide user context. See [Set Up Authentication for Lightning Out 2.0](https://help.salesforce.com/s/articleView?id=platform.lightning_out_auth.htm&language=en_US&type=5) in _Salesforce Help_.
- Signing in to your host app doesn’t sign users in to Salesforce. Depending on how you set up authentication for your Lightning Out 2.0 app, users might need to sign in to Salesforce and complete any multi-factor authentication (MFA) that your org requires, even if they already signed in to the host app through single sign-on, for example in Microsoft Teams. Lightning Out 2.0 doesn’t bypass your org’s MFA policy. See [Set Up Authentication for Lightning Out 2.0](https://help.salesforce.com/s/articleView?id=platform.lightning_out_auth.htm&language=en_US&type=5) in _Salesforce Help_.
- The `sessionExpiry()` and `sessionRefresh()` methods are available only when your Lightning Out 2.0 app authenticates users through the `frontdoor-url` attribute. If you set the `org-url` attribute instead, the methods reject with a `notSupportedInOrgUrlMode` error, and your host app is responsible for managing the user’s session.
- Guest (unauthenticated) access requires an Experience Cloud site that uses the Lightning Web Runtime (LWR). Guest access isn’t available when a Lightning Out 2.0 app connects to your Salesforce org instead of to an Experience Cloud site.
- For guest access through an LWR site, the site serves a component bundle that’s compiled when you publish the site, so a component that isn’t in the bundle can’t load at runtime. Register each root component that your app renders in the app’s component registry for that org and site, and then republish the site. Components that a root component imports statically are included automatically. Dynamic imports, and SDKs that ship their own runtime module registry, aren’t included, so they fail at runtime unless they’re reached through a wrapper’s static-import chain. There’s no wildcard or namespace-level allowlisting, so account for this in dynamic-component designs.
- On LWR sites, some Lightning Data Service wire adapters aren’t available, so a component that uses one of them, including through a Salesforce-provided module, can’t load its data and the request fails with a 404 error. Before you publish the site, test the data access of each component that you register.

## Browser Compatibility

- Lightning Out 2.0 doesn’t work in Firefox when Enhanced Tracking Protection is set to Custom and Block all cross-site cookies is selected. In this configuration, Firefox blocks third-party cookies even when they use the Partitioned attribute (CHIPS).

**See Also**

- [How Lightning Out 2.0 Compares to Lightning Out (Beta)](https://developer.salesforce.com/docs/platform/lwc/guide/lightning-out-compare.md)
- [_Salesforce Help_: Platform Cookies:](https://help.salesforce.com/s/articleView?id=xcloud.platform_cookies.htm&type=5)
