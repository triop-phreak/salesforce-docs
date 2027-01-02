---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 079facf7b44038d58556f6c9c5af58c3d1a3c13c4d901592d2c42a5611df9a60
title: Upgrading and Migrating Apache Kafka Connector to 5.0
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/kafka-connector/latest/kafka-connector-upgrade-migrate.md
canonical_url: https://docs.mulesoft.com/kafka-connector/latest/kafka-connector-upgrade-migrate
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 8b56ecb2a331e18e44f74fb7c307fdb16dbda5b6b6417375e0df904e4b3a57b4
description: MuleSoft Documentation Site
products:
  - Apache Kafka Connector
release: "5.0"
latest: true
---
---
product: Apache Kafka Connector
version: 5.0
is-latest-version: true
---

# Upgrading and Migrating Apache Kafka Connector to 5.0

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Upgrade Anypoint Connector for Apache Kafka (Apache Kafka Connector) from 4.x to 5.0. Review the
behavior changes before changing the connector dependency in an existing Mule app.

## Supported Upgrade Paths

<table><colgroup><col> <col></colgroup><thead><tr><th>From Version</th><th>To Version</th></tr></thead><tbody><tr><td><div><div><p>4.x</p></div></div></td><td><div><div><p>5.0</p></div></div></td></tr></tbody></table>

## Changes in This Release

Apache Kafka Connector 5.0 includes the following changes:

- This connector is now compatible with Java 17 only.

- This connector requires Mule 4.9.0 or later and Kafka brokers 2.1.0 or later. The Apache Kafka
  client library is upgraded to version 4.4.0.

- In **Bulk Publish**, `KafkaMessageAttributes.partition` changes from `int` to nullable `Integer`.
  Omit the partition or set it to `null` to let Kafka select the partition. An explicit `0` still
  targets partition 0. Rebuild Java code that constructs `KafkaMessageAttributes` or uses its
  partition getter or setter to handle nullable values and review routing assumptions.

- The **Partitioner** setting now uses Kafka 4 partitioning strategies when no partition is
  specified. `DEFAULT` and `NONE` use Kafka’s built-in partitioner. `UNIFORM_STICKY` disables
  adaptive partitioning but does not automatically ignore keys. `ROUND_ROBIN` ignores message keys.

- Preliminary connection validation now uses a Kafka Admin client cluster-description request
  instead of listing topics with a temporary consumer. A cluster-description authorization denial is
  accepted with a warning when the broker is reachable and the client is authenticated. This does
  not establish permission to publish, consume, or commit; validate the app’s actual operations with
  their intended permissions.

- Producer configurations can send Mule correlation IDs through Kafka headers. Configure **Send
  Correlation ID** and **Correlation ID Header**. **Publish** and **Bulk Publish** can override
  these settings. The default `NEVER` setting preserves existing caller-supplied headers.

- Consumer configurations and listener sources can propagate a Kafka header value to a Mule
  correlation ID. Configure **Propagate Correlation ID** and **Correlation ID Header**. **Message
  Listener** exposes `attributes.correlationId` and adopts a usable incoming value as the event
  correlation ID. **Batch Message Listener** exposes `record.attributes.correlationId` for each
  payload record without changing the batch event ID. **Consume** exposes `attributes.correlationId`
  without changing the calling event ID. The defaults preserve existing event-ID behavior.

- `MuleKafkaAvroDeserializer` always uses semantic logical-type rendering for consumed Avro
  `GenericRecord` values. Decimal fields render as exact strings, date and time fields as ISO-8601
  strings, and durations as structured objects. The legacy renderer and its cache settings are
  removed, with no switch to restore the previous representation. Review DataWeave transformations
  and downstream JSON contracts.

- The **Commit** operation declares `KAFKA:NO_POLL_MADE` when no in-flight records remain to commit.
  Review handlers that previously caught this condition as `MULE:UNKNOWN`. **Commit**, **Consume**,
  **Publish**, and **Bulk Publish** also declare `KAFKA:UNSUPPORTED_VERSION`, a child of
  `KAFKA:INVALID_CONFIGURATION`, not a connectivity error. Review affected error handlers and
  inspect the original cause for unsupported API or protocol versions.

- **Publish** and **Bulk Publish** now serialize Java null keys and values as Kafka nulls by default
  when using the connector’s default serializers. The `mule.kafka.publish.useNull` system property
  is removed. Set `mule.kafka.publish.key.useNull=false` or `mule.kafka.publish.value.useNull=false`
  to restore empty-byte serialization. On compacted topics, a null value with a valid key is a
  tombstone, and Kafka rejects null keys. Review these effects before upgrading.

- A **Message Listener** or **Batch Message Listener** in `MANUAL` acknowledgment mode logs a
  bounded warning when an execution completes successfully without a successful **Commit**. Polling,
  acknowledgment, and redelivery behavior are unchanged.

