---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 98fa24535f9148b9b4ad188b34e740d4e41ba254d8e08419427d4382ec370eb4
title: Using the Default Namespace in Organizations with No Namespace Set
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/namespaces/namespaces-using-default.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/namespaces-using-default.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a9dd40bb0fded1f064096fabb57c31961b71a6f44655bc16504948191ce85c4d
products:
  - Salesforce Platform
---

# Using the Default Namespace in Organizations with No Namespace Set

If your organization hasn’t set a namespace prefix, use the default namespace `c` when referencing Lightning components that you’ve created.

The following items must use the `c` namespace when your organization doesn’t have a namespace prefix set.

-   References to components that you’ve created
-   References to events that you’ve defined

The following items use an implicit namespace for your organization and don’t require you to specify a namespace.

-   References to custom objects
-   References to custom fields on standard and custom objects
-   References to Apex controllers

See [Namespace Usage Examples and Reference](https://developer.salesforce.com/docs/platform/aura-platform/guide/namespace-using-reference.md#namespace-usage-examples-and-reference) for examples of all of the preceding items.

