---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3554ff104e3bb2a1e818857ddb34e4aaf436de4e0ee219294fca0c230b4648b5
title: DescribeTabResult Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-schema/describetabresult/apex-class-schema-describetabresult.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-schema-describetabresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bb2e2cb20e253b1400f158132fdf8020c771af2b2f712d5119f4d5f6fa35f1b6
products:
  - Salesforce Platform
---

# DescribeTabResult Class

Contains tab metadata information for a tab in a standard or custom app available in the Salesforce user interface.

## Namespace

[Schema](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-schema.md)

## Usage

The `getTabs` method of the `Schema.DescribeTabSetResult` returns a list of `Schema.DescribeTabResult` objects that describe the tabs of one app.

The methods in the `Schema.DescribeTabResult` class can be called using their property counterparts. For each method starting with `get`, you can omit the `get` prefix and the ending parentheses `()` to call the property counterpart. For example, `tabResultObj.label` is equivalent to `tabResultObj.getLabel()`. Similarly, for each method starting with `is`, omit the `is` prefix and the ending parentheses `()`. For example, `tabResultObj.isCustom` is equivalent to `tabResultObj.custom`.

## DescribeTabResult Methods

The following are methods for `DescribeTabResult`. All are instance methods.

-   **[getColors()](#getcolors)**  


    Returns a list of color metadata information for all colors associated with this tab. Each color is associated with a theme and context.

-   **[getIconUrl()](#geticonurl)**  


    Returns the URL for the main 32 x 32-pixel icon for a tab. This icon corresponds to the current theme (theme3) and appears next to the heading at the top of most pages.

-   **[getIcons()](#geticons)**  


    Returns a list of icon metadata information for all icons associated with this tab. Each icon is associated with a theme and context.

-   **[getLabel()](#getlabel)**  


    Returns the display label of this tab.

-   **[getMiniIconUrl()](#getminiiconurl)**  


    Returns the URL for the 16 x 16-pixel icon that represents a tab. This icon corresponds to the current theme (theme3) and appears in related lists and other locations.

-   **[getSobjectName()](#getsobjectname)**  


    Returns the name of the sObject that is primarily displayed on this tab (for tabs that display a particular SObject).

-   **[getUrl()](#geturl)**  


    Returns a fully qualified URL for viewing this tab.

-   **[isCustom()](#iscustom)**  


    Returns `true` if this is a custom tab, or `false` if this is a standard tab.


### getColors()

Returns a list of color metadata information for all colors associated with this tab. Each color is associated with a theme and context.

#### Signature

`public List<Schema.DescribeColorResult> getColors()`



#### Return Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[Schema.DescribeColorResult](https://developer.salesforce.com/docs/platform/apex-ref/references/describecolorresult/apex-class-schema-describecolorresult.md#describecolorresult-class)>

### getIconUrl()

Returns the URL for the main 32 x 32-pixel icon for a tab. This icon corresponds to the current theme (theme3) and appears next to the heading at the top of most pages.

#### Signature

`public String getIconUrl()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getIcons()

Returns a list of icon metadata information for all icons associated with this tab. Each icon is associated with a theme and context.

#### Signature

`public List<Schema.DescribeIconResult> getIcons()`



#### Return Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[Schema.DescribeIconResult](https://developer.salesforce.com/docs/platform/apex-ref/references/describeiconresult/apex-class-schema-describeiconresult.md#describeiconresult-class)>

### getLabel()

Returns the display label of this tab.

#### Signature

`public String getLabel()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getMiniIconUrl()

Returns the URL for the 16 x 16-pixel icon that represents a tab. This icon corresponds to the current theme (theme3) and appears in related lists and other locations.

#### Signature

`public String getMiniIconUrl()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getSobjectName()

Returns the name of the sObject that is primarily displayed on this tab (for tabs that display a particular SObject).

#### Signature

`public String getSobjectName()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getUrl()

Returns a fully qualified URL for viewing this tab.

#### Signature

`public String getUrl()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### isCustom()

Returns `true` if this is a custom tab, or `false` if this is a standard tab.

#### Signature

`public Boolean isCustom()`



#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

