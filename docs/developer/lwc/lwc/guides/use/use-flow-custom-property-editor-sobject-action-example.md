---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3c935f26bbfa41b01ce23c24e7d84ed1c022ca7d714bc4afdc4d8cd2486da9cf
title: "Example: Generic SObject Input for Invocable Actions"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/use/use-flow-custom-property-editor-sobject-action-example.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/use-flow-custom-property-editor-sobject-action-example.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d04d4d83cc8af8a2892696b36faec889963888de39311d39c9ddc2bd8c0c262f
products:
  - Salesforce Platform
---
# Example: Generic SObject Input for Invocable Actions

This example creates a custom property editor for an invocable action that uses a generic sObject input parameter. An invocable action is an Apex method that you can add to your flow. In Flow Builder, an admin uses picklist fields to set the invocable action’s input parameters: the object of the record variable, the record variable, and the object for storing the output. When users run a flow for this example, the invocable action stores the first record from a collection of records.

This Apex class file defines the `selectRecord` method that can run as an invocable action and its input variables. The `@InvocableMethod` annotation identifies the method that can run as an invocable action. The `@InvocableVariable` annotation identifies the variables used by the invocable method.

The invocable method registers the custom property editor in the `configurationEditor` modifier. The namespace is `c` unless the org has a custom namespace. If the org has a custom namespace, use that namespace to register the custom property editor. For this example, the name of the custom property editor is `c-select-record-editor`.

```apex
// SelectRecordAction.cls
public with sharing class SelectRecordAction {
    @InvocableMethod(configurationEditor='c-select-record-editor')
    public static List <Results> selectRecord(List<Requests> requestList) {
        List<SObject> inputCollection = requestList[0].inputCollection;
        //Store the first input record for output
        SObject outputMember = inputCollection[0];
        Results response = new Results();
        response.outputMember = outputMember;
        List<Results> responseWrapper= new List<Results>();
        responseWrapper.add(response);
        return responseWrapper;
    }

public class Requests {
    @InvocableVariable(label='Object for Input' description='Records for Input')
    public List<SObject> inputCollection;
    }

public class Results {
    @InvocableVariable(label='Object for Storing Output' description='Records for Output')
    public SObject outputMember;
    }
}
```

These HTML, CSS, JavaScript, and configuration files define the custom property editor for the action.

The HTML template defines the UI for the custom property editor in Flow Builder.


```html
<!--selectRecordEditor.html-->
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
    name="outputType"
    label="Object for Storing Output"
    value={outputType}
    placeholder="Select object..."
    options={typeOptions}
    onchange={handleOutputTypeChange}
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

  <div class="slds-p-bottom_medium"></div>
</template>
```

This example shows the custom property editor UI.

![Custom property editor for the Select Record action](https://developer.salesforce.com/media/flow_custom_property_editor_selectRecordFB.png)

When the custom property editor is initialized, the JavaScript class receives a copy of the flow metadata from Flow Builder. When the admin changes a value in the custom property editor, the custom property editor dispatches an event to propagate the change back to Flow Builder.

**note:** Use `@api` properties to capture data from flows. Use events to report changes to flows at run time.

```javascript
// selectRecordEditor.js
import { LightningElement, api } from "lwc";

export default class SelectRecordEditor extends LightningElement {
  @api
  inputVariables;

  @api
  genericTypeMappings;

  @api
  builderContext;

  get inputValue() {
    const param = this.inputVariables.find(({ name }) => name === "inputCollection");
    return param && param.value;
  }

  get inputType() {
    const type = this.genericTypeMappings.find(({ typeName }) => typeName === "T__inputCollection");
    return type && type.typeValue;
  }

  get outputType() {
    const type = this.genericTypeMappings.find(({ typeName }) => typeName === "U__outputMember");
    return type && type.typeValue;
  }

  get typeOptions() {
    return [
      { label: "Account", value: "Account" },
      { label: "Case", value: "Case" },
      { label: "Lead", value: "Lead" },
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
        "configuration_editor_generic_type_mapping_changed",
        {
          bubbles: true,
          cancelable: false,
          composed: true,
          detail: {
            typeName: "T__inputCollection",
            typeValue: newValue,
          },
        },
      );
      this.dispatchEvent(typeChangedEvent);
    }
  }

  handleOutputTypeChange(event) {
    if (event && event.detail) {
      const newValue = event.detail.value;
      const typeChangedEvent = new CustomEvent(
        "configuration_editor_generic_type_mapping_changed",
        {
          bubbles: true,
          cancelable: false,
          composed: true,
          detail: {
            typeName: "U__outputMember",
            typeValue: newValue,
          },
        },
      );
      this.dispatchEvent(typeChangedEvent);
    }
  }

  handleValueChange(event) {
    if (event && event.detail) {
      const newValue = event.detail.value;
      const valueChangedEvent = new CustomEvent("configuration_editor_input_value_changed", {
        bubbles: true,
        cancelable: false,
        composed: true,
        detail: {
          name: "inputCollection",
          newValue,
          newValueDataType: "reference",
        },
      });
      this.dispatchEvent(valueChangedEvent);
    }
  }
}
```

Flow Builder has a [JavaScript interface](https://developer.salesforce.com/docs/platform/lwc/use/use-flow-custom-property-editor-interface.md) for communicating with a custom property editor. This JavaScript class uses the `inputVariables`, `builderContext`, and `genericTypeMappings` interfaces.

When the custom property editor is initialized, `inputVariables` receives the values of the input variables in the invocable action from Flow Builder.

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

The `get inputValue()` method gets the value for each input variable for use in the custom property editor.

The `genericTypeMappings` interface receives the values of the input variables that are generic sObject data types in the invocable action from Flow Builder.

The data structure includes the name and value for each input. The `typeName` must match the name of the generic sObject input that is defined with the `@InvocableVariable` annotation in the method for example `’T__inputCollection’`. `T__` is prepended to input names and `U__` is prepended to output names automatically . The `typeValue` is the specific value for the generic sObject input for example `Account`.

```javascript
[
  {
    typeName: "T__inputCollection",
    typeValue: "Account",
  },
];
```

The `get inputType()` and `get outputType()` methods get the value for each input parameter that is a generic sObject data type for use in the custom property editor.

The `get typeOptions()` method gets the labels and values for each object input option for use in the custom property editor.

The `builderContext` interface provides data about the elements and resources in the flow.

The `builderContext` data structure includes the elements and resources in the flow.

The `get valueOptions()` method uses the data from variables as options for input values on the custom property editor for the invocable action’s input parameters.

When an admin enters a value for **Object for Record Variable** in the custom property editor, the `handleInputTypeChange` method dispatches a `configuration_editor_generic_type_mapping_changed` event to Flow Builder. Flow Builder receives the event and updates the value in the flow.

When an admin enters a value for **Object for Storing Output** in the custom property editor, the `handleOutputTypeChange` method dispatches a `configuration_editor_generic_type_mapping_changed` event to Flow Builder. Flow Builder receives the event and updates the value in the flow.

When an admin enters a value for **Record Variable** in the custom property editor, the `handleValueChange` method dispatches a `configuration_editor_input_value_changed` event to Flow Builder. Flow Builder receives the event and updates the value in the flow.

Here’s the configuration file for `selectRecordEditor`.

```xml
<!--selectRecordEditor.js-meta.xml-->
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
