---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9c22e3d1e55915a97c013eb79099fb9ab161642dac814eed7b3687df0976a334
title: Remove
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_listRemove.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_listRemove.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d8282b6b1712a6e18ee4c2480b4716f8088b64a3c47ce12bc948937b94c236fa
products:
  - Marketing Cloud Engagement
---
# Remove

## Overview

Removes the list you initialized previously

### Syntax

Remove()

## Example

This sample code deletes the list with External Key 'myList'.

```
var myList = List.Init("myList");
var status = myList.Remove();
```
