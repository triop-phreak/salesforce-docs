---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1338c5be9086ac3471a987a33d01a78abf28eaf6d86f62b68f8d69861dd02e3f
title: Add
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_templateAdd.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_templateAdd.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3ab9414cee1deb16ab657c523d7ae6bdbc162a7b4fb14d81600dcc4945f0cf2f
products:
  - Marketing Cloud Engagement
---
# Add

## Overview

Adds a new template to your account and returns the status of the operation

### Syntax

Add(1)

### Function Properties



| Ordinal | Type   |              | Description                                             |
| ------- | ------ | ------------ | ------------------------------------------------------- |
| **1**   | object | **Required** | JSON object representing properties of the new template |

## Example

This sample code adds a template to your account:

```
var myTemp = {
    "CustomerKey":"test_template",
    "TemplateName":"SSJS Test Template",
    "LayoutHTML":"this is some HTML"
};

var status = Template.Add(myTemp);
```
