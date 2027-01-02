---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 578d277395aedd12e812a514bce67e456fab936af40add9a4770719ec158b5ea
title: Override Standard Actions with Aura Components
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/components/components-using-lex-s1-action-overrides.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/components-using-lex-s1-action-overrides.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8c40cd4a62972c6e5a5799585615d44bc5937465420059875864ba360e4242d2
products:
  - Salesforce Platform
---

# Override Standard Actions with Aura Components

Add the `lightning:actionOverride` interface to an Aura component to enable the component to be used to override a standard action on an object. You can override standard actions on most standard and all custom components. Overriding standard actions allows you to customize your org using Lightning components, including completely customizing the way you view, create, and edit records.

Overriding an action with an Aura component closely parallels overriding an action with a Visualforce page. Choose a Lightning component instead of a Visualforce page in the Override Properties for an action.

![Override a standard action with a Lightning component](https://developer.salesforce.com/media/aura-platform/actions_standard_override_with_component.png)

However, there are important differences from Visualforce in how you create Lightning components that can be used as action overrides, and significant differences in how Salesforce uses them. You’ll want to read the details thoroughly before you get started, and test carefully in your sandbox or Developer Edition org before deploying to production.

-   **[Standard Actions and Overrides Basics](https://developer.salesforce.com/docs/platform/aura-platform/guide/components-using-lex-s1-action-overrides-basics.md)**  


    There are six standard actions available on most standard and all custom objects: Tab, List, View, Edit, New, and Delete. In Salesforce Classic, these are all distinct actions.

-   **[Override a Standard Action with an Aura Component](https://developer.salesforce.com/docs/platform/aura-platform/guide/components-using-lex-s1-action-overrides-create.md)**  


    You can override a standard action with an Aura component in both Lightning Experience and mobile.

-   **[Creating an Aura Component for Use as an Action Override](https://developer.salesforce.com/docs/platform/aura-platform/guide/components-using-lex-s1-action-overrides-markup.md)**  


    Add the `lightning:actionOverride` interface to an Aura component to allow it to be used as an action override in Lightning Experience or the Salesforce mobile app. Only components that implement this interface appear in the **Lightning component** menu of an object action Override Properties panel.

-   **[Packaging Action Overrides](https://developer.salesforce.com/docs/platform/aura-platform/guide/components-using-lex-s1-action-overrides-packaging.md)**  


    Action overrides for custom objects are automatically packaged with the custom object. Action overrides for standard objects can’t be packaged.


