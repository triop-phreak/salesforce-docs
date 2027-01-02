---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ad1c8dff61494ea20cac90855cb67a7f9992c053194ad3274476b812ef1bb232
title: SubmitFormData Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-pref-center/submitformdata/apex-class-pref-center-submitformdata.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-pref-center-submitformdata.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d762b4202245636f47d89bbdfc9ecdfe66d9c267c5c70d04f48811062fcf8f9b
products:
  - Salesforce Platform
---

# SubmitFormData Class

Contains methods to retrieve information on buttons and options selected in a preference form.

## Namespace

[Pref_center](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-pref-center.md)

## Example

Use methods in the `SubmitFormData` class to retrieve the selected values in different form components:


```apex
String buttonClickedId = formData.getButtonClicked();
if (buttonClickedId == 'submitButton') {
// Handle form submit
} else if (buttonClickedId == 'cancelButton') {
// Handle form cancel
}

String picklistValueOld = formData.getOldSelectedValue('myPicklist');
String picklistValueNew = formData.getSelectedValue('myPicklist');
if (picklistValueOld != picklistValueNew) {
// Do something
}

List<String> checkboxValuesOld = formData.getOldSelectedValues('myCheckbox');
List<String> checkboxValuesNew = formData.getSelectedValues('myCheckbox');
if (checkboxValuesOld != null && checkboxValuesNew != null && (checkboxValuesOld.size() != checkboxValuesNew.size())) {
// Do something
}

String textinputValueOld = formData.getOldStringValue('myTextinput');
String textinputValueNew = formData.getStringValue('myTextinput');
if (textinputValueOld != textinputValueNew) {
// Do something
}
```

-   **[SubmitFormData Methods](#submitformdata-methods)**  


## SubmitFormData Methods

The following are methods for `SubmitFormData`.

-   **[getButtonClicked()](#getbuttonclicked)**  


    Returns the field ID of the button that was clicked in the preference form. For example, use this method to determine if the clicked button was **Submit** or **Cancel**.

-   **[getOldSelectedValue(fieldId)](#getoldselectedvaluefieldid)**  


    Returns the value that was set for the specified field when the preference form was previously edited by the user. This method is used for field types such as picklist or radio buttons.

-   **[getOldSelectedValues(fieldId)](#getoldselectedvaluesfieldid)**  


    Returns a list of the string values that were set on a checkbox field when the preference form was previously edited by the user.

-   **[getOldStringValue(fieldId)](#getoldstringvaluefieldid)**  


    Returns the string value that was set on a field when the preference form was loaded. This method is used for field types such as text, and throws a TypeException if used with a field that can return more than one value, like a checkbox field.

-   **[getSelectedValue(fieldId)](#getselectedvaluefieldid)**  


    Returns the string value that is currently selected for a picklist or radio button field in the preference form.

-   **[getSelectedValues(fieldId)](#getselectedvaluesfieldid)**  


    Returns a list of string values that are currently selected on a checkbox field in the preference form.

-   **[getStringValue(fieldId)](#getstringvaluefieldid)**  


    Returns the string value that was set on a field when the preference form was loaded. This method is used for field types such as text.


### `getButtonClicked()`

Returns the field ID of the button that was clicked in the preference form. For example, use this method to determine if the clicked button was **Submit** or **Cancel**.

#### Signature

`public String getButtonClicked()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `getOldSelectedValue(fieldId)`

Returns the value that was set for the specified field when the preference form was previously edited by the user. This method is used for field types such as picklist or radio buttons.

#### Signature

`public String getOldSelectedValue(String fieldId)`



#### Parameters

-   **_fieldId_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) Identifies a field in the preference form.

#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `getOldSelectedValues(fieldId)`

Returns a list of the string values that were set on a checkbox field when the preference form was previously edited by the user.

#### Signature

`public List<String> getOldSelectedValues(String fieldId)`



#### Parameters

-   **_fieldId_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) Identifies a field in the preference form.

#### Return Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)>

### `getOldStringValue(fieldId)`

Returns the string value that was set on a field when the preference form was loaded. This method is used for field types such as text, and throws a TypeException if used with a field that can return more than one value, like a checkbox field.

#### Signature

`public String getOldStringValue(String fieldId)`



#### Parameters

-   **_fieldId_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) Identifies a field in the preference form.

#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `getSelectedValue(fieldId)`

Returns the string value that is currently selected for a picklist or radio button field in the preference form.

#### Signature

`public String getSelectedValue(String fieldId)`



#### Parameters

-   **_fieldId_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) Identifies a field in the preference form.

#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `getSelectedValues(fieldId)`

Returns a list of string values that are currently selected on a checkbox field in the preference form.

#### Signature

`public List<String> getSelectedValues(String fieldId)`



#### Parameters

-   **_fieldId_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) Identifies a field in the preference form.

#### Return Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)>

### `getStringValue(fieldId)`

Returns the string value that was set on a field when the preference form was loaded. This method is used for field types such as text.

#### Signature

`public String getStringValue(String fieldId)`



#### Parameters

-   **_fieldId_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) Identifies a field in the preference form.

#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

