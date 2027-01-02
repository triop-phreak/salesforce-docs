---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0e83ef2c2d73dc4b63071cce638df8559c7d3b1ed3697e0d564aa3ad7e0d0e37
title: Update
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_filterDefinitionUpdate.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_filterDefinitionUpdate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 97d41e4e5687a27258d15d250690b6e4780aa7c60d65da7e12579999021ef89c
products:
  - Marketing Cloud Engagement
---
# Update

## Overview

Updates a filter definition and returns a status of OK or an error message

### Syntax

Update(1)

### Function Properties



| Ordinal | Type   |              | Description                                      |
| ------- | ------ | ------------ | ------------------------------------------------ |
| **1**   | string | **Required** | Attributes regarding filter definition to change |

## Example

This sample code updates the name of the filter definition:

var fd = FilterDefinition.Init("myFilterDef"); var status = fd.Update({ "Name": "Updated Name" });