- `KafkaRecordAttributes`, `ConsumerContext`, `Record`, and `KafkaMessageMetadata` are getter-only
  output models. Their public setters and the `Record` constructor and accessors exposing
  `SerByteArray` are removed. Update affected Java integrations.

- Java-serialized Connector 4.x `Record` objects aren’t supported for deserialization in Connector
  5.0. Drain affected persisted state or migrate it through a version-neutral representation before
  upgrading. This restriction does not require rewriting existing Kafka broker messages.

## Upgrade Prerequisites

Before you perform the upgrade, create a backup of your app, configuration, offsets, and recoverable
business state. Review null key and value serialization, Avro transformations, partition
assumptions, Java model usage, error handlers, and custom Kafka extensions.

Don’t assume that Java-serialized connector output objects stored by a 4.x application can be read
by a 5.0 application. Before upgrading consumers, drain or clear persisted retry, queue, or
object-store entries that contain Kafka connector records. If you must retain in-flight messages,
move their payload and required Kafka attributes through a version-neutral representation, such as
bytes, text, or JSON. Define the rollback decision before writing 5.0 serialized state.

### Review Null Key and Value Serialization

With the default producer serializers, Java `null` keys and values are serialized as Kafka null in
5.0. In Connector 4.x, the default was an empty byte array unless null serialization was explicitly
enabled. This behavior applies to **Publish** and **Bulk Publish**, including standard and
transactional producers. An explicitly empty stream still produces an empty byte array. Custom
serializers control their own null behavior, and these properties don’t control header
serialization.

> [!WARNING] Kafka null and an empty byte array are different wire values. On a compacted topic, a
> null value with a valid key is a tombstone. Kafka rejects null keys on compacted topics. On other
> topics, a null key can select a different partition from an empty key.

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>JVM system property</th><th>Default</th><th>Purpose</th></tr></thead><tbody><tr><td><div><div><p><code>mule.kafka.publish.key.useNull</code></p></div></div></td><td><div><div><p><code>true</code></p></div></div></td><td><div><div><p>Serialize a Java null key as Kafka null. Set to <code>false</code> to send empty bytes instead.</p></div></div></td></tr><tr><td><div><div><p><code>mule.kafka.publish.value.useNull</code></p></div></div></td><td><div><div><p><code>true</code></p></div></div></td><td><div><div><p>Serialize a Java null value as Kafka null. Set to <code>false</code> to send empty bytes instead.</p></div></div></td></tr></tbody></table>

To retain empty-byte behavior for both roles, configure these JVM arguments before starting Mule:

```text
-Dmule.kafka.publish.key.useNull=false
-Dmule.kafka.publish.value.useNull=false
```

The properties are independent JVM system properties, not per-operation or per-producer settings.
Each policy is cached once per classloader when its corresponding default serializer initializes.
Update the deployment’s JVM properties and restart affected Mule runtime instances. Each property
accepts `true` or `false`, ignoring case. An explicitly configured invalid, empty, or
whitespace-padded value resolves to `false` and logs a warning. The legacy
`mule.kafka.publish.useNull` property is not supported in 5.0 and has no effect.

#### Do Not Infer Wire Null from an Empty Consumed Stream

The default consumer `InputStreamDeserializer` converts both Kafka null and an empty byte array to
an empty stream. An empty consumed payload or key alone doesn’t prove which wire value was
published. Validate tombstone behavior at the Kafka record level, and review a custom deserializer
separately if the application requires that distinction.

### Migrate Avro Logical-Type Output

When `MuleKafkaAvroDeserializer` consumes Avro `GenericRecord` values, Kafka Connector 5.0 always
renders recognized logical types as semantic JSON values. Decimal fields become exact decimal
strings, date and time fields become ISO-8601 strings, UUID fields become strings, and duration
fields become objects with `months`, `days`, and `millis`. Non-null unions retain their branch
wrapper.

Update DataWeave transformations, comparisons, and downstream schemas that expect physical bytes or
numeric epoch values. This changes the consumed JSON representation, not the schema stored in Schema
Registry.

Remove these JVM system properties, which no longer have any effect:

- `mule.kafka.muleKafkaAvroDeserializer.maxCacheSize`

- `mule.kafka.muleKafkaAvroDeserializer.maxCacheTTL`

- `mule.kafka.muleKafkaAvroDeserializer.useLogicalTypeAwareRenderer`

There is no replacement property to restore legacy physical rendering.

Validate existing decimal schemas and data before upgrading. The renderer accepts scales from 0
through 1024, limits the unscaled decimal magnitude to 256 bytes, and enforces the schema’s declared
precision. A `fixed` decimal is checked using its complete fixed size, including padding; a `bytes`
decimal is checked after redundant sign-extension bytes are removed. Exceeding these limits fails
deserialization rather than falling back to physical rendering.

