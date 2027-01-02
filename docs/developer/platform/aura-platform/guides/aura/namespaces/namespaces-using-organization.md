---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 66fae342d5bac4543a1ce5619a16ca271c9919924308c91ab194fd5b18b18926
title: Using Your Organization’s Namespace
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/namespaces/namespaces-using-organization.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/namespaces-using-organization.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4c8d6d6bb2ec12db23de81c8d4a22a7ba767bb0c14c5556d47948dce7fc1d15e
products:
  - Salesforce Platform
---

# Using Your Organization’s Namespace

If your organization has set a namespace prefix, use that namespace to reference components, events, custom objects and fields, and other items in your Lightning Lightning markup.

The following items use your organization’s namespace when your organization has a namespace prefix set.

-   References to components that you’ve created
-   References to events that you’ve defined
-   References to custom objects
-   References to custom fields on standard and custom objects
-   References to Apex controllers
-   References to static resources

**note:** Support for the `c` namespace in organizations that have set a namespace prefix is incomplete. The following items can use the `c` namespace if you prefer to use the shortcut, but it’s not currently a recommended practice.

-   References to components that you’ve created when used in Lightning markup, but not in expressions or JavaScript
-   References to events that you’ve defined when used in Lightning markup, but not in expressions or JavaScript
-   References to custom objects when used in component and event `type` and `default` system attributes, but not in expressions or JavaScript

See [Namespace Usage Examples and Reference](https://developer.salesforce.com/docs/platform/aura-platform/guide/namespace-using-reference.md#namespace-usage-examples-and-reference) for examples of the preceding items.

