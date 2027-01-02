---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 2c4aad8aef1852916ff4ba7b3c3a5ba19b0dfd3a5578128f2048af82c7c6a1da
title: Message Flow Components
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/partner-manager/latest/partner-manager-configuration-objects.md
canonical_url: https://docs.mulesoft.com/partner-manager/latest/partner-manager-configuration-objects
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 4c711365a632414d49b541b7c836f65bf2754cdb127ba99e7689db8a8c706977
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

# Message Flow Components

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

A message flow in Partner manager comprises configuration objects that execute end-to-end B2B
message processing:

- [Partner identifiers](https://docs.mulesoft.com/partner-manager/latest/partner-manager-identifiers)  
  Send and receive identifiers, such as X12 ISA and GS identifiers and AS2 identifiers

- [Receive and Send endpoints](https://docs.mulesoft.com/partner-manager/latest/endpoints)  
  Receive source messages or send transformed messages using a standard transport protocol

- [Source and target message types](https://docs.mulesoft.com/partner-manager/latest/partner-manager-create-message-type)  
  Settings that define the structures of received messages and of the transformed messages sent to
  the backend.

- [Maps](https://docs.mulesoft.com/partner-manager/latest/partner-manager-maps)  
  DataWeave translation maps that convert inbound EDI transactions to the back-end application
  format or transactions outbound from the backend to EDI format
