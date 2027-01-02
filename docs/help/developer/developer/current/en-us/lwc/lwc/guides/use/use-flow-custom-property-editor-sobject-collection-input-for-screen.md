---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0e0653b08b754dcbc18e00f7c435a8db2f4ac1e1dff54154f5681d3bb881541e
title: "Example: SObject Collection Input for Invocable Actions"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/use/use-flow-custom-property-editor-sobject-collection-input-for-screen.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/use-flow-custom-property-editor-sobject-collection-input-for-screen.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8d47e019a133e6b07288683f572937a68e492d1594e5811697242a867b9d86c4
products:
  - Salesforce Platform
---
# Example: SObject Collection Input for Invocable Actions

This example creates a custom property editor component named `CreateAccountActionEditor` for an invocable action that uses Account input parameters. In Flow Builder, an admin uses text fields to set the invocable action’s account input parameters. When users run a flow for this example, the invocable action creates a collection of accounts.

This Apex class file defines the `CreateAccountAction` method, which can run as an invocable action, and its input variables. The `@InvocableMethod` annotation identifies the method that can run as an invocable action. The `@InvocableVariable` annotation identifies the variables used by the invocable method.

The invocable method registers the custom property editor component in the `configurationEditor` modifier. For this example, the name of the component is `c-create-accounts-action-editor`.

**note:** The component namespace is `c` unless the org has a custom namespace. If the org has a custom namespace, use that namespace to register the custom property editor component.

```java
public with sharing class CreateAccountAction {
   @InvocableMethod(
       label='Create Accounts via Custom Property Editor'
       configurationEditor='c:accountEditor'
       category='Account'
   )
   public static void createAccounts(List<Request> requests) {
       for (Request request : requests) {
           insert request.accounts;
       }
   }

   // Nested class to hold invocable variables
   public class Request {
       @InvocableVariable(label='accounts' description='The accounts to create.')
       public Account[] accounts;
   }
}
```

Here’s the configuration file for `CreateAccountAction`.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<ApexClass xmlns="urn:metadata.tooling.soap.sforce.com" fqn="CreateAccountAction">
   <apiVersion>66.0</apiVersion>
   <status>Active</status>
</ApexClass>
```

These HTML, JavaScript, and configuration files define the custom property editor component `CreateAccountActionEditor` for the action.

The component’s HTML template defines the UI for the custom property editor in Flow Builder.

```html
<template>
  <lightning-card title="Create Account Action Editor">
    <!-- Button to add new row for Account -->
    <div class="slds-p-horizontal_small slds-p-vertical_x-small">
      <lightning-button
        label="Add Account"
        variant="brand"
        onclick="{handleAddRow}"
      ></lightning-button>
    </div>
    <!-- Inputs to display and edit the accounts' fields -->
    <div class="slds-p-horizontal_small slds-m-bottom_small">
      <template for:each="{accounts}" for:item="row" for:index="index">
        <div
          key="{row.key}"
          class="slds-grid slds-gutters slds-var-m-vertical_x-small slds-align_absolute-center"
        >
          <div class="slds-col slds-size_1-of-2">
            <lightning-input
              type="text"
              name="Name"
              label="Name"
              value="{row.Name}"
              data-index="{index}"
              onchange="{handleFieldChange}"
              required
            >
            </lightning-input>
          </div>
          <div class="slds-col slds-size_1-of-2">
            <lightning-input
              type="tel"
              name="Phone"
              label="Phone"
              value="{row.Phone}"
              data-index="{index}"
              onchange="{handleFieldChange}"
            >
            </lightning-input>
          </div>
        </div>
        <hr key="{row.key}" class="slds-m-vertical_x-small" />
      </template>
      <div>
        <lightning-button
          variant="brand"
          label="Save"
          data-index="{index}"
          onclick="{handleSaveAccountConfig}"
        >
        </lightning-button>
      </div>
    </div>
  </lightning-card>
</template>
```

This example shows the custom property editor UI.

![Custom property editor for the Create Accounts via Custom Property Editor action](https://developer.salesforce.com/media/flow_custom_property_editor_sobject_coll_input.png)

When the custom property editor component is initialized, the component instance receives a copy of the flow metadata from Flow Builder. When the admin changes a value in the custom property editor, the custom property editor component dispatches an event to propagate the change back to Flow Builder.

Use `@api` properties to capture data from flows. Use events to report changes to flows at run time.

```javascript
//createAccountsActionEditor.js
import { LightningElement, api, track } from "lwc";

