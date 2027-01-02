---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a76c1c089ba5c5fbe201d268ca91680338ba2fba3f45f7e821f775e5c6d3656c
title: "Example: Generic SObject Input for Screen Components"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/use/use-flow-custom-property-editor-sobject-lwc-example.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/use-flow-custom-property-editor-sobject-lwc-example.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0806c37b7c1dba819a16cb076b8406286c35661b41216141139113a1b6e24bd4
products:
  - Salesforce Platform
---
# Example: Generic SObject Input for Screen Components

This example creates a custom property editor for a custom flow screen component that uses a generic `sObject` input value. The admin uses picklist fields to set the screen component’s input values for the object of the record variable and the record variable. When users run a flow for this example, the screen component displays the first record from a collection of records.

![Flow screen at run time](https://developer.salesforce.com/media/flow_custom_property_editor_displayRecordRun.png)

The following HTML, JavaScript, and configuration files define the `displayRecord` custom flow screen component.


```html
<!--displayRecord.html-->
<template>
  <p>Record Name: {inputValue.Name}</p>
</template>
```

The JavaScript class defines an `inputValue` public property.

```javascript
// displayRecord.js
import { LightningElement, api } from "lwc";

export default class DisplayRecord extends LightningElement {
  @api
  inputValue;
}
```

To expose the `inputValue` public property in Flow Builder, define it in the configuration file. To define the property as a generic `sObject` data type, define the `propertyType` subtag. The subtag extends the generic `sObject` data type. The `type` attribute of `inputValue` references the `name` attribute of the `propertyType` subtag. For example, if `propertyType name="T"`, then `property type="{T}"`. The `type` attribute of the `property` subtag must be inside curly braces. To define the property as a generic `sObject` collection data type, append `[]`, for example `property type="{T[]}"`.

The `role` attribute determines whether the property can receive input from the flow or not. The default value is `inputAndOutput`. To make a property available for input or output only, set the `role` attribute to `inputOnly` or `outputOnly`.

In the configuration file, use the `configurationEditor` attribute to register the custom property editor.

Use the `c` namespace unless the org has a custom namespace. If the org has a custom namespace, use that namespace.

```xml
<!-- displayRecord.js-meta.xml-->
<?xml version="1.0" encoding="UTF-8"?>
<LightningComponentBundle xmlns="http://soap.sforce.com/2006/04/metadata">
  <apiVersion>50.0</apiVersion>
  <isExposed>true</isExposed>
  <targets>
    <target>lightning__FlowScreen</target>
  </targets>
  <masterLabel>Display Record</masterLabel>
  <targetConfigs>
    <targetConfig targets="lightning__FlowScreen" configurationEditor="c-display-record-editor">
      <propertyType name="T" extends="SObject" label="Input Type" description="Generic sObject data type used for input sObject properties" />
      <property name="inputValue" type={T} label="input value" role="inputOnly" />
    </targetConfig>
  </targetConfigs>
</LightningComponentBundle>
```

The following HTML, JavaScript, and configuration files define the custom property editor for the `displayRecord` component.

![Custom property editor for the Display Record component](https://developer.salesforce.com/media/flow_custom_property_editor_displayRecordFB.png)

The custom property editor’s HTML template defines the UI, which uses a combo box Lightning base component.


```html
<!--displayRecordEditor.html-->
<template>
  <lightning-combobox
    name="inputType"
    label="Object for Record Variable"
    value={inputType}
    placeholder="Select object..."
    options={typeOptions}
    onchange={handleInputTypeChange}
  >
  </lightning-combobox>

  <lightning-combobox
    name="inputValue"
    label="Record Variable"
    value={inputValue}
    placeholder="Select record variable..."
    options={valueOptions}
    onchange={handleValueChange}
  >
  </lightning-combobox>
</template>
```

When the custom property editor is initialized, its JavaScript class receives a copy of the flow metadata from Flow Builder. When the admin makes an update in the custom property editor, it dispatches an event to propagate the change back to Flow Builder.

**note:** Use `@api` properties to capture data from flows. Use events to report changes to flows at run time.

```
// displayRecordEditor.js
import { LightningElement, api } from 'lwc';

export default class DisplayRecordEditor extends LightningElement {
  @api
  inputVariables;

  @api
  genericTypeMappings;

  @api
  builderContext;

  get inputValue() {
    const param = this.inputVariables.find(({ name }) => name === 'inputValue');
    return param && param.value;
  }

  get inputType() {
    const type = this.genericTypeMappings.find(
      ({ typeName }) => typeName === 'T'
    );
    return type && type.typeValue;
  }

  get typeOptions() {
    return [
      { label: 'Account', value: 'Account' },
      { label: 'Case', value: 'Case' },
      { label: 'Lead', value: 'Lead' },
    ];
  }

  get valueOptions() {
    const variables = this.builderContext.variables;
    return variables.map(({ name }) => ({
      label: name,
      value: name,
    }));
  }

  handleInputTypeChange(event) {
    if (event && event.detail) {
    const newValue = event.detail.value;
    const typeChangedEvent = new CustomEvent(
      'configuration_editor_generic_type_mapping_changed',
      {
        bubbles: true,
        cancelable: false,
        composed: true,
        detail: {
          typeName: 'T',
          typeValue: newValue
        },
      }
    );
    this.dispatchEvent(typeChangedEvent);
    }
  }

  handleValueChange(event) {
    if (event && event.detail) {
      const newValue = event.detail.value;
      const valueChangedEvent = new CustomEvent(
        'configuration_editor_input_value_changed',
        {
          bubbles: true,
          cancelable: false,
          composed: true,
          detail: {
            name: 'inputValue',
            newValue,
            newValueDataType: 'reference',
          },
        }
      );
    this.dispatchEvent(valueChangedEvent);
    }
  }
}
```

Flow Builder has a [JavaScript interface](https://developer.salesforce.com/docs/platform/lwc/use/use-flow-custom-property-editor-interface.md) for communicating with a custom property editor. This JavaScript class uses the `inputVariables`, `builderContext`, and `genericTypeMappings` interfaces.

When the custom property editor is initialized, `inputVariables` receives the values of the public properties in the screen component from Flow Builder.

The `inputVariables` data structure includes the name, value, and data type for each input variable.

```javascript
[
  {
    name: "inputType",
    value: "Account",
    valueDataType: "Account",
  },
];
```

The `get inputValue()` gets the value of the `inputValue` property for use in the custom property editor.

The `genericTypeMappings` interface receives the values of the input variables that are generic `sObject` data types in the screen component from Flow Builder.

The data structure includes the name and value for each input. The `typeName` is the name of the generic `sObject` input; for example, `'T'`. The `typeValue` is the specific value for the generic `sObject` input; for example, `Account`.

```javascript
[
  {
    typeName: "T",
    typeValue: "Account",
  },
];
```

The `get inputType()` gets the data type of the `inputValue` property for use in the custom property editor.

The `get typeOptions()` method gets the labels and values for each object input option for use in the custom property editor.

The `builderContext` interface provides data about the elements and resources in the flow.

```javascript
{
  actionCalls: [],
  apexPluginCalls: [],
  constants: [],
  formulas: [],
  recordCreates: [],
  recordDeletes: [],
  recordLookups: [],
  recordUpdates: [],
  screens: [],
  stages: [],
  textTemplates: [],
  variables: []
}
```

The `get valueOptions()` method uses the data from `variables` as options for input values on the custom property editor for the screen component’s inputs.

When an admin enters a value for **Object for Record Variable** in the custom property editor, the `handleInputTypeChange` method dispatches a `configuration_editor_generic_type_mapping_changed` event to Flow Builder. Flow Builder receives the event and updates the value in the flow.

When an admin enters a value for **Record Variable** in the custom property editor, the `handleValueChange` method dispatches a `configuration_editor_input_value_changed` event to Flow Builder. Flow Builder receives the event and updates the value in the flow.

This is the configuration file for `displayRecordEditor`.

```xml
<!--displayRecordEditor.js-meta.xml-->
<?xml version="1.0" encoding="UTF-8"?>
<LightningComponentBundle xmlns="http://soap.sforce.com/2006/04/metadata">
  <apiVersion>50.0</apiVersion>
  <!--isExposed can be true or false-->
  <isExposed>true</isExposed>
</LightningComponentBundle>
```

**See Also**

- [Custom Property Editor JavaScript Interface](https://developer.salesforce.com/docs/platform/lwc/use/use-flow-custom-property-editor-interface.md)
- [XML Configuration File Elements](https://developer.salesforce.com/docs/platform/lwc/reference/reference-configuration-tags.md)
