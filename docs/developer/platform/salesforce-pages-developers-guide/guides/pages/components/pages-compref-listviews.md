---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5340570b4cea18d31440e37c43df42a7eecf260be837410e778240279d15b925
title: apex:listViews
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-pages-developers-guide/guides/pages/components/pages-compref-listviews.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-compref-listviews.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2feb7e024e55ab7e127b85ef2db1da59a7ca9fbf3755e7c463a1713a4c0c6f94
products:
  - Salesforce Platform
---

# apex:listViews

The list view picklist for an object, including its associated list of records for the currently selected view. In standard Salesforce applications this component is displayed on the main tab for a particular object.

See also: `<apex:enhancedList>`.

## Example

```apex

<apex:page showHeader="true" tabstyle="Case">
    <apex:ListViews type="Case" />
    <apex:ListViews type="MyCustomObject__c" />
</apex:page>    

```

## Attributes

|Attribute Name|Attribute Type|Description|Required?|API Version|Access|
|--------------|--------------|-----------|---------|-----------|------|
|`id`|String|An identifier that allows the listViews component to be referenced by other components in the page.| |10.0|global|
|`rendered`|Boolean|A Boolean value that specifies whether the component is rendered on the page. If not specified, this value defaults to true.| |10.0|global|
|`type`|String|The Salesforce object for which list views are displayed, for example, type="Account" or type="My_Custom_Object__c".|Yes|10.0|global|

## Facets

|Facet Name|Description|API Version|
|----------|-----------|-----------|
|`body`|The components that should appear in the body of the displayed list of records. Note that the order in which a body facet appears in a listViews component does not matter, because any facet with name="body" will control the appearance of the body of the displayed list. Also note that if you define a body facet, it replaces the list of records that would normally display as part of the list view.|10.0|
|`footer`|The components that should appear in the footer of the displayed list of records. Note that the order in which a footer facet appears in the body of a listViews component does not matter, because any facet with name="footer" will control the appearance of the bottom of the displayed list.|10.0|
|`header`|The components that should appear in the header of the displayed list of records. Note that the order in which a header facet appears in the body of a listViews component does not matter, because any facet with name="header" will control the appearance of the top of the displayed list.|10.0|

**See Also**  


-   [apex:enhancedList](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-compref-enhancedlist.md)

