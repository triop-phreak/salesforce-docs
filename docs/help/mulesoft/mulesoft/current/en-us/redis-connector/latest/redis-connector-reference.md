---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: f738173ab14535745a395824e07440d6c28baa09a87a3b5aa309956a3893a2d9
title: Redis Connector 5.8 Reference
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/redis-connector/latest/redis-connector-reference.md
canonical_url: https://docs.mulesoft.com/redis-connector/latest/redis-connector-reference
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 12617a61a7798e54917d653631b48676c4c4d0deac5fb89b21c958929b50202d
description: MuleSoft Documentation Site
products:
  - Redis Connector
release: "5.8"
latest: true
---
---
product: Redis Connector
version: 5.8
is-latest-version: true
---

# Redis Connector 5.8 Reference

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

> [!NOTE] Where possible, we changed noninclusive terms to align with our company value of Equality.
> We maintained certain terms to avoid any effect on customer implementations.

> [!NOTE] You can set configurations in Expression mode, except when Redis Connector is used in
> conjunction with Object Store Connector, which does not support Expression mode.

Starting with Redis Connector 5.4.5, Mule apps that use an Object Store **Entry TTL** exceeding 24
days now observe that the TTL for new keys is set to the correct values.

## Redis Configuration

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Name</p></td><td><p>String</p></td><td><p>The name for this configuration. Connectors reference the configuration with this name.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Connection</p></td><td><div><div><ul><li><p><a href="#redis_clustered">Clustered</a></p></li><li><p><a href="#redis_nonclustered">NonClustered</a></p></li><li><p><a href="#redis_sentinel">Sentinel</a></p></li></ul></div></div></td><td><p>The connection types to provide to this configuration.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Name</p></td><td><div><div><p>String</p></div></div></td><td><p>The ID used to reference this configuration.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Expiration Policy</p></td><td><div><div><p><a href="#ExpirationPolicy">Expiration Policy</a></p></div></div></td><td><p>Configures the minimum amount of time that a dynamic configuration instance can remain idle before Mule considers it eligible for expiration. This does not mean that the instance expires at the exact moment that it becomes eligible. Mule purges the instances as appropriate.</p></td><td></td><td></td></tr></tbody></table>

## Connection Types

> [!NOTE] Starting with Redis Connector 5.7, in addition to password-based authentication, the
> connector supports ACL-based authentication for Redis 6 and later. Set the **Username** field in
> the connection configuration to authenticate using the `AUTH <username> <password>` form. When the
> **Username** field is empty, the connector falls back to the legacy `AUTH <password>` path, which
> remains fully backward compatible.

> [!NOTE] Starting with Redis Connector 5.8, the **Clustered**, **NonClustered**, and **Sentinel**
> connection types include optional **Socket Timeout** and **Socket Time Unit** fields. Leave
> **Socket Timeout** unset to preserve the legacy behavior where **Connection Timeout** also served
> as the read timeout.

### Clustered

> [!NOTE] Redis Connector does not support clustered connections on Redis Enterprise Active-Active
> databases. To connect to one of the Redis Enterprise active-active clusters, non-clustered
> connection should be used in the connector. However, the connection is only made to the specified
> node.
>
> Redis Connector does not support clustered sharded connections.

> [!NOTE] Starting with Redis Connector 5.8, pooling settings such as **Max Total** and **Max Wait
> Millis** on the **Clustered** connection are applied to the cluster client. In Redis Connector
> 5.4.6 through 5.7.0, those values were ignored and the client used Jedis defaults.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Endpoint identification algorithm</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>HTTPS</p></li><li><p>LDAPS</p></li><li><p>DISABLED</p></li></ul></div></div></td><td><p>The endpoint identification algorithm used by clients to validate the server hostname. The default value is an empty string, which means that this functionality is disabled. Clients, including client connections created by the broker for inter-broker communication, verify that the broker hostname matches the hostname in the broker’s certificate.</p></td><td><p>DISABLED</p></td><td></td></tr><tr><td><p>TLS Configuration</p></td><td><div><div><p><a href="#Tls">TLS</a></p></div></div></td><td><p>Configures TLS. If you are running the Mule app securely by using the HTTPS protocol, you must configure TLS in the connector.</p></td><td></td><td></td></tr><tr><td><p>Max Total</p></td><td><div><div><p>Number</p></div></div></td><td><p>Maximum number of connections that can be in the pool at a given time</p></td><td><p>8</p></td><td></td></tr><tr><td><p>Max Idle</p></td><td><div><div><p>Number</p></div></div></td><td><p>Maximum number of idle connections allowed in a pool before the connections are closed</p></td><td><p>8</p></td><td></td></tr><tr><td><p>Min Idle</p></td><td><div><div><p>Number</p></div></div></td><td><p>Minimum number of idle connections in the pool that are ready for immediate use</p></td><td><p>0</p></td><td></td></tr><tr><td><p>Lifo</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>If set to <code>true</code>, the queue is last-in first-out</p></td><td><p>true</p></td><td></td></tr><tr><td><p>Fairness</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>If set to <code>true</code>, the thread that waited for the longest amount of time to connect acquires the next available connection</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Max Wait Millis</p></td><td><div><div><p>Number</p></div></div></td><td><p>Maximum number of milliseconds the client can wait before a connection is available</p></td><td><p>-1</p></td><td></td></tr><tr><td><p>Min Evictable Idle Time Millis</p></td><td><div><div><p>Number</p></div></div></td><td><p>Minimum amount of time a connection can be idle in the pool before it is evicted</p></td><td><p>1800000</p></td><td></td></tr><tr><td><p>Soft Min Evictable Idle Time Millis</p></td><td><div><div><p>Number</p></div></div></td><td><p>Minimum amount of time a connection can be idle in pool before it is evicted</p></td><td><p>1800000</p></td><td></td></tr><tr><td><p>Num Tests Per Eviction Run</p></td><td><div><div><p>Number</p></div></div></td><td><p>Number of connections to test per eviction attempt</p></td><td><p>3</p></td><td></td></tr><tr><td><p>Test On Create</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether to test the validity of the connection</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Test On Borrow</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether to test the validity of the connection before it is borrowed from the pool</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Test On Return</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether to test the validity of the connection before it is returned from the pool</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Test While Idle</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether to enable idle resource detection</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Time Between Eviction Runs Millis</p></td><td><div><div><p>Number</p></div></div></td><td><p>Cycle of time for idle resources detection</p></td><td><p>-1</p></td><td></td></tr><tr><td><p>Block When Exhausted</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether the client waits when the resource pool is exhausted</p></td><td><p>true</p></td><td></td></tr><tr><td><p>Jmx Enabled</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Enables JMX monitoring when set to <code>true</code></p></td><td><p>true</p></td><td></td></tr><tr><td><p>Jmx Name Prefix</p></td><td><div><div><p>String</p></div></div></td><td><p>JMX name prefix used as part of the name assigned to the JMX-enabled pool</p></td><td><p>pool</p></td><td></td></tr><tr><td><p>Jmx Name Base</p></td><td><div><div><p>String</p></div></div></td><td><p>JMX name base used as part of the name assigned to the JMX-enabled pool</p></td><td></td><td></td></tr><tr><td><p>Connection Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Redis instance Connection timeout value.</p></td><td><p>2000</p></td><td></td></tr><tr><td><p>Connection Time Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for Redis instance connection timeout.</p></td><td><p>MILLISECONDS</p></td><td></td></tr><tr><td><p>Socket Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Socket (read) timeout applied to Redis command responses. This bounds how long a single blocking command waits for the server to reply, independently of the TCP connect timeout. Leave unset to preserve the legacy behavior where <strong>Connection Timeout</strong> also served as the read timeout. Existing configurations that leave this field empty keep the previous behavior.</p></td><td></td><td></td></tr><tr><td><p>Socket Time Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the socket (read) timeout. This field applies only when <strong>Socket Timeout</strong> is set.</p></td><td><p>MILLISECONDS</p></td><td></td></tr><tr><td><p>Username</p></td><td><div><div><p>String</p></div></div></td><td><p>Redis ACL username. Set this to authenticate against an ACL-enabled Redis (Redis 6+) using the <code>AUTH &lt;username&gt; &lt;password&gt;</code> form. When left empty, the connector falls back to the legacy <code>AUTH &lt;password&gt;</code> path (the default user), which remains fully backward compatible.</p></td><td></td><td></td></tr><tr><td><p>Password</p></td><td><div><div><p>String</p></div></div></td><td><p>Redis password. Set if the Redis server requires authentication.</p></td><td></td><td></td></tr><tr><td><p>Entry TTL</p></td><td><div><div><p>Number</p></div></div></td><td><p>The default time to live to set on keys stored for the connector.</p></td><td></td><td></td></tr><tr><td><p>Cluster Hosts</p></td><td><div><div><p>String</p></div></div></td><td><p>Redis cluster hosts separated by commas and having the format <code>host:port</code>. Use this field when you want to access your Redis cluster through the connector.</p></td><td></td><td><p><strong>x</strong></p></td></tr><tr><td><p>Reconnection</p></td><td><div><div><p><a href="#Reconnection">Reconnection</a></p></div></div></td><td><p>When the application is deployed, a connectivity test is performed on all connectors. If set to <code>true</code>, deployment fails if the test doesn’t pass after exhausting the associated reconnection strategy.</p></td><td></td><td></td></tr></tbody></table>

