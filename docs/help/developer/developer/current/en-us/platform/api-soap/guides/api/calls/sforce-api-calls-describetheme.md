---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b6bb96898542f85daf9f06d3a0dec3246c820bf0313989f4aa0edc6234fc4179
title: describeTheme()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/calls/sforce-api-calls-describetheme.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describetheme.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 312a4675a3e2b3fa9d5ac903e8a7e23816c4b1fa313bd0b0564baa3b0c621520
products:
  - Salesforce Platform
---

# `describeTheme()`

Returns information about themes available to the current logged-in user.

## Syntax

```java
DescribeThemeResult = connection.describeTheme(string sObjectType[]);
```

## Usage

Use `describeTheme()` to get current theme information for a given array of objects. Theme information consists of colors and icons for an object in Salesforce, used for a particular theme. For example, the Merchandise\_\_c object can use the “computer32” icon and a primary tab color of red for the regular Salesforce application theme, and a different set of colors and icons for the mobile touchscreen version of Salesforce.

If you pass `null` instead of an array of objects, `describeTheme()` returns theme information for all objects in your organization that use theme colors and icons.

Your client application must be logged in with sufficient access rights to retrieve theme information about your organization’s data. For more information, see [Factors that Affect Data Access](https://developer.salesforce.com/docs/platform/api/guide/calls.md).

`describeTheme()` is available in API version 29.0 and later.

## Sample

This Java sample calls `describeTheme()` to retrieve theme information for Account and Contact, and then iterates over the retrieved theme information.



```java
public static void describeThemeExample() {
    try {
        // Get current themes
        DescribeTheme themeResult = connection.describeTheme(
                                        new String[] { "Account", "Contact" });
        DescribeThemeItem[] themeItems = themeResult.getThemeItems();
        for (int i = 0; i < themeItems.length; i++) {
            DescribeThemeItem themeItem = themeItems[i];
            System.out.println("Theme information for object " + themeItem.getName());
            // Get color and icon info for each themeItem
            DescribeColor colors[] = themeItem.getColors();
            System.out.println("    Number of colors: " + colors.length);
            int k;
            for (k = 0; k < colors.length; k++) {
                DescribeColor color = colors[k];
                System.out.println("    For Color #" + k + ":");
                System.out.println("      Web RGB Color: " + color.getColor());
                System.out.println("      Context: " + color.getContext());
                System.out.println("      Theme: " + color.getTheme());
            }
            DescribeIcon icons[] = themeItem.getIcons();
            System.out.println("    Number of icons: " + icons.length);
            for (k = 0; k < icons.length; k++) {
                DescribeIcon icon = icons[k];
                System.out.println("    For Icon #" + k + ":");
                System.out.println("      ContentType: " + icon.getContentType());
                System.out.println("      Height: " + icon.getHeight());
                System.out.println("      Theme: " + icon.getTheme());
                System.out.println("      URL: " + icon.getUrl());
                System.out.println("      Width: " + icon.getWidth());
            }
        }
    } catch (ConnectionException ce) {
        ce.printStackTrace();
    }
}

```

## Response

[DescribeThemeResult](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describetheme-describethemeresult.md)

## Faults

[`UnexpectedErrorFault`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-concepts-core-data-objects.md)

**See Also**

- [DescribeThemeResult](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describetheme-describethemeresult.md)
- [DescribeThemeItem](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describetheme-describethemeitem.md)
- [DescribeColor](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describecolor.md)
- [DescribeIcon](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describeicon.md)
