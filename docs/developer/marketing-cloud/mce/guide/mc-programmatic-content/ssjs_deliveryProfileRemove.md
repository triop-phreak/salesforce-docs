---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3386ea7564c7a0994649bad52874419b8a5428515ec78d97b429093993a41b56
title: Remove
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_deliveryProfileRemove.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_deliveryProfileRemove.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1f04be89560cd6380170a15e50b51fd15e79da488416513a63119088813b0641
products:
  - Marketing Cloud Engagement
---
# Remove

## Overview

Removes a previously initialized delivery profile and returns the status of the action

### Syntax

Remove()

## Examples

This sample code deletes the delivery profile with External Key myDeliveryProfile:

```
var myProfile = DeliveryProfile.Init('myDeliveryProfile');
var status = myProfile.Remove();
```
