---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d222cd34336348ed0efffc68bd7ebfb687af725414dd4cb9a200b7cce976d314
title: lightning__AppPage Target
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/targets/targets-lightning-app-page.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/targets-lightning-app-page.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fa5ee71fc51666442fcf81bf51ffecec8e94bef7be8472042fddd1b09316753d
products:
  - Salesforce Platform
---
# `lightning__AppPage` Target

Enables a component to be used on an App page in Lightning App Builder. Enables a component to be used in a Lightning app, such as in a Console app.

## Syntax

```xml
<?xml version="1.0" encoding="UTF-8"?>
<LightningComponentBundle xmlns="http://soap.sforce.com/2006/04/metadata">
    <apiVersion>58.0</apiVersion>
    <isExposed>true</isExposed>
    <targets>
        <target>lightning__AppPage</target>
    </targets>
</LightningComponentBundle>
```

## `targetConfigs`

Configures the component for a Lightning app page and defines component properties. The `targetConfigs` tag contains at least one `targetConfig` tag.

### `targetConfig`

Configures a page type with this attribute.

| Attribute | Description                                                                                                                                                                                                                                                                                        | Required |
| --------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| `targets` | Specify one or more page types in the `targets` attribute, such as `<targetConfig targets="lightning__AppPage">` or `<targetConfig targets="lightning__RecordPage,lightning__AppPage">`. The `targets` attribute value must match one or more of the page types that you listed under `<targets>`. | Yes      |

The `targetConfig` tag includes at least one `property` tag. You can also include one or more `event` tags.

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

## `event`

Exposes an event for [Dynamic Interactions](https://help.salesforce.com/articleView?id=platform.dynamic_interactions_overview.htm), which allows it to appear on the Events tab in the Lightning App Builder component property panel.

The event tag supports these attributes.

| Attribute     | Type   | Description                                                                                                                                                                                 | Required |
| ------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| `name`        | String | The name of the event as defined in the `.js` file. If no label attribute is defined, the `name` value is shown in the list of available events for the component in Lightning App Builder. | Yes      |
| `description` | String | The description of the event. Appears as an i-bubble on the event label in Lightning App Builder.                                                                                           |          |
| `label`       | String | The admin-friendly label for the event.                                                                                                                                                     |          |

The `event` tag contains a required `schema` tag.

### `schema`

Provides the shape of an `event`. Content in the `schema` tag must be in JSON format.

The [Dynamic Interactions](https://help.salesforce.com/articleView?id=platform.dynamic_interactions_overview.htm) feature uses only type and properties from the schema. All other items in the schema are ignored. In the event schema, valid property types are `String`, `Integer`, and `Boolean`. For an example schema, see [Configure a Component for Dynamic Interactions in the Lightning App Builder](https://developer.salesforce.com/docs/platform/use/use-config-for-app-builder-dynamic-interactions.md).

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

```
import { LightningElement, api } from 'lwc';

export default class CompositionWithAppBuilder extends LightningElement {
    @api picklistValue;
    @api stringValue;
    @api numberValue;
}

```

```
<?xml version="1.0" encoding="UTF-8" ?>
<LightningComponentBundle
    xmlns="http://soap.sforce.com/2006/04/metadata"
    fqn="compositionWithAppBuilder"
>
    <apiVersion>66.0</apiVersion>
    <isExposed>true</isExposed>
    <targets>
        <target>lightning__AppPage</target>
        <target>lightning__HomePage</target>
    </targets>
    <targetConfigs>
        <targetConfig targets="lightning__AppPage, lightning__HomePage">
            <property
                name="picklistValue"
                type="String"
                datasource="Option One, Option Two, Option Three"
            />
            <property
                name="stringValue"
                type="String"
                placeholder="Type something here..."
            />
            <property
                name="numberValue"
                type="Integer"
                min="0"
                max="100"
                default="10"
            />
        </targetConfig>
    </targetConfigs>
</LightningComponentBundle>

```

**See Also**

- [Configure a Component for Lightning App Builder](https://developer.salesforce.com/docs/platform/use/use-config-for-app-builder.md)
- [XML Configuration File Elements](https://developer.salesforce.com/docs/platform/lwc/reference-configuration-tags.md)
