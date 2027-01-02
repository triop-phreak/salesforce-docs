---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d89f83a82df864398e8e959a3e85e48bab29fb0567cd09d8da4bf4808d6e4dd7
title: Add
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_contentAreaAdd.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_contentAreaAdd.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1a7d3ecbb69d550cd2185a8795437e3a1fb39a9765c6a31c0c6c6e4a352a67cd
products:
  - Marketing Cloud Engagement
---
# Add

## Overview

Adds a new content area to your account and returns an initialized object

### Syntax

Add(1)

### Function Properties



| Ordinal | Type   |              | Description                                                     |
| ------- | ------ | ------------ | --------------------------------------------------------------- |
| **1**   | object | **Required** | JSON object representing the properties of the new content area |

## Example

This sample code adds a content area to your account:

```
var exampleArea = {
    "CustomerKey" : "exampleArea",
    "Name" : "SSJS Content Area Example",
    "CategoryID" : 123456                            //Use only if you wish to assign the content area to a specific folder
    "Layout" : "RawText",                            //Use only if you wish to create a specific layout format for a content area
    "LayoutSpecified" : true,                        //Use only if you specify a layout type
    "Content" : "<b>This is example content</b>"
};

var addedCA = ContentAreaObj.Add(exampleArea);
```
