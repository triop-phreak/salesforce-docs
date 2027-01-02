---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 94d04f2de1ba96229f95914cbec7d390cc42dafca3ce75a5b09639fed239ec1f
title: DefinitionRemove
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_sendDefinitionRemove.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_sendDefinitionRemove.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d82805faf67797b3f01ad36feafcee89268e48f2791da22ccff70380ec2b9549
products:
  - Marketing Cloud Engagement
---
# DefinitionRemove

## Overview

Remove a previously initialized send definition and return the status of the removal

### Syntax

DefinitionRemove()

## Examples

This sample code removes a send definition with an external key of myESD:

```
var esd = Send.Definition.Init('myESD');
var status = esd.Remove();
```
