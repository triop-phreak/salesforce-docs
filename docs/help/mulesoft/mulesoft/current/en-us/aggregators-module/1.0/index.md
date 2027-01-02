---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: d7cd3d796b34560ba570997432a16cc43144c98f839317d501a94ce39f7359c3
title: Aggregators Module 1.0
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/aggregators-module/1.0/index.md
canonical_url: https://docs.mulesoft.com/aggregators-module/1.0/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 1c54197129925a566f39870e522f4365f3c9c6e2b8400a9c0028e14cbe8a8183
description: MuleSoft Documentation Site
products:
  - Aggregators Module
release: "1.0"
latest: false
---
---
product: Aggregators Module
version: 1.0
---

# Aggregators Module 1.0

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

For compatibility information and fixed issues, see the Aggregator Module Release Notes.

Aggregators Module contains different types of aggregators that use a specified configuration to
both store and release values. An _aggregator scope_ is a component that collects those values until
a specified condition is met, when it then executes a processor’s chain of components, with the list
of aggregated elements as the payload.

The basic aggregator configuration consists of the definition of the value to aggregate (extracted
from the message through an expression evaluation), a condition that defines when the aggregation is
considered complete, and a processor chain that executes once that condition is met.

Aggregators are pass-through routers. The same data that an aggregator scope receives is processed
by the components that follow the aggregator scope. The only modification is variable propagation if
any variables are set during the execution of any of the aggregation routes.

## Before You Begin

To use this module, you must be familiar with:

- Anypoint Connectors

- Mule runtime engine (Mule)

- Elements and global elements in a Mule flow

- Creating a Mule app using Anypoint Studio or Anypoint Code Builder

## See Also

- [Introduction to Anypoint Connectors](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)

- [Use Exchange to Discover Connectors, Templates, and Examples](https://docs.mulesoft.com/connectors/introduction/intro-use-exchange)

- [Salesforce Help](https://help.salesforce.com)
