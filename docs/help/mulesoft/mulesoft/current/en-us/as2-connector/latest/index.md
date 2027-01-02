---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: dacb89e949f3e350ea9b8270c6355b21b0fd1391b45f56dbcd35fd50cb971f8a
title: AS2 Connector 8.0
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/as2-connector/latest/index.md
canonical_url: https://docs.mulesoft.com/as2-connector/latest/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 0b2e9af190e88c4ef17b4cfcbf3bf865f2df91dd29b718ac6ff2942025baf63f
description: MuleSoft Documentation Site
products:
  - AS2 Connector
release: "8.0"
latest: true
---
---
product: AS2 Connector
version: 8.0
is-latest-version: true
---

# AS2 Connector 8.0

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Mule runtime engine (Mule) supports the AS2 protocol through Anypoint Connector for AS2 (AS2
Connector).

AS2 Connector transmits and receives AS2 messages with EDI-X12, EDIFACT, XML, or binary payloads.
Use it to:

- Send messages, signed or unsigned, over HTTP or HTTPS by using the AS2 protocol

- Receive messages over HTTP or HTTPS by using the AS2 protocol

- Receive asynchronous MDNs for sent messages

For compatibility information and fixed issues, see the AS2 Connector Release Notes.

For a major or minor release, see [Upgrading and Migrating](https://docs.mulesoft.com/as2-connector/latest/as2-connector-upgrade-migrate).

## Before You Begin

To use this connector, you must be familiar with:

- The AS2 target resource

- Anypoint Connectors

- Mule runtime engine (Mule)

- Elements and global elements in a Mule flow

- How to create a Mule app using Anypoint Studio (Studio)

Before creating an app, you must have access to:

- Credentials to access the AS2 target resource

- Anypoint Platform

- Anypoint Studio version 7.6 or later

## Common Use Cases for the Connector

These are common use cases for AS2 Connector:

- Send with sync MDN

Sends a message over HTTP or HTTPS by using the AS2 protocol and requests a synchronous MDN
(receipt) from the partner.

- Send with async MDN

Sends a message over HTTP or HTTPS by using the AS2 protocol and requests an asynchronous MDN
(receipt) from the partner.

- Listener

Source that receives messages over HTTP or HTTPS by using the AS2 protocol.

- MDN Listener

Source that receives asynchronous MDN receipts over HTTP or HTTPS by using the AS2 protocol.

- Non repudiation Listener

Source that receives a signed copy of a receipt or a message for persistent non-repudiation storage.

## Non-Repudiation Storage of AS2 Messages and MDNs

If needed, configure non-repudiation storage for your AS2 operations to support regulatory or
compliance requirements.

Only signed messages and MDNs are eligible for non-repudiation.

These AS2 Connector sources and operations support the non-repudiation feature:

- AS2 Send Sync operation

- AS2 Send Async operation

- AS2 Listener source

- AS2 MDN Listener source

### Before You Begin for Non-Repudiation Storage

To enable non-repudiation of a message in AS2 Connector, you must implement and configure a separate
Mule flow that acts as a non-repudiation flow:

- The non-repudiation flow must have access to the signed MIME message and the
  non-repudiation-specific attributes that AS2 Connector passes to it.

- This non-repudiation-specific Mule flow receives, stores, and acts upon the messages and
  attributes it receives.

- Configure the name of this non-repudiation flow on an appropriate listener or operation that has
  non-repudiation storage enabled.

## Next Step

After you complete the prerequisites, create an app and configure the connector by using
[Anypoint Studio](https://docs.mulesoft.com/as2-connector/latest/as2-connector-studio).

## See Also

- [Introduction to Anypoint Connectors](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)

- [Use Exchange to Discover Connectors, Templates, and Examples](https://docs.mulesoft.com/connectors/introduction/intro-use-exchange)

- [Salesforce Help](https://help.salesforce.com)
