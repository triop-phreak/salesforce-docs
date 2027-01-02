---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d391449bb75bc8c86dff888e368841a1478b28a8633547b8934a8d8e6cbc7010
title: DefinitionRetrieve
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_sendDefinitionRetrieve.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_sendDefinitionRetrieve.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 57414e87f143d0f831a16e5355cc9720f0c1f05e80e005663ed8a2fad7d7ee25
products:
  - Marketing Cloud Engagement
---
# DefinitionRetrieve

## Overview

Retrieve send definitions based on the specified criteria

### Syntax

DefinitionRetrieve(1)

### Function Properties



| Ordinal | Type   |              | Description                                 |
| ------- | ------ | ------------ | ------------------------------------------- |
| **1**   | string | **Required** | Criteria used to search for send definition |

## Examples

This sample code retrieves an array of send definitions based on the specified criteria:

```
var esd = Send.Definition.Retrieve({Property:"CustomerKey", SimpleOperator:"equals", Value:"ssjs_test_esd"});
```
