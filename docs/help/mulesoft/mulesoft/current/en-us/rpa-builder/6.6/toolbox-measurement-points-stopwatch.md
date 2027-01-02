---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 1de80dcda78faec9889666afe3bc48331892eb065906ad82a279321d94a20c92
title: Stopwatch
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/rpa-builder/6.6/toolbox-measurement-points-stopwatch.md
canonical_url: https://docs.mulesoft.com/rpa-builder/6.6/toolbox-measurement-points-stopwatch
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e2b237d856badad866edc9525166e4aa8abb0fa0ee6115382cb9e9b29c9f774a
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

# Stopwatch

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

The _Stopwatch_ is basically a combined _Start/Stop Timer_ with a clear graphical representation. It
also enables you to use additional timer modes in combination with the _Loop_ item.

## Properties

**Timer mode** Decide how the measured time will be computed when the _Stopwatch_ is within a
_Loop_. See below for details.

## Inbound Variables

**Suffix** can be used if the _Stopwatch_ is within the _Control Block_'s _File Controlled Loop_. A
suffix is then added to the name of the _Stopwatch_ during every loop. Each suffix is a column entry
in the file that was imported in the _File Controlled Loop_.

## Outbound Variables

The Action Step _Stopwatch_ has no outbound variables.

## Wizard

The _Stopwatch_ wizard is similar to the _Transaction_ wizard. It suggests the name of the
surrounding _Transaction_ to be _Stopwatch_ by default. Just edit the name to change it if required.

## Timer Modes (Using the Stopwatch within a Loop)

Use the _Timer mode_ setting for the _Stopwatch_ to determine how the measurement value is
calculated:

- **Last** The last measured time is saved

- **Average** The Workflow calculates an average value of all measured times and saves it

- **Min** The fastest measured time is saved

- **Max** The slowest measured time is saved

## See Also

- [Stopwatch Collection](https://docs.mulesoft.com/rpa-builder/6.6/toolbox-measurement-points-stopwatch-collection)
