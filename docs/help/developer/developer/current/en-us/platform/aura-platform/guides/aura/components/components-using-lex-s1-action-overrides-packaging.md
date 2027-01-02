---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2fa4b7005b2192c2247d3305e3e9993358d65dd7647469e03cc58cb4635ae894
title: Packaging Action Overrides
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/components/components-using-lex-s1-action-overrides-packaging.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/components-using-lex-s1-action-overrides-packaging.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0be92aa7f991c128dcd6c1e778951fae94dd5a22fcbb5b7413da841b10bd27e0
products:
  - Salesforce Platform
---

# Packaging Action Overrides

Action overrides for custom objects are automatically packaged with the custom object. Action overrides for standard objects can’t be packaged.

When you package a custom object, overrides on that object’s standard actions are packaged with it. This includes any Lightning components used by the overrides. Your experience should be “it just works.”

However, standard objects can’t be packaged. As a consequence, there’s no way to package overrides on the object’s standard actions.

To override standard actions on standard objects in a package, do the following:

-   Manually package any Lightning components that are used by the overrides.
-   Provide instructions for subscribing orgs to manually override the relevant standard actions on the affected standard objects.

**See Also**  


-   [Override a Standard Action with an Aura Component](https://developer.salesforce.com/docs/platform/aura-platform/guide/components-using-lex-s1-action-overrides-create.md)
-   [*Metadata API Developer Guide* : ActionOverride](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/actionoverride.htm)

