---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: cfecdcf34f5533e723742a9dd25dee0b03526ba01fbbccdc916b9d52ebf61093
title: Coordinates
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/rpa-builder/6.6/toolbox-variable-handling-coordinates.md
canonical_url: https://docs.mulesoft.com/rpa-builder/6.6/toolbox-variable-handling-coordinates
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e71f5bbbccb84ef41ccdc2ab182f63519d2df11560e84aa7c3b2bd4fb58dc8d5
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

# Coordinates

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

The _Coordinates_ Action Step can be used to either specify a _Variable_ of type _Coordinates_ in
the _Workflow_ or to modify existing coordinates.

The X and Y coordinates used in the _Action Step_ can either be defined individually as constant
values or linked as a coordinate pair to another variable of type _Coordinates_. The _Coordinates_
Action Step can also be used to define offsets to both the X and Y coordinates. The X and Y offsets
are added to the X and Y coordinates respectively. The final result of applying offsets to the
coordinates is provided as an output variable from the _Coordinates_ Action Step.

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
