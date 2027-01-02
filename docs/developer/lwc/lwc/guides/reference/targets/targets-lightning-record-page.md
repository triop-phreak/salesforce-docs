---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 260aef7122b25d3b39009e8ab30b86c8ffb0eabbcfe1baaefe9c1a4403dcb949
title: lightning__RecordPage Target
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/targets/targets-lightning-record-page.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/targets-lightning-record-page.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b552037ca55b1b06df22b03244023562aa23f0c249f4b767f6d209fa6656b80f
products:
  - Salesforce Platform
---
# `lightning__RecordPage` Target

Enables a component to be used on a record page in Lightning App Builder.

## Syntax

```xml
<?xml version="1.0" encoding="UTF-8"?>
<LightningComponentBundle xmlns="http://soap.sforce.com/2006/04/metadata">
    <apiVersion>58.0</apiVersion>
    <isExposed>true</isExposed>
    <targets>
        <target>lightning__RecordPage</target>
    </targets>
    <targetConfigs>
        <targetConfig targets="lightning__RecordPage">
            <property name="height" type="Integer" min="0" max="600" default="300" />
            <objects>
              <object>Account</object>
              <object>CustomObject__c</object>
            </objects>
            <supportedFormFactors>
                <supportedFormFactor type="Large" />
                <supportedFormFactor type="Small" />
            </supportedFormFactors>

        </targetConfig>
    </targetConfigs>
</LightningComponentBundle>

```

## `targetConfigs`

Configures the component for an app home page and defines component properties. The `targetConfigs` tag contains at least one `targetConfig` tag.

### `targetConfig`

Configures a Lightning page with this attribute.

| Attribute | Description                                                                                                                                                                                                                                                                                 | Required |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| `targets` | Specify one or more page types in the `targets` attribute, such as `<targetConfig targets="lightning__Inbox">` or `<targetConfig targets="lightning__Inbox,lightning__AppPage">`. The `targets` attribute value must match one or more of the page types that you listed under `<targets>`. | Yes      |

The `targetConfig` tag includes at least one `property` tag and can include an `objects` tag.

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

### `objects`

Limits the component to a set of one or more objects. If you don’t use this tag set, the component supports all supported objects. This tag set works only inside a parent `targetConfig` that’s configured for `lightning__RecordPage`.

Specify the objects tag set only one time inside a `targetConfig` set.

Use `objects` with the `object` tag.

### `object`

Defines which objects the component is supported for. Use one `object` tag for each supported object.

**note:** The `object` tag doesn't support external objects.

See the [User Interface API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_get_started_supported_objects.htm) for the list of supported objects.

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

To expose a component property in Lightning App Builder, define the property in the component’s JavaScript class using the `@api` decorator.

```javascript
import { LightningElement, api } from "lwc";

export default class Example extends LightningElement {
  @api height;

  get cmpHeight() {
    const height = this.height ? `height: ${this.height}px;` : "";
    return `${height}`;
  }
}
```

Bind the `height` property in your template.


```html
<template>
  <p style={height}>Your content here</p>
</template>
```

The component renders with a `style` value that a user provides in the Property Editor.

```html
<p style="height: 200px;">Your content here</p>
```

**See Also**

- [Configure a Component for Lightning App Builder](https://developer.salesforce.com/docs/platform/use/use-config-for-app-builder.md)
- [XML Configuration File Elements](https://developer.salesforce.com/docs/platform/lwc/reference-configuration-tags.md)
- [_Salesforce Help_: Create an App Home Page with the Lightning App Builder](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_create_app_page.htm)
