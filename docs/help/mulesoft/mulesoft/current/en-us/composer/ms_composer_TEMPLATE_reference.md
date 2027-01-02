---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: df6d818aac17aa27eae0cf88e56cc4cc198ee7661c2a266a520bc2d24bd22a5d
title: <ConnectorName> Connector Reference
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/composer/ms_composer_TEMPLATE_reference.md
canonical_url: https://docs.mulesoft.com/composer/ms_composer_TEMPLATE_reference
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f46cc0da40e69e13215880eb5d51ef10ca8f4645e51966cc765cc77a583c7788
description: MuleSoft Documentation Site
products:
  - Composer
latest: true
---
---
product: Composer
---

# <ConnectorName> Connector Reference

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

<Intro information>

> [!NOTE] This is a test note.

## Connections

To connect to a system, whether it is a source of data or the target where you are sending data, you
must create a connection with that system’s required credentials. You typically connect to different
systems within a flow and can reuse each connection every time you need to connect.

This system requires the following credential information for its connections:

Connection Name

Enter a connection name that will help you remember the details of this connection. You can reuse
connections multiple times in a single flow, and in more than one flow, and the credentials are
hidden after you create the connection. Therefore, it’s helpful to provide a name that easily
identifies this connection from others.

Only you can see the connection. Other users in your Composer app must create their own connections.

Username

The username that you use to log in to <Connector>.

Password

The password that you use to log in to <Connector>.

<Field>

<Details>.

## Triggers

Each flow starts with either a _scheduler_ or a _trigger_. Schedulers are set to a default frequency
of 15 minutes. Triggers, such as "each time a new record is created", are defined by you and provide
multiple options related to the data in your system.

Triggers use a polling process to actively check for new updates from an external system. The
polling frequency is 15 seconds.

This system provides the following trigger options:

<Field>

<Details>.

## Actions

After you connect to a system and define the trigger or configure a scheduler, you define the
actions that the flow performs. For example, you can copy a record between different systems, such
as Workday and Salesforce. The actions you can perform depend on which system you are connected to.

This system provides the following actions:

<Field>

<Details>.

## Objects

<Field>

<Details>.

## See Also

- [Mulesoft Composer: Overview](https://docs.mulesoft.com/composer/ms_composer_overview)

- [MuleSoft Composer: Getting Started](https://docs.mulesoft.com/composer/ms_composer_prerequisites)

- [Composer Connector Reference](https://docs.mulesoft.com/composer/ms_composer_reference)

- [Knowledge Articles](https://help.salesforce.com/s/)
