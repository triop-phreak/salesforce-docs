---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 8c01252afe73c522ceac72e1910e394298cbec4fdd72b527b009cf3f44d1481f
title: Tracking Individual Messages
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/partner-manager/latest/activity-message-tracking.md
canonical_url: https://docs.mulesoft.com/partner-manager/latest/activity-message-tracking
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 369b66b7e1b63a0fb2ee5aa4f6604e4631d616e62a3e5e8eec44097bceecad65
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

# Tracking Individual Messages

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

The message view in Anypoint Partner Manager provides visibility into individual transactions within
a transmission. Use the message view to monitor the messages exchanged between partner and
suppliers, view the message payload, and see how individual messages are processed and routed.

The message view has one record for each transaction. For example, if an incoming transmission
contains 30 transactions, the message view has 30 corresponding records.

A message record contains the following information:

- Business key and other custom attributes that are included in the message type definition

- Pre-translated and post-translated payloads

Partner Manager does not create message view records when:

- An inbound transaction fails during validation, resulting in a complete rejection of the
  transaction.

- An inbound transaction fails due to AS2 security issues.

- An outbound transaction fails when translating the source payload to a different format.

- An outbound transaction fails when writing X12 or EDIFACT data.

To track transmissions instead of individual messages, see
[Tracking Transmissions](https://docs.mulesoft.com/partner-manager/latest/activity-tracking).

## Locate a Message

Select a message to view its details and view and download its contents:

1.  In the sidebar, select **Activity**.

2.  Leave the default, **Messages**.

3.  Search for the message.

4.  Optionally, filter the search results based on the following criteria:

    - Partner name

    - Message direction

    - Date range within which the message was sent

      You can retrieve up to one week’s worth of messages.

    - Message processing status, such as `Received`

    - Acknowledgement status, such as `Overdue`

    - Partner message type, such as `X12 - 850`

    - Host message type, such as `JSON host-purchase-order`

    - Message attribute, if the message type associated with the message has custom attributes

    - Message value

    - Transmission or message ID

    Partner Manager returns a list of messages that meet your search criteria along with related
    information such as the date the message was received, message status, message type, partner,
    document ID, business key, and acknowledgment status.

5.  Click on a message to review additional information about the message and to view its message
    flow.

## View Additional Details for an Inbound Message

The additional details for an inbound message include the following information:

- Message ID

- Transmission ID

- Message flow name

- Functional acknowledgment name, if one exists

- Information about the message source, including the date and time when the message was received
  from the source, partner message type, endpoint name, filename, and target protocol

- Identifiers and control number associated with the message

- Information about the message target, including the date and time when the message was delivered,
  host message type, target endpoint, protocol, and target filename

- HTTP response code, when the target protocol is HTTP(S)

- Response content type

- Response payload link, if the target endpoint has **Store response payloads** selected or if a
  [failure condition expression](https://docs.mulesoft.com/partner-manager/latest/endpoint-https-send#failure-condition-expression) evaluated to
  `true`

Take any of the following actions to view and download additional information about the inbound
message:

<table><colgroup><col> <col></colgroup><thead><tr><th>Action</th><th>Steps</th></tr></thead><tbody><tr><td><p>View the transmission that contains the message.</p></td><td><p>Click the link in the <strong>Transmission Id</strong> field.</p></td></tr><tr><td><p>View information about the source (Receive from Partner) endpoint.</p></td><td><div><div><p>In the <strong>Source</strong> section, click the link in the <strong>Source endpoint</strong> field.</p></div></div></td></tr><tr><td><p>View information about the target (Target at Host) endpoint.</p></td><td><div><div><p>In the <strong>Target</strong> section, click the link in the <strong>Target endpoint</strong> field.</p></div></div></td></tr><tr><td><p>View and download the payload received from the partner.</p></td><td><div><div><ol><li><p>In the <strong>Source</strong> section, click the link in the <strong>Source file</strong> field.</p></li><li><p>Specify a wrap character, if needed.</p></li><li><p>Click <strong>Download</strong>.</p></li></ol></div></div></td></tr><tr><td><p>View and download the payload sent to the backend.</p></td><td><div><div><ol><li><p>In the <strong>Target</strong> section, click the link in the <strong>Target file</strong> field.</p></li><li><p>Specify a wrap character, if needed.</p></li><li><p>Click <strong>Download</strong>.</p></li></ol></div></div></td></tr><tr><td><p>View and download the HTTP response payload received from the Target at Host endpoint.</p></td><td><div><div><ol><li><p>In the <strong>Target</strong> section, click the link in the <strong>Response payload</strong> field.</p></li><li><p>Specify a wrap character, if needed.</p></li><li><p>Click <strong>Download</strong>.</p></li></ol></div></div></td></tr><tr><td><p>View and download the MDN message sent to the partner in response to inbound AS2 transmissions.</p></td><td><div><div><ol><li><p>Click the link in the <strong>Transmission details</strong> field to access the <strong>Transmission Flow</strong> section.</p></li><li><p>In the <strong>Sent MDN</strong> field, click <strong>View MDN</strong>.</p></li><li><p>Specify a wrap character, if needed.</p></li><li><p>Click <strong>Download</strong>.</p></li></ol></div></div></td></tr><tr><td><p>View and download the EDIFACT CONTRL message or X12 997 acknowledgment message sent to the partner, if one exists.</p></td><td><div><div><ol><li><p>Click the link in the <strong>Transmission details</strong> field to access the <strong>Transmission Flow</strong> section.</p></li><li><p>In the <strong>Processed message through message flows</strong> section, click <strong>View Control</strong> or <strong>View 997</strong>.</p></li><li><p>Specify a wrap character, if needed.</p></li><li><p>Click <strong>Download</strong>.</p></li></ol></div></div></td></tr><tr><td><p>View the message flow diagram for the transmitted message.</p></td><td><p>Click the link in the <strong>Processed message through message flows</strong> field.<br><br>Expand the message flow diagram sections to view additional information, including information about the receiving (Receive from Partners) endpoint, source message, DataWeave map, target message type, and target (Target at Host) endpoint.</p></td></tr></tbody></table>

## View Details for an Outbound Message

The details for an outbound message include the following information:

- Date and time when the file was received from the backend

- Functional acknowledgment, if one exists

- Name of the transmitted file

- Information about the message source, including the source message type, source endpoint name, and
  source protocol

- Identifiers and control numbers associated with the message

- Information about the message target, including the partner message type, date, and time when the
  message was sent to the partner, target filename, and target endpoint name

- HTTP response code, when the target protocol is HTTP(S)

- Response content type

- Response payload link

- **Message Errors** table, which shows the custom failure reason when a failure condition
  expression matches

Take any of the following actions to view and download additional information about the outbound
message:

<table><colgroup><col> <col></colgroup><thead><tr><th>Action</th><th>Steps</th></tr></thead><tbody><tr><td><p>View and download the payload transmitted to the partner.</p></td><td><div><div><ol><li><p>In the <strong>Summary</strong> section, click the link in the <strong>Transmission details</strong> field.</p></li><li><p>Click the link in the <strong>File</strong> field.</p></li><li><p>Specify a wrap character, if needed.</p></li><li><p>Click <strong>Download</strong>.</p></li></ol></div></div></td></tr><tr><td><p>View information about the source (Source at Host) endpoint.</p></td><td><p>In the <strong>Source</strong> section, click the link in the <strong>Source endpoint</strong> field.</p></td></tr><tr><td><p>View and download the payload received from the backend.</p></td><td><div><div><ol><li><p>In the <strong>Source</strong> section, click the link in the <strong>Source file</strong> field.</p></li><li><p>Specify a wrap character, if needed.</p></li><li><p>Click <strong>Download</strong>.</p></li></ol></div></div></td></tr><tr><td><p>View information about the target (Send to Partners) endpoint.</p></td><td><p>In the <strong>Target</strong> section, click the link in the <strong>Target endpoint</strong> field.</p></td></tr><tr><td><p>View and download the payload sent to the partner.</p></td><td><div><div><ol><li><p>In the <strong>Target</strong> section, click the link in the <strong>Target file</strong> field.</p></li><li><p>Specify a wrap character, if needed.</p></li><li><p>Click <strong>Download</strong>.</p></li></ol></div></div></td></tr><tr><td><p>View and download the HTTP response payload received from the partner.</p></td><td><div><div><ol><li><p>In the <strong>Target</strong> section, click the link in the <strong>Response payload</strong> field.</p></li><li><p>Specify a wrap character, if needed.</p></li><li><p>Click <strong>Download</strong>.</p></li></ol></div></div></td></tr><tr><td><p>View custom failure reasons when an outbound HTTP message fails.</p></td><td><p>In the <strong>Message Errors</strong> section, view the failure reason that the <a href="https://docs.mulesoft.com/partner-manager/latest/endpoint-https-send#failure-condition-expression">failure condition expression</a> extracted from the response headers or body.</p></td></tr><tr><td><p>View and download the MDN received from the partner in response to outbound AS2 transmissions.</p></td><td><div><div><ol><li><p>In the <strong>Summary</strong> section, click the link in the <strong>Transmission details</strong> field to access the message flow diagram.</p></li><li><p>In the message flow diagram, expand the <strong>Sent to</strong> section.</p></li><li><p>In the <strong>Received MDN</strong> field, click <strong>View payload</strong>.</p></li><li><p>Specify a wrap character, if needed.</p></li><li><p>Click <strong>Download</strong>.</p></li></ol></div></div></td></tr><tr><td><p>View the EDIFACT CONTRL or X12 997 acknowledgment message received from the partner, if one exists.</p></td><td><div><div><ol><li><p>In the <strong>Summary</strong> section, click the link in the <strong>Transmission details</strong> field to access the message flow diagram.</p></li><li><p>In the message flow diagram, expand the <strong>Sent to</strong> section.</p></li><li><p>In the <strong>Sent transmission</strong> field, click <strong>View payload</strong>.</p></li><li><p>Specify a wrap character, if needed.</p></li><li><p>Click <strong>Download</strong>.</p></li></ol></div></div></td></tr><tr><td><p>View and download the DataWeave map that transformed the transmission.</p></td><td><div><div><ol><li><p>In the <strong>Summary</strong> section, click the link in the <strong>Transmission details</strong> field to access the message flow diagram.</p></li><li><p>Click the <strong>Map</strong> section to expand it.</p></li><li><p>Click the link in this section.</p></li><li><p>Click <strong>Download</strong>.</p></li></ol></div></div></td></tr></tbody></table>

## View Message Summaries

Use AI to generate a summary of the message payload. Make sure you’ve enabled Einstein in
[CloudHub 1.0](https://docs.mulesoft.com/partner-manager/latest/cloudhub-deployment-settings), [CloudHub 2.0](https://docs.mulesoft.com/partner-manager/latest/cloudhub2-deployment-settings), or
[Runtime Fabric](https://docs.mulesoft.com/partner-manager/latest/rtf-deployment-settings) deployment settings.

To generate a summary, open the source or target payload on the message details page and click
**Summarize**. If this is the first time you’re viewing a summary, accept the conditions to allow
the use of Einstein.

The summary shows key details, such as the message type, sender, and receiver, as well as the
contents of the message like the order number, customer name, and order details.

## See Also

- [Inbound Message Flows](https://docs.mulesoft.com/partner-manager/latest/inbound-message-flows)

- [Outbound Message Flows](https://docs.mulesoft.com/partner-manager/latest/outbound-message-flows)

- [EDI Acknowledgment Reconciliation](https://docs.mulesoft.com/partner-manager/latest/edi-ack-reconciliation)

- [Troubleshooting Anypoint Partner Manager](https://docs.mulesoft.com/partner-manager/latest/troubleshooting)
