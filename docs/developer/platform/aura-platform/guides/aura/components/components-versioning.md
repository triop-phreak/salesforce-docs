---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6882e998131437d2b37c4fa28244a7afa1edfb38237c45df0cfa03736195d870
title: Aura Component Versioning for Managed Packages
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/components/components-versioning.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/components-versioning.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a3597e1a416f0ccd075793505fbe9595fcf468b2f35af1cbadd5031e2a5b4948
products:
  - Salesforce Platform
---

# Aura Component Versioning for Managed Packages

Aura component versioning enables you to declare dependencies against specific revisions of an installed managed package.

By assigning a version to your component, you have granular control over how the component functions when new versions of a managed package are released. For example, imagine that a `<packageNamespace>:button` is pinned to version 2.0 of a package. Upon installing version 3.0, the button retains its version 2.0 functionality.

**note:** The package developer is responsible for inserting versioning logic into the markup when updating a component. If the component wasn’t changed in the update or if the markup doesn’t account for version, the component behaves in the context of the most recent version.

Versions are assigned declaratively in the Developer Console. When you’re working on a component, click **Bundle Version Settings** in the right panel to define the version. You can only version a component if you’ve installed a package, and the valid versions for the component are the available versions of that package. Versions are in the format _\<major>.\<minor>_. So if you assign a component version 1.4, its behavior depends on the first major release and fourth minor release of the associated package.

![The versioning interface in the Developer Console.](https://developer.salesforce.com/media/aura-platform/dev_console_versioning.png)

When working with components, you can version:

-   Apex controllers
-   JavaScript controllers
-   JavaScript helpers
-   JavaScript renderers
-   Bundle markup

    -   Applications (`.app`)
    -   Components (`.cmp`)
    -   Interfaces (`.intf`)
    -   Events (`.evt`)

You can’t version any other types of resources in bundles. Unsupported types include:

-   Styles (`.css`)
-   Documentation (`.doc`)
-   Design (`.design`)
-   SVG (`.svg`)

Once you’ve assigned versions to components, or if you’re developing components for a package, you can retrieve the version in several contexts.

|Resource|Return Type|Expression|
|--------|-----------|----------|
|Apex|Version|`System.requestVersion()`|
|JavaScript|String|`cmp.getVersion()`|
|Aura component markup|String|`{!Version}`|

You can use the retrieved version to add logic to your code or markup to assign different functionality to different versions. Here’s an example of using versioning in an `<aura:if>` statement.

```nolang
<aura:component>
 <aura:if isTrue="{!Version > 1.0}"> 
  <c:newVersionFunctionality/> 
 </aura:if> 
 <c:oldVersionFunctionality/> 
 ...
</aura:component>
```

**See Also**  


-   [Base Components with Minimum API Version Requirements](https://developer.salesforce.com/docs/platform/aura-platform/guide/components-versioning-min-version.md)
-   [*Security for Lightning Components:* Disable Lightning Locker for an Aura Component](https://developer.salesforce.com/docs/platform/lightning-components-security/guide/locker-disable.html)

