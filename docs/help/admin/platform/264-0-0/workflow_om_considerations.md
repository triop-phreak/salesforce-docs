---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ae24842f2aeec04f9c7ae8b690f17e37f2ac391db3f6111b0c99ba6c17763d37
title: Considerations for Outbound Messages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/workflow_om_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.workflow_om_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 548d6de263d2417fa8cd5fb440749a8acd9311530fde44cf86def6456a6fd7fc
description: Review the considerations for using outbound message actions before implementing them in your workflows.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Considerations for Outbound Messages

Review the considerations for using outbound message actions before implementing them in your workflows.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience and Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span id="workflow_om_considerations__d4959e124"><a name="workflow_om_considerations__d4959e124"></a><strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</span></td></tr></tbody></table>

When creating outbound messages for workflow rules or approval processes, consider the following:

- A single SOAP message can include up to 100 notifications. Each notification contains an ID that uniquely identifies a record, and a reference to the data in the record. If the information in the record changes after the notification is sent, but before the notification is delivered, only the updated information is delivered. If the record is deleted before the notification is delivered, the notification contains no data.
- To preserve message reliability, messages are queued until they’re sent.
- If the endpoint is unavailable, messages stay in the queue until sent successfully or until they’re 24 hours old. After 24 hours, messages are dropped from the queue.
- The timeout for an outbound message is 60 seconds. The system tries to deliver an outbound message during the timeout duration.
- If a message can’t be delivered, the interval between retries increases exponentially, up to a maximum of 2 hours between retries.
- Messages are retried independent of their order in the queue, which can result in messages being delivered out of order.
- A message can be delayed by other, long-running messages in the queue. The queue can also contain messages that originate from other Salesforce orgs that are hosted on the same Salesforce instance. The system attempts to optimize the execution of messages that historically have fast run times so that they aren’t delayed by slow-running messages. To get the best performance, make sure that the message endpoint runs efficiently. For slow-running messages, consider using asynchronous processes, such as platform events or Apex future methods.
- You can’t build an audit trail by using outbound messages. While each message is delivered at least one time, it can be delivered more than one time. Also, if delivery can’t be done within 24 hours, the message doesn’t get delivered at all. Finally, the source object can change after a notification is sent but before it’s delivered, so the endpoint only receives the latest data, not any intermediate changes.