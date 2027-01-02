---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: b26ae3fc6907d30757601fb350df5d690af0243ec57bc1b76cb62902ad529eff
title: Message Types
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/partner-manager/latest/document-types.md
canonical_url: https://docs.mulesoft.com/partner-manager/latest/document-types
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 01ed673dc3acae6d2f0d9b9096b02c3228e7ed80bdc3b9e7a1f6f53001aa07a4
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

# Message Types

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Message types define the structure of the transactions that Anypoint Partner Manager receives or
sends. You can define the following kinds of message types:

- Receive from Partners

  Defines the structure of the transactions that partners or third-party connections send to the
  host through inbound message flows

- Target at Host

  Defines the structure of the transactions that the host sends to the backend through inbound
  message flows

- Source at Host

  Defines the structure of the transactions that the backend sends to the host through outbound
  message flows

- Send to Partners

  Defines the structure of the transactions that the host sends to partners or third-party
  connections through outbound message flows

Message types are always managed on the **<host**\> page, regardless of whether they are used for a
single partner or for multiple partners. Additionally, message types are reusable across message
flows for different partners.

## See Also

- [Creating Message Types](https://docs.mulesoft.com/partner-manager/latest/partner-manager-create-message-type)

- [Receive from Partners Message Type](https://docs.mulesoft.com/partner-manager/latest/message-type-receive-from-partners)

- [Target at Host Message Type](https://docs.mulesoft.com/partner-manager/latest/message-type-target-at-host)

- [Source at Host Message Type](https://docs.mulesoft.com/partner-manager/latest/message-type-source-at-host)

- [Send to Partners Message Type](https://docs.mulesoft.com/partner-manager/latest/message-type-send-to-partners)