### Review Bulk Publish and Producer Partition Selection

`KafkaMessageAttributes.partition` changes from primitive `int` to nullable `Integer`. In 4.x, an
omitted Bulk Publish partition became `0`. In 5.0, omission or `null` delegates selection to the
configured Kafka partitioner. An explicit `partition: 0` still selects partition 0. Java code using
the constructor, getter, or setter must account for the `Integer` signature and possible null
values.

<table><colgroup><col> <col></colgroup><thead><tr><th>Option</th><th>Connector 5.0 behavior when a partition isn’t specified</th></tr></thead><tbody><tr><td><div><div><p><code>DEFAULT</code> or <code>NONE</code></p></div></div></td><td><div><div><p>Leaves <code>partitioner.class</code> unset and uses Kafka’s built-in partitioner. For records without a key, the default behavior is adaptive sticky partitioning.</p></div></div></td></tr><tr><td><div><div><p><code>ROUND_ROBIN</code></p></div></div></td><td><div><div><p>Uses Kafka’s <code>RoundRobinPartitioner</code>, selecting partitions independently of message keys.</p></div></div></td></tr><tr><td><div><div><p><code>UNIFORM_STICKY</code></p></div></div></td><td><div><div><p>Uses Kafka’s built-in partitioner with adaptive partitioning disabled. This setting alone doesn’t disable key-based selection.</p></div></div></td></tr></tbody></table>

An explicitly supplied partition takes precedence. Additional Kafka properties can override
connector-configured properties. If you configure `partitioner.ignore.keys=true`, review the effect
on per-key ordering. Kafka 4 removes the `DefaultPartitioner` and `UniformStickyPartitioner`
classes, so replace explicit references to those classes in additional properties and review custom
Kafka extensions against client 4.4.0. The connector continues to explicitly default linger time to
zero; upgrading doesn’t automatically adopt Kafka 4’s 5 ms `linger.ms` default.

### Adapt Java Code to Immutable Output Models

`KafkaRecordAttributes`, `ConsumerContext`, `Record`, and `KafkaMessageMetadata` are
constructor-initialized, getter-only output models. Their public setters are removed. The
three-argument `Record` constructor that accepted `SerByteArray`, and `getSerByteArray()` and
`setSerByteArray()`, are also removed. Bulk Publish input models, `KafkaMessage` and
`KafkaMessageAttributes`, retain setters.

Payload and key getters return a new stream over stored bytes for each call. Header maps are
unmodifiable snapshots, and modifying a returned header byte array doesn’t modify the stored output.
Equality and hash codes for payload, key, and header bytes are content-based rather than stream or
array identity-based. The `Record(InputStream, KafkaRecordAttributes)` constructor now reads the
payload stream completely and stores its bytes immediately; account for memory use and handle an I/O
failure during construction.

### Enable Correlation Propagation Only When Needed

Automatic propagation is disabled by default. The producer configuration’s `sendCorrelationId`
defaults to `NEVER`; consumer `propagateCorrelationId` defaults to `false`. Both sides default
`correlationIdHeader` to `X-Correlation-ID`. **Publish** and **Bulk Publish** can override producer
settings. **Message Listener** and **Batch Message Listener** can override consumer settings, while
**Consume** uses its consumer configuration.

<table><colgroup><col> <col></colgroup><thead><tr><th>Outbound strategy</th><th>Behavior</th></tr></thead><tbody><tr><td><div><div><p><code>NEVER</code></p></div></div></td><td><div><div><p>Preserves caller-supplied headers without automatically inserting a correlation ID.</p></div></div></td></tr><tr><td><div><div><p><code>AUTO</code></p></div></div></td><td><div><div><p>Sends correlation only when outbound correlation is enabled for the Mule event; otherwise preserves supplied headers.</p></div></div></td></tr><tr><td><div><div><p><code>ALWAYS</code></p></div></div></td><td><div><div><p>Sends correlation independently of the Mule event’s outbound-correlation flag.</p></div></div></td></tr></tbody></table>

When a strategy sends correlation, it replaces only the configured header. A nonblank explicit
header value is UTF-8 decoded and trimmed; an absent or blank value falls back to the Mule event
correlation ID. With incoming propagation enabled, the connector reads the last raw Kafka header
matching the configured, case-sensitive name. A missing, null, empty, or blank final value produces
no correlation ID; it doesn’t fall back to an earlier duplicate.

### Review Connection Validation and Error Handlers

Pre-connection validation uses a Kafka Admin client to describe the cluster instead of listing
topics with a temporary consumer. A cluster-description authorization denial is accepted, with a
warning, as evidence that the endpoint is reachable and the client authenticated. Successful
validation doesn’t establish permission to publish, consume, commit, or use a transactional ID.