export default class CreateAccountsActionEditor extends LightningElement {
  @track _accounts = [];
  @track _inputVariables = [];

  @api
  get inputVariables() {
    return this._inputVariables;
  }

  set inputVariables(variables) {
    this._inputVariables = variables || [];
  }

  get accounts() {
    if (this._accounts.length === 0) {
      const param = this._inputVariables?.find(({ name }) => name === "accounts");
      this._accounts = this.populateAccountRows(Array.isArray(param?.value) ? param.value : []);
    }
    return this._accounts;
  }

  populateAccountRows(accounts) {
    const rows = accounts.map((r) => {
      return {
        Name: r.Name,
        Phone: r.Phone,
        key: "tmp-" + Date.now() + "-" + Math.random().toString(36).slice(2),
      };
    });
    return rows;
  }

  handleAddRow() {
    const key = "tmp-" + Date.now() + "-" + Math.random().toString(36).slice(2);
    this._accounts = [{ key, Name: "", Phone: "" }, ...this._accounts];
  }

  handleFieldChange(event) {
    const index = Number(event.currentTarget.dataset.index);
    const field = event.target.name; // 'Name' or 'Phone'
    const value = event.target.value;
    const next = [...this._accounts];
    next[index] = { ...next[index], [field]: value };
    this._accounts = next;
  }

  getAccountsFromRows() {
    let accs = [];
    this._accounts.map((r) => {
      accs.push({
        Name: r.Name,
        Phone: r.Phone,
        attributes: {
          type: "Account",
        },
      });
    });
    return JSON.stringify(accs);
  }

  @api
  validate() {
    const errors = [];
    if (!this._accounts.some((r) => r.Name)) {
      errors.push({
        message: "Name is required",
        severity: "error",
      });
    }
    return errors;
  }

  handleSaveAccountConfig(event) {
    const newValue = this.getAccountsFromRows();
    const valueChangedEvent = new CustomEvent("configuration_editor_input_value_changed", {
      bubbles: true,
      cancelable: false,
      composed: true,
      detail: {
        name: "accounts",
        newValue,
        newValueDataType: "SObject",
      },
    });
    this.dispatchEvent(valueChangedEvent);
  }
}
```

Flow Builder has a JavaScript interface for communicating with a custom property editor. This JavaScript class uses the `inputVariables` interface.

When the custom property editor is initialized, `inputVariables` receives the value of the input variable in the invocable action from Flow Builder. When you use a literal value for an input that’s an sObject data type, specify the type value such as Account.

The `newValue` data structure includes the sObject type and field and value mappings in JSON format.

```json
[
  {
    "attributes": {
      "type": "Account"
    },
    "Name": "Acme",
    "Phone": 5555551234
  }
]
```

The `get accounts()` method gets the preexisting value for the input variable saved in flow metadata for use in the custom property editor.

When an admin enters a value for an input in the custom property editor, and clicks the Save button, the `handleSaveAccountConfig` method dispatches a `configuration_editor_input_value_changed` event to Flow Builder. Flow Builder receives the event and updates the value in the flow.

Here’s the configuration file for `CreateAccountsActionEditor`.

```xml
<!---CreateAccountsActionEditor.js-meta.xml-->
<?xml version="1.0" encoding="UTF-8"?>
<LightningComponentBundle xmlns="http://soap.sforce.com/2006/04/metadata">
   <apiVersion>66.0</apiVersion>
   <isExposed>true</isExposed>
</LightningComponentBundle>
```

**See Also**

- [Custom Property Editor JavaScript Interface](https://developer.salesforce.com/docs/platform/lwc/guide/use-flow-custom-property-editor-interface.md)
- [XML Configuration File Elements](https://developer.salesforce.com/docs/platform/lwc/reference/reference-configuration-tags.md)
- [Configure a Component for Flow Screens](https://developer.salesforce.com/docs/platform/lwc/guide/use-config-for-flow-screens.md)
