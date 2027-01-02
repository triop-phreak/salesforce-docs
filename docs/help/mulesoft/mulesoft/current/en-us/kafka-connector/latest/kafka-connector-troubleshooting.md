---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: aa8ad380655b8aac30350dafc37fe2b00ec7c6a69cb31bd906e33ff310e0b37e
title: Troubleshooting Apache Kafka Connector 5.0
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/kafka-connector/latest/kafka-connector-troubleshooting.md
canonical_url: https://docs.mulesoft.com/kafka-connector/latest/kafka-connector-troubleshooting
source_site: docs.mulesoft.com
content_type: documentation
content_hash: eb7e0be15426021e240b5c1768e42c7e01bdf5815ca5773700d74c9469781140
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

# Troubleshooting Apache Kafka Connector 5.0

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

To troubleshoot Anypoint Connector for Apache Kafka (Apache Kafka Connector), become familiar with
the information about interpreting commonly thrown exception messages.

## Enable SSL Logging

Enable SSL logs to investigate an issue related to TLS communications.

Set your SSL log level depending on your required level of detail:

1.  Enable only SSL log details:

    `javax.net.debug=ssl`

2.  Enable only handshaking details. (The handshake protocol is a series of messages exchanged over
    the record protocol.)

    `javax.net.debug=ssl:handshake`

3.  Enable handshaking details and SSL details at the same time:

    `javax.net.debug=ssl, handshake`

4.  Enable the dumping of all details and traffic data:

    `javax.net.debug=all`

    > [!NOTE] This option is very verbose and under normal circumstances is not necessary.

> [!WARNING] SSL logging results in a performance impact for HTTPS or other TLS connections. Enable
> SSL logging only to troubleshoot a specific issue and do not enable it for extended periods. SSL
> logging produces a significant amount of log messages and can inundate your log file if it is left
> enabled and unattended.

To enable SSL logs:

Set the debug parameter as an argument in the runtime configuration for the application.

1.  In Studio, right-click on the project and select **Run > Run Configurations**.

2.  Go to the **Arguments** tab and add `-M-Djavax.net.debug=ssl` in the **VM arguments** section.

## Enable Verbose Exception Logging

To display a complete exception stack trace, add the following JVM argument in the app’s runtime
configuration before starting it:

```text
-Dmule.verbose.exceptions=true
```

In Studio, open **Run > Run Configurations** and add the argument under **Arguments > VM
arguments**. Remove it after troubleshooting. Do not add obsolete `PermSize` or `MaxPermSize` JVM
options when enabling exception logging.

## Enable Verbose Logging

To get a better understanding of why an application’s interaction with Kafka Connector is failing,
temporarily enable verbose logging for the connector.

Remember to always disable enhanced verbosity after troubleshooting, because it can affect your Mule
application’s performance.

To enable verbose logging in the configuration file:

1.  Access Anypoint Studio and navigate to the **Package Explorer** view.

2.  Open your application’s project name.

3.  Open the `src/main/resources` folder.

4.  Open the `log4j2.xml` file inside the folder.

5.  Add an `<AsyncLogger>` tag inside the `<Loggers>` tag:

    ```xml
    			<Loggers>
    				...
    				<AsyncLogger name="com.mulesoft.connectors.kafka" level="DEBUG"/>
    				...
    			</Loggers>
    ```

6.  Save your application changes.

7.  Click the project name in **Package Explorer** and then click **Run** > **Run As** > **Mule
    Application**.

## Diagnose SASL Provider Registration in a FIPS Environment

The `com.mulesoft.connectors.allow-registration-of-sasl-security-provider-in-fips=true` system
property allows the connector to attempt registration of `com.sun.security.sasl.Provider` in a FIPS
environment. It doesn’t enable Mule FIPS mode, certify the deployment, or replace correctly
configured TLS and security providers. Enable it only when the deployment’s security requirements
permit that provider. Successful registration makes the provider available to other apps in the same
JVM.

The connector rejects insecure truststore mode in a FIPS environment. Don’t disable certificate
validation as a workaround for a certificate or provider error.

## Failed to Load SSL Keystore

When the Kafka Connector configurations fail to load the required truststore files from the
classpath, you receive the following error:

```text
org.mule.runtime.api.connection.ConnectionException: Failed to load SSL keystore
```

The Kafka Connector configurations bundled with a dependency fail to establish connections even when
the required truststore files are available in the classpath.

To resolve this error:

Add the required truststore files to the main application that uses the Kafka Connector
configurations. Also verify the store type, password, certificate chain, and file accessibility in
the deployed environment. Use SSL logging to distinguish resource-loading failures from TLS
handshake failures.

