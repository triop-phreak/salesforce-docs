---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 588a2cc50f171ebef5bc85fc9cfc178f2c098ec27e9f8d0776d0d7b0e28e8905
title: How Lightning Locker Uses the Proxy Object
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lightning-components-security/guides/locker/locker-proxy.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-components-security/guide/locker-proxy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 875851ef5d693b42a0db1b4a3d4527186e44bd48a250685ded2fd03280b21ca1
products:
  - Security
---
# How Lightning Locker Uses the Proxy Object

Lightning Locker uses the standard JavaScript [Proxy](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Proxy) object to filter a component’s access to underlying JavaScript objects. The `Proxy` object ensures that a component only sees DOM elements created by a component in the same namespace.

You can interact with a `Proxy` object in the same way as you interact with the raw JavaScript object, but the object shows up in the browser’s console as a `Proxy`. It’s useful to understand Lightning Locker’s usage of `Proxy` if you drop into your browser’s debugger and start poking around.

When a component creates a JavaScript object, Lightning Locker returns the raw JavaScript object. When Lightning Locker filters the object, it returns a `Proxy` object. Some scenarios where Lightning Locker filters an object and returns a `Proxy` object are:

- Passing an object to a Lightning web component (LWC) or an Aura component in a different namespace.
- Passing an object from an Aura component on API version less than 40.0 to the method of a component on API version greater than or equal to 40.0.
- Calling `cmp.get()` to retrieve an Aura component attribute value that you set with the value of a native JavaScript object or array. The object or array isn’t filtered when it’s originally created.

When you access these objects, Lightning Locker returns a `Proxy` object.

- Any object that implements the [HTMLCollection](https://developer.mozilla.org/en-US/docs/Web/API/HTMLCollection) interface
- A `SecureElement` object, which represents an HTML element.

**See Also**

- [DOM Access Containment](https://developer.salesforce.com/docs/platform/lightning-components-security/guide/locker-dom.md)
- [Secure Wrappers](https://developer.salesforce.com/docs/platform/lightning-components-security/guide/locker-global-access.md)
- [Arrays Proxied When Passed to Child Components](https://developer.salesforce.com/docs/platform/lightning-components-security/guide/locker-array-proxy.md)
