---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cac28620834f04a4de957558f48ed18d628ae00cb50b2e86b98a769590f5a995
title: Record Edit
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/force/recordEdit/force-record-edit.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/force-record-edit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 30a2cf353d68674adbe9e1575b07adaf71ed01a47ba48c89098823f7cf65a739
products:
  - Salesforce Platform
---
# Record Edit

**`force:recordEdit`**

Generates an editable view of the specified Salesforce record.

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App


**Develop**


This component has been superseded by [`lightning:recordEditForm`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-record-edit-form.html). Alternatively, use [`lightning:recordForm`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-record-form.html) if you want to switch between view and edit modes easily.

A `force:recordEdit` component represents the record edit UI for the specified `recordId`.

This component displays fields in the order they appear on the corresponding page layout and record details page. If you want granular control over displaying of specific fields, we recommend using `lightning:inputField` instead.

This example displays the record edit UI and a button, which when pressed saves the record.

```xml
<force:recordEdit aura:id="edit" recordId="a02D0000006V8Ni"/>
<lightning:button label="Save" onclick="{!c.save}"/>
```

This client-side controller fires the `recordSave` event, which saves the record.

```javascript
save : function(component, event, helper) {
    component.find("edit").get("e.recordSave").fire();
}
```

You can provide a dynamic ID for the `recordId` attribute using the format `{!v.myObject.recordId}`. To load record data, wire up the container component to an Apex controller that returns the data. See [Working with Salesforce Data](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/data.htm) in the _Lightning Aura Components Developer Guide_ for more information.

To indicate that the record has been successfully saved, handle the `onSaveSuccess` event.

## Usage Considerations

This component doesn't fully use the Lightning Design System styling. The layout elements use Lightning Design System styling, but the input fields do not. Use [`lightning:recordEditForm`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-record-edit-form.html) if you want a component that inherits the Lightning Design System styling.

On desktop, the Image button on the rich text editor opens the Select Image dialog, which enables you to select an image available in your Files Home. You can also upload an image from the Select Image dialog. Selecting an image is not supported in Lightning Out and standalone apps. To display a record form with a rich text editor that uses the system file selector, use [`lightning:recordEditForm`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-input-field.html) instead.

On mobile devices, the rich text editor uses the native file selector.

## Events

`recordSave`

User fired event to indicate request to save the record.

`onSaveSuccess`

The event fired when the record is saved successfully.



**Specifications**



