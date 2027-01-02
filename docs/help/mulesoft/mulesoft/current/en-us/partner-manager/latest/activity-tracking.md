---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 49b66a5833c2b3be8ab9c56cc5731caca33fd89f2dfae27e514b917d4d5b5916
title: Tracking Transmissions
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/partner-manager/latest/activity-tracking.md
canonical_url: https://docs.mulesoft.com/partner-manager/latest/activity-tracking
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c73b366760baad0c190f45b93544c8f928ed65bd146b93ce3ab330cc8cfbb71d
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

# Tracking Transmissions

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

In Anypoint Partner Manager, one transmission can consist of one or more messages. Use the
transmission view to monitor transmissions exchanged between partners and to view the transmission
contents. At a high level, a transmission record contains the following information:

- Data payloads received from partners or sent to partners via a configured protocol such as AS2,
  HTTP, SFTP or FTP

- Message disposition notifications (MDNs), if the payload is exchanged with partners via AS2
  protocol functional acknowledgments

To track individual messages, see [Tracking Individual Messages](https://docs.mulesoft.com/partner-manager/latest/activity-message-tracking).

## Locate a Transmission

Select a transmission to view its details and view and download the message contents:

1.  In the sidebar, select **Activity**.

2.  Select **Transmissions**.

3.  Search for the transmission.

4.  Optionally, filter the search results based on the following criteria:

    - Partner name

    - Message direction

    - Date range within which the message was sent

      You can retrieve up to one week’s worth of messages.

    - Message processing status, such as `Received`

    - Acknowledgment status, such as `Overdue`

    - Partner message type, such as `X12 - 850`

    - Host message type, such as `JSON host-purchase-order`

    - Transmission ID

    - Whether transmissions are replays

      Partner Manager returns a list of transmissions that meet your search criteria along with
      related information, such as the date the transmission was received, number of messages in the
      transmission, message type, control number, and acknowledgment status.

5.  Do either of the following:

    - Click a transmission to review additional information about the transmission and to view its
      message flow.

    - Click **messages** to see information about the messages in the transaction, as described in
      [Activity Message Tracking](https://docs.mulesoft.com/partner-manager/latest/activity-message-tracking).

## View Details for an Inbound Transmission

The additional details for an inbound transmission include the following information:

- Transmission status (a green checkmark for success or a red exclamation point for failure)

- Transmission ID

- Control number associated with the transmitted file, if available

- Information about the message source, including the date and time that the message was received,
  control number, name and protocol of the receiving (Receive from Partners) endpoint, and message
  type, such as `mythical-po-ack`

- Number of received messages for each message type in the transmitted file

- Custom message attributes, if any.

If the transmission is a replay, the details also include a link to the original (replayed)
transmission.

If this transmission was replayed, the details also include the date and time of the most recent
replay.

Take any of the following actions to view and download additional information about the inbound
transmission:

<table><colgroup><col> <col></colgroup><thead><tr><th>Action</th><th>Steps</th></tr></thead><tbody><tr><td><p>View the original transmission if the message is a replay.</p></td><td><p>Click the link in the <strong>Original Transmission Id</strong> field.</p></td></tr><tr><td><p>View the messages in the transmission.</p></td><td><p>Click <strong>messages</strong>.</p></td></tr><tr><td><p>View and download the transmission payload received from the partner.</p></td><td><div><div><ol><li><p>In the <strong>Received transmission</strong> field, click <strong>View Payload</strong>.</p></li><li><p>Specify a wrap character, if needed, and click <strong>Apply</strong>.</p></li><li><p>Click <strong>Download</strong>.</p></li></ol></div></div></td></tr><tr><td><p>View and download the MDN message sent to the partner in response to an inbound AS2 transmission, if an MDN message exists.</p></td><td><div><div><ol><li><p>In the <strong>Sent MDN</strong> field, click <strong>View MDN</strong>.</p></li><li><p>Specify a wrap character, if needed, and click <strong>Apply</strong>.</p></li><li><p>Click <strong>Download</strong>.</p></li></ol></div></div></td></tr><tr><td><p>View and download the EDIFACT CONTRL or X12 997 acknowledgment message sent to the partner, if one exists.</p></td><td><div><div><ol><li><p>In the <strong>Processed message through message flows</strong> field, click <strong>View CONTRL</strong> or <strong>View 997</strong> for each message type.</p></li><li><p>Specify a wrap character, if needed, and click <strong>Apply</strong>.</p></li><li><p>Click <strong>Download</strong>.</p></li></ol></div></div></td></tr><tr><td><p>View the message flow diagram for the transmission.</p></td><td><p>Click the link in the <strong>Processed message through message flows</strong> field to view the message flow diagram.<br><br>From the message flow diagram, you can expand the message flow sections to view additional information, including information about the receiving (Receive from Partners) endpoint, source message, DataWeave translation map, and target message type and endpoint.</p></td></tr></tbody></table>

## View Details for an Outbound Transmission

The details for an outbound transmission include the following information:

- Transmission status (a green checkmark for success or a red exclamation point for failure)

- Message ID

- Transmission ID

- Date and time when the file was sent

- Control number associated with the transmitted file, if one exists

- Message type, such as `mythical-po-ack-json: ORD-9892330`

- Name of the sending (Send to Partners) endpoint

- Name of the transmitted file

- Number of messages in the transmission

- HTTP response code returned by the destination endpoint, for HTTP(S) transmissions

- HTTP response body returned by the endpoint, if the endpoint has **Store response payloads**
  selected or if a [failure condition expression](https://docs.mulesoft.com/partner-manager/latest/endpoint-https-send#failure-condition-expression)
  evaluated to `true`

If this transmission is a replay, the details also include the transmission ID of the original
(replayed) transmission.

If this transmission was replayed, the details also include the date and time of the most recent
replay.

Take any of the following actions to view and download additional information about the outbound
transmission:

<table><colgroup><col> <col></colgroup><thead><tr><th>Action</th><th>Steps</th></tr></thead><tbody><tr><td><p>View the original transmission if the message is a replay.</p></td><td><p>Click the link in the <strong>Original Transmission Id field</strong>.</p></td></tr><tr><td><p>View information about the sending (Send to Partner) endpoint.</p></td><td><p>In the <strong>Summary</strong> section, click the link in the <strong>Endpoint</strong> field.</p></td></tr><tr><td><p>View and download the transmission payload.</p></td><td><div><div><ol><li><p>In the <strong>Summary</strong> section, click the link in the <strong>File</strong> field.</p></li><li><p>Specify a wrap character, if needed.</p></li><li><p>Click <strong>Download</strong>.</p></li></ol></div></div></td></tr><tr><td><p>View and download the payload received from the backend.</p></td><td><div><div><ol><li><p>In the message flow diagram, expand the <strong>Source</strong> section.</p></li><li><p>Click <strong>View Payload</strong>.</p></li><li><p>Specify a wrap character, if needed.</p></li><li><p>Click <strong>Download</strong>.</p></li></ol></div></div></td></tr><tr><td><p>View information about the source (Source at Host) endpoint</p></td><td><div><div><ol><li><p>In the message flow diagram, expand the <strong>Source</strong> section.</p></li><li><p>Click the link in the <strong>Received payload</strong> section.</p></li></ol></div></div></td></tr><tr><td><p>View and download the DataWeave map that transformed the transmission.</p></td><td><div><div><ol><li><p>In the message flow diagram, expand the <strong>Map</strong> section.</p></li><li><p>Click the link in this section.</p></li><li><p>Specify a wrap character, if needed.</p></li><li><p>Click <strong>Download</strong>.</p></li></ol></div></div></td></tr><tr><td><p>View information about the message type, including its name, type, identifiers, and control numbers</p></td><td><div><div><p>In the message flow diagram, expand the <strong>Message Type</strong> section.</p></div></div></td></tr><tr><td><p>View and download the payload sent to the partner.</p></td><td><div><div><ol><li><p>In the message flow diagram, expand the <strong>Sent to</strong> section.</p></li><li><p>In the <strong>Sent transmission</strong> field, click <strong>View payload</strong>.</p></li><li><p>Specify a wrap character, if needed.</p></li><li><p>Click <strong>Download</strong>.</p></li></ol></div></div></td></tr><tr><td><p>View and download the HTTP response payload returned by the partner or target endpoint.</p></td><td><div><div><ol><li><p>In the message flow diagram, expand the <strong>Sent to</strong> section.</p></li><li><p>In the <strong>Received response</strong> field, click <strong>View response body</strong>.</p></li><li><p>Specify a wrap character, if needed.</p></li><li><p>Click <strong>Download</strong>.</p></li></ol></div></div></td></tr><tr><td><p>View the failure reason when an HTTP transmission fails because of a failure condition.</p></td><td><div><div><ol><li><p>In the message flow diagram, expand the <strong>Sent to</strong> section.</p></li><li><p>In the error details, review the <strong>Failure reason</strong> extracted from the response headers or body, and the failure condition expression configured on the endpoint.</p></li></ol></div></div></td></tr><tr><td><p>View and download the MDN received from the partner in response to outbound AS2 transmissions.</p></td><td><div><div><ol><li><p>In the message flow diagram, expand the <strong>Sent to</strong> section.</p></li><li><p>In the <strong>Received MDN</strong> field, click <strong>View payload</strong>.</p></li><li><p>Specify a wrap character, if needed.</p></li><li><p>Click <strong>Download</strong>.</p></li></ol></div></div></td></tr><tr><td><p>View the EDIFACT CONTRL or X12 997 acknowledgment message received from the partner, if one exists.</p></td><td><div><div><ol><li><p>In the message flow diagram, expand the <strong>Sent to</strong> section.</p></li><li><p>In the <strong>Sent transmission</strong> field, click <strong>View payload</strong>.</p></li><li><p>Specify a wrap character, if needed.</p></li><li><p>Click <strong>Download</strong>.</p></li></ol></div></div></td></tr><tr><td><p>View the original transmission if the current transmission is a replay.</p></td><td><div><div><ol><li><p>In the message flow diagram, expand the <strong>Last replayed</strong> section.</p></li><li><p>Click the link in this section.</p></li></ol></div></div></td></tr></tbody></table>

## See Also

- [Replaying Transmissions](https://docs.mulesoft.com/partner-manager/latest/replay-transmissions)

- [Inbound Message Flows](https://docs.mulesoft.com/partner-manager/latest/inbound-message-flows)

- [Outbound Message Flows](https://docs.mulesoft.com/partner-manager/latest/outbound-message-flows)

- [EDI Acknowledgment Reconciliation](https://docs.mulesoft.com/partner-manager/latest/edi-ack-reconciliation)

- [Troubleshooting Anypoint Partner Manager](https://docs.mulesoft.com/partner-manager/latest/troubleshooting)
