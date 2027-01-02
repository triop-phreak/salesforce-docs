---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6a1e204b8a2710a3bcaf709fd46a568180e14ca9a7040353a6a1cd5fd5e39ee4
title: Function Type
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/ref/ref-attr-types-function.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/ref-attr-types-function.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5e68d7acf210457b1edae742d6e2f28ec03291eda6da2a0e6fd7158f62ea60c7
products:
  - Salesforce Platform
---

# Function Type

An attribute of an `aura:method` can have a type corresponding to a JavaScript function so that you can pass a function into the method. An attribute of a component can’t have a type corresponding to a JavaScript function.

For an example of using a function type with `aura:method`, see [Return Result for Asynchronous Code](https://developer.salesforce.com/docs/platform/aura-platform/js/js-cmp-methods-async.md).

**note:** Don’t send attributes with `type="Function"` to the server. These attributes are intended to only be used on the client side.

The most robust way to communicate between components is to use an event. If you get an error in a component with an attribute of type `Function`, fire an event in the child component instead and handle it in the parent component.