### NonClustered

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Endpoint identification algorithm</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>HTTPS</p></li><li><p>LDAPS</p></li><li><p>DISABLED</p></li></ul></div></div></td><td><p>The endpoint identification algorithm used by clients to validate the server hostname. The default value is an empty string, which means that this functionality is disabled. Clients, including client connections created by the broker for inter-broker communication, verify that the broker hostname matches the hostname in the broker’s certificate.</p></td><td><p>DISABLED</p></td><td></td></tr><tr><td><p>TLS Configuration</p></td><td><div><div><p><a href="#Tls">TLS</a></p></div></div></td><td><p>Configures TLS. If you are running the Mule app securely by using the HTTPS protocol, you must configure TLS in the connector.</p></td><td></td><td></td></tr><tr><td><p>Max Total</p></td><td><div><div><p>Number</p></div></div></td><td><p>Maximum number of connections that can be in the pool at a given time</p></td><td><p>8</p></td><td></td></tr><tr><td><p>Max Idle</p></td><td><div><div><p>Number</p></div></div></td><td><p>Maximum number of idle connections allowed in a pool before the connections are closed</p></td><td><p>8</p></td><td></td></tr><tr><td><p>Min Idle</p></td><td><div><div><p>Number</p></div></div></td><td><p>Minimum number of idle connections in the pool that are ready for immediate use</p></td><td><p>0</p></td><td></td></tr><tr><td><p>Lifo</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>If set to <code>true</code>, the queue is last-in first-out</p></td><td><p>true</p></td><td></td></tr><tr><td><p>Fairness</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>If set to <code>true</code>, the thread that waited for the longest amount of time to connect acquires the next available connection</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Max Wait Millis</p></td><td><div><div><p>Number</p></div></div></td><td><p>Maximum number of milliseconds the client can wait before a connection is available</p></td><td><p>-1</p></td><td></td></tr><tr><td><p>Min Evictable Idle Time Millis</p></td><td><div><div><p>Number</p></div></div></td><td><p>Minimum amount of time a connection can be idle in the pool before it is evicted</p></td><td><p>1800000</p></td><td></td></tr><tr><td><p>Soft Min Evictable Idle Time Millis</p></td><td><div><div><p>Number</p></div></div></td><td><p>Minimum amount of time a connection can be idle in pool before it is evicted</p></td><td><p>1800000</p></td><td></td></tr><tr><td><p>Num Tests Per Eviction Run</p></td><td><div><div><p>Number</p></div></div></td><td><p>Number of connections to test per eviction attempt</p></td><td><p>3</p></td><td></td></tr><tr><td><p>Test On Create</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether to test the validity of the connection</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Test On Borrow</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether to test the validity of the connection before it is borrowed from the pool</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Test On Return</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether to test the validity of the connection before it is returned from the pool</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Test While Idle</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether to enable idle resource detection</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Time Between Eviction Runs Millis</p></td><td><div><div><p>Number</p></div></div></td><td><p>Cycle of time for idle resources detection</p></td><td><p>-1</p></td><td></td></tr><tr><td><p>Block When Exhausted</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether the client waits when the resource pool is exhausted</p></td><td><p>true</p></td><td></td></tr><tr><td><p>Jmx Enabled</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Enables JMX monitoring when set to <code>true</code></p></td><td><p>true</p></td><td></td></tr><tr><td><p>Jmx Name Prefix</p></td><td><div><div><p>String</p></div></div></td><td><p>JMX name prefix used as part of the name assigned to the JMX-enabled pool</p></td><td><p>pool</p></td><td></td></tr><tr><td><p>Jmx Name Base</p></td><td><div><div><p>String</p></div></div></td><td><p>JMX name base used as part of the name assigned to the JMX-enabled pool</p></td><td></td><td></td></tr><tr><td><p>Connection Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Redis instance Connection timeout value.</p></td><td><p>2000</p></td><td></td></tr><tr><td><p>Connection Time Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for Redis instance connection timeout.</p></td><td><p>MILLISECONDS</p></td><td></td></tr><tr><td><p>Socket Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Socket (read) timeout applied to Redis command responses. This bounds how long a single blocking command waits for the server to reply, independently of the TCP connect timeout. Leave unset to preserve the legacy behavior where <strong>Connection Timeout</strong> also served as the read timeout. Existing configurations that leave this field empty keep the previous behavior.</p></td><td></td><td></td></tr><tr><td><p>Socket Time Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the socket (read) timeout. This field applies only when <strong>Socket Timeout</strong> is set.</p></td><td><p>MILLISECONDS</p></td><td></td></tr><tr><td><p>Username</p></td><td><div><div><p>String</p></div></div></td><td><p>Redis ACL username. Set this to authenticate against an ACL-enabled Redis (Redis 6+) using the <code>AUTH &lt;username&gt; &lt;password&gt;</code> form. When left empty, the connector falls back to the legacy <code>AUTH &lt;password&gt;</code> path (the default user), which remains fully backward compatible.</p></td><td></td><td></td></tr><tr><td><p>Password</p></td><td><div><div><p>String</p></div></div></td><td><p>Redis password. Set this if the server requires authentication.</p></td><td></td><td></td></tr><tr><td><p>Entry TTL</p></td><td><div><div><p>Number</p></div></div></td><td><p>The default time to live to be set on keys stored for the connector.</p></td><td></td><td></td></tr><tr><td><p>Host</p></td><td><div><div><p>String</p></div></div></td><td><p>Redis host. Use this field when you want to access you Redis server that is not part of a cluster through connector.</p></td><td><p>localhost</p></td><td></td></tr><tr><td><p>Port</p></td><td><div><div><p>Number</p></div></div></td><td><p>Redis port. The port on which your non cluster server is running.</p></td><td><p>6379</p></td><td></td></tr><tr><td><p>Reconnection</p></td><td><div><div><p><a href="#Reconnection">Reconnection</a></p></div></div></td><td><p>When the application is deployed, a connectivity test is performed on all connectors. If set to <code>true</code>, deployment fails if the test doesn’t pass after exhausting the associated reconnection strategy.</p></td><td></td><td></td></tr></tbody></table>

### Sentinel

