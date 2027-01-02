---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d6bd6296db76a8eacd84b7398aac76a70cdffc6877e4b24ef6b4739b27ab1aad
title: Using the AppCache
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/appcache/appcache.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/appcache.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 39707177e20077822753d4e0c49b3c419a028ff1081f687d28a0ad8be3fe6de6
products:
  - Salesforce Platform
---

# Using the AppCache

AppCache support is deprecated. Browser vendors have deprecated AppCache, so we followed their lead. Remove the `useAppcache` attribute in the `<aura:application>` tag of your standalone apps (`.app` resources) to avoid cross-browser support issues due to deprecation by browser vendors.

If you don’t currently set `useAppcache` in an `<aura:application>` tag, you don’t have to do anything because the default value of `useAppcache` is `false`.

**note:** See [an introduction to AppCache](http://www.html5rocks.com/en/tutorials/appcache/beginner/) for more information.

**See Also**

- [aura:application](https://developer.salesforce.com/docs/platform/aura-platform/ref/ref-aura-application.md)