`mule.kafka.connection.validation.disable` defaults to `false`. Set it to `true` only when
preliminary validation is unsuitable after investigating the failure. It bypasses preliminary Admin
validation, not Kafka connections, TLS requirements, authentication, authorization, or protocol
compatibility.

`KAFKA:UNSUPPORTED_VERSION` is a child of `KAFKA:INVALID_CONFIGURATION`, not a connectivity error.
It identifies an API or protocol version unsupported by the configured endpoint; the error alone
doesn’t identify an exact broker version. `KAFKA:NO_POLL_MADE` applies when **Commit** has no
in-flight records to commit. Review error handlers that previously handled this condition as
`MULE:UNKNOWN`.

### Review Acknowledgement Timing

The consumer configuration defaults to `AUTO`, but the **Consume** operation has its own default,
`IMMEDIATE`. **Consume** runs inside the caller’s existing flow and doesn’t start a listener flow.

<table><colgroup><col> <col></colgroup><thead><tr><th>Consume mode</th><th>Commit behavior</th></tr></thead><tbody><tr><td><div><div><p><code>IMMEDIATE</code></p></div></div></td><td><div><div><p>Polls one record and commits synchronously before returning payload and attributes. A downstream flow error occurs after the commit and doesn’t cause that record to be redelivered because of the error.</p></div></div></td></tr><tr><td><div><div><p><code>AUTO</code></p></div></div></td><td><div><div><p>Commits when the calling flow finishes successfully.</p></div></div></td></tr><tr><td><div><div><p><code>MANUAL</code></p></div></div></td><td><div><div><p>Returns <code>attributes.consumerCommitKey</code> for an explicit <strong>Commit</strong> in the calling flow.</p></div></div></td></tr><tr><td><div><div><p><code>DUPS_OK</code></p></div></div></td><td><div><div><p>Starts an asynchronous commit after polling, before returning to downstream processing. It doesn’t wait for downstream flow success and can result in duplicates.</p></div></div></td></tr></tbody></table>

In MANUAL listener mode, a flow that completes successfully without a successful **Commit** emits
one warning per listener instance per start, including when an error handler completes with On Error
Continue. The listener continues polling and offsets remain uncommitted. This diagnostic doesn’t
acknowledge records, suspend the listener, or introduce a new redelivery policy.

## Upgrade Steps

Follow these steps to perform the upgrade to Apache Kafka Connector 5.0:

1.  Open the existing Mule project in Anypoint Studio.

2.  In the Mule Palette view, click **Search in Exchange** and locate **Apache Kafka Connector**.

3.  Select the 5.0.0 connector version and add it to the project.

4.  Verify that the `com.mulesoft.connectors:mule-kafka-connector` dependency uses version `5.0.0`
    in `pom.xml`, with the `mule-plugin` classifier.

5.  Set the application to run on Mule 4.9.0 or later with Java 17.

## Post Upgrade Steps

After you install the connector, validate the upgrade:

1.  In Anypoint Studio, verify that there are no errors in the **Problems** or **Console** views.

2.  Test representative Publish, Bulk Publish, transactional, Consume, and listener paths with the
    target cluster.

3.  Verify payloads, keys, headers, offsets, partition selection, acknowledgment timing, Avro
    output, and enabled correlation ID propagation.

4.  Test application operations with their actual topic, consumer-group, and transactional-ID
    permissions. A successful connection test does not verify all of these permissions.

## Troubleshooting

If Studio displays stale cached parameter or metadata information after updating the dependency,
restart Studio and reopen the project. For runtime symptoms, see
[Troubleshooting Apache Kafka Connector](https://docs.mulesoft.com/kafka-connector/latest/kafka-connector-troubleshooting).

### Reverting the Upgrade

If you must revert, stop affected processing and restore the backed-up app, the previous
`mule-kafka-connector` dependency, and compatible configuration. Reconcile any persisted state
written by 5.0 before restarting the older app; do not assume that Java-serialized connector objects
are compatible in either direction.

Restore transformations and routing settings changed for 5.0, then verify compatibility with the
runtime and Java version used for the reverted application. Changing dependencies or null properties
does not undo a tombstone, move a record to its former partition, or reverse an offset commit.

## See Also

- [Apache Kafka Connector Reference](https://docs.mulesoft.com/kafka-connector/latest/kafka-connector-reference)

- [Troubleshooting Apache Kafka Connector](https://docs.mulesoft.com/kafka-connector/latest/kafka-connector-troubleshooting)

- [Apache Kafka Connector Release Notes](https://docs.mulesoft.com/release-notes/connector/kafka-connector-release-notes-mule-4)

- [Introduction to Anypoint Connectors](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)

- [Salesforce Help](https://help.salesforce.com)
