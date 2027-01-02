---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 941751895213afcba10f5ee2ca4f5f408ec437199cd62f81027a957f28aeb63d
title: Input Name
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/lightning/inputName/aura-input-name.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-input-name.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6d87a00ec9659dbf75ece52015ab1337525ba6f3997c6e11684f9b9cacebc70b
products:
  - Salesforce Platform
---

# Input Name

**`lightning:inputName`**

Represents a name compound field. This component requires API version 42.0 and later.

For Aura components only. For LWC development, use [`lightning-input-name`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-input-name.html).

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App


**Example**





**Develop**


A `lightning:inputName` component is a name compound field represented by HTML `input` elements of type `text`. The Salutation field is a dropdown menu that accepts an array of label-value pairs.

By default, `lightning:inputName` displays Salutation, First Name, and Last Name fields. Use the `fieldsToDisplay` attribute to specify a different list of fields to display. The component supports these field names.

- `firstName`
- `lastName`
- `middleName`
- `informalName`
- `suffix`
- `salutation`

To provide initial values for fields, specify the field names as attributes in the component. Use the `options` attribute to specify the values to display in the Salutation dropdown menu.

This example creates a simple input name field, consisting of just the First Name and Last Name fields, without specifying initial values. The rendered fields display default placeholder text.

```html
<aura:component>
  <aura:attribute name="fields" type="List" default="['firstName', 'lastName']" />
  <div>
    <lightning:inputName aura:id="myname" label="My Name" fieldsToDisplay="{!v.fields}" />
  </div>
</aura:component>
```

This example creates an input name field that specifies values for first name, middle name, last name, informal name, and suffix. The Salutation dropdown menu is set to display "Mr." by default. The `fieldsToDisplay` attribute determines which fields are rendered. Although all possible fields are specified inside the component, only the First Name and Last Name display.

```html
<aura:component>
  <aura:attribute
    name="salutationOptions"
    type="List"
    default="[
        {'label': 'Mr.', 'value': 'Mr.'},
        {'label': 'Ms.', 'value': 'Ms.'},
        {'label': 'Mrs.', 'value': 'Mrs.'},
        {'label': 'Dr.', 'value': 'Dr.'},
        {'label': 'Prof.', 'value': 'Prof.'},
    ]"
  />
  <aura:attribute name="fields" type="List" default="['firstName', 'lastName']" />
  <div class="slds-size_1-of-2">
    <lightning:inputName
      aura:id="contactname"
      label="Contact Name"
      firstName="John"
      middleName="Middleton"
      lastName="Doe"
      informalName="Jo"
      suffix="The 3rd"
      salutation="Mr."
      options="{!v.salutationOptions}"
      fieldsToDisplay="{!v.fields}"
    />
  </div>
</aura:component>
```

To display all the fields in this example, set the `fields` attribute as follows:

```html
<aura:attribute
  name="fields"
  type="List"
  default="['firstName', 'lastName', 'middleName', 'informalName', 'suffix', 'salutation']"
/>
```

## Input Validation

When you set `required="true"`, a red asterisk is displayed on the Last Name field to indicate that it's required. An error message is displayed below the Last Name field if a user interacted with it and left it blank. The `required` attribute is not enforced and you must validate it before submitting a form that contains a name compound field.

Let's say you have a `lightning:button` component that calls the `handleClick` controller action. You can display the error message when a user clicks the button without providing a value for the Last Name field.

```javascript
({
  handleClick: function (cmp, event) {
    var name = cmp.find("myname");
    var isValid = name.checkValidity();
    if (isValid) {
      alert("Creating new contact for " + name.get("v.lastName"));
    } else {
      name.showHelpMessageIfInvalid();
    }
  },
});
```

To check the validity states of an input, use the `validity` attribute, which is based on the `ValidityState` object of the Constraint Validation API. You can access the validity states in your client-side controller. This `validity` attribute returns an object with `boolean` properties.

You can override the default message by providing your own value for `messageWhenValueMissing`.

To programmatically display error messages on invalid fields, use the `reportValidity()` method. For custom validity error messages, display the message using `setCustomValidityForField()` and `reportValidity()`. For more information, see the [`lightning:input`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-input.html) documentation.

## Using the Locale Information

In Lightning Experience, the `locale` value corresponds to the `Locale` field on the Language & Time Zone page in the [ user's personal settings ](https://help.salesforce.com/s/articleView?id=xcloud.usersetup_lang_time_zone.htm).

By default, your org's locale setting determines the order of the name fields.

For example, if you select "Japanese (Japan)" in the Locale field, `lightning:inputName` uses `ja-JP` as the locale.

To override the locale on your user's settings, provide your own `locale` value. Specify any locale code from the list of [ Supported Number, Name, and Address Formats (ICU) ](https://help.salesforce.com/s/articleView?id=xcloud.admin_supported_locales.htm).

```html
<aura:component>
  <aura:attribute name="fields" type="List" default="['firstName', 'lastName', 'salutation']" />
  <div>
    <lightning:inputName
      label="Name"
      firstName="John"
      middleName="Middleton"
      salutation="Mr."
      locale="fr-FR"
      fieldsToDisplay="{!v.fields}"
    />
  </div>
</aura:component>
```

If you don't specify the `locale` attribute, `lightning:inputName` defaults to the user's locale setting in the org.

If you pass in an invalid locale, the component uses `en-US`. The locale supports both hyphens and underscores, for example, `en-US` or `en_US`.

## Usage Considerations

You can use custom labels that display translated values. For more information, see the [Lightning Aura Components Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/labels_intro.htm).

This component uses `button` elements for dropdown menus to comply with the [Lightning Design System combobox blueprint](https://v1.lightningdesignsystem.com/components/combobox/#%22Input%22-markup) for select-only comboboxes.



**Specifications**



