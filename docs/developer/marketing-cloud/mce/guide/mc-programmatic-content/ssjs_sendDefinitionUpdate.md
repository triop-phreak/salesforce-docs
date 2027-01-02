---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4afe3826d12b1b198f2f52257ddd6d1a932572e9d1306a2c7f723321ed6a8306
title: DefinitionUpdate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_sendDefinitionUpdate.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_sendDefinitionUpdate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7d2488f065195543d0f404ba5b696e24f5b6ade7960da5c127068efaf0197f18
products:
  - Marketing Cloud Engagement
---
# DefinitionUpdate

## Overview

Updates the send definition and returns a status

### Syntax

DefinitionUpdate(1)

### Function Properties



| Ordinal | Type   |              | Description                             |
| ------- | ------ | ------------ | --------------------------------------- |
| **1**   | string | **Required** | Attributes of send definition to change |

## Examples

This sample code initializes a send definition with an external key of myESD and updates the name:

```
var esd = Send.Definition.Init('myESD');
var status = esd.Update({ "Name" : "Updated ESD Name" });
```

This sample code updates an email send definition with a new sendable data extension:

```
var newDE = {
    DataExtensionKey : "DE"
    PubListKey : "MyPubListKey"
}

var deESD = Send.Definition.Init('ESD');
var status = deESD.Update(newDE);

This sample code demonstrates how to update a filter definition used by a send definition:

var esd = Send.Definition.Init('myESD');
var esdUpdates = {
    Name : "Updated ESD Name",
    FilterDefinition : {
        CustomerKey : "myFilterDefKey",
        ListID : 12345
    }
};

var status = esd.Update(esdUpdates);
```
