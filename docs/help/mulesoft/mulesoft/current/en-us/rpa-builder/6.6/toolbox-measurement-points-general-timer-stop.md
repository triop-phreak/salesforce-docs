---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 4096ce2c9520bf9c61115a8d1cdaa19ad932af5a67b6e145819e6390ae2cf691
title: General Timer Stop
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/rpa-builder/6.6/toolbox-measurement-points-general-timer-stop.md
canonical_url: https://docs.mulesoft.com/rpa-builder/6.6/toolbox-measurement-points-general-timer-stop
source_site: docs.mulesoft.com
content_type: documentation
content_hash: bfc583dd563fc628b1291cab7bea4f98d4ba608f795d50c60b9a76b90f885dac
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

The _General Timer Stop_ Action Step has no inbound variables.

## Outbound Variables

The _General Timer Stop_ Action Step has no outbound variables.

## See Also

- [General Timer Start](https://docs.mulesoft.com/rpa-builder/6.6/toolbox-measurement-points-general-timer-start)
