---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fb40a4d0c7ebafd74d888af0ed63f98b65a585eeda02e7c3dd91d8eff4c27bd1
title: Configure a Component for the Utility Bar
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/use/use-config-for-utility-bar.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/use-config-for-utility-bar.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 413a93122c692b56003e47afa6c158803be333540d0c0fae98a8d2681823965e
products:
  - Salesforce Platform
---
# Configure a Component for the Utility Bar

To use a Lightning web component as a utility item in an app’s utility bar, define the component’s metadata.

## 1. Define Component Metadata in the Configuration File

The [`componentName.js-meta.xml` file](https://developer.salesforce.com/docs/platform/lwc/reference/reference-configuration-tags.md) defines the metadata values for the component. To make your component usable as a utility item in the utility bar, set `isExposed` to true, and define a `lightning__UtilityBar` target. To expose editable properties in the App Manager, define the properties in `targetConfigs`.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<LightningComponentBundle xmlns="http://soap.sforce.com/2006/04/metadata">
  <apiVersion>47.0</apiVersion>
  <isExposed>true</isExposed>
  <masterLabel>Sample Utility Bar Component</masterLabel>
  <description>This is a demo component.</description>
  <targets>
    <target>lightning__UtilityBar</target>
  </targets>
  <targetConfigs>
    <targetConfig targets="lightning__UtilityBar">
      <property name="prop1" type="Boolean" />
    </targetConfig>
  </targetConfigs>
</LightningComponentBundle>
```

See the complete list of [XML Configuration File Elements](https://developer.salesforce.com/docs/platform/lwc/reference/reference-configuration-tags.md).

To work with utility bars programmatically, use the [Lightning Console JavaScript API](https://developer.salesforce.com/docs/atlas.en-us.api_console.meta/api_console/sforce_api_console_lex_getting_started.htm).

## 2. (Optional) Add an SVG resource to your component bundle

Use the SVG resource s a custom icon for your component in the App Manager utility-item picker, where admins browse and select utility items. To add an SVG resource, place a file named `componentName.svg` in your component's folder. Each folder supports only one SVG.

The SVG resource doesn't set the icon that displays in the utility bar at runtime. To set the utility bar icon, open the App Manager, open the utility item's Properties page, and set the **Icon** field. The icon picker shows only icons from the SLDS [utility icon sprite](https://www.lightningdesignsystem.com/icons/#utility). Custom SVG resources don't appear in this picker and don't replace the utility bar icon.

**See Also**

- [XML Configuration File Elements](https://developer.salesforce.com/docs/platform/lwc/reference/reference-configuration-tags.md)
- [Component SVG Icon](https://developer.salesforce.com/docs/platform/lwc/create/create-components-svg-icon.md)
- [_Salesforce Help_: Add a Utility Bar to Lightning Apps](https://help.salesforce.com/articleView?id=platform.dev_apps_lightning_utilities.htm&type=5)
- [_Salesforce Help_: Create and Edit a Custom Lightning Console App](https://help.salesforce.com/s/articleView?id=service.console_lex_create_custom.htm&type=5)
