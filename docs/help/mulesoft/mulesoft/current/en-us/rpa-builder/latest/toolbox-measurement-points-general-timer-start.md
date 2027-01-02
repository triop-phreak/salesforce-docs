---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 3160cfa7e4905dcd599a1f7a82ca013bc19d0651d4910fd016243627992a765a
title: General Timer Start
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/rpa-builder/latest/toolbox-measurement-points-general-timer-start.md
canonical_url: https://docs.mulesoft.com/rpa-builder/latest/toolbox-measurement-points-general-timer-start
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 319812b55c2e10ab83451be5dbec281a91c1b82e589d27faa1c2d2167f45ca26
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

The _General Timer Start_ action step has no inbound variables.

## Outbound Variables

The _General Timer Start_ action step has no outbound variables.

## See Also

- [General Timer Stop](https://docs.mulesoft.com/rpa-builder/latest/toolbox-measurement-points-general-timer-stop)
