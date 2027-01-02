---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ef333d723ce76c7f4dd887b7c25bb40f341e409111dea5d53c67b31432f9dbe2
title: General Timer Start
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/rpa-builder/6.6/toolbox-measurement-points-general-timer-start.md
canonical_url: https://docs.mulesoft.com/rpa-builder/6.6/toolbox-measurement-points-general-timer-start
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 44e95d2d189e2c6041755c76941e1b4181ce9b551e10f4803c38d4029968972f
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

# General Timer Start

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

The _General Timer Start_ Action Step has no inbound variables.

## Outbound Variables

The _General Timer Start_ Action Step has no outbound variables.

## See Also

- [General Timer Stop](https://docs.mulesoft.com/rpa-builder/6.6/toolbox-measurement-points-general-timer-stop)
