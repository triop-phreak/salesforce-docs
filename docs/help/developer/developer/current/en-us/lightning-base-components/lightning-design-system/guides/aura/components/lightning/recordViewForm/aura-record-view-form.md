---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bd95519bbca1dc59170cda79b5258b1b215c7a355a946778a8f92e3767f902b9
title: Record View Form
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/lightning/recordViewForm/aura-record-view-form.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-record-view-form.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e52ec66b06bd0dbabe65578a0e7f959c26c77d95fcfe306fa7bc1f9b6086e3f2
products:
  - Salesforce Platform
---
# Record View Form

**`lightning:recordViewForm`**

Represents a record view that displays one or more fields, provided by `lightning:outputField`. This component requires API version 41.0 and later.

For Aura components only. For LWC development, use [`lightning-record-view-form`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-record-view-form.html).

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App


**Develop**


Use the `lightning:recordViewForm` component to create a form that displays Salesforce record data for specified fields associated with that record. The fields are rendered with their labels and current values as read-only. You can customize the form layout or provide custom rendering of record data.

You can customize the form layout or provide custom rendering of record data. If you don't require customizations, use `lightning:recordForm` instead.

To specify read-only fields, use `lightning:outputField` components inside `lightning:recordViewForm`.

`lightning:recordViewForm` requires a record ID to display the fields on the record. It doesn't require additional Apex controllers or Lightning Data Service to display record data. This component also takes care of field-level security and sharing for you, so users see only the data they have access to.

To access raw record data or create a form that needs more customization than the `lightning:record*Form` components allow, use `force:recordData`.

## Object API Name

Each Salesforce record is associated with a Salesforce object. For example, a contact record is associated with the Contact object. Record IDs are created with prefixes that indicate the object. The `lightning:recordViewForm` component requires you to specify the `objectApiName` attribute to establish the relationship between a record and an object. The object API name must be appropriate for the use of the component. For example, if you include `lightning:recordViewForm` on a record page for an account, set `objectApiName="Account"`. If the record ID and object API name don't agree, the form doesn't display.

To use your component in a managed package, include your namespace when using `objectApiName`, for example, `objectApiName="namespace__Custom_object__c"`.

## Supported Objects

This component doesn't support all Salesforce standard objects. This limitation also applies to a record that references a field that belongs to an unsupported object.

This component supports the Task object but `Task.IsRecurrence` and `Task.IsReminderSet` won't render even when requested.

This component supports the Event object but`Event.IsRecurrence`, `Event.IsRecurrence2`, and `Event.IsReminderSet` don't render even when requested.

External objects aren't supported.

For a list of supported objects, see the [User Interface API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_get_started_supported_objects.htm).

If you are working with an unsupported object or if have to use SOQL to query certain records, create your own UI and use Apex to work with Salesforce data. For more information, see [Using Apex](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/apex_intro.htm) in the Lightning Aura Components Developer Guide.

## Displaying Record Fields

To display the fields on a record, specify the fields using `lightning:outputField`.

```html
<aura:component>
  <lightning:recordViewForm recordId="003XXXXXXXXXXXXXXX" objectApiName="My_Contact__c">
    <div class="slds-box">
      <lightning:outputField fieldName="Name" />
      <lightning:outputField fieldName="Email__c" />
    </div>
  </lightning:recordViewForm>
</aura:component>
```

To display a read-only field in the form, use the `lightning:outputField` component and set the `fieldName` to the API name of the field. Labels for certain fields can differ from those displayed on a standard record page. For example, the `Name` field on the opportunity object displays "Name" instead of "Opportunity Name" while the `Name` field name on the account object displays "Account Name".

For more information, see the documentation for [`lightning:outputField`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-output-field.html).

## Using Record Edit Form and Record View Form Together

Here's an example that displays a record edit form and a record view form for the same contact record. When you make edits and click the Update Record button to submit the record edit form, the record view form updates automatically.

Note: The forms are separate from each other. A form can't be nested in another form.

```html
<aura:component>
  <div class="slds-p-bottom_large slds-p-left_large" style="width:500px">
    <lightning:recordEditForm
      aura:id="recordEditForm"
      recordId="003R00000000000000"
      objectApiName="Contact"
    >
      <lightning:messages />
      <lightning:inputField fieldName="FirstName" />
      <lightning:inputField fieldName="LastName" />
      <lightning:inputField fieldName="Birthdate" />
      <lightning:inputField fieldName="Phone" />
      <!--Picklist-->
      <lightning:inputField fieldName="LeadSource" />
      <lightning:button
        aura:id="submit"
        type="submit"
        label="Update Record"
        class="slds-m-top_medium"
      />
    </lightning:recordEditForm>
  </div>
  <!-- Record Display -->
  <div class="slds-p-bottom_large slds-p-left_large" style="width:500px">
    <lightning:recordViewForm recordId="003R00000000000000" objectApiName="Contact">
      <div class="slds-box">
        <lightning:outputField fieldName="Name" />
        <lightning:outputField fieldName="Birthdate" />
        <lightning:outputField fieldName="Phone" />
        <lightning:outputField fieldName="LeadSource" />
      </div>
    </lightning:recordViewForm>
  </div>
</aura:component>
```

