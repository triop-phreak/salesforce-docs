---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0338e4c7c4c59274a8804348416f3070ca22521dae214fa6bea4efde3448cf87
title: Objects Passed Between Components Are Proxied
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lightning-components-security/guides/lws/lws-proxies.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-components-security/guide/lws-proxies.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 00d5131f9a5a45e721e3968c06dc527f6d6a3e907c3aa22a23d7a4757810e344
products:
  - Security
---
# Objects Passed Between Components Are Proxied

Objects that are passed between components in different namespaces or into the global DOM can have compatibility issues. To maintain namespace isolation and reduce incompatibility, Lightning Web Security (LWS) uses proxy wrappers around the objects. When LWS attempts to unwrap the values, it’s sometimes unsuccessful. You can see in the browser console that the values are null or proxied, for example.

Similarly, custom events fired by a component with `detail` values that are intended for a browser extension cross the component sandbox boundary, so LWS proxies them. The browser extension can receive null `detail` values because of the proxy wrapper.

To avoid issues related to proxies, pass values as JSON strings and parse them later.

In this example, the component in namespace `foo` serializes event data into JSON strings. The component in namespace `bar` parses the data before handling.

```javascript
// namespace foo
window.addEventListener(
  "message",
  (event) => {
    let dataObj = JSON.stringify(event.data);
  },
  false,
);

// namespace bar
let dataStr = JSON.parse(data);
window.postMessage(dataStr, targetOrigin);
```

**See Also**

- [Understand How LWS Architecture Affects Component Performance](https://developer.salesforce.com/docs/platform/lightning-components-security/guide/lws-performance.md)
