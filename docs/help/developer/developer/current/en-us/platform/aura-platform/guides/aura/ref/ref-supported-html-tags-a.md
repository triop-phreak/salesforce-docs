---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2fc973cbd34d87adc0073238d11ae639a187487e2a3129060993e22ceb1e8162
title: "Anchor Tag: <a>"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/ref/ref-supported-html-tags-a.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/ref-supported-html-tags-a.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3560fb709afd6995d129ac11fdc1e6a6c348821b795785d9faaec489898e8f21
products:
  - Salesforce Platform
---

# Anchor Tag: \<a>

Don’t hard code or dynamically generate Salesforce URLs in the `href` attribute of an `<a>` tag. Use events, such as `force:navigateToSObject` or `force:navigateToURL`, instead.

## Avoid the `href` Attribute

Using the `href` attribute of an `<a>` tag leads to inconsistent behavior in different apps and shouldn’t be relied on. For example, don’t use this markup to link to a record:

```nolang
<a href="/XXXXXXXXXXXXXXXXXX">Salesforce record ID (DON'T DO THIS)</a>
```

If you use `#` in the `href` attribute, a secondary issue occurs. The hash mark (`#`) is a URL fragment identifier and is often used in Web development for navigation within a page. Avoid `#` in the `href` attribute of anchor tags in Lightning components as it can cause unexpected navigation changes, especially in the Salesforce mobile app. That’s another reason not to use `href`.

## Use the Navigation Service

Use the navigation service for consistent linking behavior across Lightning Experience, the Salesforce mobile app, and Experience Builder sites.

**`lightning:navigation`** Navigates to a page or component.

**`lightning:isUrlAddressable`** Enable a component to be navigated directly via a URL.

We recommend replacing these navigation events with the navigation service.

**`force:navigateToList`** Navigates to a list view.

**`force:navigateToObjectHome`** Navigates to an object home.

**`force:navigateToRelatedList`** Navigates to a related list.

**`force:navigateToSObject`** Navigates to a record.

**`force:navigateToURL`** Navigates to a URL.

As well as consistent behavior, using navigation events instead of `<a>` tags reduces the number of full app reloads, leading to better performance.

**See Also**  


-   [Navigate Across Your Apps with Page References](https://developer.salesforce.com/docs/platform/aura-platform/components/components-navigation.md)

