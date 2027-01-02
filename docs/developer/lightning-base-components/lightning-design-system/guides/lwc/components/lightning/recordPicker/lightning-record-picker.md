---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d3ecede8dedccb9bd54ce150d935b02138332ca99566922cbae35b62e3c33890
title: Record Picker
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/lwc/components/lightning/recordPicker/lightning-record-picker.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-record-picker.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ae58ebaef011a3e5ac9cadd418855eb50c1bc7efe2e87492572230597dbbf17b
products:
  - Salesforce Platform
---
# Record Picker

**`lightning-record-picker`**

A component that provides an input search field, that can search for Salesforce records.

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App


**Develop**


The `lightning-record-picker` component enables you to search for a list of [Salesforce records](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_responses_record.htm) that match search input.

![Record picker with partial matches](https://developer.salesforce.com/media/components/record-picker-basic.jpg '{"class": "image-lg", "title": "Record picker"}')

It uses the [GraphQL wire adapter](https://developer.salesforce.com/docs/platform/lwc/guide/reference-graphql.html) to search for records, displays the records, and enables you to select a record.

![Record picker with a selected record](https://developer.salesforce.com/media/components/record-picker-selected.jpg '{"class": "image-lg", "title": "Record picker (selected)"}')

This example creates a record picker component that searches for Account objects.


```html
<lightning-record-picker
    label="Accounts"
    placeholder="Search Accounts..."
    object-api-name="Account"
>
</lightning-record-picker>
```


## Design

`lightning-record-picker` implements the autocomplete combobox (lookup) blueprint in the Salesforce Lightning Design System (SLDS). The combobox adapts to SLDS 1 or SLDS 2 styling based on the org's theme or the container app that you use.

|                | SLDS 1                                                                                                                                | SLDS 2                                                                                                                                 |
| :------------- | :------------------------------------------------------------------------------------------------------------------------------------ | :------------------------------------------------------------------------------------------------------------------------------------- |
| **Design**     | [Autocomplete Combobox (Lookup)](https://v1.lightningdesignsystem.com/components/combobox/#Entity-Autocomplete-Combobox-%28Lookup%29) | [Autocomplete Combobox (Lookup)](https://www.lightningdesignsystem.com/components/combobox/#Entity-Autocomplete-Combobox-%28Lookup%29) |
| **For Use In** | Lightning Experience, Experience Builder Sites, Salesforce Mobile App                                                                 | [Lightning Experience](https://help.salesforce.com/s/articleView?id=xcloud.customize_ui_enhancedlex.htm&type=5)                        |

## Specify a Filter

The `filter` attribute specifies which records the component lists in the record picker. The value for `filter` is an object with a `criteria` property and an optional `filterLogic` property. The value for `criteria` is an array with a list of filter criteria objects.

This example filters records where the `Website` field equals "https://www.grenoble.fr" or `null`, the `Name` of the related `Parent` doesn't start with "Acme", and `Type` doesn't equal "Partner".

```js
filter = {
  criteria: [
    {
      fieldPath: "Website",
      operator: "eq",
      value: "https://www.grenoble.fr",
    },
    {
      fieldPath: "Website",
      operator: "eq",
      value: null,
    },
    {
      fieldPath: "Type",
      operator: "ne",
      value: "Partner",
    },
    {
      fieldPath: "Parent.Name",
      operator: "like",
      value: "Acme%",
    },
  ],
  filterLogic: "(1 OR 2) AND NOT(4) AND 3",
};
```


```html
<lightning-record-picker
    object-api-name="Account"
    label="Accounts"
    filter={filter}>
</lightning-record-picker>
```


## Define Filter Logic

To define logic for the set of filter criteria objects in the `criteria` array, specify the `filterLogic` property in the `filter` object. If `filterLogic` is undefined, all criteria apply with an `AND` logical operator by default. Valid operators are `AND`, `OR`, and `NOT`. The `AND` operator has higher precedence than `OR`. Parentheses are supported.

The example in [Specify a Filter](#specify-a-filter) shows how to use `filterLogic`.

## Define Filter Criteria

The `filter` object defines the criteria for individual filters. You can combine these filters by using logical operators that you specify with the `filterLogic` property.

The `filter` object requires these properties for each element in the `criteria` array.

| Name                   | Type   | Description                                                                                                 |
| ---------------------- | ------ | ----------------------------------------------------------------------------------------------------------- |
| `fieldPath` (required) | string | The name of the field in the API to filter on. Cross-object references such as Account.Phone are supported. |
| `operator` (required)  | string | The filter operator. Can be any of the supported types and operators listed in the next table.              |
| `value` (required)     | string | The value to filter against. If using a date filter, see the next table for accepted values.                |

## Supported Operator Values for Filters

| Type Family       | Field Type            | eq  | ne  | lt  | gt  | lte | gte | in  | nin | like | includes | excludes |
| ----------------- | --------------------- | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :--: | :------: | :------: |
| Boolean           | Checkbox              |  ✓  |  ✓  |     |     |     |     |     |     |      |          |          |
| Date and Time     | Date                  |  ✓  |  ✓  |  ✓  |  ✓  |  ✓  |  ✓  |  ✓  |  ✓  |      |          |          |
| Date and Time     | Date/Time             |  ✓  |  ✓  |  ✓  |  ✓  |  ✓  |  ✓  |  ✓  |  ✓  |      |          |          |
| Date and Time     | Time                  |  ✓  |  ✓  |  ✓  |  ✓  |  ✓  |  ✓  |  ✓  |  ✓  |      |          |          |
| ID                | ID                    |  ✓  |  ✓  |  ✓  |  ✓  |  ✓  |  ✓  |  ✓  |  ✓  |      |          |          |
| Number            | Currency              |  ✓  |  ✓  |  ✓  |  ✓  |  ✓  |  ✓  |  ✓  |  ✓  |      |          |          |
| Number            | Geolocation           |     |     |  ✓  |  ✓  |     |     |     |     |      |          |          |
| Number            | Latitude              |  ✓  |  ✓  |  ✓  |  ✓  |  ✓  |  ✓  |  ✓  |  ✓  |      |          |          |
| Number            | Longitude             |  ✓  |  ✓  |  ✓  |  ✓  |  ✓  |  ✓  |  ✓  |  ✓  |      |          |          |
| Number            | Number                |  ✓  |  ✓  |  ✓  |  ✓  |  ✓  |  ✓  |  ✓  |  ✓  |      |          |          |
| Number            | Percent               |  ✓  |  ✓  |  ✓  |  ✓  |  ✓  |  ✓  |  ✓  |  ✓  |      |          |          |
| Picklist          | Multi-Select Picklist |  ✓  |  ✓  |     |     |     |     |     |     |      |    ✓     |    ✓     |
| Picklist          | Picklist              |  ✓  |  ✓  |  ✓  |  ✓  |  ✓  |  ✓  |  ✓  |  ✓  |  ✓   |          |          |
| Text              | Auto Number           |  ✓  |  ✓  |  ✓  |  ✓  |  ✓  |  ✓  |  ✓  |  ✓  |  ✓   |          |          |
| Text              | Email                 |  ✓  |  ✓  |  ✓  |  ✓  |  ✓  |  ✓  |  ✓  |  ✓  |  ✓   |          |          |
| Text              | Encrypted Text        |     |     |     |     |     |     |     |     |      |          |          |
| Text              | Long Text             |  ✓  |  ✓  |  ✓  |  ✓  |  ✓  |  ✓  |  ✓  |  ✓  |  ✓   |          |          |
| Text              | Phone                 |  ✓  |  ✓  |  ✓  |  ✓  |  ✓  |  ✓  |  ✓  |  ✓  |  ✓   |          |          |
| Text              | Rich Text             |  ✓  |  ✓  |  ✓  |  ✓  |  ✓  |  ✓  |  ✓  |  ✓  |  ✓   |          |          |
| Text              | URL                   |  ✓  |  ✓  |  ✓  |  ✓  |  ✓  |  ✓  |  ✓  |  ✓  |  ✓   |          |          |
| Calculated Fields | Formula               |  ✓  |  ✓  |  ✓  |  ✓  |  ✓  |  ✓  |  ✓  |  ✓  |  ✓   |          |          |
| Calculated Fields | Roll-up Summary       |  ✓  |  ✓  |  ✓  |  ✓  |  ✓  |  ✓  |  ✓  |  ✓  |      |          |          |

The `like` operator works similarly to the [SOQL like operator](https://developer.salesforce.com/docs/atlas.en-us.soql_sosl.meta/soql_sosl/sforce_api_calls_soql_select_comparisonoperators.htm#:~:text=specified%20value.-,LIKE,-Like), with `%` and `_` wildcards. The `%` wildcard matches zero or more characters. The `_` wildcard matches exactly one character.

## Filter on Date Types

For date types (`Date`, `DateTime`, and `Time`), `value` is passed as an object with either a `value` or `literal` property. Use `value` if referring to an absolute date, time, or datetime. Use `literal` if referring to a relative date or time.

A `value` must be passed as a string (not a JavaScript date) that corresponds to the type of field. Use the JavaScript methods in the following table to convert to the correct format. The API throws an error if the date format is incorrect.

| Field Type |           Format           |        JS Date Conversion         |
| :--------: | :------------------------: | :-------------------------------: |
| `DateTime` | "2023-03-10T14:24:44.567Z" |       `date.toISOString()`        |
|   `Date`   |        "2023-01-01"        | `date.toISOString().slice(0, 10)` |
|   `Time`   |      "14:29:50.659Z"       |  `date.toISOString().slice(11)`   |

This example uses a `Date` value to filter results to a specific date.

```js
filter = {
  criteria: [
    {
      fieldPath: "LastModifiedDate",
      operator: "gt",
      value: { value: new Date("2024-01-01").toISOString() },
    },
  ],
};
```

A `literal` is a date literal that represents a relative range of time, such as last month, this week, or next year. The value for `literal` must be a value from the GraphQL API list of [Literal Values for Relative Dates](https://developer.salesforce.com/docs/platform/graphql/guide/filter-fields.html#date-datetime-and-time-field-types).

The following example uses the `TODAY` literal to filter results to today's date.

```js
filter = {
  criteria: [
    {
      fieldPath: "LastModifiedDate",
      operator: "lt",
      value: { literal: "TODAY" },
    },
  ],
};
```

## Customize the Display of Record Suggestions

To customize the way record suggestions appear in the record picker, use the `display-info` attribute. The `display-info` attribute references an object that specifies the main field and an additional field to display. By default, the value of the name field of the target object is displayed.

This example sets the primary field to the name of the related account and adds `Title` as a display field in the returned record picker results.

```js
displayInfo = {
  primaryField: "Account.Name",
  additionalFields: ["Title"],
};
```


```html
<lightning-record-picker
    object-api-name="Contact"
    label="Contacts"
    display-info={displayInfo}>
</lightning-record-picker>
```


The `display-info` referenced object (`displayInfo` in the example) has the following properties. One or both properties are required if using `display-info`. Cross-object fields such as `Account.Name` are supported for both `primaryField` and `additionalFields`.

| Name               | Type   | Description                                                                                                                                                                                                           |
| ------------------ | ------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `primaryField`     | string | The first field displayed in record suggestions. The default value is the name field.                                                                                                                                 |
| `additionalFields` | array  | An extra field to display in record suggestions. The value for `additionalFields` is an array with a single string element representing the additional field to display. Only the first element of the array is used. |

## Customize the Fields to Match in Search

By default, the search is conducted on the name field of the target object. To look for a match to a different field or additional fields, specify the `matching-info` attribute. The `matching-info` attribute references an object that defines which fields to query for the search terms in the record picker.

Cross-object fields such as `Account.Phone` are supported.

The `matching-info` referenced object (`matchingInfo` in the example) has the following properties. One or both properties are required if using `matching-info`.

| Name               | Type   | Description                                                                                                                                                                                                   |
| ------------------ | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `primaryField`     | object | The primary field used to query the search terms. Only Text and Formula (Text) fields are supported. Object must be in the format `{ fieldPath: 'Name' }`.                                                    |
| `additionalFields` | array  | The additional fields used to query the search terms. You can only specify one additional field. Only Text and Formula (Text) fields are supported. Array must be in the format `[ { fieldPath: 'Phone' } ]`. |

You can specify a matching mode for both the primary field and the additional fields using the `mode` property as shown in the following example. Specifying a matching mode can be useful in addressing performance concerns when searching through large datasets within an org.

The `mode` property accepts two values:

- `startsWith`: matches results that start with the search term
- `contains`: (default) matches results that contain the search term

This example shows a `matchingInfo` config that queries records whose `Name` field starts with the search term or whose `Phone` field contains the search term.

```js
matchingInfo = {
  primaryField: { fieldPath: "Name", mode: "startsWith" },
  additionalFields: [{ fieldPath: "Phone" }],
};
```


```html
<lightning-record-picker
    object-api-name="Contact"
    label="Contacts"
    matching-info={matchingInfo}>
</lightning-record-picker>
```


## Custom Events

### `change`

The event fired when a record has been selected or cleared.

The `change` event returns the following parameter.

| Parameter | Type   | Description                                              |
| --------- | ------ | -------------------------------------------------------- |
| recordId  | string | Returns the ID of the selected record or `null` if none. |

The event properties are as follows.

| Property   | Value | Description                                                                                               |
| ---------- | ----- | --------------------------------------------------------------------------------------------------------- |
| bubbles    | false | The event doesn't bubble.                                                                                 |
| cancelable | false | This event has no default behavior that can be canceled. You can't call `preventDefault()` on this event. |
| composed   | false | The event doesn't propagate outside the component in which it was dispatched.                             |

### `error`

The event fired when Lightning Data Service returns an error.

The `error` event returns an object with these parameters.

| Parameter       | Type   | Description                                                                                                                                 |
| --------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------- |
| error.message   | string | The error message.                                                                                                                          |
| error.output    | string | The error details.                                                                                                                          |
| error.errorCode | string | The error code having the format: `ERR_RP00x`. See the [Error Handling](#error-handling) section to explore the possible error code values. |

The event properties are as follows.

| Property   | Value | Description                                                                                               |
| ---------- | ----- | --------------------------------------------------------------------------------------------------------- |
| bubbles    | false | The event doesn't bubble.                                                                                 |
| cancelable | false | This event has no default behavior that can be canceled. You can't call `preventDefault()` on this event. |
| composed   | false | The event doesn't propagate outside the component in which it was dispatched.                             |

### `focus`

The event fired when the focus is set.

| Property   | Value | Description                                                                                               |
| ---------- | ----- | --------------------------------------------------------------------------------------------------------- |
| bubbles    | false | The event doesn't bubble.                                                                                 |
| cancelable | false | This event has no default behavior that can be canceled. You can't call `preventDefault()` on this event. |
| composed   | false | The event doesn't propagate outside the component in which it was dispatched.                             |

### `blur`

The event fired when the focus is removed.

| Property   | Value | Description                                                                                               |
| ---------- | ----- | --------------------------------------------------------------------------------------------------------- |
| bubbles    | false | The event doesn't bubble.                                                                                 |
| cancelable | false | This event has no default behavior that can be canceled. You can't call `preventDefault()` on this event. |
| composed   | false | The event doesn't propagate outside the component in which it was dispatched.                             |

### `ready`

The event fired when the component stops loading and is rendered. To call a method on the component, use the `ready` event. For example,
you can call `this.template.querySelector('lightning-record-picker').focus();` by using this event to put focus on the component after
it finishes rendering.

| Property   | Value | Description                                                                                               |
| ---------- | ----- | --------------------------------------------------------------------------------------------------------- |
| bubbles    | false | The event doesn't bubble.                                                                                 |
| cancelable | false | This event has no default behavior that can be canceled. You can't call `preventDefault()` on this event. |
| composed   | false | The event doesn't propagate outside the component in which it was dispatched.                             |

## Error Handling

`lightning-record-picker` can return blocking and non-blocking errors. When a blocking error occurs, the input is disabled and a red message appears. To handle these errors, change the component configuration to exit the blocking error state based on what specific error was thrown.

When a non-blocking error occurs, a red message appears but the user can still interact with the component. The user must change their search or reload the page to exit the non-blocking error state.

The following is a list of errors emitted by the `lightning-record-picker` component.

| Error Code  | Error Message                                                                                           | Description                                                                          | Blocking? |
| ----------- | ------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ | --------- |
| `ERR_RP001` | Missing or invalid required object-api-name attribute                                                   | The `object-api-name` attribute is omitted or formatted incorrectly.                 | ✓         |
| `ERR_RP002` | lightning-record-picker supports only objects with a name field...                                      | The `object-api-name` refers to an sObject that doesn't provide a name field.        | ✓         |
| `ERR_RP003` | Error calling getObjectInfo for `<object-api-name>`                                                     | Object information can't be retrieved.                                               | ✓         |
| `ERR_RP004` | Error with getRecord...                                                                                 | The default selected record can't be retrieved.                                      |           |
| `ERR_RP005` | Invalid filter configuration.                                                                           | The filter configuration is invalid.                                                 | ✓         |
| `ERR_RP006` | Invalid display info configuration.                                                                     | Display info configuration is invalid.                                               | ✓         |
| `ERR_RP007` | Invalid matching info configuration.                                                                    | Matching info configuration is invalid.                                              | ✓         |
| `ERR_RP008` | [GraphQL error message](https://developer.salesforce.com/docs/platform/graphql/guide/query-status.html) | Search results can't be retrieved.                                                   |           |
| `ERR_RP009` | Missing required label attribute.                                                                       | Label attribute isn't provided or is invalid. Valid values are any non-empty strings | ✓         |

## Validation Messages

Validation messages display when the component loses focus or when the component uses the `reportValidity()` method. Validation messages also display when a user types a search term but doesn't select a record, or the component is required and the user doesn't select a record.

Set a custom validation message with the `setCustomValidity()` method. Setting a message puts the component in an invalid state. The custom message isn't automatically displayed. Call `reportValidity()` to display the custom message.

## Objects and Fields Support

The `lightning-record-picker` component only supports objects in the [User Interface API](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_all_supported_objects.htm) with at least one name field as part of the `nameFields` array from the [`getObjectInfo` response](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_responses_object_info.htm).

The fields that are displayed for the records may not be an exact match for the records returned by the API. The displayed record fields are determined by the `primaryField` and `additionalFields` properties set for `display-info`. If the `matching-info` properties are set to record fields that aren't used by `display-info`, the displayed records can confuse users because the matching fields aren't displayed.

When you search for results with a search term, wildcards characters ('%' and '\_') are escaped in the search term.

`lightning-record-picker` doesn't support searching on encrypted fields, including encrypted fields configured in the `matching-info` attribute.

When configuring the `primaryField` property of the `display-info` attribute, we recommend that you pick a field that's marked as required in the sObject definition. Using a required field prevents displaying a blank selection when a record is selected.

`lightning-record-picker` uses [GraphQL wire adapter](https://developer.salesforce.com/docs/platform/lwc/guide/reference-graphql.html) and inherits any GraphQL limitations. For more information, see [GraphQL Known Limitations](https://developer.salesforce.com/docs/platform/lwc/guide/reference-graphql.html#known-limitations).

## Usage Considerations

When working with a public method on `lightning-record-picker`, make sure the component is fully rendered before calling the method. Don't call `focus()` from `renderedCallback()` as the component and its child components may not be fully rendered. For example, you can call the public method using the `ready` event instead.


```html
<lightning-record-picker
  label="Choose a Record"
  placeholder="Search Contacts"
  object-api-name="Contact"
  onready={handleOnReady}
></lightning-record-picker>
```


In your JavaScript file, set the focus on the record picker. This example assumes that you have only one `lightning-record-picker` component on the page.

```javascript
handleOnReady(){
    this.template.querySelector('lightning-record-picker').focus();
 }
```

Alternatively, use [the `lwc:ref` directive](https://developer.salesforce.com/docs/platform/lwc/guide/create-components-dom-work.html#refs) with the `ready` event to locate the component.


```html
<lightning-record-picker
  lwc:ref="recordPicker"
  label="Choose a Record"
  placeholder="Search Contacts"
  object-api-name="Contact"
  onready={handleOnReady}
></lightning-record-picker>
```


```javascript
handleOnReady(){
    this.refs.recordPicker.focus();
 }
```

## LWC Recipes

The [LWC Recipes GitHub repository](https://github.com/trailheadapps/lwc-recipes) contains code examples for Lightning Web Components that you can test in an org.

For a recipe that uses `lightning-record-picker`, see the `c-record-picker-*` components in the LWC Recipes repo.



**Specifications**



