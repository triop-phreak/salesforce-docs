---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ad6c8f09cd4bc2eb151e3ba8c3015e38525b97783b13a5efcc0086dbb2178d88
title: Remove
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_sendClassificationRemove.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_sendClassificationRemove.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 63aa0e80fe1673fdc5908c07731fc75cf36ae53f4372d6c3aa965d6cced1f914
products:
  - Marketing Cloud Engagement
---
# Remove

## Overview

Removes a previously initialized send classification and returns the status of the action

### Syntax

Remove()

## Example

This sample code deletes the send classification with the external key mySendClassification:

```
var sc = SendClassification.Init('mySendClassification');
var status = sc.Remove();
```
