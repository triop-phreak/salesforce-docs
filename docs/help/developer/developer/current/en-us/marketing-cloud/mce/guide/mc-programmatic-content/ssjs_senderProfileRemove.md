---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9267953930c9ffbc46db06ba32642afb7d458e371c224ba52766cd4b43589174
title: Remove
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_senderProfileRemove.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_senderProfileRemove.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3ac9ae602e6cf265b447d7a61f0b9b64a4858ea4e7ce8472eb4388d857f7ee2d
products:
  - Marketing Cloud Engagement
---
# Remove

## Overview

Removes a previously initialized sender profile and returns the status of the action

### Syntax

Remove()

## Example

This sample code deletes the sender profile with the external key mySenderProfile:

```
var myProfile = SenderProfile.Init('mySenderProfile');
var status = myProfile.Remove();
```
