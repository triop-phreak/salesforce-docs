---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 4a57d1ca464d23b620e1710a015ae65f2525c6f8296303d725c5e4d91194b7ca
title: Core Components
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/mule-runtime/latest/about-components.md
canonical_url: https://docs.mulesoft.com/mule-runtime/latest/about-components
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 59d2246397042c48cdab32d1b258591c82e140278d3a2270898e758f04e845b8
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.13"
latest: true
---
---
product: Mule Runtime
version: 4.13
is-latest-version: true
---

# Core Components

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Like the operations in connectors and modules, Core components are important building blocks of
flows in a Mule app. Core components provide the logic for processing a Mule event as it travels in
a series of linked steps through the app. Examples include the Scheduler, For Each, and Logger
components.

In Studio, Mule components are accessible by clicking **Core** from the Mule palette.

![Core components in Anypoint Studio](/mulesoft/current/en-us/mule-runtime/latest/_images/components-core-studio.png)

Notice that the components are subdivided into types, including Batch, Error Handling, and Flow
Control.

## Batch

To process Mule messages in batches, instead of processing them all together, you can use Batch
components, which include:

- Batch Aggregator

- Batch Job

- Batch Step

See [Batch Processors](https://docs.mulesoft.com/mule-runtime/latest/batch-processing-concept).

## Components

These Core components perform a variety of tasks:

- [Custom Business Events](https://docs.mulesoft.com/mule-runtime/latest/business-events-custom): For collecting information about flows and
  message processors that handle your business transactions. See also
  [Business Events](https://docs.mulesoft.com/mule-runtime/latest/business-events).

- [Dynamic Evaluate](https://docs.mulesoft.com/mule-runtime/latest/dynamic-evaluate-component-reference): For dynamically selecting a script,
  instead of forcing you to hardcode it through the Transform Message Component.

- [Flow Reference](https://docs.mulesoft.com/mule-runtime/latest/flowref-about): For routing the Mule event to another flow or subflow (and back)
  within a Mule app.

- [Logger](https://docs.mulesoft.com/mule-runtime/latest/logger-component-reference): For logging important information about your Mule app, such
  as error messages and status notifications.

- [Parse Template](https://docs.mulesoft.com/mule-runtime/latest/parse-template-reference): For processing a template and obtaining a result.

- [Transform Message](https://docs.mulesoft.com/mule-runtime/latest/transform-component-about): For converting input data to a new output
  structure or format.

## Endpoints

Endpoints (sometimes called Sources in Studio) include components that initiate (or trigger)
processing in a Mule flow. The [Scheduler](https://docs.mulesoft.com/mule-runtime/latest/scheduler-concept) is an endpoint. It triggers a flow to
start at a configurable interval.

Note that some connectors provide listeners that serve as endpoints. Listeners can trigger a flow
when they receive an external request. For example, an HTTP Listener that is configured for a given
URL can trigger a flow when someone or some process goes to that URL.

## Error Handling

Error handling components route and process Mule errors that occur in a Mule app:

- Error Handler

- On Error Continue

- On Error Propagate

See [Error Handlers](https://docs.mulesoft.com/mule-runtime/latest/error-handling)

## Flow Control (Routers)

A Flow Control component (or Router) takes the input Mule event and routes it to one or more
separate sequences of components. Flow Control components include:

- Choice

- First Successful

- Round Robin

- Scatter-Gather

For example, a [Choice router](https://docs.mulesoft.com/mule-runtime/latest/choice-router-concept) applies DataWeave logic to pick one of two or
more routes, where each route is a separate sequence of event processors.

A [Scatter-Gather router](https://docs.mulesoft.com/mule-runtime/latest/scatter-gather-concept) router sends the input event to every route, and
each route independently processes the event. After every route has processed the event, the results
from all the routes are combined together into one output event.

## Scopes

A Scope is a type of component that groups together a sequence of event processors (such as other
Core components and operations from both modules and connectors) to apply some programming behavior
to that isolated sequence of event processors.

Scopes include these components:

- Async

- Cache

- Flow

- For Each

- Try

- Until Successful

For example, a Try scope lets you isolate and handle any errors that occur in a particular sequence
of flows. So, you might wrap an outbound HTTP Request connector (and perhaps some other surrounding
components before and after the HTTP Request connector, such as a Transform Message component or a
Logging component) in a Try scope, so if an error results, you can apply logging or compensation
logic specific to that grouping of components. See [Try Scope](https://docs.mulesoft.com/mule-runtime/latest/try-scope-concept).

Another example is the For Each (or Foreach) scope, which takes a collection of data, usually
extracted from the current input event, and applies the same sequence of event processors to every
item in the collection. For example, a For Each scope might be used to process each individual row
returned from a database query or each individual line from a CSV file. See
[For Each Scope](https://docs.mulesoft.com/mule-runtime/latest/for-each-scope-concept).

## Transformers

Transformers are components you can use to set or remove a part of the Mule event. Transformers
include:

- [Remove Variable](https://docs.mulesoft.com/mule-runtime/latest/remove-variable)

- [Set Payload](https://docs.mulesoft.com/mule-runtime/latest/set-payload-transformer-reference)

- [Set Variable](https://docs.mulesoft.com/mule-runtime/latest/variable-transformer-reference)

## See Also

- [Connectors and Modules](https://docs.mulesoft.com/connectors/)
