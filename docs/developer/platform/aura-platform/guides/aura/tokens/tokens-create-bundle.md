---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8e8290fbc2742c1c1499ebff929d17144c51049af5cfadbf945a4fa3b7eb25dc
title: Create a Tokens Bundle
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/tokens/tokens-create-bundle.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/tokens-create-bundle.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d442a826c8cd4b7dcca6d80f5ac3b55458556a70f618656adbcaae41f3a334b6
products:
  - Salesforce Platform
---

# Create a Tokens Bundle

Create a tokens bundle in your org using the Developer Console.

**important:** Salesforce recommends that you use [Styling Hooks](https://www.lightningdesignsystem.com/platforms/lightning/styling-hooks/) instead of design tokens if possible. While existing design tokens still work, styling hooks are the future of customization for Lightning web components and Aura components. See [Replace Design Tokens with Styling Hooks](https://developer.salesforce.com/docs/platform/aura-platform/guide/styling-hooks.md).

To create a tokens bundle:

1.  In the Developer Console, select **File** | **New** | **Lightning Tokens**.

2.  Enter a name for the tokens bundle.

    Your first tokens bundle should be named `defaultTokens`. The tokens defined within `defaultTokens` are automatically accessible in your Lightning components. Tokens defined in any other bundle won’t be accessible in your components unless you import them into the `defaultTokens` bundle.

You have an empty tokens bundle, ready to edit.

```nolang
<aura:tokens>

</aura:tokens>
```

**note:** You can’t edit the tokens bundle name or description in the Developer Console after you create it. The bundle’s `AuraBundleDefinition` can be modified using Metadata API. Although you can set a version on a tokens bundle, doing so has no effect.
