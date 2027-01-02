---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 8023065e91f9085e12c974750565f6bdf17bb6b3973281e6b51c99b41ce71ef0
title: Checkpoint
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/rpa-builder/latest/toolbox-measurement-points-checkpoint.md
canonical_url: https://docs.mulesoft.com/rpa-builder/latest/toolbox-measurement-points-checkpoint
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 5940cff23d3cfa18d1eea48de97e5b467fe0b85b80c27a6321fef33afd309f2a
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

# Checkpoint

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

_Checkpoints_ are integrated into a _Workflow_ in order to ascertain which part of the _Workflow_
was reached before an error occurred. When a _Checkpoint_ is reached it is given the status True and
saves the length of time from starting to execute the _Workflow_ until the _Checkpoint_ is reached.

## Properties

The action step _Checkpoint_ has no properties.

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

- [Checkpoint Collection](https://docs.mulesoft.com/rpa-builder/latest/toolbox-measurement-points-checkpoint-collection)
