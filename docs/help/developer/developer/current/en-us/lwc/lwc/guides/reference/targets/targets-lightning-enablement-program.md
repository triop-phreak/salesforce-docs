---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 28b7d8a5b31691e98bc95025d9f45d481018d9a72a6809c74e99c1aadefb6eab
title: lightning__EnablementProgram Target
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/targets/targets-lightning-enablement-program.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/targets-lightning-enablement-program.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 035416ef90c2d48120ee7b7ce9d65beb95b45271515535fe0efde42768c54d27
products:
  - Salesforce Platform
---
# `lightning__EnablementProgram` Target

Enables a component to be used in Program Builder as a [custom exercise type](https://help.salesforce.com/s/articleView?id=sales.enablement_custom_items_overview.htm) for an Enablement program. Components appear in the Custom Items section of the Components list in the Program Builder palette.

## Syntax

```xml
<?xml version="1.0" encoding="UTF-8"?>
<LightningComponentBundle xmlns="http://soap.sforce.com/2006/04/metadata">
    <apiVersion>61.0</apiVersion>
    <isExposed>true</isExposed>
    <masterLabel>Screen Flows</masterLabel>
    <description>Screen Flows</description>

    <targets>
        <target>lightning__EnablementProgram</target>
    </targets>

    <targetConfigs>
        <targetConfig targets="lightning__EnablementProgram">
            <property name="title" type="String" max="80" required="true" default="" label="Name"/>
            <property name="description" type="multilinetext" required="true" default="" max="350" label="Description" />
            <property name="day" type="Integer" min="1" max="365" default="1" required="true" label="Day"/>
            <property name="category" type="String" default="Exercise" />
            <property name="subCategory" type="String" default="ScreenFlow" />
            <property name="customContent" type="String" default="" datasource="apex://ScreenFlowPicklist" label="Screen Flows" />
        </targetConfig>
    </targetConfigs>
</LightningComponentBundle>
```

## `targetConfigs`

Configures the component for a custom item on an Enablement program and defines component properties. The `targetConfigs` tag contains at least one `targetConfig` tag.

### `targetConfig`

Configures a custom item for an Enablement program with this attribute.

| Attribute | Description                                                                                                                                                                                                                                                                                                         | Required |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| `targets` | Specify one or more page types in the `targets` attribute, such as `<targetConfig targets="lightning__EnablementProgram">` or `<targetConfig targets="lightning__EnablementProgram,lightning__AppPage">`. The `targets` attribute value must match one or more of the page types that you listed under `<targets>`. | Yes      |

The `targetConfig` tag includes at least one `property` tag.

### `property`

Specifies the properties of the Program Builder's property sheet for a custom item. Use the `property` tag with these attributes.

| Attribute    | Type    | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Required |
| ------------ | ------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| `name`       | String  | The attribute name. Possible values are: <ul><li>`title`</li><li>`description`</li><li>`day`</li><li>`category`</li><li>`subCategory`</li><li>`customContent`</li></ul>                                                                                                                                                                                                                                                                                                                                                                                                             | Yes      |
| `type`       | String  | The data type. Possible values are: <ul><li>`Integer`—Use for `day`.</li><li>`Multilinetext`—Use for `description`.</li><li>`String`—Use for `title`, `category`, `subCategory`, and `customContent`.</li></ul>                                                                                                                                                                                                                                                                                                                                                                     | Yes      |
| `datasource` | String  | The data source for `customContent` that shows the default picklist field on Program Builder's property editor. Supported only if the `type` attribute is `String`. You need to create a [DynamicPickList Apex class](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_VisualEditor_DynamicPickList.htm) to configure this property as a picklist. To customize the user interface for the Custom Content field, use the editor attribute and a Lightning web component instead of `datasource`.                                                   |          |
| `default`    | String  | The default value. Not applicable for `customContent`. Possible values are: <ul><li>For `category`, valid value is `Exercise`.</li><li>For `subCategory`, provide the namespace prefix and developer name as the default value, using the format `NamespacePrefix_DeveloperName`. If the namespace prefix isn't available, provide the developer name.</li><li>(Optional) For `title` and `description`, the pre-filled label to be shown in the property sheet.</li><li>(Optional) For `day`, the minimum number of days the item is due. We recommend to set this to 1.</li></ul> |          |
| `editor`     | String  | To customize the Custom Content field on Program Builder's property editor, use the `editor` attribute and a Lightning web component instead of the `datasource` attribute.                                                                                                                                                                                                                                                                                                                                                                                                         |          |
| `label`      | String  | The label as displayed in the property sheet. Applies to these properties: <ul><li>`title`</li><li>`description`</li><li>`day`</li><li>`customContent`</li></ul>                                                                                                                                                                                                                                                                                                                                                                                                                    |          |
| `max`        | Integer | Maximum value accepted for the property. Possible values are: <ul><li>For `title`, the maximum character length. The maximum allowed is 80 characters. Set this to 80 or less.</li><li>For `description`, the maximum character length. The maximum allowed is 350 characters. Set this to 350 or less.</li><li>For `day`, the maximum number of days until the item is due, relative to the program's start date. The maximum is 365. Set this to 365 or less.</li></ul>                                                                                                           |          |
| `min`        | Integer | Minimum value accepted for the property. Possible values are: <ul><li>For `day`, the minimum number of days until the item is due, relative to the program's start date. The minimum is 1, the day the exercise is assigned.</li><li>(Optional) For `title` and `description`, the minimum character length.</li></ul>                                                                                                                                                                                                                                                              |          |
| `required`   | Boolean | Specifies whether the attribute is required. The default value is `false`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |          |

**See Also**

- [XML Configuration File Elements](https://developer.salesforce.com/docs/platform/lwc/reference-configuration-tags.md)
- [_Salesforce Help_: Custom Exercise Types in Enablement Programs](https://help.salesforce.com/s/articleView?id=sales.enablement_custom_items_overview.htm)
