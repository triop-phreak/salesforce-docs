---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7ee76ddea2ea31dd82c06ae04b1c87c6d4ccea944e931b9e25ef9e3c20eaf4cd
title: Remove
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_sendRemove.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_sendRemove.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ec48f3ded7965296d51eb6d64e95f3647139c79fc47308d0e5cc54a77b5094e5
products:
  - Marketing Cloud Engagement
---
# Remove

## Overview

Remove an initialized send

### Syntax

Remove()

## Example

This sample code deletes the send with ID 12345.

```
var s = Send.Init(12345);
s.Remove();
```
