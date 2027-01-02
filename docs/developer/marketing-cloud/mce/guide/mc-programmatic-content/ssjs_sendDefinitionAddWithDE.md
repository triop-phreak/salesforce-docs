---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 68707cea9a8053887e4184c00fc5e179ed083cfddc11b3f1ce46f04e7a8fb0ea
title: Definition.AddWithDE
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_sendDefinitionAddWithDE.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_sendDefinitionAddWithDE.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fa7b462d0146b0719b5a9305b542ade8304e1ab05fd795eb944814112bd14d37
products:
  - Marketing Cloud Engagement
---
# Definition.AddWithDE

## Overview

Add a send definition that incorporates a sendable data extension

### Syntax

Definition.AddWithDE(1, 2, 3, 4, 5)

### Function Properties



| Ordinal | Type   |              | Description                                                     |
| ------- | ------ | ------------ | --------------------------------------------------------------- |
| **1**   | string | **Required** | Customer key, name, and subject line for send definition        |
| **2**   | string | **Required** | Customer key for related send classification                    |
| **3**   | string | **Required** | Customer key for email used in send definition                  |
| **4**   | string | **Required** | Customer key of sendable data extension used in send definition |
| **5**   | string | **Required** | Customer key of publication list to use with send definition    |

## Examples

This sample code adds the send definition with the applicable sendable data extension:

```
var esdParams = {
    "CustomerKey" : "ssjs_de_esd_1c",
    "Name" : "SSJS DE Test ESD3",
    "EmailSubject" : "Third send By Test DE Send Definition"
};

// local values
var scKey = 'scKey';
var emailKey = 'test_email';
var deKey = 'deKey';
var pubListKey = 'myPubList';

var status = Send.Definition.AddWithDE(esdParams, scKey, emailKey, deKey, pubListKey);
```
