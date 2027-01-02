---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a3da64c963ca46b12a9a2ff78741f73b21c5b14055d29613331034a4c42a7f5d
title: Perform
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_queryDefinitionPerform.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_queryDefinitionPerform.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e1c7eaa7b16ac93ecd3ab8da4537696433e9308ff3736b5d468a0023807d7b36
products:
  - Marketing Cloud Engagement
---
# Perform

## Overview

Performs a query definition from your account

### Syntax

Perform()

## Example

This sample code performs the query definition with the external key "myQueryDef":

```
var qd = QueryDefinition.Init("myQueryDef");
var status = qd.Perform();
```
