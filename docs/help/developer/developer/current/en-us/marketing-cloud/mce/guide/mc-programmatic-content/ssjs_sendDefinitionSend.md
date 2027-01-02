---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7e4fa0abf6f3506165fb1c083de6f92ca3de58d4b0878a093f2ebe4aaeae4af5
title: DefinitionSend
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_sendDefinitionSend.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_sendDefinitionSend.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 907d2091c54492dc04ebe6fbbb952048fbba0409e3fb6c6051d22f3c4e9977f5
products:
  - Marketing Cloud Engagement
---
# DefinitionSend

## Overview

Sends email messages to the lists associated with the initialized send definition

### Syntax

DefinitionSend(1)

### Function Properties



| Ordinal | Type   |              | Description                                                                                                           |
| ------- | ------ | ------------ | --------------------------------------------------------------------------------------------------------------------- |
| **1**   | object | **Required** | Date object specifying when send should perform. If you pass no value or a null value, the send performs immediately. |

## Examples

This sample code initializes a send definition with an external key of myESD and performs a send:

```
var esd = Send.Definition.Init('myESD');
var status = esd.Send();
```
