---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2d6806b6b2885b9640fb5e562564ce69707c80d46867ccb426d065a68946408a
title: lightning__Inbox Target
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/targets/targets-lightning-inbox.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/targets-lightning-inbox.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6f4b524683b521c3c00527bf4aca1f026566e5cf178fe2f59bb7b04d4b68682a
products:
  - Salesforce Platform
---
# `lightning__Inbox` Target

Enables a component to be used in Lightning App Builder to add to email application panes for the Outlook and Gmail integrations.

## Syntax

```xml
<?xml version="1.0" encoding="UTF-8"?>
<LightningComponentBundle xmlns="http://soap.sforce.com/2006/04/metadata">
    <apiVersion>58.0</apiVersion>
    <isExposed>true</isExposed>
    <targets>
        <target>lightning__Inbox</target>
    </targets>
    <targetConfigs>
        <targetConfig targets="lightning__Inbox">
             <property name="integerProperty" type="Integer" min="50" max="100" default="55"/>
            <supportedFormFactors>
                <supportedFormFactor type="Large" />
                <supportedFormFactor type="Small" />
            </supportedFormFactors>
        </targetConfig>
    </targetConfigs>
</LightningComponentBundle>
```

## `targetConfigs`

Configures the component and defines component properties. The `targetConfigs` tag contains at least one `targetConfig` tag.

### `targetConfig`

Configures an app home page with this attribute.

| Attribute | Description                                                                                                                                                                                                                                                                                 | Required |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| `targets` | Specify one or more page types in the `targets` attribute, such as `<targetConfig targets="lightning__Inbox">` or `<targetConfig targets="lightning__Inbox,lightning__AppPage">`. The `targets` attribute value must match one or more of the page types that you listed under `<targets>`. | Yes      |

The `targetConfig` tag includes at least one `property` tag.

### `property`

Specifies a public property of a component that can be set in Lightning App Builder. The component author defines the property in the component’s JavaScript class using the `@api` decorator. See the [Usage](#usage) section.

Use the `property` tag with these attributes.

| Attribute     | Type    | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Required |
| ------------- | ------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| `name`        | String  | The attribute name. This value must match the property name in the component’s JavaScript class.                                                                                                                                                                                                                                                                                                                                                                                                     | Yes      |
| `type`        | String  | The attribute's data type. The following values are valid for all targets. Make sure that this value matches the type assigned to the property in the component's JavaScript module. If the types don't match, the value in the configuration file takes precedence.<ul><li>`Boolean`</li><li>`Integer`</li><li>`String`</li></ul>                                                                                                                                                                   | Yes      |
| `datasource`  | String  | Renders a field as a picklist, with static values. Supported only if the `type` attribute is `String`. For example: `datasource="value1,value2,value3"`. You can also set the picklist values dynamically using an Apex class, such as: `datasource="apex://MyCustomPickList"`. For more information, see [Create Dynamic Picklists for Your Custom Components](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/components_config_for_app_builder_dynamic_picklists.htm). |          |
| `default`     | String  | The default value for the attribute.                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |          |
| `description` | String  | Displays as an i-bubble for the attribute in Lightning App Builder.                                                                                                                                                                                                                                                                                                                                                                                                                                  |          |
| `label`       | String  | Displays as a label for the attribute in Lightning App Builder.                                                                                                                                                                                                                                                                                                                                                                                                                                      |          |
| `max`         | Integer | The maximum allowed value for an attribute of type `Integer`.                                                                                                                                                                                                                                                                                                                                                                                                                                        |          |
| `min`         | Integer | The minimum allowed value for an attribute of type `Integer`.                                                                                                                                                                                                                                                                                                                                                                                                                                        |          |
| `placeholder` | String  | Input placeholder text for the attribute when it displays in Lightning App Builder. This text is the ghost text in text fields and text areas before a user starts typing. Supported only if the type attribute is `String`.                                                                                                                                                                                                                                                                         |          |
| `required`    | Boolean | Specifies whether the attribute is required. The default value is `false`.                                                                                                                                                                                                                                                                                                                                                                                                                           |          |

## `supportedFormFactors`

A set of one or more form factors or devices that the component supports. Specify the `supportedFormFactors` tag set one time inside a `targetConfig` set. The `supportedFormFactors` tag contains at least one `supportedFormFactors` tag.

### `supportedFormFactor`

Defines which form factor or device the component supports. Use one `supportedFormFactor` tag for each supported form factor.

The `supportedFormFactor` tag supports this attribute.

| Attribute | Type   | Description                                                                                                                                                                           | Required |
| --------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| `type`    | String | Device form factor on which the component displays. Valid values are: <ul><li>`Large`—Represents the desktop form factor.</li><li>`Small`—Represents the phone form factor.</li></ul> | Yes      |

**note:** We strongly recommend including supported form factor information in the configuration file. See [Configure Your Component for Different Form Factors](https://developer.salesforce.com/docs/platform/use/use-config-form-factors.md).

## Usage

To expose a component property, define the property in the component’s JavaScript class using the `@api` decorator.

```javascript
import { LightningElement, api } from "lwc";

export default class InboxExample extends LightningElement {
  @api integerProperty;
}
```

**See Also**

- [Create Components for the Outlook and Gmail Integrations](https://developer.salesforce.com/docs/platform/use/use-config-for-app-builder-email-app-pane.md)
- [XML Configuration File Elements](https://developer.salesforce.com/docs/platform/lwc/reference-configuration-tags.md)
