---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 0ec21af417e833da1f540ffbad46500f2b72e6049eccedcdb6b6f328f6c054d3
title: General Timer Stop
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/rpa-builder/latest/toolbox-measurement-points-general-timer-stop.md
canonical_url: https://docs.mulesoft.com/rpa-builder/latest/toolbox-measurement-points-general-timer-stop
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 25bee17b8b60c9f68861643371e6232f5612369b08618dd0fbe7873ae0c9582d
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

# General Timer Stop

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

_General timers_ are used to measure whole _Transactions_.

First place the _Start Timer_ and then the _Stop Timer_ by the _Transaction_ elements for which the
run time is to be measured.

_General timers_ are **not** valid as _Measurement Points_ and cannot therefore be linked to a _Data
Source_.

## Properties

- **Timer name**

  Name to write to the output file.

## Inbound Variables

The _General Timer Stop_ action step has no inbound variables.

## Outbound Variables

The _General Timer Stop_ action step has no outbound variables.

## See Also

- [General Timer Start](https://docs.mulesoft.com/rpa-builder/latest/toolbox-measurement-points-general-timer-start)
