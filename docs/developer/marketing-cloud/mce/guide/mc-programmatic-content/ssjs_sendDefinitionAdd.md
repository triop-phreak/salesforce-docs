---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6cd2d2531f3f3a5c403489ff5c278892a3e66316d2452ac45dcb69a779f07ce7
title: Definition.Add
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_sendDefinitionAdd.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_sendDefinitionAdd.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3355a6efe5e3177ab8235589aafd17998a6de75e49b0f6c712e03c455334b0d7
products:
  - Marketing Cloud Engagement
---
# Definition.Add

## Overview

Add a send definition

### Syntax

Definition.Add(1, 2, 3, 4)

### Function Properties



| Ordinal | Type   |              | Description                                              |
| ------- | ------ | ------------ | -------------------------------------------------------- |
| **1**   | string | **Required** | Customer key, name, and subject line for send definition |
| **2**   | string | **Required** | Customer key for related send classification             |
| **3**   | string | **Required** | Customer key for email used in send definition           |
| **4**   | array  | **Required** | Array of associated list IDs                             |

## Examples

This sample code adds the send definition.

```
var esdParams = {
    "CustomerKey" : "example_esd",
    "Name" : "Example Send Definition",
    "EmailSubject" : "Sent By Example Send Definition"
};
Send.Definition.Add(esdParams, 'example_sc_key', 'example_email_key', [ 12345, 12346 ]);
```
