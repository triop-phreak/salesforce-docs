---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: bb983a9873bfce70303d284412d78ac35f28c9ea890fd19f39ca77d742acc829
title: Force Error State
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/rpa-builder/6.6/toolbox-flow-control-force-error-state.md
canonical_url: https://docs.mulesoft.com/rpa-builder/6.6/toolbox-flow-control-force-error-state
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 948bf164dde9be08b29285874acc6329cedc6b72117d52aac678311f246f9778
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

# Force Error State

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Forces the _Workflow_ into an error state and writes the error message to the `Error Out` workflow
variable.

If you don’t handle this error within a _Managed Block_, the _Workflow_ aborts at this point and
returns with an error.

## Properties

- **Error Message**

  Custom error message to write into the `Error Out` workflow variable.

  If this field is not set, the action step outputs
  `Workflow error state manually forced by action step! [No custom message was set.]`

## Inbound Variables

- **Error Message**

## Outbound Variables

This action step has no outbound variables.
