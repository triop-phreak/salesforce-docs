---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b506d3aa7c4794794319f6a387d12643ce40e16b7592b332858dca237eda5622
title: lightning__ECSFSApp Target
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/targets/targets-lightning-ECSFSApp.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/targets-lightning-ECSFSApp.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d5017342d523f2078705a8085a72599b5688716377d28f7c8c2d700837eb7db7
products:
  - Salesforce Platform
---
# `lightning__ECSFSApp` Target

Enables a component to be used in Field Service Mobile App Builder.

## Syntax

```xml
<?xml version="1.0" encoding="UTF-8"?>
<LightningComponentBundle xmlns="http://soap.sforce.com/2006/04/metadata">
    <apiVersion>56.0</apiVersion>
    <isExposed>true</isExposed>
    <targets>
        <target>lightning__ECSFSApp</target>
    </targets>
    <targetConfigs>
        <targetConfig targets="lightning__ECSFSApp">
            <property name="contactName" type="String" label="Contact Name" required="true" description="A contact name property example." placeholder="Enter contact name"/>
            <property name="isActive" type="Boolean" label="Active" required="true" description="A boolean property example." default="true"/>
            <property name="priority" type="Integer" label="Priority" description="An integer property example." placeholder="Enter priority"/>
            <property name="category" type="String" label="Category" required="true" description="A picklist property example." datasource="category1,category2,category3"/>
        </targetConfig>
    </targetConfigs>
</LightningComponentBundle>
```

## `targetConfigs`

Configures the component for Field Service Mobile App Builder and defines component properties. The `targetConfigs` tag contains at least one `targetConfig` tag.

### `targetConfig`

Configures a page type with this attribute.

| Attribute | Description                                                                                                                                                                                                                                                                                       | Required |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| `targets` | Specify one or more page types in the `targets` attribute, such as `<targetConfig targets="lightning__ECSFSApp">` or `<targetConfig targets="lightning__ECSFSApp,lightning__AppPage">`. The `targets` attribute value must match one or more of the page types that you listed under `<targets>`. | Yes      |

The `targetConfig` tag includes at least one `property` tag. You can also include one or more `event` tags.

### `property`

Specifies a public property of a component that can be set in Field Service Mobile App Builder. The component author defines the property in the component’s JavaScript class using the `@api` decorator. See the [Usage](#usage) section.

Use the `property` tag with these attributes.

| Attribute     | Type    | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Required |
| ------------- | ------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| `name`        | String  | The attribute name. This value must match the property name in the component’s JavaScript class.                                                                                                                                                                                                                                                                                                                                                                                                     | Yes      |
| `type`        | String  | The attribute's data type. Valid values are: <ul><li>`Boolean`</li><li>`Integer`</li><li>`Picklist`</li><li>`String`</li></ul>                                                                                                                                                                                                                                                                                                                                                                       | Yes      |
| `datasource`  | String  | Renders a field as a picklist, with static values. Supported only if the `type` attribute is `String`. For example: `datasource="value1,value2,value3"`. You can also set the picklist values dynamically using an Apex class, such as: `datasource="apex://MyCustomPickList"`. For more information, see [Create Dynamic Picklists for Your Custom Components](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/components_config_for_app_builder_dynamic_picklists.htm). |          |
| `default`     | String  | The default value for the attribute.                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |          |
| `description` | String  | Displays as an i-bubble for the attribute in Field Service Mobile App Builder.                                                                                                                                                                                                                                                                                                                                                                                                                       |          |
| `label`       | String  | Displays as a label for the attribute in Field Service Mobile App Builder.                                                                                                                                                                                                                                                                                                                                                                                                                           |          |
| `placeholder` | String  | Input placeholder text for the attribute when it displays in Field Service Mobile App Builder. This text is the ghost text in text fields and text areas before a user starts typing. Supported only if the `type` attribute is `String`.                                                                                                                                                                                                                                                            |          |
| `max`         | Integer | The maximum allowed value for an attribute of type `Integer`.                                                                                                                                                                                                                                                                                                                                                                                                                                        |          |
| `maxLength`   | Integer | The maximum number of characters allowed for an attribute of type `String`.                                                                                                                                                                                                                                                                                                                                                                                                                          |          |
| `min`         | Integer | The minimum allowed value for an attribute of type `Integer`.                                                                                                                                                                                                                                                                                                                                                                                                                                        |          |
| `minLength`   | Integer | The minimum number of characters allowed for an attribute of type `String`.                                                                                                                                                                                                                                                                                                                                                                                                                          |          |
| `required`    | Boolean | Specifies whether the attribute is required. The default value is `false`.                                                                                                                                                                                                                                                                                                                                                                                                                           |          |

## Usage

To expose a component property in Field Service Mobile App Builder, define the property in the component’s JavaScript class using the `@api` decorator.

```javascript
import { LightningElement, api } from "lwc";

export default class StringPicklistComponent extends LightningElement {
  @api stringProp;
  @api picklistProp;

  properties = [];

  connectedCallback() {
    this.initializeData();
  }

  initializeData() {
    const picklistData = [
      { id: 1, stringProp: "Example string 1", picklistProp: "Option1" },
      { id: 2, stringProp: "Example string 2", picklistProp: "Option2" },
      { id: 3, stringProp: "Example string 3", picklistProp: "Option3" },
      { id: 4, stringProp: "Example string 4", picklistProp: "Option1" },
      { id: 5, stringProp: "Example string 5", picklistProp: "Option2" },
    ];

    this.properties = picklistData.filter((data) => {
      return (
        (!this.stringProp || data.stringProp.includes(this.stringProp)) &&
        (!this.picklistProp || data.picklistProp === this.picklistProp)
      );
    });
  }
}
```

```xml
<?xml version="1.0" encoding="UTF-8"?>
<LightningComponentBundle xmlns="http://soap.sforce.com/2006/04/metadata">
    <apiVersion>56.0</apiVersion>
    <isExposed>true</isExposed>
    <targets>
        <target>lightning__ECSFSApp</target>
    </targets>
    <targetConfigs>
        <targetConfig targets="lightning__ECSFSApp">
            <property name="stringProp" type="String" label="String Property" required="true" description="A string property example." placeholder="Enter string"/>
            <property name="picklistProp" type="String" label="Picklist Property" required="true" description="A picklist property example." datasource="Option1,Option2,Option3"/>
        </targetConfig>
    </targetConfigs>
</LightningComponentBundle>

```

**See Also**

- [_Salesforce Help_: Customize Tabs with the Field Service Mobile App Builder](https://help.salesforce.com/s/articleView?id=service.mfs_builder.htm)
- [XML Configuration File Elements](https://developer.salesforce.com/docs/platform/lwc/reference-configuration-tags.md)
