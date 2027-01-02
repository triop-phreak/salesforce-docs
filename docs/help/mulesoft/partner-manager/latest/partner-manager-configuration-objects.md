---
product: Partner Manager
version: 2.x
is-latest-version: true
---

# Message Flow Components

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

A message flow in Partner manager comprises configuration objects that execute end-to-end B2B
message processing:

- [Partner identifiers](partner-manager-identifiers)  
  Send and receive identifiers, such as X12 ISA and GS identifiers and AS2 identifiers

- [Receive and Send endpoints](endpoints)  
  Receive source messages or send transformed messages using a standard transport protocol

- [Source and target message types](partner-manager-create-message-type)  
  Settings that define the structures of received messages and of the transformed messages sent to
  the backend.

- [Maps](partner-manager-maps)  
  DataWeave translation maps that convert inbound EDI transactions to the back-end application
  format or transactions outbound from the backend to EDI format
