---
product: Partner Manager
version: 2.x
is-latest-version: true
---

# Outbound Message Flows

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

An outbound message flow receives application messages from the backend, transforms the messages to
the format your partner supports, and then forwards the messages to your partner.

The following diagram shows the components of an outbound message flow:

![A flowchart showing how outbound messages are configured](_images/pm-outbound-message-flow.png)

<table><colgroup><col> <col> <col> <col></colgroup><thead><tr><th>Callout</th><th>Setting</th><th>Description</th><th>Supported Formats or Protocols</th></tr></thead><tbody><tr><td><p><span><img src="_images/pm-annotation-1.png" alt="A circle with a number 1 inside"></span></p></td><td><p>Receiving endpoint</p></td><td><p>Endpoint where the host receives transmissions from the backend</p></td><td><div><div><ul><li><p>FTP</p></li><li><p>HTTP</p></li><li><p>HTTPS</p></li><li><p>SFTP</p></li></ul></div></div></td></tr><tr><td><p><span><img src="_images/pm-annotation-2.png" alt="A circle with a number 2 inside"></span></p></td><td><p>Source message type</p></td><td><p>Message type of the message received from the backend</p></td><td><div><div><ul><li><p>CSV</p></li><li><p>JSON</p></li><li><p>XML</p></li></ul></div></div></td></tr><tr><td><p><span><img src="_images/pm-annotation-3.png" alt="A circle with a number 3 inside"></span></p></td><td><p>Transform</p></td><td><p>DataWeave map used to transform the JSON or XML formats to EDIFACT or X12. The map must have Java output (<code>output application/java</code>) to transform JSON or XML formats to EDIFACT.</p></td><td><div><div><p>N/A</p></div></div></td></tr><tr><td><p><span><img src="_images/pm-annotation-4.png" alt="A circle with a number 4 inside"></span></p></td><td><p>Target message type</p></td><td><p>Message type to which to transform the input message</p></td><td><div><div><ul><li><p>CSV</p></li><li><p>EDIFACT</p></li><li><p>JSON</p></li><li><p>X12</p></li><li><p>XML</p></li></ul></div></div></td></tr><tr><td><p><span><img src="_images/pm-annotation-5.png" alt="A circle with a number 5 inside"></span></p></td><td><p>Target endpoint</p></td><td><p>Partner endpoint to which to send the transformed message</p></td><td><div><div><ul><li><p>AS2</p></li><li><p>FTP</p></li><li><p>HTTP</p></li><li><p>HTTPS</p></li><li><p>SFTP</p></li></ul></div></div></td></tr></tbody></table>

## See Also

- [Creating Outbound Message Flows](create-outbound-message-flow)

- [Deploying and Testing Message Flows](deploy-message-flows)

- [Modifying Message Flow Settings](manage-message-flows)

- [Outbound Message Routing](outbound-message-routing)
