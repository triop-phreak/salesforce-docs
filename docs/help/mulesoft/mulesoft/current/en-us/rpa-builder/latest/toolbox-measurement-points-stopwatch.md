---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 02cc8c471a281584568cab4f9b89294fe5a96c9fef9283e819eb5b730a04b767
title: Stopwatch
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/rpa-builder/latest/toolbox-measurement-points-stopwatch.md
canonical_url: https://docs.mulesoft.com/rpa-builder/latest/toolbox-measurement-points-stopwatch
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e31c91e40a798db192ba9b8c895fa9bc4c7fe3eeaedbbfe691b48287df087ce1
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

The action step _Stopwatch_ has no outbound variables.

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

- [Stopwatch Collection](https://docs.mulesoft.com/rpa-builder/latest/toolbox-measurement-points-stopwatch-collection)
