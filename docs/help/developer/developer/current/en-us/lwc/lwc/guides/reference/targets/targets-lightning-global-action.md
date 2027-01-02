---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e80af0146179cd339997485c3cad7ca1cc1af037382278663694e381fb25e289
title: lightning__GlobalAction Target
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/targets/targets-lightning-global-action.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/targets-lightning-global-action.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1053d557eed78fab9caa2c14796821499bf5438cccf297fbe9132b6eebc2bf48
products:
  - Salesforce Platform
---
# `lightning__GlobalAction` Target

Enables a component to be used as a global quick action. For use only in the Field Service mobile app.

## Syntax

```xml
<?xml version="1.0" encoding="UTF-8" ?>
<LightningComponentBundle xmlns="http://soap.sforce.com/2006/04/metadata">
    <apiVersion>58.0</apiVersion>
    <isExposed>true</isExposed>
    <targets>
        <target>lightning__GlobalAction</target>
   </targets>
   <targetConfigs>
        <targetConfig targets="lightning__GlobalAction">
            <actionType>ScreenAction</actionType>
        </targetConfig>
    </targetConfigs>
</LightningComponentBundle>
```

## `targetConfigs`

Configures the component for a record action and defines component properties. The `targetConfigs` tag contains at least one `targetConfig` tag.

## `targetConfig`

Configures a page type with this attribute.

| Attribute    | Description                                                                                                                                                                                                                                                                                               | Required |
| ------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| `targets`    | Specify one or more page types in the `targets` attribute, such as `<targetConfig targets="lightning__GlobalAction">` or `<targetConfig targets="lightning__GlobalAction,lightning__AppPage">`. The `targets` attribute value must match one or more of the page types that you listed under `<targets>`. | Yes      |
| `actionType` | Specify the type of Lightning web component global action. Valid values are: <ul><li>`ScreenAction`—(Default) Runs custom code in a modal window</li><li>`Action`—Runs custom code without opening a modal window</li></ul> The default value is `ScreenAction`.                                          |          |

`lightning__GlobalAction` doesn't support component properties.

## Usage

LWC global quick actions are available for use only in the Field Service mobile app. These actions aren’t available in Lightning Experience on mobile or desktop.

To access the global action from the bottom navigation bar on the Field Service mobile app, from Setup, in the Quick Find box, enter `Publisher Layouts`, and then select **Publisher Layouts**. Add the action to the **Salesforce Mobile and Lightning Experience Actions** section of the global publisher layout.

To enable a component to be used as a quick action on a record page record, use [`lightning__RecordAction`](https://developer.salesforce.com/docs/platform/lwc/guide/targets-lightning-record-action.md) instead.

**note:** You can't change the action type after you've defined it in the configuration file. For example, you can't change a component's action type from `Action` to `ScreenAction` or vice versa after you deploy your component.

**See Also**

- [XML Configuration File Elements](https://developer.salesforce.com/docs/platform/lwc/reference-configuration-tags.md)
- [_Salesforce Help_: Create Global Quick Actions](https://help.salesforce.com/s/articleView?id=platform.creating_global_actions.htm)
- [GitHub: LWC Mobile Samples](https://github.com/forcedotcom/LWC-Mobile-Samples)
