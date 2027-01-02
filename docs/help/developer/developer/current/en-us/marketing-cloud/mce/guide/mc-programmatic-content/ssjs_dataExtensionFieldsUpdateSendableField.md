---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9e2e560690d094123d1f25f09c69c1d293823cad6d9cde697a06c81a938e9d5e
title: Fields.UpdateSendableField
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_dataExtensionFieldsUpdateSendableField.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_dataExtensionFieldsUpdateSendableField.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 35849f984abee89d77a6392ec2bac6d55ef6736382e6221c134a884080d53dc2
products:
  - Marketing Cloud Engagement
---
# Fields.UpdateSendableField

## Overview

Updates a data extension field used as part of a send from a current value to a new value

### Syntax

Fields.UpdateSendableField(1)

### Function Properties



| Ordinal | Type   |              | Description                          |
| ------- | ------ | ------------ | ------------------------------------ |
| **1**   | string | **Required** | Attributes of content area to change |

## Example

This sample code updates the subscriber key value in a field to a new value:

```
var updateDE = DataExtension.Init('sendableDataExtension');
var status = updateDE.Fields.UpdateSendableField("DifferentSubKey", "Subscriber Key");
```