## Review DNS Lookup Configuration

The producer and consumer connection parameters default **DNS Lookups** to `USE_ALL_DNS_IPS`. The
connector maps the selectable values as follows:

<table><colgroup><col> <col></colgroup><thead><tr><th>Connector value</th><th>Kafka <code>client.dns.lookup</code> value</th></tr></thead><tbody><tr><td><p><code>DEFAULT</code></p></td><td><p><code>use_all_dns_ips</code></p></td></tr><tr><td><p><code>USE_ALL_DNS_IPS</code></p></td><td><p><code>use_all_dns_ips</code></p></td></tr><tr><td><p><code>RESOLVE_CANONICAL_BOOTSTRAP_SERVERS_ONLY</code></p></td><td><p><code>resolve_canonical_bootstrap_servers_only</code></p></td></tr></tbody></table>

`DEFAULT` is a connector option, not a Kafka property value to copy into additional properties. If
you override `client.dns.lookup`, use a supported Kafka value and check DNS resolution for both
bootstrap and advertised broker addresses from the Mule deployment.

## Distinguish Connectivity Validation from Authorization

Kafka Connector 5.0 validates preliminary connectivity with a Kafka Admin client that describes the
cluster. It doesn’t use a temporary consumer to list topics. If cluster-description authorization is
denied, the connector logs a warning and accepts preliminary validation because the broker was
reached and the client authenticated. This doesn’t confirm topic, consumer-group, or
transactional-ID permissions.

When Test Connection succeeds but the application fails, check the principal, security protocol,
endpoint, and the permissions required by the failing operation. The validation client uses a copy
of the connection properties, excludes producer- and consumer-specific properties, and doesn’t
inherit the configured producer retry count. The `mule.kafka.connection.validation.disable` property
defaults to `false`; setting it to `true` bypasses preliminary validation only, not Kafka
connections, TLS requirements, authentication, authorization, or protocol compatibility.

## Resolve Unsupported API or Protocol Versions

`KAFKA:UNSUPPORTED_VERSION` means that the configured endpoint doesn’t support a requested Kafka API
or protocol version. The connector uses Kafka client 4.4.0. Inspect the original Kafka exception to
identify the failing request; don’t infer an exact broker version from this error alone.

`KAFKA:UNSUPPORTED_VERSION` is a child of `KAFKA:INVALID_CONFIGURATION`, not a connectivity error.
Review error handlers for **Publish**, **Consume**, and **Commit**. Disabling preliminary validation
doesn’t make an incompatible operation work.

## Troubleshooting Publishing Null Values and Keys

When the **Publish** or **Bulk Publish** operation receives a Java null key or value, the connector
serializes it as a Kafka null by default when it uses its default serializers. A null message value
can create a tombstone on compacted topics.

Kafka Connector 5.0 removes the `mule.kafka.publish.useNull` system property. Use the independent
`mule.kafka.publish.key.useNull` and `mule.kafka.publish.value.useNull` system properties to restore
empty-byte serialization for Java null keys or values. Both properties default to `true` and apply
to standard and transactional producers.

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Property</th><th>When set to <code>true</code> or unset</th><th>When set to <code>false</code></th></tr></thead><tbody><tr><td><p><code>mule.kafka.publish.key.useNull</code></p></td><td><p>A Java null key is sent as a Kafka null.</p></td><td><p>A Java null key is sent as an empty byte array.</p></td></tr><tr><td><p><code>mule.kafka.publish.value.useNull</code></p></td><td><p>A Java null value is sent as a Kafka null.</p></td><td><p>A Java null value is sent as an empty byte array.</p></td></tr></tbody></table>

For example, to retain empty-byte serialization for Java null keys and values, start Mule runtime
with:

```text
-Dmule.kafka.publish.key.useNull=false
-Dmule.kafka.publish.value.useNull=false
```

Configure either property before the default serializer initializes, such as before the Mule
application starts. The serializers cache the system-property values once per classloader at
initialization, so changing or clearing a property after application deployment does not change the
behavior of an already initialized connector. Restart the affected application after changing either
property and review other affected apps in a shared JVM.

An explicitly supplied empty key remains an empty byte array. These system properties affect only
Java null keys and values. Custom Kafka key or value serializers control their own null-handling
behavior. Only case-insensitive `true` and `false` are accepted. An explicitly configured invalid,
empty, or whitespace-padded value resolves to `false` and logs a warning.

If an empty payload appears after consumption, don’t conclude that the producer sent empty bytes.
The default consumer `InputStreamDeserializer` converts both Kafka null and empty bytes into an
empty stream. Check the wire record or use an appropriate custom deserializer when the application
must distinguish them.

