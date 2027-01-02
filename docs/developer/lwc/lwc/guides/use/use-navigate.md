---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ac978075d0ccad9f81747f17783e05cd0bf1ad088e049f05916a241f3eb6bce3
title: Navigate to Pages, Records, and Lists
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/use/use-navigate.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/use-navigate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cc5fb2f5330ef2f76fed3c5ed1dbef3430988ab33609e4244e170429c26f2c3f
products:
  - Salesforce Platform
---
# Navigate to Pages, Records, and Lists

To navigate in Lightning Experience, Experience Builder sites, and the Salesforce mobile app, use the navigation service, `lightning/navigation`.

[The `lightning/navigation` service](https://developer.salesforce.com/docs/platform/lwc/guide/use-navigate-basic.md) is supported only in Lightning Experience, Experience Builder sites, and the Salesforce mobile app. It isn’t supported in other containers, such as Lightning Components for Visualforce, or Lightning Out 2.0 and Lightning Out (beta). This is true even if you access these containers inside Lightning Experience or the Salesforce mobile app.

To generate a URL for a component so you can navigate directly to it, use [the `lightning__UrlAddressable` target](https://developer.salesforce.com/docs/platform/lwc/guide/use-navigate-url-addressable.md) on your component. This target is supported only in Lightning Experience and the Salesforce mobile app. It's also supported in custom apps, such as in a Lightning console app. This target isn't supported in Experience Builder sites, since it interferes with custom domain and CDN support.

To handle navigation in a Lightning Web Runtime (LWR) app, use the `lwr/navigation` module instead. For more information, see [Client-Side Routing in LWR on Node.js](https://developer.salesforce.com/docs/platform/lwr/guide/lwr-routing-client-overview.html).

**See Also**

- [PageReference Types](https://developer.salesforce.com/docs/platform/lwc/reference/reference-page-reference-type.md)
- [Component Reference: lightning-navigation](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-navigation)
- [Test the Navigation Service](https://developer.salesforce.com/docs/platform/lwc/testing/unit-testing-using-jest-create-tests.md#test-the-navigation-service)