Sentinel provides a high-availability solution in case of failure on your Redis cluster.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Endpoint identification algorithm</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>HTTPS</p></li><li><p>LDAPS</p></li><li><p>DISABLED</p></li></ul></div></div></td><td><p>The endpoint identification algorithm used by clients to validate the server hostname. The default value is an empty string, which means that this functionality is disabled. Clients, including client connections created by the broker for inter-broker communication, verify that the broker hostname matches the hostname in the broker’s certificate.</p></td><td><p>DISABLED</p></td><td></td></tr><tr><td><p>TLS Configuration</p></td><td><div><div><p><a href="#Tls">TLS</a></p></div></div></td><td><p>Configures TLS. If you are running the Mule app securely by using the HTTPS protocol, you must configure TLS in the connector.</p></td><td></td><td></td></tr><tr><td><p>Max Total</p></td><td><div><div><p>Number</p></div></div></td><td><p>Maximum number of connections that can be in the pool at a given time</p></td><td><p>8</p></td><td></td></tr><tr><td><p>Max Idle</p></td><td><div><div><p>Number</p></div></div></td><td><p>Maximum number of idle connections allowed in a pool before the connections are closed</p></td><td><p>8</p></td><td></td></tr><tr><td><p>Min Idle</p></td><td><div><div><p>Number</p></div></div></td><td><p>Minimum number of idle connections in the pool that are ready for immediate use</p></td><td><p>0</p></td><td></td></tr><tr><td><p>Lifo</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>If set to <code>true</code>, the queue is last-in first-out</p></td><td><p>true</p></td><td></td></tr><tr><td><p>Fairness</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>If set to <code>true</code>, the thread that waited for the longest amount of time to connect acquires the next available connection</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Max Wait Millis</p></td><td><div><div><p>Number</p></div></div></td><td><p>Maximum number of milliseconds the client can wait before a connection is available</p></td><td><p>-1</p></td><td></td></tr><tr><td><p>Min Evictable Idle Time Millis</p></td><td><div><div><p>Number</p></div></div></td><td><p>Minimum amount of time a connection can be idle in the pool before it is evicted</p></td><td><p>1800000</p></td><td></td></tr><tr><td><p>Soft Min Evictable Idle Time Millis</p></td><td><div><div><p>Number</p></div></div></td><td><p>Minimum amount of time a connection can be idle in pool before it is evicted</p></td><td><p>1800000</p></td><td></td></tr><tr><td><p>Num Tests Per Eviction Run</p></td><td><div><div><p>Number</p></div></div></td><td><p>Number of connections to test per eviction attempt</p></td><td><p>3</p></td><td></td></tr><tr><td><p>Test On Create</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether to test the validity of the connection</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Test On Borrow</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether to test the validity of the connection before it is borrowed from the pool</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Test On Return</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether to test the validity of the connection before it is returned from the pool</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Test While Idle</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether to enable idle resource detection</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Time Between Eviction Runs Millis</p></td><td><div><div><p>Number</p></div></div></td><td><p>Cycle of time for idle resources detection</p></td><td><p>-1</p></td><td></td></tr><tr><td><p>Block When Exhausted</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether the client waits when the resource pool is exhausted</p></td><td><p>true</p></td><td></td></tr><tr><td><p>Jmx Enabled</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Enables JMX monitoring when set to <code>true</code></p></td><td><p>true</p></td><td></td></tr><tr><td><p>Jmx Name Prefix</p></td><td><div><div><p>String</p></div></div></td><td><p>JMX name prefix used as part of the name assigned to the JMX-enabled pool</p></td><td><p>pool</p></td><td></td></tr><tr><td><p>Jmx Name Base</p></td><td><div><div><p>String</p></div></div></td><td><p>JMX name base used as part of the name assigned to the JMX-enabled pool</p></td><td></td><td></td></tr><tr><td><p>Connection Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Redis instance connection timeout value.</p></td><td><p>2000</p></td><td></td></tr><tr><td><p>Connection Time Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for Redis instance connection timeout.</p></td><td><p>MILLISECONDS</p></td><td></td></tr><tr><td><p>Socket Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Socket (read) timeout applied to Redis command responses. This bounds how long a single blocking command waits for the server to reply, independently of the TCP connect timeout. Leave unset to preserve the legacy behavior where <strong>Connection Timeout</strong> also served as the read timeout. Existing configurations that leave this field empty keep the previous behavior.</p></td><td></td><td></td></tr><tr><td><p>Socket Time Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the socket (read) timeout. This field applies only when <strong>Socket Timeout</strong> is set.</p></td><td><p>MILLISECONDS</p></td><td></td></tr><tr><td><p>Username</p></td><td><div><div><p>String</p></div></div></td><td><p>Redis ACL username. Set this to authenticate against an ACL-enabled Redis (Redis 6+) using the <code>AUTH &lt;username&gt; &lt;password&gt;</code> form. When left empty, the connector falls back to the legacy <code>AUTH &lt;password&gt;</code> path (the default user), which remains fully backward compatible.</p></td><td></td><td></td></tr><tr><td><p>Password</p></td><td><div><div><p>String</p></div></div></td><td><p>Redis password. Set this if the server requires authentication.</p></td><td></td><td></td></tr><tr><td><p>Entry TTL</p></td><td><div><div><p>Number</p></div></div></td><td><p>The default time to live to be set on keys stored for the connector.</p></td><td></td><td></td></tr><tr><td><p>Sentinels Hosts</p></td><td><div><div><p>String</p></div></div></td><td><p>Set of sentinel addresses that are monitoring the master host to which the connector will connect.</p></td><td></td><td><p><strong>x</strong></p></td></tr><tr><td><p>Master Name</p></td><td><div><div><p>String</p></div></div></td><td><p>Redis master name. The name of the master for which the sentinels will return the current address.</p></td><td></td><td></td></tr><tr><td><p>Sentinel Username</p></td><td><div><div><p>String</p></div></div></td><td><p>Sentinel ACL username. Set this to authenticate to the sentinel processes with the <code>AUTH &lt;username&gt; &lt;password&gt;</code> form (Redis 6.2+ sentinel ACL). Independent of the master username: a deployment may use one identity to reach the master and another for the sentinels. When left empty, the connector falls back to the legacy <code>AUTH &lt;sentinelPassword&gt;</code> path on the sentinel channel, which remains fully backward compatible.</p></td><td></td><td></td></tr><tr><td><p>Sentinel Password</p></td><td><div><div><p>String</p></div></div></td><td><p>Sentinel password. Set if the sentinel servers require authentication.</p></td><td></td><td></td></tr><tr><td><p>Index</p></td><td><div><div><p>Number</p></div></div></td><td><p>The index of the database that the pool will use.</p></td><td></td><td></td></tr><tr><td><p>Sentinel Connection Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Sentinel connection timeout value.</p></td><td><p>2000</p></td><td></td></tr><tr><td><p>Sentinel Connection Time Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for sentinel connection timeout.</p></td><td><p>MILLISECONDS</p></td><td></td></tr><tr><td><p>Reconnection</p></td><td><div><div><p><a href="#Reconnection">Reconnection</a></p></div></div></td><td><p>When the application is deployed, a connectivity test is performed on all connectors. If set to <code>true</code>, deployment fails if the test doesn’t pass after exhausting the associated reconnection strategy.</p></td><td></td><td></td></tr></tbody></table>

## Sources

Supported source:

