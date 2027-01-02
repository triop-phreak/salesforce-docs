---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 47d56d560c7700aa11e23e6bc6c25347b0820375e7ed761061075fd1769642d1
title: Configuring Cross-Region Failover for Standard Queues
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/mq/mq-failover.md
canonical_url: https://docs.mulesoft.com/mq/mq-failover
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 87047e2b94b3ea84956d8f2873c52de00577d60b6eb786ae4328487f863da0d6
description: MuleSoft Documentation Site
products:
  - MQ
latest: true
---
---
product: MQ
---

# Configuring Cross-Region Failover for Standard Queues

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Anypoint Connector for Anypoint MQ (Anypoint MQ Connector) for Mule 4 version 4.0.7 provides
failover capability for standard queues.

When you enable failover for a queue, Anypoint MQ automatically creates a fallback queue in a
[fallback region](#primary-fallback-regions). If a Mule app can’t reach an Anypoint MQ server in a
region, it switches to the fallback queue to publish and consume messages. For information about
situations that can cause a region to be considered unavailable, see
[Region Unavailability](#region-unavailability).

> [!IMPORTANT] This feature provides _resiliency_ by switching to a fallback queue in a fallback
> region when the primary region is down. It doesn’t provide _data redundancy_ by replicating
> messages across the primary and fallback queues.

When the connector detects that the primary region is down, it:

- Switches to the fallback queue to publish and consume new messages.

- Periodically checks if the primary region is back up.

  When the connector detects that it can communicate with the primary region, it switches processing
  back to the primary queue. The consumer continues to read from the fallback queue until all
  messages in that queue are processed.

The fallback queue inherits the settings of the primary queue, such as message TTL (time-to-live)
and default acknowledgment timeout. The Anypoint MQ server manages fallback queues and regions; end
users can’t configure them.

You can disable failover, but you can’t delete the fallback queue. When you disable failover for a
queue, apps can still consume any messages that remain in the fallback queue but can’t publish new
messages to it.

## Failover Limitations and Considerations

- Failover Support

  - This feature is not enabled by default.

    For information about enabling this feature in your app, see
    [Enable Failover in Your App](https://docs.mulesoft.com/anypoint-mq-connector/latest/anypoint-mq-failover#enable-failover-feature).

  - Failover support requires Anypoint MQ Connector 4.0.7 or later.

  - Failover is supported for standard queues only.

  - Failover isn’t supported for message exchanges or FIFO queues.

- Fallback Regions

  - Because MuleSoft Government Cloud includes only one region, it does not support failover.

  - Anypoint MQ is available in only one region in some countries.

    If failover is enabled for queues in those regions and the primary region goes down, data
    resides in a region outside the country until the primary region is available.

  For the list of fallback regions, see [Primary-Fallback Regions](#primary-fallback-regions).

- Authentication

  If access management is unavailable when the connector switches to the fallback region, the
  connector might not be able to switch to the fallback region if it can’t validate the access
  token.

- Anypoint MQ UI

  The **Message Sender** and **Message Browser** in the Anypoint MQ UI don’t support the failover
  feature.

  When you [send a message](https://docs.mulesoft.com/mq/mq-queues#send-message-to-queue) using the **Message Sender**, the
  message is published to the specified queue and appears in the **Message Browser**. However, if
  the primary region is down, the message is not forwarded to the fallback queue, so it doesn’t
  appear in the **Message Browser** for the fallback queue.

- Performance and Billing

  The Consumer and Subscriber operations in Anypoint MQ Connector periodically check the fallback
  queue for new messages. Each request counts against your monthly
  [API request](https://docs.mulesoft.com/mq/mq-usage#api-requests) quota. These checks can also cause latency.

  Publishing to or consuming from the fallback queue might be slower than with the primary queue due
  to the checks and the expected network latency of processing from a queue in a different region.

  You can configure how frequently the connector checks the fallback queue. See
  [Configure the Frequency of Fallback Queue Checks](https://docs.mulesoft.com/anypoint-mq-connector/latest/anypoint-mq-failover#configure-check-frequency).

## Before You Begin

To use failover, you must first:

- Upgrade Anypoint MQ Connector to 4.0.7 or later.

  For information, see
  [Upgrading and Migrating Anypoint MQ Connector](https://docs.mulesoft.com/anypoint-mq-connector/latest/anypoint-mq-connector-upgrade-migrate).

- Enable the failover feature in your app.

  For information, see
  [Enable Failover in Your App](https://docs.mulesoft.com/anypoint-mq-connector/latest/anypoint-mq-failover#enable-failover-feature).

## Enable Failover for a New or Existing Queue

Enabling cross-region failover creates a fallback queue in a
[fallback region](#primary-fallback-regions).

> [!NOTE] If either the primary or fallback region is unavailable, enabling failover via the
> Anypoint MQ UI or REST API might not work.

If the primary queue has an assigned dead-letter queue (DLQ), you must enable failover for the DLQ
before enabling failover for the primary queue.

To enable failover for a new or existing queue:

1.  Sign in to Anypoint Platform and click **MQ** in the navigation menu.

2.  Click **Destinations**.

3.  Create a queue or modify an existing queue:

    - Create a queue

    - Modify an existing queue
    1.  Click the **Add** icon to display the menu:

        ![Destinations page showing the Add icon for adding a queue](/mulesoft/current/en-us/mq/_images/mq-blue-create.png)

    2.  Select **Queue**.

        Anypoint MQ supports failover for standard queues only.

    3.  Complete the fields in **Create Queue**.

        For information about queue settings, see [Create a Queue](https://docs.mulesoft.com/mq/mq-queues#create-a-queue).

    4.  Select **Enable Cross-Region Failover**:

        ![Create Queue dialog box showing the failover option selected](/mulesoft/current/en-us/mq/_images/mq-create-queues-failover.png)

    5.  Click **Create Queue**.

        Anypoint MQ creates the queue and also creates a fallback queue in the fallback region. The
        name of the fallback queue is the primary queue name with the `_fb` suffix. For example, if
        the primary queue name is `myDemoQueue`, the fallback queue name is `myDemoQueue_fb`.

        The Anypoint MQ server manages fallback queues and regions; end users can’t configure them.

    6.  Click the queue name.

        Anypoint MQ supports failover for standard queues only.

    7.  In the **Queue Settings** page, select **Enable Cross-Region Failover**:

        ![Queue Settings page showing the failover option selected](/mulesoft/current/en-us/mq/_images/mq-queue-settings-failover.png)

    8.  Click **Save Changes**.

        Anypoint MQ updates the queue settings and creates a fallback queue in the fallback region.
        The name of the fallback queue is the primary queue name with the `_fb` suffix. For example,
        if the primary queue name is `myDemoQueue`, the fallback queue name is `myDemoQueue_fb`.

        The Anypoint MQ server manages fallback queues and regions; end users can’t configure them.

        If you previously enabled failover for the queue, the fallback queue already exists and is
        reinstated.

    9.  Restart all applications consuming from or publishing to the queue.

## View Fallback Queue Details

To view failover configuration for the primary and fallback queues, display the queue details:

1.  Sign in to Anypoint Platform and click **MQ** in the navigation menu.

2.  Click **Destinations**.

3.  Click the queue type to display its details, including the failover configuration.

    - The queue details pane for the primary queue includes the fallback queue:

      ![Details pane for the primary queue showing the fallback queue and region](/mulesoft/current/en-us/mq/_images/mq-queue-details-primary-queue.png)

      <table><tbody><tr><td><i data-value="1"></i><b>1</b></td><td>Queue type displays the queue details pane for the primary queue.</td></tr><tr><td><i data-value="2"></i><b>2</b></td><td>The name of the fallback queue is the primary queue name with the <code>_fb</code> suffix.</td></tr></tbody></table>

    - The queue details pane for the fallback queue includes the primary queue:

      ![Details pane for the fallback queue showing the primary queue and region](/mulesoft/current/en-us/mq/_images/mq-queue-details-fallback-queue.png)

      <table><tbody><tr><td><i data-value="1"></i><b>1</b></td><td>Queue type displays the queue details pane for the fallback queue.<div><p>The fallback queue can’t be deleted.</p></div></td></tr><tr><td><i data-value="2"></i><b>2</b></td><td>The name of the primary queue is the fallback queue name without the <code>_fb</code> suffix.</td></tr></tbody></table>

## Disable Failover for a Queue

When you disable failover for a queue, apps can still consume any messages that remain in the queue
but can’t send new messages to the queue.

> [!IMPORTANT] When you disable failover for a queue, you must restart all applications that consume
> from or send to the queue.

When you re-enable failover, Anypoint MQ reinstates the same fallback queue.

To process any messages that remain in the fallback queue after disabling failover, see
[Process Messages Directly from the Fallback Queue](https://docs.mulesoft.com/anypoint-mq-connector/latest/anypoint-mq-failover#consume-directly-fallback).

To disable failover for a queue:

1.  Sign in to Anypoint Platform and click **MQ** in the navigation menu.

2.  Click **Destinations**.

3.  Click the queue name.

4.  In the **Queue Settings** page, deselect **Enable Cross-Region Failover**

    Anypoint MQ disables failover for the queue:

    ![Queue Settings page showing the failover option deselected](/mulesoft/current/en-us/mq/_images/mq-queue-settings-failover-disabled.png)

5.  Click **Save Changes**.

    The primary queue details shows that failover is disabled:

    ![Details pane for the primary queue showing the fallback queue and failover status](/mulesoft/current/en-us/mq/_images/mq-queue-details-primary-queue-fallback-disabled.png)

6.  Restart all applications consuming from or publishing to the queue.

## Primary-Fallback Regions

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Location</th><th>Primary Region Name</th><th>Primary Region</th><th>Fallback Region Name</th><th>Fallback Region</th></tr></thead><tbody><tr><th colspan="5"><p>US Control Plane</p></th></tr><tr><td rowspan="4"><p>North America</p></td><td><p>US East (N. Virginia)</p></td><td><p><code>us-east-1</code></p></td><td><p>US East (Ohio)</p></td><td><p><code>us-east-2</code></p></td></tr><tr><td><p>US East (Ohio)</p></td><td><p><code>us-east-2</code></p></td><td><p>US West (Oregon)</p></td><td><p><code>us-west-2</code></p></td></tr><tr><td><p>US West (Oregon)**</p></td><td><p><code>us-west-2</code></p></td><td><p>Canada (Central)</p></td><td><p><code>ca-central-1</code></p></td></tr><tr><td><p>Canada (Central)*</p></td><td><p><code>ca-central-1</code></p></td><td><p>US East (N. Virginia)</p></td><td><p><code>us-east-1</code></p></td></tr><tr><td rowspan="2"><p>Europe</p></td><td><p>Europe (Ireland)**</p></td><td><p><code>eu-west-1</code></p></td><td><p>UK (London)</p></td><td><p><code>eu-west-2</code></p></td></tr><tr><td><p>UK (London)**</p></td><td><p><code>eu-west-2</code></p></td><td><p>Europe (Ireland)</p></td><td><p><code>eu-west-1</code></p></td></tr><tr><td rowspan="3"><p>APAC</p></td><td><p>Asia Pacific (Singapore)**</p></td><td><p><code>ap-southeast-1</code></p></td><td><p>Asia Pacific (Tokyo)</p></td><td><p><code>ap-northeast-1</code></p></td></tr><tr><td><p>Asia Pacific (Sydney)*</p></td><td><p><code>ap-southeast-2</code></p></td><td><p>Asia Pacific (Singapore)</p></td><td><p><code>ap-southeast-1</code></p></td></tr><tr><td><p>Asia Pacific (Tokyo)**</p></td><td><p><code>ap-northeast-1</code></p></td><td><p>Asia Pacific (Sydney)</p></td><td><p><code>ap-southeast-2</code></p></td></tr><tr><th colspan="5"><p>EU Control Plane</p></th></tr><tr><td rowspan="2"><p>Europe</p></td><td><p>Europe (Frankfurt)**</p></td><td><p><code>eu-central-1</code></p></td><td><p>Europe (Ireland)</p></td><td><p><code>eu-west-1</code></p></td></tr><tr><td><p>Europe (Ireland)**</p></td><td><p><code>eu-west-1</code></p></td><td><p>Europe (Frankfurt)</p></td><td><p><code>eu-central-1</code></p></td></tr></tbody></table>

**\*** Because Anypoint MQ is available in only one region in this country, the fallback region is
not in the same country as the primary region.

**\***\* The fallback region for this region is not in the same country as the primary region.

## Region Unavailability

The connector considers a region as unavailable in cases where the Anypoint MQ backend server is:

- Down, resulting in HTTP 5xx (Server Error) status codes to the connector.

- Up, but is slow or unresponsive.

  For example, the connector receives Timeout errors while making REST API calls to the backend
  server.

- Available in some situations, but not others.

  For example, unresponsive for queues, but available for other usage, such as message exchanges.

When the connector receives an HTTP 5xx or any server-side error, it temporarily marks the region as
down for the specific queue and switches to the fallback queue.

The connector periodically checks for new messages in the primary queue to determine if the primary
region is back up. You can change the frequency of these checks. For information, see
[Configure the Frequency of Fallback Queue Checks](https://docs.mulesoft.com/anypoint-mq-connector/latest/anypoint-mq-failover#configure-check-frequency).

## See Also

- [Configuring and Using Queues](https://docs.mulesoft.com/mq/mq-queues)

- [Configuring Cross-Region Failover in Your App](https://docs.mulesoft.com/anypoint-mq-connector/latest/anypoint-mq-failover)

- [Anypoint MQ Connector 4.x for Mule 4](https://docs.mulesoft.com/anypoint-mq-connector/latest/)
