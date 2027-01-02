---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fd07167214fc123dd3fa974ddeb77c39cfd192a44f16f28d49522646297e0c30
title: LoadFormData Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-pref-center/loadformdata/apex-class-pref-center-loadformdata.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-pref-center-loadformdata.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9c8ede8a4c15585a669c8aa3a9028c3cfb2ade20039b3b3690eb02a1c45624f1
products:
  - Salesforce Platform
---

# LoadFormData Class

Retrieve records related to the tokenized record id, and populate the values of a preference form.

## Namespace

[Pref_center](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-pref-center.md)

## Example

Use methods in the `LoadFormData` class to set available and selected values in different form components:


```apex
List<System.SelectOption> picklistOptions = new List<System.SelectOption>();
picklistOptions.add(new System.SelectOption('optIn', 'Opt In'));
picklistOptions.add(new System.SelectOption('optOut', 'Opt Out'));

// Set the available options for the picklist
loadFormData.setOptions('myPicklist', picklistOptions);
// Add an option to the existing options for the picklist
loadFormData.addOption('myPicklist', 'optOutAll', 'Opt Out All');
// Select the 'optIn' option in the picklist
loadFormData.setSelectedOption('myPicklist', 'optIn');


List<System.SelectOption> checkboxOptions = new List<System.SelectOption>();
checkboxOptions.add(new System.SelectOption('yes', 'Yes'));
checkboxOptions.add(new System.SelectOption('no', 'No'));


// Set available options for the checkbox group
loadFormData.setOptions('myCheckbox', checkboxOptions);
// Select the 'yes' option in the checkbox group
loadFormData.addSelectedOption('myCheckbox', 'yes');
// Also select the 'no' option in the checkbox group
loadFormData.addSelectedOption('myCheckbox', 'no');
// Another way to select both the 'yes' and 'no' options in the checkbox group
loadFormData.setSelectedOptions('myCheckbox', new List<String>{'yes', 'no'});


// Fill the value in the text input
loadFormData.setTextValue('myTextInput', 'admin@salesforce.com');
// Set the hint text for the text input
loadFormData.setTextHint('myTextInput', 'Email Address');


// Set the label for the button
loadFormData.setButtonLabel('myButton', 'Save Preferences');
```

