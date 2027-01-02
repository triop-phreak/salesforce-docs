---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 413b63c9e6423ce1fe5e4d291f5c3b2231fbcbb3fe72f13831883f7cf0f34e56
title: Write Log
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/rpa-builder/6.6/toolbox-system-write-log.md
canonical_url: https://docs.mulesoft.com/rpa-builder/6.6/toolbox-system-write-log
source_site: docs.mulesoft.com
content_type: documentation
content_hash: dd64508f631996ab3c8c83a152219890212734a52ed6e0c5e1c202baba4a9251
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.6"
latest: false
---
---
product: RPA Builder
version: 6.6
---

# Write Log

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

This _Action Step_ can be used to leave a comment or brief description at a certain point in the
_Workflow_. The comment will be logged in the _Trace Log_ and be shown in the _Workflow Run
Results_. Note that if you set the _Workflow Run Result_ property to _Error_, it will **not** force
the _Workflow_ to enter an error state.

## Properties

**Log Message** The text that will be written into the log. You can use pin variables here.

**Workflow Run Result** If activated, the _Message text_ also shows in the _Workflow Run Results_

## Inbound Variables

**Log Message**\* The text that will be written into the log. You can use pin variables here.

## Outbound Variables

The Action Step _Write Log_ possesses no outbound variables.
