---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7cb5782681e911ab0f5636e3fd99ae68129d188294a64e004f34bbfcc06f6c82
title: Configure a Component for Lightning Console App
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/use/use-config-for-console-app.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/use-config-for-console-app.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0a8569ac1cbdc739d7e5a33191e434696dbcebf5ef02e2b7e31c4813dfd015b4
products:
  - Salesforce Platform
---
# Configure a Component for Lightning Console App

To use a Lightning web component as a navigation item in a custom console app, define the component’s metadata.

The [`componentName.js-meta.xml` file](https://developer.salesforce.com/docs/platform/lwc/reference/reference-configuration-tags.md) defines the metadata values for the component. To make your component available as a navigation item, set `isExposed` to true, and define a `lightning__AppPage` target.

```xml
<?xml version="1.0" encoding="UTF-8" ?>
<LightningComponentBundle xmlns="http://soap.sforce.com/2006/04/metadata">
    <apiVersion>60.0</apiVersion>
    <isExposed>true</isExposed>
    <targets>
        <target>lightning__AppPage</target>
    </targets>
</LightningComponentBundle>
```

After configuring the component, you can [create or edit a custom console app](https://help.salesforce.com/s/articleView?id=service.console_lex_create_custom.htm&type=5) and add your component as a navigation item.

To work with workspace tabs and subtabs programmatically, use the [Lightning Console JavaScript API](https://developer.salesforce.com/docs/atlas.en-us.api_console.meta/api_console/sforce_api_console_lex_getting_started.htm).

**tip:** The [lwc-recipes repo](https://github.com/trailheadapps/lwc-recipes) has examples of working with workspace tabs. Look for components that start with `workspace`, such as [workspaceAPIFocusTab](https://github.com/trailheadapps/lwc-recipes/tree/main/force-app/main/default/lwc/workspaceAPIFocusTab).

**See Also**

- [Configure a Component for the Utility Bar](https://developer.salesforce.com/docs/platform/lwc/guide/use-config-for-utility-bar.md)
- [XML Configuration File Elements](https://developer.salesforce.com/docs/platform/lwc/reference/reference-configuration-tags.md)
- [_Salesforce Help_: Create and Edit a Custom Lightning Console App](https://help.salesforce.com/s/articleView?id=service.console_lex_create_custom.htm&type=5)
