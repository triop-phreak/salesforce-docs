---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0b3d5d83231f8be0ed9cceb352432a27acba82af56bde7afe046e1bebbd106cc
title: lightningStatic__Email Target
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/targets/targets-lightning-static-email.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/targets-lightning-static-email.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a75c815f2d37c3f2d8719861caa13faa5f7b2f257a66d24b0fb7ab229c543d6c
products:
  - Salesforce Platform
---
# `lightningStatic__Email` Target

Enables a component to be used in Email Content Builder.

## Syntax

```xml
<?xml version="1.0" encoding="UTF-8"?>
<LightningComponentBundle xmlns="http://soap.sforce.com/2006/04/metadata">
    <apiVersion>58.0</apiVersion>
    <isExposed>true</isExposed>
    <targets>
        <target>lightningStatic__Email</target>
    </targets>
    <targetConfigs>
        <targetConfig targets="lightningStatic__Email">
            <property name="htmlValue" type="String" required="true"/>
            <property name="paddingTop" type="Integer" min="0" max="600"/>
        </targetConfig>
    </targetConfigs>
</LightningComponentBundle>
```

## `targetConfigs`

Configures the component for Email Content Builder and defines component properties. The `targetConfigs` tag contains at least one `targetConfig` tag.

### `targetConfig`

Configures a page type with this attribute.

| Attribute | Description                                                                                                                                                                                                                                                                                             | Required |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| `targets` | Specify one or more page types in the `targets` attribute, such as `<targetConfig targets="lightningStatic__Email">` or `<targetConfig targets="lightningStatic__Email,lightning__AppPage">`. The `targets` attribute value must match one or more of the page types that you listed under `<targets>`. | Yes      |

The `targetConfig` tag includes at least one `property` tag.

### `property`

Specifies a public property of a component that can be set in Email Content Builder. The component author defines the property in the component’s JavaScript class using the `@api` decorator. See the [Usage](#usage) section.

Use the `property` tag with these attributes.

| Attribute     | Type    | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Required |
| ------------- | ------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| `name`        | String  | The attribute name. This value must match the property name in the component’s JavaScript class.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Yes      |
| `type`        | String  | The attribute's data type. The following values are valid for all targets. Make sure that this value matches the type assigned to the property in the component's JavaScript module. If the types don't match, the value in the configuration file takes precedence.<ul><li>`Boolean`</li><li>`Integer`</li><li>`String`</li><li>`Color`—Displays a color selector. Use the `default` attribute to specify RGBA, RGB, or hex strings. For example: `<property type="Color" name="backgroundColor" default="rgba(0, 255, 255, 1)" />`.</li><li>`HorizontalAlignment`—Displays a horizontal alignment selector. Use the default attribute to specify a `right`, `left`, or `center` alignment value.</li><li>`VerticalAlignment`—Displays a vertical alignment selector. Use the default attribute to specify a `top`, `middle`, or `bottom` alignment value.</li></ul> | Yes      |
| `datasource`  | String  | Renders a field as a picklist, with static values. Supported only if the `type` attribute is `String`. For example: `datasource="value1,value2,value3"`. You can also set the picklist values dynamically using an Apex class, such as: `datasource="apex://MyCustomPickList"`. For more information, see [Create Dynamic Picklists for Your Custom Components](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/components_config_for_app_builder_dynamic_picklists.htm).                                                                                                                                                                                                                                                                                                                                                                  |          |
| `default`     | String  | The default value for the attribute.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |          |
| `description` | String  | Displays as an i-bubble for the attribute in Email Content Builder.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |          |
| `label`       | String  | Displays as a label for the attribute in Email Content Builder.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |          |
| `max`         | Integer | The maximum allowed value for an attribute of type `Integer`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |          |
| `min`         | Integer | The minimum allowed value for an attribute of type `Integer`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |          |
| `placeholder` | String  | Input placeholder text for the attribute when it displays in Email Content Builder. This text is the ghost text in text fields and text areas before a user starts typing. Supported only if the type attribute is `String`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |          |
| `required`    | Boolean | Specifies whether the attribute is required. The default value is `false`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |          |

## Usage

To expose a component property in Email Content Builder, define the property in the component’s JavaScript class using the `@api` decorator.

```javascript
import { LightningElement, api } from "lwc";
export default class CustomEmailTemplate extends LightningElement {
  @api paddingTop;

  get topPadding() {
    const paddingTop = this.paddingTop ? `padding-top: ${this.paddingTop}px;` : "";
    return `${paddingTop}`;
  }
}
```

Bind the `paddingTop` property in your template.


```html
<template>
  <p style={topPadding}>Your content here</p>
</template>
```

The component renders with a `style` value that a user provides in the Property Editor.

```html
<p style="padding-top: 200px;">Your content here</p>
```

**See Also**

- [Configure a Component for the Email Builder](https://developer.salesforce.com/docs/platform/use/use-config-for-email-builder-component-steps.md)
- [Add Custom HTML To a Component](https://developer.salesforce.com/docs/platform/use/use-email-builder-components-html.md)
- [XML Configuration File Elements](https://developer.salesforce.com/docs/platform/lwc/reference-configuration-tags.md)
- [_Salesforce Help_: Use Custom Components in Email](https://help.salesforce.com/s/articleView?id=mktg.pardot_eilex_add_custom_components.htm)
- [_Salesforce Developers Blog_: Extend Email Templates with Lightning Web Components](https://developer.salesforce.com/blogs/2022/12/extend-email-templates-with-lightning-web-components)
