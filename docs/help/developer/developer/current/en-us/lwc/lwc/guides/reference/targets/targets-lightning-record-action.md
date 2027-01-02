---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 948dd890fdce726a58405801fdd3a241da9d549a0e59ba9ab9ee313abec09162
title: lightning__RecordAction Target
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/targets/targets-lightning-record-action.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/targets-lightning-record-action.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1e8622a57f20c10720d0c7e4af34802bb81d93ca7f60a40f8789ce82c2058d40
products:
  - Salesforce Platform
---
# `lightning__RecordAction` Target

Enables a component to be used as a quick action on a record page. To specify the type of quick action, define a `targetConfig` with an `actionType` attribute.

## Syntax

```xml
<?xml version="1.0" encoding="UTF-8" ?>
<LightningComponentBundle xmlns="http://soap.sforce.com/2006/04/metadata">
  <apiVersion>58.0</apiVersion>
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

## `targetConfigs`

Configures the component for a record action and defines component properties. The `targetConfigs` tag contains at least one `targetConfig` tag.

### `targetConfig`

Configures a page type with this attribute.

| Attribute    | Description                                                                                                                                                                                                                                                                                                          | Required |
| ------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| `targets`    | Specify one or more page types in the `targets` attribute, such as `<targetConfig targets="lightning__RecordAction">` or `<targetConfig targets="lightning__RecordAction,lightning__RecordPage">`. The `targets` attribute value must match one or more of the page types that you listed under `<targets>`.         | Yes      |
| `actionType` | Specify the type of Lightning web component quick action. Valid values are: <ul><li>`ScreenAction`—(Default) Runs custom code in a modal window</li><li>`Action`—Runs custom code without opening a modal window</li></ul> See [Configure a Component for Quick Actions](https://developer.salesforce.com/docs/platform/use/use-config-for-quick-actions.md). |          |

`lightning__RecordAction` doesn't support component properties.

## `supportedFormFactors`

A set of one or more form factors or devices that the component supports. Specify the `supportedFormFactors` tag set one time inside a `targetConfig` set. The `supportedFormFactors` tag contains at least one `supportedFormFactors` tag.

### `supportedFormFactor`

Defines which form factor or device the component supports. Use one `supportedFormFactor` tag for each supported form factor.

The `supportedFormFactor` tag supports this attribute.

| Attribute | Type   | Description                                                                                                                                                                           | Required |
| --------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| `type`    | String | Device form factor on which the component displays. Valid values are: <ul><li>`Large`—Represents the desktop form factor.</li><li>`Small`—Represents the phone form factor. This value isn't supported for `lightning__RecordAction` because LWC quick actions don't appear in the Salesforce mobile app.</li></ul> | Yes      |

**note:** We strongly recommend including supported form factor information in the configuration file. See [Configure Your Component for Different Form Factors](https://developer.salesforce.com/docs/platform/use/use-config-form-factors.md).

## Usage

You can use a quick action to navigate to an object page, such as the Contact home page. In this example, a headless quick action executes custom code you provide in an `@api invoke()` method.

```
import { LightningElement, api } from 'lwc';
import { NavigationMixin } from 'lightning/navigation';

export default class NavigateToRecordHeadlessAction extends NavigationMixin(
    LightningElement
) {
    @api invoke() {
        this[NavigationMixin.Navigate]({
            type: 'standard__objectPage',
            attributes: {
                objectApiName: 'Contact',
                actionName: 'home'
            }
        });
    }
}

```

A headless quick action corresponds to the `Action` type.

```
<?xml version="1.0" encoding="UTF-8" ?>
<LightningComponentBundle xmlns="http://soap.sforce.com/2006/04/metadata">
  <apiVersion>66.0</apiVersion>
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

**note:** You can't change the action type after you've defined it in the configuration file. For example, you can't change a component's action type from `Action` to `ScreenAction` or vice versa after you deploy your component.

Creating an LWC action in Lightning Experience is similar to creating a regular quick action. For more information, see [_Salesforce Help_: Lightning Web Component Actions](https://help.salesforce.com/s/articleView?id=platform.lightning_web_component_actions.htm). If you're creating a LWC action for the Field Service mobile app, see [_Salesforce Help_: Create Quick Actions for the Field Service Mobile App](https://help.salesforce.com/s/articleView?id=service.mfs_quick_actions.htm).

To enable a component to be used as a global quick action, use [`lightning__GlobalAction`](https://developer.salesforce.com/docs/platform/lwc/guide/targets-lightning-global-action.md) instead.

**See Also**

- [Configure a Component for Quick Actions](https://developer.salesforce.com/docs/platform/use/use-config-for-quick-actions.md)
- [Create an Email as a Quick Action](https://developer.salesforce.com/docs/platform/use/use-quick-actions-email.md)
- [XML Configuration File Elements](https://developer.salesforce.com/docs/platform/lwc/reference-configuration-tags.md)
