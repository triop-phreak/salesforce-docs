---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c7247dc689cf54162a707730abd1f87efee54b026f9162ed4b533a5364d0ba8b
title: Configure a Component for Lightning App Builder
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/use/use-config-for-app-builder.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/use-config-for-app-builder.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d871e0d73fc9eeb713b1a67f2baf6e32e70dc7bfe5a93950e00340f6b85ca375
products:
  - Salesforce Platform
---
# Configure a Component for Lightning App Builder

There are a few steps to take before you can use your custom Lightning web component on a Lightning page in Lightning App Builder.

## 1. Define Component Metadata in the Configuration File

The [`componentName.js-meta.xml` file](https://developer.salesforce.com/docs/platform/lwc/reference/reference-configuration-tags.md) defines the metadata values for the component, including the design configuration for components intended for use in Lightning App Builder. Edit the configuration file to:

- Make your component usable in Lightning App Builder and in managed packages.
- Define what types of Lightning pages your component can be used on.
- Configure your component’s properties.
- Set your component’s supported objects.

See the complete list of [XML Configuration File Elements](https://developer.salesforce.com/docs/platform/lwc/reference/reference-configuration-tags.md).

This sample configuration file makes the component available for all Lightning page types, but restricts support on record pages only for account, opportunity, and warehouse objects. The component has a different set of properties defined for record pages than for app and Home pages.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<LightningComponentBundle xmlns="http://soap.sforce.com/2006/04/metadata">
  <apiVersion>47.0</apiVersion>
  <isExposed>true</isExposed>
  <masterLabel>Best Component Ever</masterLabel>
  <description>This is a demo component.</description>
  <targets>
    <target>lightning__RecordPage</target>
    <target>lightning__AppPage</target>
    <target>lightning__HomePage</target>
  </targets>
  <targetConfigs>
    <targetConfig targets="lightning__RecordPage">
      <property name="prop1" type="String" />
      <objects>
        <object>Account</object>
        <object>Opportunity</object>
        <object>Warehouse__c</object>
      </objects>
    </targetConfig>
    <targetConfig targets="lightning__AppPage, lightning__HomePage">
      <property name="prop2" type="Boolean" />
    </targetConfig>
  </targetConfigs>
</LightningComponentBundle>
```

The `object` tag doesn't support external objects. For more information, see [`lightning__RecordPage` Target](https://developer.salesforce.com/docs/platform/lwc/reference/targets/targets-lightning-record-page.md).

**note:** When defining a component property, make sure that it has the same type assigned (String, Integer, Boolean) in the `.js` file and in the configuration file. If the assigned types don’t match, the type assignment from the configuration file takes precedence.

## 2. Optional: Add an SVG Resource to Your Component Bundle

To include an SVG resource as a custom icon for your component in the Lightning App Builder component panel, add it to your component’s folder. It must be named `componentName.svg`. You can have only one SVG per folder.

**See Also**

- [XML Configuration File Elements](https://developer.salesforce.com/docs/platform/lwc/reference/reference-configuration-tags.md)
- [Lightning Web Components Video Gallery: Compose for App Builder](https://developer.salesforce.com/tv/lwc-video-gallery)
- [Component SVG Icon](https://developer.salesforce.com/docs/platform/lwc/create/create-components-svg-icon.md)
- [_Salesforce Help_: Lightning App Builder](https://help.salesforce.com/articleView?id=lightning_app_builder_overview.htm&type=5)
