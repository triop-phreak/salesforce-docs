---
product: Composer for Salesforce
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

- [Mulesoft Composer for Salesforce: Overview](ms_composer_overview)

- [MuleSoft Composer for Salesforce: Getting Started](ms_composer_prerequisites)

- [Composer Connector Reference](ms_composer_reference)

- [Knowledge Articles](https://help.salesforce.com/s/)
