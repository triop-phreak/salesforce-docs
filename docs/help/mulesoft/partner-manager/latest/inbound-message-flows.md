---
product: Partner Manager
version: 2.x
is-latest-version: true
---

# Inbound Message Flows

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

An inbound message flow does the following:

1.  Receives application messages from your partner, either directly or through a third-party
    connection

2.  Transforms the messages to the format used by your back-end applications

3.  Forwards the messages to those applications

The following diagram shows the components of an inbound message flow:

![A flowchart showing an inbound message flow](_images/pm-inbound-message-flow.png)

<table><colgroup><col> <col> <col> <col></colgroup><thead><tr><th>Callout</th><th>Setting</th><th>Description</th><th>Supported Formats or Protocols</th></tr></thead><tbody><tr><td><p><span><img src="_images/pm-annotation-1.png" alt="A circle with a number 1 inside"></span></p></td><td><p>Receiving endpoint</p></td><td><p>Endpoint at which a host receives transmissions from a partner</p></td><td><div><div><ul><li><p>AS2</p></li><li><p>FTP</p></li><li><p>HTTP</p></li><li><p>HTTPS</p></li><li><p>SFTP</p></li></ul></div></div></td></tr><tr><td><p><span><img src="_images/pm-annotation-2.png" alt="A circle with a number 2 inside"></span></p></td><td><p>Source message type</p></td><td><p>Message type of the received message payload</p></td><td><div><div><ul><li><p>CSV</p></li><li><p>EDIFACT</p></li><li><p>JSON</p></li><li><p>X12</p></li><li><p>XML</p></li></ul></div></div></td></tr><tr><td><p><span><img src="_images/pm-annotation-3.png" alt="A circle with a number 3 inside"></span></p></td><td><p>Map</p></td><td><p>DataWeave map used to transform the source message type to the target message type</p></td><td><div><div><p>N/A</p></div></div></td></tr><tr><td><p><span><img src="_images/pm-annotation-4.png" alt="A circle with a number 4 inside"></span></p></td><td><p>Target message type</p></td><td><p>Format into which the DataWeave map transforms received messages</p></td><td><div><div><ul><li><p>JSON</p></li><li><p>XML</p></li></ul></div></div></td></tr><tr><td><p><span><img src="_images/pm-annotation-5.png" alt="A circle with a number 5 inside"></span></p></td><td><p>Target endpoint</p></td><td><p>Endpoint to which the transformed message is sent (typically, a process API)</p></td><td><div><div><ul><li><p>FTP</p></li><li><p>HTTP</p></li><li><p>HTTPS</p></li><li><p>SFTP</p></li></ul></div></div></td></tr></tbody></table>

## See Also

- [Creating Inbound Message Flows](create-inbound-message-flow)

- [Deploying and Testing Message Flows](deploy-message-flows)

- [Modifying Message Flow Settings](manage-message-flows)

- [Inbound Message Routing](inbound-message-routing)
