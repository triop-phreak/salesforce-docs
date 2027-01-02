---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d734a96e426655f53066f7fc1f793d61f8ba9d5702387987d21b1d5acd40dd44
title: Supporting Multiple Editions using Dynamic Apex
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/dev-packages-dynamic-apex.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/dev-packages-dynamic-apex.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 18f14851d259d475135b286505ac7dbd6d95ed7e74cdbfe1fc97509506b56b63
products:
  - AppExchange
---

# Supporting Multiple Editions using Dynamic Apex

Using dynamic Apex, dynamic SOQL, and dynamic DML, it’s possible to create one managed package for all editions you plan to support without having to use extension packages. Your app behavior can change dynamically based on the features available in your customer's edition. This is useful when designing an app with the intent to support multiple editions.

Make sure that Apex, workflows, etc. in your package do not contain any strongly-typed reference to a feature that isn't supported by GE/PE. This can include adding a custom field on an unsupported standard object, such as Campaigns, or making an Apex reference to features like multi-currency or territory management. When you reference a feature in your package not supported by GE/PE, this package dependency will cause the installation to fail.

Instead, if you use dynamic Apex to first check if these features are available before referencing them, you can install your managed package in GE/PE. The important piece to consider is you must code your Dynamic Apex in a way that can support both use cases. This ensures that if your customer doesn’t have a specific feature or object, your app will still function.

