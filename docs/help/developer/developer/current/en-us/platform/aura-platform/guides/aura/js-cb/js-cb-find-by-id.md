---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: be19c7433c784df373ec1e828c8170e6ab6025503cb4bbe153ec2144a48f2667
title: Finding Components by ID
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/js-cb/js-cb-find-by-id.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/js-cb-find-by-id.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ed69e9a4633c74f92a58b67670eac7c7179ef1e6758959fa4c8d4d4aca555c4a
products:
  - Salesforce Platform
---

# Finding Components by ID

Retrieve a component by its ID in JavaScript code.

Use `aura:id` to add a local ID of `button1` to the `lightning:button` component.


```nolang
<lightning:button aura:id="button1" label="button1"/>

```

You can find the component by calling `cmp.find("button1")`, where `cmp` is a reference to the component containing the button. The `find()` function has one parameter, which is the local ID of a component within the markup.

`find()` returns different types depending on the result.

-   If the local ID is unique, `find()` returns the component.
-   If there are multiple components with the same local ID, `find()` returns an array of the components.
-   If there is no matching local ID, `find()` returns `undefined`.

**See Also**  


-   [Component IDs](https://developer.salesforce.com/docs/platform/aura-platform/components/components-ids.md)
-   [Value Providers](https://developer.salesforce.com/docs/platform/aura-platform/expr/expr-source.md)

