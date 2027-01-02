---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f4fcd6dd6bcf1e3618c34bdbe9fa7b634ea71ad2447ebaebb05a885e2af428bb
title: createComponents()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/ref-jsapi/ref-jsapi-dollara-createcomponents.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/ref-jsapi-dollara-createcomponents.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b2d32f9b0382541a0294a262efb58372417aae13d03cda42e3fe265e26538207
products:
  - Salesforce Platform
---

# createComponents()

Create an array of components from a list of types and attributes. This method accepts a list of component names and attribute maps, and a callback to notify the caller.

## Signature

`createComponents(Array components, function callback)`

## Parameters

**_components_:** Type: `Array`. The list of components to create. For example, `["lightning:button", {"onclick":component.getReference("c.handlePress")}]`

**_callback(components, status, errorMessage)_:** Type: `function`. The callback to invoke after the components are created. The callback has three parameters.

1.  `components`—The components that were created. This parameter enables you to do something with the new components, such as add them to the body of the component that created them. If there’s an error, `components` is `null`.
2.  `status`—The status of the call. The possible values are `SUCCESS`, `INCOMPLETE`, or `ERROR`. Always check that the status is `SUCCESS` before you try to use the components.
3.  `errorMessage`—The error message if the status is `ERROR`.

**See Also**  


-   [Dynamically Creating Components](https://developer.salesforce.com/docs/platform/aura-platform/js-cb/js-cb-dynamic-cmp-async.md)

