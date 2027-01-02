---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: c1e2381fdbd878fb8caed78c841b96532ca7994ab8d3964ffde4eeaf1a610067
title: Mule Event Structure
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/mule-runtime/4.12/about-mule-event.md
canonical_url: https://docs.mulesoft.com/mule-runtime/4.12/about-mule-event
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 4aa8a46b9f3bf307963d87df6f013e3f70bbb494824a6f659e09b5ed09d5eb5c
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.12"
latest: false
---
---
product: Mule Runtime
version: 4.12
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

![A Mule event including message, attributes, payload, and variables](/mulesoft/current/en-us/mule-runtime/4.12/_images/mule-concepts-d46f9.png)

A Mule event source triggers the generation of a Mule event and dispatches that event to the flow.
Event sources include triggers such as the Scheduler and listeners such as the HTTP Listener and On
New or Updated File components.

![A Mule event source sequence](/mulesoft/current/en-us/mule-runtime/4.12/_images/about-mule-event-2724e.png)

This sequence shows how a Mule event flows through your application:

1.  A trigger reaches the event source.

2.  The event source produces a Mule event.

3.  The Mule event travels sequentially through the components of a flow.

4.  Each component interacts in a pre-defined manner with the Mule event.

In some cases when an issue occurs in an event source, the component doesn’t produce a Mule event.
For example, invalid or incorrect paths in an HTTP listener configuration prevent the creation of a
Mule event. Connectors log such issues in ERROR, WARN, or INFO messages.

## See Also

- [Mule Message Structure](https://docs.mulesoft.com/mule-runtime/4.12/about-mule-message)

- [Predefined Variables](https://docs.mulesoft.com/dataweave/latest/dataweave-variables-context)

- [Variables in Mule Events](https://docs.mulesoft.com/mule-runtime/4.12/about-mule-variables)

- [Logging and Debugging](https://docs.mulesoft.com/mule-runtime/4.12/logging-and-debugging)

- [Mule Errors](https://docs.mulesoft.com/mule-runtime/4.12/mule-error-concept)
