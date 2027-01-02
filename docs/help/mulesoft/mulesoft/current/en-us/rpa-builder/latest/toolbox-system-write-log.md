---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: cce2ba4395f8f785c64af98b063148def4bf8574177024d42688c17af4604026
title: Write Log
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/rpa-builder/latest/toolbox-system-write-log.md
canonical_url: https://docs.mulesoft.com/rpa-builder/latest/toolbox-system-write-log
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 5b533eee2c0893aa924bd15027897a63d7cef96225b0f51b6f95499cd76ea08e
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.7"
latest: true
---
---
product: RPA Builder
version: 6.7
is-latest-version: true
---

# Write Log

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

This action step can be used to leave a comment or brief description at a certain point in the
_Workflow_. The comment will be logged in the _Trace Log_ and be shown in the _Workflow Run
Results_. Note that if you set the _Workflow Run Result_ property to _Error_, it will **not** force
the _Workflow_ to enter an error state.

## Properties

**Log Message** The text that will be written into the log. You can use pin variables here.

**Workflow Run Result** If activated, the _Message text_ also shows in the _Workflow Run Results_

## Inbound Variables

**Log Message**\* The text that will be written into the log. You can use pin variables here.

## Outbound Variables

The action step _Write Log_ possesses no outbound variables.