-   **[LoadFormData Constructors](#loadformdata-constructors)**  

-   **[LoadFormData Methods](#loadformdata-methods)**  


## LoadFormData Constructors

The following are constructors for `LoadFormData`.

-   **[LoadFormData(data)](#loadformdatadata)**  


    Creates an instance of the `LoadFormData` class for running tests on any custom Apex classes you create for Preference Manager.


### `LoadFormData(data)`

Creates an instance of the `LoadFormData` class for running tests on any custom Apex classes you create for Preference Manager.

#### Signature

`public LoadFormData(Map<String,pref_center.FieldProperties> data)`



#### Parameters

-   **_data_**: Type: Map\<String,pref_center.FieldProperties\>[Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md#map-class) Maps preference form data from the field ID to the field properties.

#### Usage

This constructor is available in API version 56.0 and later.

## LoadFormData Methods

The following are methods for `LoadFormData`.

-   **[addOption(fieldId, value, label)](#addoptionfieldid-value-label)**  


    Add an option for a checkbox, picklist, or radio button field in a preference form using the label and value.

-   **[addOption(fieldId, option)](#addoptionfieldid-option)**  


    Add a defined, selectable option for a checkbox, picklist, or radio button field in a preference form.

-   **[addSelectedOption(fieldId, option)](#addselectedoptionfieldid-option)**  


    Add a selected option for a checkbox field in a preference form. This requires the field on the form to have a defined option with a set value.

-   **[setButtonLabel(fieldId, label)](#setbuttonlabelfieldid-label)**  


    Set the label of a button added to the preference form.

-   **[setOptions(fieldId, options)](#setoptionsfieldid-options)**  


    Add a list of selectable options for a field on a preference form.

-   **[setSelectedOption(fieldId, optionValue)](#setselectedoptionfieldid-optionvalue)**  


    For a picklist or radio button field on a preference form that has defined values, set the value entered in the optionValue field as the selected option.

-   **[setSelectedOptions(fieldId, options)](#setselectedoptionsfieldid-options)**  


    For an existing checkbox field on a preference form that has defined values, set the values entered in the options field as the selected options. This requires the field on the form to have defined options with a set value.

-   **[setTextHint(fieldId, hintText)](#settexthintfieldid-hinttext)**  


    Set the hint text inside a text input field. The hint text tells the user what type of information to enter, like an email address.

-   **[setTextValue(fieldId, value)](#settextvaluefieldid-value)**  


    Set the value of a text field in a preference form.


### `addOption(fieldId, value, label)`

Add an option for a checkbox, picklist, or radio button field in a preference form using the label and value.

#### Signature

`public void addOption(String fieldId, String value, String label)`



#### Parameters

-   **_fieldId_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) Identifies a field in the preference form.
-   **_value_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) Represents the selection or text entered in a preference form field.
-   **_label_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) The label for the value of a field in a preference form.

#### Return Value

Type: void

### `addOption(fieldId, option)`

Add a defined, selectable option for a checkbox, picklist, or radio button field in a preference form.

#### Signature

`public void addOption(String fieldId, System.SelectOption option)`



#### Parameters

-   **_fieldId_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) Identifies a field in the preference form.
-   **_option_**: Type: [System.SelectOption](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/selectoption/apex-pages-selectoption.md#selectoption-class) The option selected on a field in the preference form.

#### Return Value

Type: void

### `addSelectedOption(fieldId, option)`

Add a selected option for a checkbox field in a preference form. This requires the field on the form to have a defined option with a set value.

#### Signature

`public void addSelectedOption(String fieldId, String option)`



#### Parameters

-   **_fieldId_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) Identifies a field in the preference form.
-   **_option_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) The selectable option being added.

#### Return Value

Type: void

### `setButtonLabel(fieldId, label)`

Set the label of a button added to the preference form.

#### Signature

`public void setButtonLabel(String fieldId, String label)`



#### Parameters

-   **_fieldId_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) Identifies a field in the preference form.
-   **_label_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) The label for a button added to the preference form.

#### Return Value

Type: void

### `setOptions(fieldId, options)`

Add a list of selectable options for a field on a preference form.

#### Signature

`public void setOptions(String fieldId, List<System.SelectOption> options)`



#### Parameters

-   **_fieldId_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) Identifies a field in the preference form.
-   **_options_**: Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[System.SelectOption](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/selectoption/apex-pages-selectoption.md#selectoption-class)\> The selectable options for a field in the preference form.

#### Return Value

Type: void

### `setSelectedOption(fieldId, optionValue)`

For a picklist or radio button field on a preference form that has defined values, set the value entered in the optionValue field as the selected option.

#### Signature

`public void setSelectedOption(String fieldId, String optionValue)`



#### Parameters

-   **_fieldId_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) Identifies a field in the preference form.
-   **_optionValue_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) The value for the selected option.

#### Return Value

Type: void

### `setSelectedOptions(fieldId, options)`

For an existing checkbox field on a preference form that has defined values, set the values entered in the options field as the selected options. This requires the field on the form to have defined options with a set value.

#### Signature

`public void setSelectedOptions(String fieldId, List<String> options)`



#### Parameters

-   **_fieldId_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) Identifies the checkbox field in the preference form.
-   **_options_**: Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)\> The selected options for a field in the preference form.

#### Return Value

Type: void

### `setTextHint(fieldId, hintText)`

Set the hint text inside a text input field. The hint text tells the user what type of information to enter, like an email address.

#### Signature

`public void setTextHint(String fieldId, String hintText)`



#### Parameters

-   **_fieldId_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) The ID of the text input field in the preference form.
-   **_hintText_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) The hint text in the text input field.

#### Return Value

Type: void

### `setTextValue(fieldId, value)`

Set the value of a text field in a preference form.

#### Signature

`public void setTextValue(String fieldId, String value)`



#### Parameters

-   **_fieldId_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) Identifies a field in the preference form.
-   **_value_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) Represents the value entered for the text field in a preference form.

#### Return Value

Type: void