## Creating Multiple Columns

To create a multi-column layout for your record view, use the Grid utility classes in Lightning Design System. This example creates a two-column layout.

```html
<aura:component>
  <lightning:recordViewForm recordId="003XXXXXXXXXXXXXXX" objectApiName="My_Contact__c">
    <div class="slds-grid">
      <div class="slds-col slds-size_1-of-2">
        <!-- Your lightning:outputField components here -->
      </div>
      <div class="slds-col slds-size_1-of-2">
        <!-- More lightning:outputField components here -->
      </div>
    </div>
  </lightning:recordViewForm>
</aura:component>
```

## Form Display Density

In the Salesforce user interface, the Display Density setting lets users choose how densely the content is displayed. The Comfy density shows labels on top of the fields and more space between page elements. Compact density shows labels next to the fields and less space between page elements.

The record form components, `lightning:recordForm`, `lightning:recordEditForm`, and `lightning:recordViewForm`, handle form density in similar ways. The `density` attribute is set to `auto` by default for all record form components.

Display density is supported for `lightning:inputField` and `lightning:outputField` within the form; display density is not supported for custom field components within the form.

With `auto` density:

- Record form components detect the Display Density setting and the width of the form's container to determine label position. The record form components don't change the space between elements, however.
- If your Salesforce density setting is Comfy, the fields always display with their labels above them.
- If your Salesforce density setting is Compact, the fields initially display with their labels next to them. If you resize the form container below a certain width or use the form in a narrow container, the fields display with their labels above them. This behavior is similar to how other elements behave in Lightning Experience when Compact density is enabled. The record form components use the same width settings to determine when to switch the display density.
- If a record form component doesn't detect the Salesforce density setting, the fields display with their labels next to them. If you resize the form container to a narrow width, the fields display with their labels above them.

Detecting the user's density setting is only supported in Lightning Experience. When a record form component runs outside Lightning Experience, and density is set to `auto`, the fields display with their labels next to them, and switch to labels above the fields when in a narrow container.

If you specify a variant for `lightning:outputField`, the variant overrides the display density for that field.

**Setting the Form Display Density**

To display a record form with a particular density, set the `density` attribute to one of these values.

- `comfy` makes the form always display labels on top of fields and doesn't detect the user setting.
- `compact` makes the form display labels next to their fields and doesn't detect the user setting. However, the form switches to the comfy density if the form is narrowed to the width that triggers the automatic change. To reduce the whitespace between the label and field when the form uses compact density, use the `slds-form-element_1-col` class on `lightning:inputField` or `lightning:outputField`.
- `auto` makes the form use the default behavior described in Form Display Density.

## Working with Person Accounts

A person account is a record type on the account object. It combines fields from the account and contact object into a single record. To use person accounts in your org, you must enable the Person Accounts setting first. After Person Accounts is enabled, it can’t be disabled. For more information, see [Enable Person Accounts](https://help.salesforce.com/articleView?id=sales.account_person_enable.htm).

To access person account fields, use the account object with `objectApiName="Account"`.

Specify the fields using the field names listed in the _IsPersonAccountFields_ section for the Account object in the [Object Reference](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_account.htm).

The fields that begin with `Person` are the fields from the contact object.

For standard fields on the contact object, use `Person<ContactFieldName>`. For example, use `fieldName="PersonMobilePhone"` for the `MobilePhone` field on the contact object.

For custom fields on the account object, use `CustomFieldName__c` as usual.

For custom fields on the contact object, use `CustomFieldName__pc`.

This example creates a form to view a person account record.

```html
<aura:component implements="flexipage:availableForRecordHome,force:hasRecordId">
  <lightning:recordViewForm recordId="{!v.recordId}" objectApiName="Account">
    <!-- Name field on account -->
    <lightning:outputField fieldName="Name" />

    <!-- Nickname__c field on account -->
    <lightning:outputField fieldName="Nickname__c" />

    <!-- MobilePhone field on contact -->
    <lightning:outputField fieldName="PersonMobilePhone" />

    <!-- Contact_Nickname__c field on contact -->
    <lightning:outputField fieldName="Contact_Nickname__pc" />
    <lightning:button class="slds-m-top_small" variant="brand" type="submit" label="Update" />
  </lightning:recordViewForm>
</aura:component>
```

## Usage Considerations

Nesting `lightning:recordViewForm` in another instance of the component, or nesting it in `lightning:recordEditForm` or `lightning:recordForm` is not supported.



**Specifications**



