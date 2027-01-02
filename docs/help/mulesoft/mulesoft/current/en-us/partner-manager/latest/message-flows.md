---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 0bb73f575b9d08a5e336c4bd92a8161860c9ffc693de574047085f042180d707
title: Configuring and Managing Message Flows
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/partner-manager/latest/message-flows.md
canonical_url: https://docs.mulesoft.com/partner-manager/latest/message-flows
source_site: docs.mulesoft.com
content_type: documentation
content_hash: dad0cc33bc61852d9e1382dbf1af2857273fc511fa79166b61742c75d5ae86b2
description: MuleSoft Documentation Site
products:
  - Partner Manager
release: 2.x
latest: true
---
---
product: Partner Manager
version: 2.x
is-latest-version: true
---

# Configuring and Managing Message Flows

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

A message flow is the path along which a message travels from its source, through a DataWeave
translation map, to its target. You set up message flows to send and receive messages between your
systems and your partners.

Anypoint Partner Manager message flows consist of objects such as endpoints, message types,
identifiers, and mappings. Partner Manager’s message framework orchestrates the processing of your
business transactions from source to target using the configuration objects shown in the following
diagram:

![A flowchart showing a message flow from the source endpoint to the target endpoint](/mulesoft/current/en-us/partner-manager/latest/_images/pm-message-flow.png)

You can create message flows in one of the following contexts:

- Inbound

  An inbound message flow receives messages from your partners, transforms them into your internal
  application message format, and sends the transformed messages to your backend systems.

  For more information, see [Inbound Message Flows](https://docs.mulesoft.com/partner-manager/latest/inbound-message-flows).

- Outbound

  An outbound message flow receives messages from your backend applications, transforms the messages
  to your partner’s message format, and sends the EDI messages to your partner.

  For more information, see [Outbound Message Flows](https://docs.mulesoft.com/partner-manager/latest/outbound-message-flows).

## See Also

- [Creating Inbound Message Flows](https://docs.mulesoft.com/partner-manager/latest/create-inbound-message-flow)

- [Creating Outbound Message Flows](https://docs.mulesoft.com/partner-manager/latest/create-outbound-message-flow)
