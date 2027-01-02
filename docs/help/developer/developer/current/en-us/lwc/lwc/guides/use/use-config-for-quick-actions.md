---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 80b6df5a26c7829e2d690e82c42e1feaadeeb7ae66ad9278be1315fddd526170
title: Configure a Component for Quick Actions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/use/use-config-for-quick-actions.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/use-config-for-quick-actions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fbc31a21d4ea130845b210c0a6fd77bf97c3842dc39bf14a968342ebd0920e1d
products:
  - Salesforce Platform
---
# Configure a Component for Quick Actions

On this page, we'll walk through how to set up a Lightning web component to perform a quick action on a record page. This process has two parts: updating the component's XML metadata and creating a quick action in Salesforce Setup.

**note:** You can use a Lightning web component as a quick action on record pages only. You can’t use a Lightning web component as a global quick action.

## Define Component Metadata in its Configuration File

Your component's project folder must include a [`componentName.js-meta.xml` configuration file](https://developer.salesforce.com/docs/platform/lwc/reference/reference-configuration-tags.md) that defines the component's metadata. To use the component as a quick action, update the file as follows.

1.  In the `targets` section, add `lightning__RecordAction` as a `target` to define the Lightning web component as a quick action on a record page.
2.  Add a `targetConfig` and set `targets` to `lightning__RecordAction`.
3.  To define the quick action type, set `actionType` to `ScreenAction` for a screen quick action or `Action` for a headless quick action. If you don’t specify `actionType`, the quick action defaults to a screen action.

This configuration file defines a screen action.

```xml
<?xml version="1.0" encoding="UTF-8" ?>
<LightningComponentBundle xmlns="http://soap.sforce.com/2006/04/metadata">
  <apiVersion>52.0</apiVersion>
  <isExposed>true</isExposed>
  <targets>
    <target>lightning__RecordAction</target>
  </targets>
  <targetConfigs>
    <targetConfig targets="lightning__RecordAction">
      <actionType>ScreenAction</actionType>
    </targetConfig>
  </targetConfigs>
</LightningComponentBundle>
```

This configuration file defines a headless action.

```xml
<?xml version="1.0" encoding="UTF-8" ?>
<LightningComponentBundle xmlns="http://soap.sforce.com/2006/04/metadata">
  <apiVersion>52.0</apiVersion>
  <isExposed>true</isExposed>
  <targets>
    <target>lightning__RecordAction</target>
  </targets>
  <targetConfigs>
    <targetConfig targets="lightning__RecordAction">
      <actionType>Action</actionType>
    </targetConfig>
  </targetConfigs>
</LightningComponentBundle>
```

**note:** You can't change the action type after you've defined it in your Lightning web component. For example, a component's action type can't be changed from `Action` to `ScreenAction` or vice versa.

See the complete list of [XML Configuration File Elements](https://developer.salesforce.com/docs/platform/lwc/reference/reference-configuration-tags.md).

## Create a Quick Action in Salesforce Setup

In Salesforce Setup, [create object-specific actions](https://help.salesforce.com/s/articleView?id=platform.creating_object_specific_actions.htm&type=5) via the Object Manager page.

![Screenshot of the Buttons, Links, and Actions page for the Account object.](https://developer.salesforce.com/media/use_quick_actions_new.png)

Then add the action to the **Salesforce Mobile and Lightning Experience Actions** section of your page layout.

![Screenshot of the Salesforce Mobile and Lightning Experience Actions section for an Account object page.](https://developer.salesforce.com/media/use_quick_actions_section.png)

For more information, see [_Salesforce Help_: Actions in Lightning Experience](https://help.salesforce.com/s/articleView?id=platform.actions_in_lex.htm&type=5). The [Empower Your Users with Quick Actions](https://trailhead.salesforce.com/content/learn/modules/lex_customization/lex_customization_actions) page of the Lightning Experience Customization Trailhead module also describes this Setup step in detail.

**note:** Using a Lightning web component as a quick action isn’t supported in the Salesforce mobile app.

**See Also**

- [XML Configuration File Elements](https://developer.salesforce.com/docs/platform/lwc/reference/reference-configuration-tags.md)
- [_Salesforce Help_: Quick Actions](https://help.salesforce.com/articleView?id=platform.actions_overview.htm&type=5)
