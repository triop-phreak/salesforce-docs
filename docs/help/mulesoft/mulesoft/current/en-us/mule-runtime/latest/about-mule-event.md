---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 0718a170bc65e3c9075de4cd5ae6e70f3c910f6f480805a2c77285e17697e115
title: Mule Event Structure
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/mule-runtime/latest/about-mule-event.md
canonical_url: https://docs.mulesoft.com/mule-runtime/latest/about-mule-event
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 21a30ee06488ab7f421e0c0af3e543db1b2c48f985db9851c54355427b2d40b7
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

# Mule Event Structure

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

A Mule event contains the core information processed by the runtime, including the message payload,
attributes, and variables. It travels through components inside your Mule app following the
configured application logic. Understanding Mule events helps you design flows that process and
transform data effectively.

The Mule event is immutable, so every change to an instance of a Mule event results in the creation
of a new instance.

A Mule event is composed of two objects:

- A Mule Message contains a message payload and its associated attributes.

- Variables are Mule event metadata that you use in your flow.

![A Mule event including message, attributes, payload, and variables](/mulesoft/current/en-us/mule-runtime/latest/_images/mule-concepts-d46f9.png)

A Mule event source triggers the generation of a Mule event and dispatches that event to the flow.
Event sources include triggers such as the Scheduler and listeners such as the HTTP Listener and On
New or Updated File components.

![A Mule event source sequence](/mulesoft/current/en-us/mule-runtime/latest/_images/about-mule-event-2724e.png)

This sequence shows how a Mule event flows through your application:

1.  A trigger reaches the event source.

2.  The event source produces a Mule event.

3.  The Mule event travels sequentially through the components of a flow.

4.  Each component interacts in a pre-defined manner with the Mule event.

In some cases when an issue occurs in an event source, the component doesn’t produce a Mule event.
For example, invalid or incorrect paths in an HTTP listener configuration prevent the creation of a
Mule event. Connectors log such issues in ERROR, WARN, or INFO messages.

## See Also

- [Mule Message Structure](https://docs.mulesoft.com/mule-runtime/latest/about-mule-message)

- [Predefined Variables](https://docs.mulesoft.com/dataweave/latest/dataweave-variables-context)

- [Variables in Mule Events](https://docs.mulesoft.com/mule-runtime/latest/about-mule-variables)

- [Logging and Debugging](https://docs.mulesoft.com/mule-runtime/latest/logging-and-debugging)

- [Mule Errors](https://docs.mulesoft.com/mule-runtime/latest/mule-error-concept)
