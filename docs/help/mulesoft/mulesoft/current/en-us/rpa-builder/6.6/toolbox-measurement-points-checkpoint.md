---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 5be4d2a4c440d31f73b4eea6e426dfcba6310be3aa80b565f3d7c8f0509c3559
title: Checkpoint
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/rpa-builder/6.6/toolbox-measurement-points-checkpoint.md
canonical_url: https://docs.mulesoft.com/rpa-builder/6.6/toolbox-measurement-points-checkpoint
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 480b340cede44392767a5421f3ab52aba07fa94df38f415651902fd24c08e353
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

# Checkpoint

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

_Checkpoints_ are integrated into a _Workflow_ in order to ascertain which part of the _Workflow_
was reached before an error occurred. When a _Checkpoint_ is reached it is given the status True and
saves the length of time from starting to execute the _Workflow_ until the _Checkpoint_ is reached.

## Properties

The Action Step _Checkpoint_ has no properties.

## Inbound Variables

**Suffix** can be used if the _Checkpoint_ is within the _Control Block_'s _File Controlled Loop_. A
suffix is then added to the name of the _Checkpoint_ during every loop. Each suffix is a column
entry in the file that was imported in the _File Controlled Loop_.

## Outbound Variables

**Was Reached** is given the status True if the _Checkpoint_ was executed

- Syntax: True

**Elapsed Time** is the time taken from when the _Workflow_ starts until the _Checkpoint_ is reached

- Syntax: \[Time since Workflow start in seconds\]

## See Also

- [Checkpoint Collection](https://docs.mulesoft.com/rpa-builder/6.6/toolbox-measurement-points-checkpoint-collection)
