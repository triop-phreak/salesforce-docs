---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1058bd1772878cfed16e09478d08f5d31c1941e06ac6dfceae95fd20ec639644
title: Transactional Reconciliation for Email Sends
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_es_configure_transactional_reconciliation_email.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_es_configure_transactional_reconciliation_email.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b059e4e7ae35a03d0c73a1a65510687ea583e4e5cf4bd3b06c4269251d79e3fc
description: Transactional Reconciliation helps you verify the final delivery status of your transactional emails. Use Transactional Reconciliation to confirm whether time-sensitive messages were delivered or failed within a specific time frame.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Transactional Reconciliation for Email Sends

Transactional Reconciliation helps you verify the final delivery status of your transactional emails. Use Transactional Reconciliation to confirm whether time-sensitive messages were delivered or failed within a specific time frame.

When Marketing Cloud Engagement accepts a message, it records a Queued status. The message remains in a Queued disposition in the [\_ReconcilableDispositionView](https://help.salesforce.com/s/articleView?id=mktg.mc_as_data_view_reconcilable_disposition.htm&type=5&language=en_US) data view until it receives a final status of Sent or Not Sent.

For messages with a Not Sent status, Marketing Cloud Engagement provides a description of the error that prevented the send, giving you accurate reporting without manual comparisons.

To use Transactional Reconciliation, your send uses a sendable data extension that you create from the `Sendable_Reconcilable_Data_Extension` template.

The template uniquely identifies and monitors each message, and records its final delivery status in the [\_ReconcilableDispositionView](https://help.salesforce.com/s/articleView?id=mktg.mc_as_data_view_reconcilable_disposition.htm&type=5&language=en_US) data view.

Transactional Reconciliation uses these reconciliation fields that are automatically created in the data extension:

- **Message Key**: A unique identifier for each message. Although this field appears required in the UI, the system generates a key at send time if you leave it blank. Use this field to link messages to external systems. Keys submitted here are also returned in the [Event Notification Service (ENS)](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_ens.htm&type=5&language=en_US) payload.
- **Expiration Window**: The time frame (1–72 hours) during which the system monitors the message for a final delivery signal. If the system receives no signal before the window ends, it marks the message as Not Sent with an error code indicating it has expired. This window ensures a guaranteed disposition for every message.

For more information, see [Create a Sendable Data Extension for Transactional Reconciliation.](https://help.salesforce.com/s/articleView?id=mktg.mc_es_create_sendable_data_extension_transactional_reconciliation.htm&type=5&language=en_US)

Transactional Reconciliation is supported in these send methods:

- [User-Initiated Sends in Email Studio](https://help.salesforce.com/s/articleView?id=mc_es_transactional_reconciliation_user_initiated_sends.htm&type=5&language=en_US)
- [Automation Studio Email Activities](https://help.salesforce.com/s/articleView?id=mktg.mc_as_transactional_reconciliation_auto_studio.htm&type=5&language=en_US)
- [Journey Builder Email Activity](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_transactional_reconciliation_jb.htm&type=5&language=en_US)
- [REST API Transactional Messaging Sends](https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_transactional_messaging_email?meta=Create%2Bemail%2Bsend%2Bdefinition)

- **[Create a Sendable Data Extension for Transactional Reconciliation](https://help.salesforce.com/s/articleView?id=mktg.mc_es_create_sendable_data_extension_transactional_reconciliation.htm&release=264.0.0&type=5)**  
    Create a sendable data extension that uses the Sendable\_Reconcilable\_Data\_Extension template to use Transactional Reconciliation.