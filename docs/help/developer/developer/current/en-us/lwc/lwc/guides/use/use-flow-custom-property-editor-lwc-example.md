---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6a876463c6ec0a287cfc50e5a3f3140f927b556b09c1f835095e5d4ff7de298c
title: "Example: Custom Property Editor for a Screen Component"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/use/use-flow-custom-property-editor-lwc-example.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/use-flow-custom-property-editor-lwc-example.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 79ec69b79a42d80329c72daa5fdbf53d6c4680deca0e1a10df8f92170d143c05
products:
  - Salesforce Platform
---
# Example: Custom Property Editor for a Screen Component

This example creates a custom property editor for a custom flow screen component that displays a volume. The admin sets the volume using a slider in the volume component’s custom property editor. When users run the flow, the flow screen shows the volume level that the admin set.

![Flow screen at run time.](https://developer.salesforce.com/media/flow_custom_property_editor_screen_runtime.png)

The following HTML, JavaScript, and configuration files define the `volume` custom flow screen component.


```html
<!--volume.html-->
<template>
  <div>
    <h1 class="slds-text-heading_medium">Volume</h1>
  </div>

  <div class="slds-p-top_xxx-small">
    <p>
      Your selected volume is:
      <lightning-formatted-number value={volume}></lightning-formatted-number>
    </p>
  </div>
</template>
```

The JavaScript class defines a `volume` public property.

```javascript
// volume.js
import { LightningElement, api } from "lwc";

export default class Volume extends LightningElement {
  @api volume;
}
```

To expose the `volume` public property in Flow Builder, define it in the configuration file: `<property name="volume" type="Integer"/>`. The `role` attribute determines whether the property can receive input from the flow or not. The default value, which is used in this example, is `inputAndOutput`. To make a property available for input or output only, set the `role` attribute to `inputOnly` or `outputOnly`.

In the configuration file, use the `configurationEditor` attribute to register the custom property editor: `<targetConfig targets="lightning__FlowScreen" configurationEditor="c-volume-editor">`. Use the `c` namespace unless the org has a custom namespace. If the org has a custom namespace, use that namespace.

```xml
<!-- volume.js-meta.xml-->
<LightningComponentBundle xmlns="http://soap.sforce.com/2006/04/metadata">
  <apiVersion>49.0</apiVersion>
  <isExposed>true</isExposed>
  <targets>
    <target>lightning__FlowScreen</target>
  </targets>
  <masterLabel>Volume</masterLabel>
  <targetConfigs>
    <targetConfig targets="lightning__FlowScreen" configurationEditor="c-volume-editor">
      <property name="volume" type="Integer"/>
    </targetConfig>
  </targetConfigs>
</LightningComponentBundle>
```

The following HTML, JavaScript, and configuration files define the custom property editor for the `volume` component.

![Custom property editor that uses a slider component to set an input value](https://developer.salesforce.com/media/flow_custom_property_editor_volume.png)

The custom property editor’s HTML template defines the UI, which uses a slider Lightning base component.


```html
<!--volumeEditor.html-->
<template>
  <div class="slds-p-around_xx-small">
    <lightning-slider label="Volume" step="10" value={volume} onchange={handleChange}>
    </lightning-slider>
  </div>
</template>
```

When the custom property editor is initialized, its JavaScript class receives a copy of the flow metadata from Flow Builder. When the admin makes an update in the custom property editor, it dispatches an event to propagate the change back to Flow Builder.

**note:** Use `@api` properties to capture data from flows. Use events to report changes to flows at run time.

```javascript
// volumeEditor.js
import { LightningElement, api } from "lwc";

export default class VolumeEditor extends LightningElement {
  _inputVariables = [];

  @api
  get inputVariables() {
    return this._inputVariables;
  }

  // Set a field with the data that was stored from the flow.
  // This data includes the public volume property of the custom volume
  // component.
  set inputVariables(variables) {
    this._inputVariables = variables || [];
  }

  // Get the value of the volume input variable.
  get volume() {
    const param = this.inputVariables.find(({ name }) => name === "volume");
    return param && param.value;
  }

  @api
  validate() {
    const volumeCmp = this.template.querySelector("lightning-slider");
    const validity = [];
    if (this.volume < 0 || this.volume > 100) {
      volumeCmp.setCustomValidity("The slider range is between 0 and 100.");
      validity.push({
        key: "Slider Range",
        errorString: "The slider range is between 0 and 100.",
      });
    } else {
      volumeCmp.setCustomValidity("");
    }
    volumeCmp.reportValidity();
    return validity;
  }

  handleChange(event) {
    if (event && event.detail) {
      const newValue = event.detail.value;
      const valueChangedEvent = new CustomEvent("configuration_editor_input_value_changed", {
        bubbles: true,
        cancelable: false,
        composed: true,
        detail: {
          name: "volume",
          newValue,
          newValueDataType: "Number",
        },
      });
      this.dispatchEvent(valueChangedEvent);
    }
  }
}
```

Flow Builder has a [JavaScript interface](https://developer.salesforce.com/docs/platform/lwc/use/use-flow-custom-property-editor-interface.md) for communicating with a custom property editor. This JavaScript class uses the `inputVariables` and `validate` interfaces.

This example defines the getter and setter for `inputVariables`. When the custom property editor is initialized, the setter for `inputVariables` receives the values of the public properties in the screen component from Flow Builder. In this example, we use a convention of storing the flow metadata in an `_inputVariables` field, but you can name the field whatever you like.

The data structure in `_inputVariables` includes the name, value, and data type for each input variable.

```javascript
[
  {
    name: "volume",
    value: "10",
    valueDataType: "Number",
  },
];
```

The `volume` method gets the `value` for the `volume` property for use in the volume UI.

When an admin clicks **Done** in Flow Builder’s screen editor UI, Flow Builder evaluates the `validate` function in each custom property editor. If the function returns the `key` and `errorString` data structure, Flow Builder shows the number of errors and prevents the admin from saving changes in the screen editor.

**note:** Flow Builder shows only the number of errors. To show error strings, write code. This example uses the `lightning-slider` component’s `setCustomValidity()` function to display a custom error message. Use the `validate` interface method.

When an admin enters a value for volume in the custom property editor, the `handleChange` method dispatches a `configuration_editor_input_value_changed` event to Flow Builder. Flow Builder receives the event and updates the value in the flow.

This is the configuration file for `volumeEditor`.

```xml
<!--volumeEditor.js-meta.xml-->
<?xml version="1.0" encoding="UTF-8"?>
<LightningComponentBundle xmlns="http://soap.sforce.com/2006/04/metadata">
  <apiVersion>49.0</apiVersion>
  <!--isExposed can be true or false-->
  <isExposed>true</isExposed>
</LightningComponentBundle>
```
