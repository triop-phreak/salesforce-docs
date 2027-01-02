---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8a9f5e68c8061407b17232b8dc1967510ccfc32d01015b9646f5cd216153f3a4
title: Remove
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_filterDefinitionRemove.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_filterDefinitionRemove.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ffc587ddfae335adf9ba4ac441cd562b8aef9df6c50a82b0e18b83913a5da274
products:
  - Marketing Cloud Engagement
---
# Remove

## Overview

Deletes the specified filter definition

### Syntax

Remove()

## Example

The sample code below deletes the filter definition with the external key myFilterDef:

```
var myFD = FilterDefinition.Init("myFilterDef");

myFD.Remove();
```
