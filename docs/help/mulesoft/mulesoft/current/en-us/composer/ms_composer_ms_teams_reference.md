---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 3ab7c220464ddff8769581d7f183616676bad781c2c1ee6e6cae9d660c89b7c6
title: Microsoft Teams Connector Reference
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/composer/ms_composer_ms_teams_reference.md
canonical_url: https://docs.mulesoft.com/composer/ms_composer_ms_teams_reference
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 5d11669f05fb33cd6c96b9cdb2839253c9d796265ddcb409a4b49235a70c7225
description: MuleSoft Documentation Site
products:
  - Composer
latest: true
---
---
product: Composer
---

# Microsoft Teams Connector Reference

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Microsoft Teams is a SaaS enterprise communication system used to send messages within an
organization and to customers outside of the direct organization.

To send a Microsoft Teams message using MuleSoft Composer, you must have an active business,
enterprise, or education Microsoft 365 license.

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

You must disable the admin consent workflow because Composer does not support it.

Username

The username that you use to log in to Microsoft 365.

Password

The password that you use to log in to Microsoft 365.

## Actions

After you connect to a system and define the trigger or configure a scheduler, you define the
actions that the flow performs. For example, you can copy a record between different systems, such
as Workday and Salesforce. The actions you can perform depend on which system you are connected to.

This system provides the following actions:

Send message to channel

Sends a message to all users who are members of a specific Microsoft Teams channel. The following
fields are required:

- Team ID

- Channel ID

- Message

## See Also

- [Mulesoft Composer: Overview](https://docs.mulesoft.com/composer/ms_composer_overview)

- [MuleSoft Composer: Getting Started](https://docs.mulesoft.com/composer/ms_composer_prerequisites)

- [Composer Connector Reference](https://docs.mulesoft.com/composer/ms_composer_reference)

- [Knowledge Articles](https://help.salesforce.com/s/)
