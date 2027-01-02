---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2ad7e41468be089c4ed8b3cda14220caae9f45254ac98bd43f2760a7eb77dd35
title: DescribeColorResult Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-schema/describecolorresult/apex-class-schema-describecolorresult.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-schema-describecolorresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1e77144c1ac38b02e1d1f3566d509ca0c4107ce86d5f9fae41f7c7e25c60012f
products:
  - Salesforce Platform
---

# DescribeColorResult Class

Contains color metadata information for a tab.

## Namespace

[Schema](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-schema.md)

## Usage

The `getColors` method of the `Schema.DescribeTabResult` class returns a list of `Schema.DescribeColorResult` objects that describe colors used in a tab.

The methods in the `Schema.DescribeColorResult` class can be called using their property counterparts. For each method starting with `get`, you can omit the `get` prefix and the ending parentheses `()` to call the property counterpart. For example, `colorResultObj.color` is equivalent to `colorResultObj.getColor()`.

## Example

This sample shows how to get the color information in the Sales app for the first tab’s first color.


```apex
// Get tab set describes for each app
List<Schema.DescribeTabSetResult> tabSetDesc = Schema.DescribeTabs();

// Iterate through each tab set describe for each app and display the info
for(Schema.DescribeTabSetResult tsr : tabSetDesc) {            
    // Display tab info for the Sales app
    if (tsr.getLabel() == 'Sales') {
        // Get color information for the first tab
        List<Schema.DescribeColorResult> colorDesc = tsr.getTabs()[0].getColors();
        // Display the icon color, theme, and context of the first color returned
        System.debug('Color: ' + colorDesc[0].getColor());
        System.debug('Theme: ' + colorDesc[0].getTheme());
        System.debug('Context: ' + colorDesc[0].getContext());
    }            
}

// Example debug statement output
// DEBUG|Color: 1797C0
// DEBUG|Theme: theme4
// DEBUG|Context: primary
```

## DescribeColorResult Methods

The following are methods for `DescribeColorResult`. All are instance methods.

-   **[getColor()](#getcolor)**  


    Returns the Web RGB color code, such as `00FF00`.

-   **[getContext()](#getcontext)**  


    Returns the color context. The context determines whether the color is the main color for the tab or not.

-   **[getTheme()](#gettheme)**  


    Returns the color theme.


### getColor()

Returns the Web RGB color code, such as `00FF00`.

#### Signature

`public String getColor()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getContext()

Returns the color context. The context determines whether the color is the main color for the tab or not.

#### Signature

`public String getContext()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getTheme()

Returns the color theme.

#### Signature

`public String getTheme()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

Possible theme values include `theme3`, `theme4`, and `custom`.

-   `theme3` is the Salesforce theme introduced during Spring ‘10.
-   `theme4` is the Salesforce theme introduced in Winter ‘14 for the mobile touchscreen version of Salesforce.
-   `custom` is the theme name associated with a custom icon.

