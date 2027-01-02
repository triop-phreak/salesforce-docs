---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ddae2502a4c12484f31e90c16b1d008dcb9ea149128fa04efdf962256710b1a6
title: Update
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_templateUpdate.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_templateUpdate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0010d9740a2407358dad6549f22050d62cad0e4ca45374967f793bd7d0babbd7
products:
  - Marketing Cloud Engagement
---
# Update

## Overview

Updates a template and returns a status

### Syntax

Update(1)

### Function Properties



| Ordinal | Type   |              | Description                             |
| ------- | ------ | ------------ | --------------------------------------- |
| **1**   | string | **Required** | Attributes regarding template to change |

## Examples

This sample code updates the Name attribute of the template to the specified value:

```
var myTemplate = Template.Init('myTemplateCK');
var status = temp.Update({ "TemplateName" : "Edited Template" });
```
