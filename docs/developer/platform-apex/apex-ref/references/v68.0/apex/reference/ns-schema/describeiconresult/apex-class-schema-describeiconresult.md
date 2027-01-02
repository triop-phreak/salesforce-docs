---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0f60bd1bc27ed0d05473956dad3d1f5ce30f7ae7543f6ddf74a7652af47474e4
title: DescribeIconResult Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-schema/describeiconresult/apex-class-schema-describeiconresult.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-schema-describeiconresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 19154c059bd6357dc2a66d8d3cb44bba8cdd88fd3e8814a99eef81cdf916132b
products:
  - Salesforce Platform
---

# DescribeIconResult Class

Contains icon metadata information for a tab.

## Namespace

[Schema](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-schema.md)

## Usage

The `getIcons` method of the `Schema.DescribeTabResult` class returns a list of `Schema.DescribeIconResult` objects that describe colors used in a tab.

The methods in the `Schema.DescribeIconResult` class can be called using their property counterparts. For each method starting with `get`, you can omit the `get` prefix and the ending parentheses `()` to call the property counterpart. For example, `iconResultObj.url` is equivalent to `iconResultObj.getUrl()`.

## Example

This sample shows how to get the icon information in the Sales app for the first tab’s first icon.


```apex
// Get tab set describes for each app
List<Schema.DescribeTabSetResult> tabSetDesc = Schema.describeTabs();

// Iterate through each tab set
for(Schema.DescribeTabSetResult tsr : tabSetDesc) {            
    // Get tab info for the Sales app
    if (tsr.getLabel() == 'Sales') {
        // Get icon information for the first tab
        List<Schema.DescribeIconResult> iconDesc = tsr.getTabs()[0].getIcons();
        // Display the icon height and width of the first icon
        System.debug('Height: ' + iconDesc[0].getHeight());
        System.debug('Width: ' + iconDesc[0].getWidth());
    }            
}

// Example debug statement output
// DEBUG|Height: 32
// DEBUG|Width: 32
```

## DescribeIconResult Methods

The following are methods for `DescribeIconResult`. All are instance methods.

-   **[getContentType()](#getcontenttype)**  


    Returns the tab icon’s content type, such as `image/png`.

-   **[getHeight()](#getheight)**  


    Returns the tab icon’s height in pixels.

-   **[getTheme()](#gettheme)**  


    Returns the tab’s icon theme.

-   **[getUrl()](#geturl)**  


    Returns the tab’s icon fully qualified URL.

-   **[getWidth()](#getwidth)**  


    Returns the tab’s icon width in pixels.


### getContentType()

Returns the tab icon’s content type, such as `image/png`.

#### Signature

`public String getContentType()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getHeight()

Returns the tab icon’s height in pixels.

#### Signature

`public Integer getHeight()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

#### Usage

**note:** If the icon content type is SVG, the icon won’t have a size and its height is zero.

### getTheme()

Returns the tab’s icon theme.

#### Signature

`public String getTheme()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

Possible theme values include `theme3`, `theme4`, and `custom`.

-   `theme3` is the Salesforce theme introduced during Spring ‘10.
-   `theme4` is the Salesforce theme introduced in Winter ‘14 for the mobile touchscreen version of Salesforce.
-   `custom` is the theme name associated with a custom icon.

### getUrl()

Returns the tab’s icon fully qualified URL.

#### Signature

`public String getUrl()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getWidth()

Returns the tab’s icon width in pixels.

#### Signature

`public Integer getWidth()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

#### Usage

**note:** If the icon content type is SVG, the icon won’t have a size and its width is zero.

