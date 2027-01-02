---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d1b5fb623fd258cc01af16b5df4d5a65beb6edb318c2782957712fa3cbedff2e
title: Call APIs from JavaScript
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/js/js-api-calls.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/js-api-calls.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 951d5121e4663eeffd9a128c7795771622043af02f084006a25c2eb64d6a2bf8
products:
  - Salesforce Platform
---
# Call APIs from JavaScript

Make calls to Salesforce APIs and third-party APIs from a Lightning web component. By default, you can’t make WebSocket connections or calls to third-party APIs from JavaScript code. To do so, add a remote site as a trusted URL (previously CSP Trusted Site).

The Lightning Component framework uses
[Content Security Policy (CSP)](https://developer.salesforce.com/docs/platform/lightning-components-security/guide/content-security-policy-intro.html), which is a W3C standard, to control the source of content that can be loaded on a page. The default CSP policy doesn’t allow API calls from JavaScript code. You change the policy, and the content of the CSP header, by adding the trusted URLs.

## Salesforce APIs

Use [Lightning Data Service (LDS)](https://developer.salesforce.com/docs/platform/lwc/data/data-ui-api.md) to work with data and metadata for Salesforce records. Lightning Data Service is built on top of the public User Interface API, but it only supports a subset of the API. That subset covers many of the typical use cases for working with data. You can’t make calls to Salesforce APIs other than LDS from JavaScript code.

If LDS doesn’t support the object you are looking to use, or if you want to use another Salesforce API, [write an Apex class](https://developer.salesforce.com/docs/platform/lwc/data/data-api-calls-apex.md).

## Third-Party APIs

Calling a Salesforce API or a third-party API typically requires authentication and authorization using OAuth 2.0. Some APIs also make their data available without authentication and authorization for demonstration purposes, such as with the [Google APIs Explorer](https://developers.google.com/apis-explorer). We recommend that you check the third-party API documentation for usage details.

**note:** If you need to include authentication headers in your calls, use the Apex [`HttpRequest` class](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_classes_restful_http_httprequest.htm) to send the request. Providing your keys in JavaScript isn't secure.

To make a call to a third-party API, you must first add the third-party URL to the Trusted URLs page in Setup. If you're fetching data from `https://www.example.com/items/v1/brands`, add the base URL `https://www.example.com/` as a trusted URL.

Use the [Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API) to make third-party API calls. For example, you can make HTTP requests from your Lightning web component with the Fetch API and then parse JSON responses with the `.json()` method.

```javascript
async getItems() {
  const response = await fetch("http://example.com/items.json");
  const items = await response.json();
}
```

**tip:** The [miscRestApiCall](https://github.com/trailheadapps/lwc-recipes/blob/main/force-app/main/default/lwc/miscRestApiCall) component in the [lwc-recipes repo](https://github.com/trailheadapps/lwc-recipes/) sends a request to the Google Books API to perform a book search.

The Fetch API returns a promise, which is useful when you're working with async requests. Use the `fetch()` method to make a request and fetch a resource. The `catch()` method is called only when the request fails entirely, such as when the user is offline, or when the request times out. To handle a 4XX or 5XX error, check the [`response.status`](https://developer.mozilla.org/en-US/docs/Web/API/Response/status) property using `then()` or within the `try` block.

```javascript
async getItems() {
  try {
    const response = await fetch("http://example.com/items.json");
    if (!response.ok) {
      throw Error(response);
    }
    const myItems = await response.json();
  } catch (error) {
    console.error("There's a problem with your fetch operation:", error);
  } finally {
    // do something regardless of whether the operation was successful
  }
}
```

For more information, see [_MDN Web Docs_: Using the Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch). Alternatively, you might also find [third-party web components](https://developer.salesforce.com/docs/platform/lwc/create/create-use-third-party-components.md) or [third-party JavaScript libraries](https://developer.salesforce.com/docs/platform/lwc/guide/js-third-party-library.md) that match your requirements.

**important:** Although you can call a third-party API through a trusted URL, you can’t load JavaScript resources from a third-party site, even from a trusted URL. To use a JavaScript library from a third-party site, add it to a static resource, and then add the static resource to your component. After the library is loaded from the static resource, you can use it as normal.

**See Also**

- [Use Third-Party JavaScript Libraries](https://developer.salesforce.com/docs/platform/lwc/guide/js-third-party-library.md)
- [_Salesforce Help_: Manage Trusted URLs](https://help.salesforce.com/s/articleView?id=xcloud.security_trusted_urls_manage.htm)
- [_Salesforce Developers' Blog_: Working with CORS and CSP to Call APIs from LWC](https://developer.salesforce.com/blogs/2022/03/working-with-cors-and-csp-to-call-apis-from-lwc)
- [_Mozilla Developer Network_: The WebSocket API](https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API)
