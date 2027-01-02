---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 15a5361eabfb4531f3a9ea1deba2065b166c1d0a303b8dd5ad7b715554ba5b4f
title: Require
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/ltng/require/ltng-require.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/ltng-require.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c4f76fd8878b8526c07b9c0fed30a4c87326e4e795bcf7458b04a7d221c882ec
products:
  - Salesforce Platform
---
# Require

**`ltng:require`**

Loads scripts and stylesheets while maintaining dependency order.

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App


**Develop**


`ltng:require` enables you to load external CSS and JavaScript libraries after you upload them as static resources. Use the `styles` attribute to specify a resource name and CSS file. Use the `scripts` attribute to specify a resource name and JavaScript file.

For example, if your static resource name is `jsLibraries`, include the `jsMyStyles.css` and `jsLibOne.js` files as follows.

```xml
<aura:component>
    <ltng:require
        styles="{!$Resource.jsLibraries  + '/styles/jsMyStyles.css'}"
        scripts="{!$Resource.jsLibraries + '/jsLibOne.js'}"
        afterScriptsLoaded="{!c.scriptsLoaded}" />
</aura:component>
```

Due to a quirk in the way `$Resource` is parsed in expressions, use the `join` operator to include multiple `$Resource` references in a single attribute. For example, to include JavaScript libraries `jsLibOne.js` and `jsLibTwo.js` in a component, set the `scripts` attribute as follows.

```javascript
scripts="{!join(',',
    $Resource.jsLibraries + '/jsLibOne.js',
    $Resource.jsLibraries + '/jsLibTwo.js')}"
```

The comma-separated lists of resources are loaded in the order you specify them
in the `scripts` and `styles` attributes. The `afterScriptsLoaded` action in the client-side controller is called after the scripts are loaded.

To ensure encapsulation and reusability, add the `<ltng:require>` tag to every `.cmp` or `.app` resource that uses the CSS or JavaScript library. The resources only load once if they are specified in multiple `<ltng:require>` tags in the same component or across different components.

If errors occur when running components that use `ltng:require`, evaluate your static resource JavaScript in [Locker Console](https://developer.salesforce.com/docs/component-library/tools/locker-service-console) to ensure it complies with Locker.

## See Also

- [Using External CSS](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/apps_css_external_platform.htm)
- [Sharing JavaScript Code Across Components](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/security_share_code.htm)
- [Using External JavaScript Libraries](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/js_libs_platform.htm)
- [Locker Console](https://developer.salesforce.com/docs/component-library/tools/locker-service-console)



**Specifications**



