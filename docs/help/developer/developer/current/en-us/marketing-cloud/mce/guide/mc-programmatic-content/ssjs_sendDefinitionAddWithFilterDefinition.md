---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2dc711e5305264bf7fd698f28bda1b6cc6062e3de53ee6f58a9806d4a92077f8
title: Definition.AddWithFilterDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_sendDefinitionAddWithFilterDefinition.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_sendDefinitionAddWithFilterDefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dfb904ee38d36f00c2c7ee52b2c041af6525157212278668578123352876d779
products:
  - Marketing Cloud Engagement
---
# Definition.AddWithFilterDefinition

## Overview

Add a send definition that incorporates a filter definition

### Syntax

Definition.AddWithFilterDefinition(1, 2, 3, 4, 5)

### Function Properties



| Ordinal | Type   |              | Description                                               |
| ------- | ------ | ------------ | --------------------------------------------------------- |
| **1**   | string | **Required** | Customer key, name, and subject line for send definition  |
| **2**   | string | **Required** | Customer key for related send classification              |
| **3**   | string | **Required** | Customer key for email used in send definition            |
| **4**   | string | **Required** | Customer key of filter definition used in send definition |
| **5**   | string | **Required** | Targeted list ID                                          |

## Examples

This sample code adds the send definition with the appropriate filter definition:

```
var esdParams = {
    "CustomerKey" : "filterDef_esd",
    "Name" : "Example Filtered Send Definition",
    "EmailSubject" : "Sent By Filtered Send Definition"
};

var scKey = 'scKey';
var emailKey = 'test_email';
var filterDefKey = 'fdKey';
var listID = 144;

var status = Send.Definition.AddWithFilterDefinition(esdParams, scKey, emailKey, filterDefKey, listID);
```
