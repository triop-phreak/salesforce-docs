---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9acce98c6d57413fcd56efcc98b662ba8998b5398acb4d56d33c718ce1c81635
title: Remove
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_contentAreaRemove.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_contentAreaRemove.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9da8fb660d83e317ea49971fb58ad5cf01cc3c68577b2ae531dedbb627dccc42
products:
  - Marketing Cloud Engagement
---
# Remove

## Overview

Removes a previously initialized content area

### Syntax

Remove()

## Example

This sample code deletes the email with the external key myCA:

```
var obj = ContentAreaObj.Init('myCA');
var status = obj.Remove();
```
