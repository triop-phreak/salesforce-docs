---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ed5d0a5acdcf93b1e36b3f130b50a9a3d891a1fe3501197cc9bcbb9afc56d20c
title: Load Third-Party CSS in Lightning Components
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/secure-code-violation-third-party-css.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/secure-code-violation-third-party-css.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 038f7cd7e6cb76aa0d059f0c2d92b73f535d578032af70f9cb9a3243bdd63f21
products:
  - AppExchange
---

# Load Third-Party CSS in Lightning Components

Include cascading style sheets (CSS) and other resources in static resources rather than loading from a third party.

This requirement is enforced for the same reasons outlined in [Loading JavaScript Files from Third-Party Endpoints](https://developer.salesforce.com/docs/platform/isvforce/guide/secure-code-violation-third-party-js.md). The entire solution must be under version control, and the org administrator and Salesforce security review team must be aware of the change.

Using the `<link>` tag to load an external CSS resource violates this security policy.

At a high level, the solution is:

-   Save third-party CSS files in static resources.
-   Add the resources to your solution package.
-   Reference the CSS using a `<ltng:require>` tag in your .cmp or .app markup.

For more information, see [Using External CSS](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/apps_css_external_platform.htm) in the Lightning Aura Components Developer Guide.

## Aura Example

These code snippets depict the security violation and how to fix it in a Lightning component in Aura. This Aura component code isn’t secure because it uses the `<link>` tag to load an external CSS resource.

```nolang
<aura:component>
     <link rel="stylesheet" href="https://example.com/styles.css" type="text/css">
<aura:component>

```

This Aura component code uses `<ltng:require>`, which is a more secure way to reference an external CSS resource that you uploaded as a static resource.

```nolang
<aura:component>
    <ltng:require styles="{!$Resource.SLDSv1 + '/assets/styles/lightning-design-system-ltng.css'}" />
</aura:component>
```

