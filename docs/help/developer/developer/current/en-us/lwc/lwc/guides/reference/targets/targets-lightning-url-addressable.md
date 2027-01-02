---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c70cdd663f430c3ad74015d31367ed218c7bfcc35bc16dfd05d848bf39219430
title: lightning__UrlAddressable Target
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/targets/targets-lightning-url-addressable.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/targets-lightning-url-addressable.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 21f84f002d6777cdbac0c035e3091d0782f415cc51d6e238a11cd02b341b8c92
products:
  - Salesforce Platform
---
# `lightning__UrlAddressable` Target

Enables you to directly navigate to a component using a specific URL.

## Syntax

```xml
<?xml version="1.0" encoding="UTF-8"?>
<LightningComponentBundle xmlns="http://soap.sforce.com/2006/04/metadata">
  <apiVersion>61.0</apiVersion>
  <isExposed>true</isExposed>
  <targets>
    <target>lightning__UrlAddressable</target>
  </targets>
</LightningComponentBundle>
```

## `targetConfigs`

`lightning__UrlAddressable` doesn't accept properties within a <targetConfig> XML tag. Instead, the component receives configuration and data when a user or code navigates to it using the `standard__component` page reference type.

The navigation attributes that determine the URL and passed data are:

| Property        | Type   | Description                                                                                                                                                                                                  | Required |
| --------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------- |
| `componentName` | String | The component's name in the format `namespace__componentName` (e.g., `c__MyComponent`). This attribute is required within the attributes object of the PageReference.                                        | Yes      |
| `state`         | Object | An object containing key-value pairs that are serialized into URL query parameters to pass state information to the component. Keys must include a namespace (e.g., `c__paramName`). Values must be strings. | No       |

## Usage

Use the `lightning__UrlAddressable` target to make your component accessible via a browser URL.

This target is supported only in the following types of projects. It's **not** supported in Experience Builder sites.

- Lightning Experience
- Salesforce Mobile App
- Custom apps, such as Lightning Console Apps

For examples of how to use `lightning__UrlAddressable`, check out [Navigate to a URL-Addressable Component](https://developer.salesforce.com/docs/platform/use/use-navigate-url-addressable.md).

**See Also**

- [PageReference Types: Lightning Component Type](https://developer.salesforce.com/docs/platform/lwc/reference-page-reference-type.md#lightning-component-type)
