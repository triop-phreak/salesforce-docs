---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 372513793cd79c8aee9ef7d960b1c177ab419260a09bcac589ad2d5267f1df75
title: Coordinates
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/rpa-builder/latest/toolbox-variable-handling-coordinates.md
canonical_url: https://docs.mulesoft.com/rpa-builder/latest/toolbox-variable-handling-coordinates
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 53127420c56c6fdc8ddf0520c1f854fe6d8482c60d7062307469a6c3d7a0f5a5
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

# Coordinates

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

The _Coordinates_ action step can be used to either specify a _Variable_ of type _Coordinates_ in
the _Workflow_ or to modify existing coordinates.

The X and Y coordinates used in the action step can either be defined individually as constant
values or linked as a coordinate pair to another variable of type _Coordinates_. The _Coordinates_
action step can also be used to define offsets to both the X and Y coordinates. The X and Y offsets
are added to the X and Y coordinates respectively. The final result of applying offsets to the
coordinates is provided as an output variable from the _Coordinates_ action step.

## Properties

**Common**

- **Coordinate as point** (default: 0.0) X and Y coordinates

- **X Offset** (default: 0) This value specifies the X value (horizontal) to be added to the X
  coordinate.

- **Y Offset**\* (default: This value specifies the X value (horizontal) to be added to the X
  coordinate.

## Inbound Variables

**Coordinate** (default: 0.0) X and Y coordinates

**X Offset** (default: 0) This value specifies the X value (horizontal) to be added to the X
coordinate.

**Y Offset**\* (default: This value specifies the X value (horizontal) to be added to the X
coordinate.

## Outbound Variables

**Modified Coordinate** Coordinate pair calculated at _Workflow_ runtime from (X-coordinate +
X-offset) and (Y-coordinate + Y-offset).