- [Subscribe](#subscribe)

### Subscribe

`<redis:subscribe>`

Message source that subscribes to one or more Redis Pub/Sub channels or glob patterns and emits each
received message into the flow. The message payload is the channel message, and the
SubscribeChannelAttributes carry the originating channel name. The subscription is established on
start and released on stop.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name for this configuration. Connectors reference the configuration with this name.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Channels</p></td><td><div><div><p>Array of String</p></div></div></td><td><p>A list of channel names or globbing patterns.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Output Mime Type</p></td><td><div><div><p>String</p></div></div></td><td><p>The MIME type of the payload that this source outputs.</p></td><td></td><td></td></tr><tr><td><p>Primary Node Only</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether this source should be executed on the primary node only when running in a cluster.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>Name of the configuration to use to execute this component.</p></td><td></td><td></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#repeatable-in-memory-stream">Repeatable In Memory Stream</a></p></li><li><p><a href="#repeatable-file-store-stream">Repeatable File Store Stream</a></p></li><li><p><a href="#non-repeatable-stream">Non-repeatable Stream</a></p></li></ul></div></div></td><td><p>Configures how Mule processes streams. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Redelivery Policy</p></td><td><div><div><p><a href="#RedeliveryPolicy">Redelivery Policy</a></p></div></div></td><td><p>Defines a policy for processing the redelivery of the same message.</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#SubscribeChannelAttributes">Subscribe Channel Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Redis Configuration](#redis)

## Operations

Supported operations:

- [Add To Set](#addToSet)

- [Add To Sorted Set](#addToSortedSet)

- [Decrement](#decrement)

- [Del](#del)

- [Exists](#exists)

- [Expire](#expire)

- [Expire At](#expireAt)

- [Get](#get)

- [Get All From Hash](#getAllFromHash)

- [Get From Hash](#getFromHash)

- [Get Range By Index](#getRangeByIndex)

- [Get Range By Score](#getRangeByScore)

- [Get TTL](#getTtl)

- [Increment](#increment)

- [Increment Hash](#incrementHash)

- [Increment Sorted Set](#incrementSortedSet)

- [Persist](#persist)

- [Pop From List](#popFromList)

- [Pop From Set](#popFromSet)

- [Publish](#publish)

- [Push To List](#pushToList)

- [Random Member From Set](#randomMemberFromSet)

- [Range From List](#rangeFromList)

- [Set](#set)

- [Set In Hash](#setInHash)

- [Trim From List](#trimFromList)

### Add To Set

`<redis:add-to-set>`

Add the message payload to the set stored at the specified key. If the key does not exist, a new key
holding a set is created.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name for this configuration. Connectors reference the configuration with this name.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Key</p></td><td><div><div><p>String</p></div></div></td><td><p>Key to use for SADD</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Value</p></td><td><div><div><p>String</p></div></div></td><td><p>The value to set.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>Must Succeed</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>If <code>true</code>, ensures that adding to the set is successful (that is, no pre-existing identical value is in the set)</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>Name of the configuration to use to execute this component.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable that stores the operation’s output</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression that evaluates against the operation’s output. The outcome of the expression is stored in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>Error Mappings</p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><p>Set of error mappings</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Redis Configuration](#redis)

#### Throws

- REDIS:CONNECTIVITY

- REDIS:INVALID\_CONFIGURATION

- REDIS:INVALID\_REQUEST\_DATA

- REDIS:INVALID\_STRUCTURE\_FOR\_INPUT\_DATA

- REDIS:RETRY\_EXHAUSTED

- REDIS:UNKNOWN

- REDIS:UNABLE\_TO\_UNSUBSCRIBE

### Add To Sorted Set

`<redis:add-to-sorted-set>`

Add the message payload with the desired score to the sorted set stored at the specified key. If the
key does not exist, a new key holding a sorted set is created.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name for this configuration. Connectors reference the configuration with this name.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Key</p></td><td><div><div><p>String</p></div></div></td><td><p>Key to use for ZADD</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Value</p></td><td><div><div><p>String</p></div></div></td><td><p>The value to set.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>Score</p></td><td><div><div><p>Number</p></div></div></td><td><p>Score to use for the value</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Must Succeed</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>If <code>true</code>, ensures that adding to the set is successful (that is, no pre-existing identical value is in the set)</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>Name of the configuration to use to execute this component.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable that stores the operation’s output</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Expression that evaluates against the operation’s output. The expression outcome is stored in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>Error Mappings</p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><p>Set of error mappings</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Redis Configuration](#redis)

#### Throws

- REDIS:CONNECTIVITY

- REDIS:INVALID\_CONFIGURATION

- REDIS:INVALID\_REQUEST\_DATA

- REDIS:INVALID\_STRUCTURE\_FOR\_INPUT\_DATA

- REDIS:RETRY\_EXHAUSTED

- REDIS:UNKNOWN

- REDIS:UNABLE\_TO\_UNSUBSCRIBE

### Decrement

`<redis:decrement>`

Decrements the number stored at key by step. If the key does not exist, it is set to 0 before
performing the operation. An error is returned if the key contains a value of the wrong type or
contains data that cannot be represented as integer.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name for this configuration. Connectors reference the configuration with this name.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Key</p></td><td><div><div><p>String</p></div></div></td><td><p>Key to use for DECR.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Step</p></td><td><div><div><p>Number</p></div></div></td><td><p>Step used for the increment.</p></td><td><p>1</p></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>Name of the configuration to use to execute this component.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable that stores the operation’s output</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Expression that evaluates against the operation’s output. The expression outcome is stored in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>Error Mappings</p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><p>Set of error mappings</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Number</p></td></tr></tbody></table>

### For Configurations

- [Redis Configuration](#redis)

#### Throws

- REDIS:CONNECTIVITY

- REDIS:INVALID\_CONFIGURATION

- REDIS:INVALID\_REQUEST\_DATA

- REDIS:INVALID\_STRUCTURE\_FOR\_INPUT\_DATA

- REDIS:RETRY\_EXHAUSTED

- REDIS:UNKNOWN

- REDIS:UNABLE\_TO\_UNSUBSCRIBE

### Del

`<redis:del>`

Remove the specified key. A key is ignored if it does not exist.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name for this configuration. Connectors reference the configuration with this name.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Key</p></td><td><div><div><p>String</p></div></div></td><td><p>Key to use for DEL</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>Name of the configuration to use to execute this component.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable that stores the operation’s output</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression that evaluates against the operation’s output. The outcome of the expression is stored in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>Error Mappings</p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><p>Set of error mappings</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Number</p></td></tr></tbody></table>

### For Configurations

- [Redis Configuration](#redis)

#### Throws

- REDIS:CONNECTIVITY

- REDIS:INVALID\_CONFIGURATION

- REDIS:INVALID\_REQUEST\_DATA

- REDIS:INVALID\_STRUCTURE\_FOR\_INPUT\_DATA

- REDIS:RETRY\_EXHAUSTED

- REDIS:UNKNOWN

- REDIS:UNABLE\_TO\_UNSUBSCRIBE

### Exists

`<redis:exists>`

Test if the specified key exists.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name for this configuration. Connectors reference the configuration with this name.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Key</p></td><td><div><div><p>String</p></div></div></td><td><p>Key to use for EXISTS</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>Name of the configuration to use to execute this component.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable that stores the operation’s output</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Expression that evaluates against the operation’s output. The expression outcome is stored in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>Error Mappings</p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><p>Set of error mappings</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Boolean</p></td></tr></tbody></table>

### For Configurations

- [Redis Configuration](#redis)

#### Throws

- REDIS:CONNECTIVITY

- REDIS:INVALID\_CONFIGURATION

- REDIS:INVALID\_REQUEST\_DATA

- REDIS:INVALID\_STRUCTURE\_FOR\_INPUT\_DATA

- REDIS:RETRY\_EXHAUSTED

- REDIS:UNKNOWN

- REDIS:UNABLE\_TO\_UNSUBSCRIBE

### Expire

`<redis:expire>`

Set a timeout on the specified key.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name for this configuration. Connectors reference the configuration with this name.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Key</p></td><td><div><div><p>String</p></div></div></td><td><p>The key in the sorted set.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Seconds</p></td><td><div><div><p>Number</p></div></div></td><td><p>The time to live in seconds.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>Name of the configuration to use to execute this component.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable that stores the operation’s output</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Expression that evaluates against the operation’s output. The expression outcome is stored in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>Error Mappings</p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><p>Set of error mappings</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Boolean</p></td></tr></tbody></table>

### For Configurations

- [Redis Configuration](#redis)

#### Throws

- REDIS:CONNECTIVITY

- REDIS:INVALID\_CONFIGURATION

- REDIS:INVALID\_REQUEST\_DATA

- REDIS:INVALID\_STRUCTURE\_FOR\_INPUT\_DATA

- REDIS:RETRY\_EXHAUSTED

- REDIS:UNKNOWN

- REDIS:UNABLE\_TO\_UNSUBSCRIBE

### Expire At

`<redis:expire-at>`

Set a timeout in the form of a UNIX timestamp (number of seconds elapsed since 1 Jan 1970) on the
specified key.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name for this configuration. Connectors reference the configuration with this name.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Key</p></td><td><div><div><p>String</p></div></div></td><td><p>The key in the sorted set.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Unix Time</p></td><td><div><div><p>Number</p></div></div></td><td><p>The UNIX timestamp in seconds.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>Name of the configuration to use to execute this component.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable that stores the operation’s output</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Expression that evaluates against the operation’s output. The expression outcome is stored in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>Error Mappings</p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><p>Set of error mappings</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Boolean</p></td></tr></tbody></table>

### For Configurations

- [Redis Configuration](#redis)

#### Throws

- REDIS:CONNECTIVITY

- REDIS:INVALID\_CONFIGURATION

- REDIS:INVALID\_REQUEST\_DATA

- REDIS:INVALID\_STRUCTURE\_FOR\_INPUT\_DATA

- REDIS:RETRY\_EXHAUSTED

- REDIS:UNKNOWN

- REDIS:UNABLE\_TO\_UNSUBSCRIBE

### Get

`<redis:get>`

Get the value of the specified key. If the key does not exist, a null value is returned.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name for this configuration. Connectors reference the configuration with this name.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Key</p></td><td><div><div><p>String</p></div></div></td><td><p>Key to use for GET</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>Name of the configuration to use to execute this component.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable that stores the operation’s output</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Expression that evaluates against the operation’s output. The expression outcome is stored in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>Error Mappings</p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><p>Set of error mappings</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Redis Configuration](#redis)

#### Throws

- REDIS:CONNECTIVITY

- REDIS:INVALID\_CONFIGURATION

- REDIS:INVALID\_REQUEST\_DATA

- REDIS:INVALID\_STRUCTURE\_FOR\_INPUT\_DATA

- REDIS:RETRY\_EXHAUSTED

- REDIS:UNKNOWN

- REDIS:UNABLE\_TO\_UNSUBSCRIBE

### Get All From Hash

`<redis:get-all-from-hash>`

Get all fields and values of the hash stored at the specified key. If the field or the hash don’t
exist, a null value is returned.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name for this configuration. Connectors reference the configuration with this name.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Key</p></td><td><div><div><p>String</p></div></div></td><td><p>Key to use for HGETALL</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>Name of the configuration to use to execute this component.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable that stores the operation’s output</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Expression that evaluates against the operation’s output. The expression outcome is stored in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>Error Mappings</p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><p>Set of error mappings</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Object</p></td></tr></tbody></table>

### For Configurations

- [Redis Configuration](#redis)

#### Throws

- REDIS:CONNECTIVITY

- REDIS:INVALID\_CONFIGURATION

- REDIS:INVALID\_REQUEST\_DATA

- REDIS:INVALID\_STRUCTURE\_FOR\_INPUT\_DATA

- REDIS:RETRY\_EXHAUSTED

- REDIS:UNKNOWN

- REDIS:UNABLE\_TO\_UNSUBSCRIBE

### Get From Hash

`<redis:get-from-hash>`

Get the value stored at the specified field in the hash at the specified key. If the field or the
hash don’t exist, a null value is returned.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name for this configuration. Connectors reference the configuration with this name.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Key</p></td><td><div><div><p>String</p></div></div></td><td><p>Key to use for HGET</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Field</p></td><td><div><div><p>String</p></div></div></td><td><p>Field to use for HGET</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>Name of the configuration to use to execute this component.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable that stores the operation’s output</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Expression that evaluates against the operation’s output. The expression outcome is stored in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>Error Mappings</p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><p>Set of error mappings</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Redis Configuration](#redis)

#### Throws

- REDIS:CONNECTIVITY

- REDIS:INVALID\_CONFIGURATION

- REDIS:INVALID\_REQUEST\_DATA

- REDIS:INVALID\_STRUCTURE\_FOR\_INPUT\_DATA

- REDIS:RETRY\_EXHAUSTED

- REDIS:UNKNOWN

- REDIS:UNABLE\_TO\_UNSUBSCRIBE

### Get Range By Index

`<redis:get-range-by-index>`

Retrieve a range of values from the sorted set stored at the specified key. The range of values is
defined by indices in the sorted set and sorted as desired.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name for this configuration. Connectors reference the configuration with this name.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Key</p></td><td><div><div><p>String</p></div></div></td><td><p>Key to use for ZRANGE/ZREVRANGE</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Start</p></td><td><div><div><p>Number</p></div></div></td><td><p>Range start index</p></td><td></td><td><p>x</p></td></tr><tr><td><p>End</p></td><td><div><div><p>Number</p></div></div></td><td><p>Range end index</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Ascending Order</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Index order for sorting the range. If the parameter is set to <code>true</code>, the range is sorted in ascending order. If the parameter is set to <code>false</code>, the range is sorted in descending order.</p></td><td><p>true</p></td><td></td></tr><tr><td><p>Output Mime Type</p></td><td><div><div><p>String</p></div></div></td><td><p>The MIME type of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>Name of the configuration to use to execute this component.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable that stores the operation’s output</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Expression that evaluates against the operation’s output. The expression outcome is stored in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>Error Mappings</p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><p>Set of error mappings</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Array of String</p></td></tr></tbody></table>

### For Configurations

- [Redis Configuration](#redis)

#### Throws

- REDIS:CONNECTIVITY

- REDIS:INVALID\_CONFIGURATION

- REDIS:INVALID\_REQUEST\_DATA

- REDIS:INVALID\_STRUCTURE\_FOR\_INPUT\_DATA

- REDIS:RETRY\_EXHAUSTED

- REDIS:UNKNOWN

- REDIS:UNABLE\_TO\_UNSUBSCRIBE

### Get Range By Score

`<redis:get-range-by-score>`

Retrieve a range of values from the sorted set stored at the specified key. The range of values is
defined by scores in the sorted set and sorted as desired.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name for this configuration. Connectors reference the configuration with this name.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Key</p></td><td><div><div><p>String</p></div></div></td><td><p>Key to use for ZRANGEBYSCORE and ZREVRANGEBYSCORE</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Min</p></td><td><div><div><p>Number</p></div></div></td><td><p>Range start score</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Max</p></td><td><div><div><p>Number</p></div></div></td><td><p>Range end score</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Ascending Order</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Score order for sorting the range. If the parameter is set to <code>true</code>, the range is sorted in ascending order. If the parameter is set to <code>false</code>, the range is sorted in descending order.</p></td><td><p>true</p></td><td></td></tr><tr><td><p>Output Mime Type</p></td><td><div><div><p>String</p></div></div></td><td><p>The MIME type of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>Name of the configuration to use to execute this component.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable that stores the operation’s output</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Expression that evaluates against the operation’s output. The expression outcome is stored in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>Error Mappings</p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><p>Set of error mappings</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Array of String</p></td></tr></tbody></table>

### For Configurations

- [Redis Configuration](#redis)

#### Throws

- REDIS:CONNECTIVITY

- REDIS:INVALID\_CONFIGURATION

- REDIS:INVALID\_REQUEST\_DATA

- REDIS:INVALID\_STRUCTURE\_FOR\_INPUT\_DATA

- REDIS:RETRY\_EXHAUSTED

- REDIS:UNKNOWN

- REDIS:UNABLE\_TO\_UNSUBSCRIBE

### Get TTL

`<redis:get-ttl>`

Get the remaining time to live of a volatile key, in seconds.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name for this configuration. Connectors reference the configuration with this name.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Key</p></td><td><div><div><p>String</p></div></div></td><td><p>The key in the sorted set.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>Name of the configuration to use to execute this component.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable that stores the operation’s output</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Expression that evaluates against the operation’s output. The expression outcome is stored in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>Error Mappings</p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><p>Set of error mappings</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Number</p></td></tr></tbody></table>

### For Configurations

- [Redis Configuration](#redis)

#### Throws

- REDIS:CONNECTIVITY

- REDIS:INVALID\_CONFIGURATION

- REDIS:INVALID\_REQUEST\_DATA

- REDIS:INVALID\_STRUCTURE\_FOR\_INPUT\_DATA

- REDIS:RETRY\_EXHAUSTED

- REDIS:UNKNOWN

- REDIS:UNABLE\_TO\_UNSUBSCRIBE

### Increment

`<redis:increment>`

Increments the number stored at key by step. If the key does not exist, it is set to 0 before
performing the operation. An error is returned if the key contains a value of the wrong type or
contains data that can not be represented as integer.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name for this configuration. Connectors reference the configuration with this name.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Key</p></td><td><div><div><p>String</p></div></div></td><td><p>Key to use for INCR.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Step</p></td><td><div><div><p>Number</p></div></div></td><td><p>Step used for the increment.</p></td><td><p>1</p></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>Name of the configuration to use to execute this component.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable that stores the operation’s output</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Expression that evaluates against the operation’s output. The expression outcome is stored in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>Error Mappings</p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><p>Set of error mappings</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Number</p></td></tr></tbody></table>

### For Configurations

- [Redis Configuration](#redis)

#### Throws

- REDIS:CONNECTIVITY

- REDIS:INVALID\_CONFIGURATION

- REDIS:INVALID\_REQUEST\_DATA

- REDIS:INVALID\_STRUCTURE\_FOR\_INPUT\_DATA

- REDIS:RETRY\_EXHAUSTED

- REDIS:UNKNOWN

- REDIS:UNABLE\_TO\_UNSUBSCRIBE

### Increment Hash

`<redis:increment-hash>`

Increments the number stored at field in the hash stored at key by increment. If the key does not
exist, a new key holding a hash is created. If field does not exist, the value is set to `0` before
the operation is performed.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name for this configuration. Connectors reference the configuration with this name.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Key</p></td><td><div><div><p>String</p></div></div></td><td><p>Key to use for HGET</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Field</p></td><td><div><div><p>String</p></div></div></td><td><p>Field to use for HGET</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Step</p></td><td><div><div><p>Number</p></div></div></td><td><p>Step used for the increment.</p></td><td><p>1</p></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>Name of the configuration to use to execute this component.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable that stores the operation’s output</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Expression that evaluates against the operation’s output. The expression outcome is stored in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>Error Mappings</p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><p>Set of error mappings</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Number</p></td></tr></tbody></table>

### For Configurations

- [Redis Configuration](#redis)

#### Throws

- REDIS:CONNECTIVITY

- REDIS:INVALID\_CONFIGURATION

- REDIS:INVALID\_REQUEST\_DATA

- REDIS:INVALID\_STRUCTURE\_FOR\_INPUT\_DATA

- REDIS:RETRY\_EXHAUSTED

- REDIS:UNKNOWN

- REDIS:UNABLE\_TO\_UNSUBSCRIBE

### Increment Sorted Set

`<redis:increment-sorted-set>`

Increments the score of member in the sorted set stored at key by increment. If member does not
exist in the sorted set, it is added with increment as its score (as if its previous score was
`0.0`). If the key does not exist, a new sorted set with the specified member as its sole member is
created.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name for this configuration. Connectors reference the configuration with this name.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Key</p></td><td><div><div><p>String</p></div></div></td><td><p>The key in the sorted set.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Value</p></td><td><div><div><p>String</p></div></div></td><td><p>The value to set.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>Step</p></td><td><div><div><p>Number</p></div></div></td><td><p>The step to use to increment the score.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>Name of the configuration to use to execute this component.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable that stores the operation’s output</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Expression that evaluates against the operation’s output. The expression outcome is stored in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>Error Mappings</p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><p>Set of error mappings</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Number</p></td></tr></tbody></table>

### For Configurations

- [Redis Configuration](#redis)

#### Throws

- REDIS:CONNECTIVITY

- REDIS:INVALID\_CONFIGURATION

- REDIS:INVALID\_REQUEST\_DATA

- REDIS:INVALID\_STRUCTURE\_FOR\_INPUT\_DATA

- REDIS:RETRY\_EXHAUSTED

- REDIS:UNKNOWN

- REDIS:UNABLE\_TO\_UNSUBSCRIBE

### Persist

`<redis:persist>`

Undo an expire or expireAt, turning the volatile key into a normal key.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name for this configuration. Connectors reference the configuration with this name.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Key</p></td><td><div><div><p>String</p></div></div></td><td><p>The key in the sorted set.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>Name of the configuration to use to execute this component.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable that stores the operation’s output</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Expression that evaluates against the operation’s output. The expression outcome is stored in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>Error Mappings</p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><p>Set of error mappings</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Boolean</p></td></tr></tbody></table>

### For Configurations

- [Redis Configuration](#redis)

#### Throws

- REDIS:CONNECTIVITY

- REDIS:INVALID\_CONFIGURATION

- REDIS:INVALID\_REQUEST\_DATA

- REDIS:INVALID\_STRUCTURE\_FOR\_INPUT\_DATA

- REDIS:RETRY\_EXHAUSTED

- REDIS:UNKNOWN

- REDIS:UNABLE\_TO\_UNSUBSCRIBE

### Pop From List

`<redis:pop-from-list>`

Pop a value from the desired side of the list stored at the specified key.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name for this configuration. Connectors reference the configuration with this name.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Key</p></td><td><div><div><p>String</p></div></div></td><td><p>Key to use for LPOP/RPOP</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Pop Left</p></td><td><div><div><p>boolean</p></div></div></td><td><p>The side from which to pop the value. If the parameter is <code>true</code>, the value is popped from the left side. If the parameter is <code>false</code>, the value is popped from the right side.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>Name of the configuration to use to execute this component.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable that stores the operation’s output</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Expression that evaluates against the operation’s output. The expression outcome is stored in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>Error Mappings</p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><p>Set of error mappings</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Redis Configuration](#redis)

#### Throws

- REDIS:CONNECTIVITY

- REDIS:INVALID\_CONFIGURATION

- REDIS:INVALID\_REQUEST\_DATA

- REDIS:INVALID\_STRUCTURE\_FOR\_INPUT\_DATA

- REDIS:RETRY\_EXHAUSTED

- REDIS:UNKNOWN

- REDIS:UNABLE\_TO\_UNSUBSCRIBE

### Pop From Set

`<redis:pop-from-set>`

Pops a random value from the set stored at the specified key.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name for this configuration. Connectors reference the configuration with this name.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Key</p></td><td><div><div><p>String</p></div></div></td><td><p>Key to use for SPOP</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>Name of the configuration to use to execute this component.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable that stores the operation’s output</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Expression that evaluates against the operation’s output. The expression outcome is stored in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>Error Mappings</p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><p>Set of error mappings</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Redis Configuration](#redis)

#### Throws

- REDIS:CONNECTIVITY

- REDIS:INVALID\_CONFIGURATION

- REDIS:INVALID\_REQUEST\_DATA

- REDIS:INVALID\_STRUCTURE\_FOR\_INPUT\_DATA

- REDIS:RETRY\_EXHAUSTED

- REDIS:UNKNOWN

- REDIS:UNABLE\_TO\_UNSUBSCRIBE

### Publish

`<redis:publish>`

Publish the message payload to the specified channel.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name for this configuration. Connectors reference the configuration with this name.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Channel</p></td><td><div><div><p>String</p></div></div></td><td><p>Destination of the published message</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Message</p></td><td><div><div><p>String</p></div></div></td><td><p>The message to publish.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>Name of the configuration to use to execute this component.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable that stores the operation’s output</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Expression that evaluates against the operation’s output. The expression outcome is stored in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>Error Mappings</p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><p>Set of error mappings</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Boolean</p></td></tr></tbody></table>

### For Configurations

- [Redis Configuration](#redis)

#### Throws

- REDIS:CONNECTIVITY

- REDIS:INVALID\_CONFIGURATION

- REDIS:INVALID\_REQUEST\_DATA

- REDIS:INVALID\_STRUCTURE\_FOR\_INPUT\_DATA

- REDIS:RETRY\_EXHAUSTED

- REDIS:UNKNOWN

- REDIS:UNABLE\_TO\_UNSUBSCRIBE

### Push To List

`<redis:push-to-list>`

Push the message payload to the desired side (LEFT or RIGHT) of the list stored at the specified
key. If the key does not exist, a new key holding a list is created as long as ifExists is `false`.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name for this configuration. Connectors reference the configuration with this name.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Key</p></td><td><div><div><p>String</p></div></div></td><td><p>Key to use for LPUSH or RPUSH, or LPUSHX or RPUSHX.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Value</p></td><td><div><div><p>String</p></div></div></td><td><p>The value to push.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>Push Left</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Side that receives the pushed payload. If the parameter is true, push the payload on the left side. If the parameter is <code>false</code>, push the payload on the right side.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>If Exists</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>If the parameter is <code>true</code>, execute LPUSHX or RPUSHX. If the parameter is <code>false</code>, execute LPUSH or RPUSH.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>Name of the configuration to use to execute this component.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable that stores the operation’s output</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Expression that evaluates against the operation’s output. The expression outcome is stored in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>Error Mappings</p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><p>Set of error mappings</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Redis Configuration](#redis)

#### Throws

- REDIS:CONNECTIVITY

- REDIS:INVALID\_CONFIGURATION

- REDIS:INVALID\_REQUEST\_DATA

- REDIS:INVALID\_STRUCTURE\_FOR\_INPUT\_DATA

- REDIS:RETRY\_EXHAUSTED

- REDIS:UNKNOWN

- REDIS:UNABLE\_TO\_UNSUBSCRIBE

### Random Member From Set

`<redis:random-member-from-set>`

Reads a random value from the set stored at the specified key.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name for this configuration. Connectors reference the configuration with this name.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Key</p></td><td><div><div><p>String</p></div></div></td><td><p>Key to use for SRANDMEMBER</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>Name of the configuration to use to execute this component.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable that stores the operation’s output</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Expression that evaluates against the operation’s output. The expression outcome is stored in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>Error Mappings</p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><p>Set of error mappings</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Redis Configuration](#redis)

#### Throws

- REDIS:CONNECTIVITY

- REDIS:INVALID\_CONFIGURATION

- REDIS:INVALID\_REQUEST\_DATA

- REDIS:INVALID\_STRUCTURE\_FOR\_INPUT\_DATA

- REDIS:RETRY\_EXHAUSTED

- REDIS:UNKNOWN

- REDIS:UNABLE\_TO\_UNSUBSCRIBE

### Range From List

`<redis:range-from-list>`

Returns the specified range of elements from an existing list.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name for this configuration. Connectors reference the configuration with this name.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Key</p></td><td><p>String</p></td><td><p>Key of the list from which to return elements</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Start</p></td><td><div><div><p>Number</p></div></div></td><td><p>Zero-based index at which the range starts. A negative value indicates that the offset starts at the end of the list.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Stop</p></td><td><div><div><p>Number</p></div></div></td><td><p>Zero-based index at which the range ends. A negative value indicates that the offset starts at the end of the list.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Output Mime Type</p></td><td><div><div><p>String</p></div></div></td><td><p>The MIME type of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>Name of the configuration to use to execute this component.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Expression that evaluates against the operation’s output. The expression outcome is stored in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>Error Mappings</p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><p>Set of error mappings</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Array of String</p></td></tr></tbody></table>

### For Configurations

- [Redis Configuration](#redis)

#### Throws

- REDIS:CONNECTIVITY

- REDIS:INVALID\_REQUEST\_DATA

- REDIS:INVALID\_CONFIGURATION

- REDIS:INVALID\_STRUCTURE\_FOR\_INPUT\_DATA

- REDIS:RETRY\_EXHAUSTED

- REDIS:UNKNOWN

- REDIS:UNABLE\_TO\_UNSUBSCRIBE

### Set

`<redis:set>`

Set the key to hold the payload. If **If Not Exists** is `false` and the key already holds a value,
the value is overwritten regardless of its type. If **If Not Exists** is `true` and the key already
exists, the operation returns null, leaves the existing value unchanged, and does not update the
key’s TTL. TTL is applied only when the write succeeds.

> [!NOTE] Starting with Redis Connector 5.8, a **Set** with **If Not Exists** set to `true` returns
> null when the key already exists. Redis Connector 5.7 and earlier raised `REDIS:UNKNOWN` for that
> no-op. Overwrite (`If Not Exists` = `false`) still raises `REDIS:UNKNOWN` when the server returns
> a genuine null response.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name for this configuration. Connectors reference the configuration with this name.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Key</p></td><td><div><div><p>String</p></div></div></td><td><p>Key used to store payload</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Value</p></td><td><div><div><p>String</p></div></div></td><td><p>The value to set.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>Expire</p></td><td><div><div><p>Number</p></div></div></td><td><p>Set a timeout on the specified key in seconds. After the timeout the key is automatically deleted by the server. A key with an associated timeout is said to be volatile in Redis terminology.</p></td><td></td><td></td></tr><tr><td><p>If Not Exists</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>If <code>true</code>, execute SETNX on the Redis server. If the key already exists, the operation returns null and does not change the existing value or TTL. If <code>false</code>, execute SET.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>Name of the configuration to use to execute this component.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable that stores the operation’s output</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Expression that evaluates against the operation’s output. The expression outcome is stored in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>Error Mappings</p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><p>Set of error mappings</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Redis Configuration](#redis)

#### Throws

- REDIS:CONNECTIVITY

- REDIS:INVALID\_CONFIGURATION

- REDIS:INVALID\_REQUEST\_DATA

- REDIS:INVALID\_STRUCTURE\_FOR\_INPUT\_DATA

- REDIS:RETRY\_EXHAUSTED

- REDIS:UNKNOWN

- REDIS:UNABLE\_TO\_UNSUBSCRIBE

### Set In Hash

`<redis:set-in-hash>`

Set the specified hash field to the message payload. If the key does not exist, a new key holding a
hash is created as long as ifNotExists is true.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name for this configuration. Connectors reference the configuration with this name.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Key</p></td><td><div><div><p>String</p></div></div></td><td><p>Key to use for HSET</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Value</p></td><td><div><div><p>String</p></div></div></td><td><p>The value to set.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>Field</p></td><td><div><div><p>String</p></div></div></td><td><p>Field to use for HSET</p></td><td></td><td></td></tr><tr><td><p>If Not Exists</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>If <code>true</code> execute HSETNX, otherwise HSET.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>Name of the configuration to use to execute this component.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable that stores the operation’s output</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression that evaluates against the operation’s output. The outcome of the expression is stored in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>Error Mappings</p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><p>Set of error mappings</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Redis Configuration](#redis)

#### Throws

- REDIS:CONNECTIVITY

- REDIS:INVALID\_CONFIGURATION

- REDIS:INVALID\_REQUEST\_DATA

- REDIS:INVALID\_STRUCTURE\_FOR\_INPUT\_DATA

- REDIS:RETRY\_EXHAUSTED

- REDIS:UNKNOWN

- REDIS:UNABLE\_TO\_UNSUBSCRIBE

### Trim From List

`<redis:trim-from-list>`

Modify an existing list so that it contains only the specified range of elements.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name for this configuration. Connectors reference the configuration with this name.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Key</p></td><td><p>String</p></td><td><p>Key of the list to modify</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Start</p></td><td><div><div><p>Number</p></div></div></td><td><p>Zero-based index at which the range starts. A negative value indicates that the offset starts at the end of the list.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Stop</p></td><td><div><div><p>Number</p></div></div></td><td><p>Zero-based index at which the range ends. A negative value indicates that the offset starts at the end of the list.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>Name of the configuration to use to execute this component.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Expression that evaluates against the operation’s output. The outcome of the expression is stored in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>Error Mappings</p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><p>Set of error mappings</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Redis Configuration](#redis)

#### Throws

- REDIS:CONNECTIVITY

- REDIS:INVALID\_REQUEST\_DATA

- REDIS:INVALID\_CONFIGURATION

- REDIS:INVALID\_STRUCTURE\_FOR\_INPUT\_DATA

- REDIS:RETRY\_EXHAUSTED

- REDIS:UNKNOWN

- REDIS:UNABLE\_TO\_UNSUBSCRIBE

## Types

### TLS

Configures TLS to provide secure communications for the Mule app.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Enabled Protocols</p></td><td><div><div><p>String</p></div></div></td><td><p>A comma-separated list of protocols enabled for this context.</p></td><td></td><td></td></tr><tr><td><p>Enabled Cipher Suites</p></td><td><div><div><p>String</p></div></div></td><td><p>A comma-separated list of cipher suites enabled for this context.</p></td><td></td><td></td></tr><tr><td><p>Trust Store</p></td><td><div><div><p><a href="#TrustStore">Truststore</a></p></div></div></td><td><p>Configures the TLS truststore.</p></td><td></td><td></td></tr><tr><td><p>Key Store</p></td><td><div><div><p><a href="#KeyStore">Keystore</a></p></div></div></td><td><p>Configures the TLS keystore.</p></td><td></td><td></td></tr><tr><td><p>Revocation Check</p></td><td><div><div><ul><li><p><a href="#standard-revocation-check">Standard Revocation Check</a></p></li><li><p><a href="#custom-ocsp-responder">Custom OCSP Responder</a></p></li><li><p><a href="#crl-file">CRL File</a></p></li></ul></div></div></td><td></td><td></td><td></td></tr></tbody></table>

### Truststore

Configures the truststore for TLS.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Path</p></td><td><div><div><p>String</p></div></div></td><td><p>Path to the truststore. Mule resolves the path relative to the current classpath and file system.</p></td><td></td><td></td></tr><tr><td><p>Password</p></td><td><div><div><p>String</p></div></div></td><td><p>Password used to protect the truststore.</p></td><td></td><td></td></tr><tr><td><p>Type</p></td><td><div><div><p>String</p></div></div></td><td><p>Type of store.</p></td><td></td><td></td></tr><tr><td><p>Algorithm</p></td><td><div><div><p>String</p></div></div></td><td><p>Encryption algorithm that the truststore uses.</p></td><td></td><td></td></tr><tr><td><p>Insecure</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>If <code>true</code>, Mule stops performing certificate validations. Setting this to <code>true</code> can make connections vulnerable to attacks.</p></td><td></td><td></td></tr></tbody></table>

### Keystore

Configures the keystore for the TLS protocol. The keystore you generate contains a private key and a
public certificate.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Path</p></td><td><div><div><p>String</p></div></div></td><td><p>Path to the keystore. Mule resolves the path relative to the current classpath and file system.</p></td><td></td><td></td></tr><tr><td><p>Type</p></td><td><div><div><p>String</p></div></div></td><td><p>Type of store.</p></td><td></td><td></td></tr><tr><td><p>Alias</p></td><td><div><div><p>String</p></div></div></td><td><p>Alias of the key to use when the keystore contains multiple private keys. By default, Mule uses the first key in the file.</p></td><td></td><td></td></tr><tr><td><p>Key Password</p></td><td><div><div><p>String</p></div></div></td><td><p>Password used to protect the private key.</p></td><td></td><td></td></tr><tr><td><p>Password</p></td><td><div><div><p>String</p></div></div></td><td><p>Password used to protect the keystore.</p></td><td></td><td></td></tr><tr><td><p>Algorithm</p></td><td><div><div><p>String</p></div></div></td><td><p>Encryption algorithm that the keystore uses.</p></td><td></td><td></td></tr></tbody></table>

### Standard Revocation Check

Configures standard revocation checks for TLS certificates.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Only End Entities</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Which elements to verify in the certificate chain:</p><p>* <code>true</code></p><p>Verify only the last element in the certificate chain.</p><p>* <code>false</code></p><p>Verify all elements in the certificate chain.</p></td><td></td><td></td></tr><tr><td><p>Prefer Crls</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>How to check certificate validity:</p><p>* <code>true</code></p><p>Check the Certification Revocation List (CRL) for certificate validity.</p><p>* <code>false</code></p><p>Use the Online Certificate Status Protocol (OCSP) to check certificate validity.</p></td><td></td><td></td></tr><tr><td><p>No Fallback</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether to use the secondary method to check certificate validity:</p><p>* <code>true</code></p><p>Use the method that wasn’t specified in the <strong>Prefer Crls</strong> field (the secondary method) to check certificate validity.</p><p>* <code>false</code></p><p>Do not use the secondary method to check certificate validity.</p></td><td></td><td></td></tr><tr><td><p>Soft Fail</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>What to do if the revocation server can’t be reached or is busy:</p><p>* <code>true</code></p><p>Avoid verification failure.</p><p>* <code>false</code></p><p>Allow the verification to fail.</p></td><td></td><td></td></tr></tbody></table>

### Custom OCSP Responder

Configures a custom OCSP responder for certification revocation checks.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Url</p></td><td><div><div><p>String</p></div></div></td><td><p>URL of the OCSP responder.</p></td><td></td><td></td></tr><tr><td><p>Cert Alias</p></td><td><div><div><p>String</p></div></div></td><td><p>Alias of the signing certificate for the OCSP response. If specified, the alias must be in the truststore.</p></td><td></td><td></td></tr></tbody></table>

### CRL File

Specifies the location of the certification revocation list (CRL) file.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Path</p></td><td><div><div><p>String</p></div></div></td><td><p>Path to the CRL file.</p></td><td></td><td></td></tr></tbody></table>

### Reconnection

Configures a reconnection strategy for an operation.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Fails Deployment</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>When the application is deployed, a connectivity test is performed on all connectors. If set to <code>true</code>, deployment fails if the test doesn’t pass after exhausting the associated reconnection strategy.</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>Reconnection strategy to use.</p></td><td></td><td></td></tr></tbody></table>

### Reconnect

Configures a standard reconnection strategy, which specifies how often to reconnect and how many
reconnection attempts the connector source or operation can make.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Frequency</p></td><td><div><div><p>Number</p></div></div></td><td><p>How often to attempt to reconnect, in milliseconds.</p></td><td></td><td></td></tr><tr><td><p>Blocking</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>If <code>false</code>, the reconnection strategy runs in a separate, non-blocking thread.</p></td><td></td><td></td></tr><tr><td><p>Count</p></td><td><div><div><p>Number</p></div></div></td><td><p>How many reconnection attempts the Mule app can make.</p></td><td></td><td></td></tr></tbody></table>

### Reconnect Forever

Configures a forever reconnection strategy by which the connector source or operation attempts to
reconnect at a specified frequency for as long as the Mule app runs.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Frequency</p></td><td><div><div><p>Number</p></div></div></td><td><p>How often to attempt to reconnect, in milliseconds.</p></td><td></td><td></td></tr><tr><td><p>Blocking</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>If <code>false</code>, the reconnection strategy runs in a separate, non-blocking thread.</p></td><td></td><td></td></tr></tbody></table>

### Expiration Policy

Configures an expiration policy strategy.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Max Idle Time</p></td><td><div><div><p>Number</p></div></div></td><td><p>Configures the maximum amount of time that a dynamic configuration instance can remain idle before Mule considers it eligible for expiration.</p></td><td></td><td></td></tr><tr><td><p>Time Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>Max Idle Time</strong> field.</p></td><td></td><td></td></tr></tbody></table>

### Subscribe Channel Attributes

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Channel</p></td><td><div><div><p>String</p></div></div></td><td></td><td></td><td></td></tr></tbody></table>

### Repeatable In Memory Stream

Configures the in-memory streaming strategy by which the request fails if the data exceeds the MAX
buffer size. Always run performance tests to find the optimal buffer size for your specific use
case.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Initial Buffer Size</p></td><td><div><div><p>Number</p></div></div></td><td><p>Initial amount of memory to allocate to the data stream. If the streamed data exceeds this value, the buffer expands by <strong>Buffer Size Increment</strong>, with an upper limit of <strong>Max In Memory Size value</strong>.</p></td><td></td><td></td></tr><tr><td><p>Buffer Size Increment</p></td><td><div><div><p>Number</p></div></div></td><td><p>This is by how much the buffer size expands if it exceeds its initial size. Setting a value of zero or lower means that the buffer should not expand, meaning that a STREAM_MAXIMUM_SIZE_EXCEEDED error is raised when the buffer gets full.</p></td><td></td><td></td></tr><tr><td><p>Max Buffer Size</p></td><td><div><div><p>Number</p></div></div></td><td><p>Maximum size of the buffer. If the buffer size exceeds this value, Mule raises a <code>STREAM_MAXIMUM_SIZE_EXCEEDED</code> error. A value of less than or equal to <code>0</code> means no limit.</p></td><td></td><td></td></tr><tr><td><p>Buffer Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>BYTE</p></li><li><p>KB</p></li><li><p>MB</p></li><li><p>GB</p></li></ul></div></div></td><td><p>Unit for the <strong>Initial Buffer Size</strong>, <strong>Buffer Size Increment</strong>, and <strong>Buffer Unit</strong> fields.</p></td><td></td><td></td></tr></tbody></table>

### Repeatable File Store Stream

Configures the repeatable file-store streaming strategy by which Mule keeps a portion of the stream
content in memory. If the stream content is larger than the configured buffer size, Mule backs up
the buffer’s content to disk and then clears the memory.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>In Memory Size</p></td><td><div><div><p>Number</p></div></div></td><td><p>Maximum amount of memory that the stream can use for data. If the amount of memory exceeds this value, Mule buffers the content to disk. To optimize performance:</p><p>* Configure a larger buffer size to avoid the number of times Mule needs to write the buffer on disk. This increases performance, but it also limits the number of concurrent requests your application can process, because it requires additional memory.</p><p>* Configure a smaller buffer size to decrease memory load at the expense of response time.</p></td><td></td><td></td></tr><tr><td><p>Buffer Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>BYTE</p></li><li><p>KB</p></li><li><p>MB</p></li><li><p>GB</p></li></ul></div></div></td><td><p>Unit for the <strong>In Memory Size</strong> field.</p></td><td></td><td></td></tr></tbody></table>

### Non-repeatable Stream

Disables the repeatable stream functionality and use non-repeatable streams to have less performance
overhead, memory use, and cost.

### Redelivery Policy

Configures the redelivery policy for executing requests that generate errors. You can add a
redelivery policy to any source in a flow.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Max Redelivery Count</p></td><td><div><div><p>Number</p></div></div></td><td><p>Maximum number of times that a redelivered request can be processed unsuccessfully before returning a REDELIVERY_EXHAUSTED error.</p></td><td></td><td></td></tr><tr><td><p>Message Digest Algorithm</p></td><td><div><div><p>String</p></div></div></td><td><p>Secure hashing algorithm to use if the <strong>Use Secure Hash</strong> field is <code>true</code>. If the payload of the message is a Java object, Mule ignores this value and returns the value that the payload’s <code>hashCode()</code> returned.</p></td><td></td><td></td></tr><tr><td><p>Message Identifier</p></td><td><div><div><p><a href="#RedeliveryPolicyMessageIdentifier">Redelivery Policy Message Identifier</a></p></div></div></td><td><p>One or more expressions that determine if a message was redelivered. This property can be set only if the <strong>Use Secure Hash</strong> field is <code>false</code>.</p></td><td></td><td></td></tr><tr><td><p>Object Store</p></td><td><div><div><p>Object Store</p></div></div></td><td><p>Configures the object store that stores the redelivery counter for each message.</p></td><td></td><td></td></tr></tbody></table>

### Redelivery Policy Message Identifier

Configures how to identify a redelivered message and how to find out when the message was
redelivered.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Use Secure Hash</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>If <code>true</code>, Mule uses a secure hash algorithm to identify a redelivered message.</p></td><td></td><td></td></tr><tr><td><p>Id Expression</p></td><td><div><div><p>String</p></div></div></td><td><p>One or more expressions that determine when a message was redelivered. You can set this property only if the <strong>Use Secure Hash</strong> field is <code>false</code>.</p></td><td></td><td></td></tr></tbody></table>

### Error Mapping

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Source</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>ANY</p></li><li><p>REDELIVERY_EXHAUSTED</p></li><li><p>TRANSFORMATION</p></li><li><p>EXPRESSION</p></li><li><p>SECURITY</p></li><li><p>CLIENT_SECURITY</p></li><li><p>SERVER_SECURITY</p></li><li><p>ROUTING</p></li><li><p>CONNECTIVITY</p></li><li><p>RETRY_EXHAUSTED</p></li><li><p>TIMEOUT</p></li></ul></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Target</p></td><td><div><div><p>String</p></div></div></td><td></td><td></td><td><p>x</p></td></tr></tbody></table>

## See Also

- [Introduction to Anypoint Connectors](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)

- [Salesforce Help](https://help.salesforce.com)