For further information on how to configure properties, refer to the
[Use system properties](https://docs.mulesoft.com/mule-runtime/latest/mule-app-properties-system) documentation.

## Diagnose Unexpected Partition Distribution

First check whether a record specifies a partition. In **Bulk Publish**, an explicit partition,
including `0`, overrides partitioner selection. Omitting `partition` or setting it to `null`
delegates to Kafka. This differs from 4.x, where the primitive field caused an omitted partition to
become `0`.

Next inspect the serialized key and effective producer settings:

- A non-null key, including an empty byte array, can use key-based selection. Repeated empty keys
  can select the same partition.

- `DEFAULT` and `NONE` use Kafka’s built-in partitioner. For null keys, adaptive sticky selection
  can keep multiple records or a batch on one partition.

- `UNIFORM_STICKY` disables adaptive partitioning in the built-in partitioner, but doesn’t disable
  non-null key selection.

- `ROUND_ROBIN` selects partitions independently of keys. Don’t rely on it for same-key routing or
  exact observed rotation under retries and batching.

- `partitioner.ignore.keys=true` changes key-based selection with the built-in partitioner. Review
  per-key ordering before using it.

Replace explicit `DefaultPartitioner` and `UniformStickyPartitioner` class references in additional
properties because Kafka 4 removes those classes. The connector continues to default linger time to
zero; it doesn’t automatically adopt Kafka 4’s 5 ms `linger.ms` default.

## Diagnose Changed Avro JSON Payloads

Kafka Connector 5.0 uses semantic logical-type rendering for consumed Avro `GenericRecord` values.
Decimal fields are exact strings, date and time fields are ISO-8601 strings, UUIDs are strings, and
durations are objects with `months`, `days`, and `millis`. Non-null unions retain their branch
wrapper. Update transformations that expect physical bytes or epoch numbers.

The legacy Avro renderer and writer cache are removed. Remove
`mule.kafka.muleKafkaAvroDeserializer.maxCacheSize`,
`mule.kafka.muleKafkaAvroDeserializer.maxCacheTTL`, and
`mule.kafka.muleKafkaAvroDeserializer.useLogicalTypeAwareRenderer` from deployment configuration.
None restores legacy physical rendering in 5.0. If a decimal fails before reaching DataWeave,
inspect the deserialization cause for unsupported scale, byte length, or precision. The renderer
accepts scales from 0 through 1024 and limits the unscaled magnitude to 256 bytes. A `fixed` decimal
checks the complete fixed size, including padding; a `bytes` decimal removes redundant
sign-extension bytes before applying that limit.

## Diagnose Missing or Unexpected Correlation IDs

Automatic outbound propagation defaults to `sendCorrelationId=NEVER`; inbound propagation defaults
to `propagateCorrelationId=false`. Both configurations default `correlationIdHeader` to
`X-Correlation-ID`. Header names are case-sensitive, and inbound propagation uses the last matching
Kafka header. A missing, null, empty, or blank final value produces no correlation ID.

- **Message Listener** exposes `attributes.correlationId` and adopts a usable incoming value as the
  new event correlation ID.

- **Batch Message Listener** exposes `record.attributes.correlationId` for each payload record but
  keeps the batch event ID.

- **Consume** exposes `attributes.correlationId` but keeps the calling event ID.

For outgoing records, `ALWAYS` sends correlation and `AUTO` sends it only when outbound correlation
is enabled for the Mule event. When sending, the connector replaces only the configured header using
its nonblank UTF-8 value after trimming, or the event correlation ID if that value is absent or
blank. A null or blank header name is invalid when propagation is enabled.

## Diagnose Commits and Redelivery

The consumer configuration defaults to `AUTO`, but **Consume** defaults independently to
`IMMEDIATE`. `IMMEDIATE` commits before **Consume** returns payload and attributes to the calling
flow. `AUTO` commits when that flow finishes successfully. `MANUAL` requires **Commit** with
`attributes.consumerCommitKey`, and `DUPS_OK` starts an asynchronous commit after polling.

In MANUAL **Message Listener** and **Batch Message Listener** flows, a successful completion without
a successful **Commit** logs a warning at most once per listener instance per start. The listener
continues polling, offsets remain uncommitted, and records can be redelivered. The warning doesn’t
throw an error, commit records, or change redelivery policy.

To suppress this warning when a missing commit is intentional, add the following logger to the app’s
`log4j2.xml` `<Loggers>` element. Suppressing the log doesn’t acknowledge records or prevent
duplicate processing.

```xml
<Logger name="com.mulesoft.connectors.kafka.diagnostics.MissingManualCommit" level="OFF"/>
```

## Diagnose Persisted Record and Output-Model Failures

Kafka Connector 5.0 removes setters from `KafkaRecordAttributes`, `ConsumerContext`, `Record`, and
`KafkaMessageMetadata`, and removes public `SerByteArray` access from `Record`. Java code that uses
removed methods or constructors must be updated and recompiled.

Payload and key getters return fresh streams over stored bytes. Header maps are unmodifiable copies,
and mutating returned header bytes doesn’t change stored attributes. If Java code constructing a
`Record` blocks, uses more memory, or reports
`IllegalArgumentException: Failed to read record payload`, inspect the supplied stream and original
I/O cause. `Record(InputStream, KafkaRecordAttributes)` now consumes and materializes the stream
immediately.

If deployment or replay fails while reading persisted state, inspect the serialized object’s version
and origin. Connector 4 Java `Record` objects aren’t supported for deserialization in 5.0. Drain
affected entries with the earlier app version, or migrate them through a version-neutral payload and
explicit attributes before upgrading. Don’t clear an entire object store as a generic workaround.

## Understand Commonly Thrown Exceptions

Here is a list of commonly thrown exception messages and how to interpret them:

- KAFKA:ALREADY\_COMMITTED

  A commit fails because the commit is already performed.

- KAFKA:AUTHENTICATION\_ERROR(SECURITY)

  An authentication error is thrown.

- KAFKA:AUTHORIZATION\_ERROR(CLIENT\_SECURITY)

  An authorization error occurred due to the client configuration or permissions.

- KAFKA:COMMIT\_FAILED

  A commit fails with an unrecoverable error.

- KAFKA:CONNECTIVITY

  Either a connection could not be established or there is a connectivity error.

- KAFKA:ILLEGAL\_STATE

  The consumer is not subscribed to any topics, and no manually assigned partitions are set to
  consume from.

- KAFKA:INPUT\_TOO\_LARGE

  The input is too large for the broker.

- KAFKA:INVALID\_ACK\_MODE

  An acknowledgement (ACK) or negative acknowledgement (NACK) operation is run over a consumer that
  is not in \`MANUAL\` mode.

- KAFKA:INVALID\_CONFIGURATION

  An invalid configuration value is set for the consumer or the producer.

- KAFKA:INVALID\_CONNECTION

  The referenced connection is invalid.

- KAFKA:INVALID\_INPUT

  The parameters set for the operation are incorrect.

- KAFKA:INVALID\_OFFSET

  The partition number set for the operation is less than \`0\`, is above the number of partitions,
  or is an invalid value.

- KAFKA:INVALID\_TOPIC

  The topic selected for the operation is invalid, and there is no automatic generation of said
  topic. This might also imply an invalid character in the topic name.

- KAFKA:INVALID\_TOPIC\_PARTITION

  The topic partition combination selected for the operation is invalid, and there is no automatic
  generation of topics. This might also imply an invalid character in the topic name, or a
  non-existing partition.

- KAFKA:NO\_POLL\_MADE

  No in-flight records are available to commit. Check that \*Commit\* uses the correct commit key
  and session.

- KAFKA:NOT\_FOUND

  For consume operations, the poll does not bring any records for the configured timeouts.

- KAFKA:OUT\_OF\_RANGE

  There is no reset policy defined, and the offsets for these partitions are either larger or
  smaller than the range of offsets the server has for the given partition.

- KAFKA:PREVIOUS\_ASSIGNATION

  subscribe() is called previously with topics or pattern without a subsequent call to
  unsubscribe().

- KAFKA:PRODUCER\_FENCED

  Another producer with the same \`transactional.id\` is active.

- KAFKA:RETRY\_EXHAUSTED

  The maximum number of retries for the operation is reached.

- KAFKA:SESSION\_NOT\_FOUND

  No associated session is found when executing an operation.

- KAFKA:TIMEOUT

  A specific request takes longer than the configuration timeout values.

- KAFKA:UNSUPPORTED\_VERSION

  The endpoint doesn't support a requested API or protocol version. This error is a child of
  \`KAFKA:INVALID\_CONFIGURATION\`.

- KAFKA:DESERIALIZATION\_ERROR

  Avro deserialization failed. Check the writer schema, payload, and Schema Registry settings.

## See Also

- [Introduction to Anypoint Connectors](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)

- [Apache Kafka Connector Reference](https://docs.mulesoft.com/kafka-connector/latest/kafka-connector-reference)

- [Salesforce Help](https://help.salesforce.com)

- [Known Issues](https://help.salesforce.com/s/issues)
