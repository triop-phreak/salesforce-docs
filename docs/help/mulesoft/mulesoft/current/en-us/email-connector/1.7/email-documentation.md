---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 1124bae002700af1b912a2a49aa0d93d38508bc9e0c24ce1920edc2fb845e8b4
title: Email Connector Reference 1.7
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/email-connector/1.7/email-documentation.md
canonical_url: https://docs.mulesoft.com/email-connector/1.7/email-documentation
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 0d64cf9e49223df4e7cc8fdd4ef7e698c52ada5a545280f9a0004999f1643816
description: MuleSoft Documentation Site
products:
  - Email Connector
release: "1.7"
latest: false
---
---
product: Email Connector
version: 1.7
---

# Email Connector Reference 1.7

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Support Category:
[Select](https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/legal/Agreements/versioning-back-support-policy.pdf)

Anypoint Connector for Email (Email Connector ) is used to list and send emails and perform
operations in different mailboxes, such as `delete` and `mark as read`.

Email Connector supports the SMTP, SMTPS, IMAP, IMAPS, POP3, and POP3s protocols.

## Configurations

### IMAP

Configuration for operations that are performed through the IMAP (Internet Message Access Protocol)
protocol.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name for this configuration. Connectors reference the configuration with this name.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Connection</strong></p></td><td><div><div><ul><li><p><a href="#imap_imap">IMAP Connection</a></p></li><li><p><a href="#imap_imaps">IMAPS Connection</a></p></li></ul></div></div></td><td><div><div><p>Connection types for this configuration</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Attachment Naming Strategy</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NAME</p></li><li><p>NAME_HEADERS</p></li><li><p>NAME_HEADERS_SUBJECT</p></li></ul></div></div></td><td><div><div><p>Enables you to specify a strategy for how to name attachments</p></div></div></td><td><div><div><p><code>NAME</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Eagerly Fetch Content</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Indicates whether to open and read the retrieved emails. The default value is "true".</p></div></div></td><td><div><div><p>true</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Expiration Policy</strong></p></td><td><div><div><p><a href="#ExpirationPolicy">Expiration Policy</a></p></div></div></td><td><div><div><p>Configures the minimum amount of time that a dynamic configuration instance can remain idle before Mule considers it eligible for expiration. This does not mean that the instance expires at the exact moment that it becomes eligible. Mule purges the instances when as appropriate.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Connection Types

### IMAP Connection

A connection provider that returns instances of IMAP-based mailbox connections.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Properties</strong></p></td><td><div><div><p>Object</p></div></div></td><td><div><div><p>An additional set of custom properties to configure the connection session</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Timeout Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>A Time Unit that qualifies the <code>connectionTimeout</code>, <code>writeTimeout</code> and <code>readTimeout</code> attributes</p></div></div></td><td><div><div><p><code>SECONDS</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Connection Timeout</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The socket connection timeout value. This attribute works in tandem with <code>timeoutUnit</code>.</p></div></div></td><td><div><div><p><code>5</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Read Timeout</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The socket read timeout value. This attribute works in tandem with <code>timeoutUnit</code>.</p></div></div></td><td><div><div><p><code>5</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Write Timeout</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The socket write timeout value. This attribute works in tandem with <code>timeoutUnit</code>.</p></div></div></td><td><div><div><p><code>5</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Host</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Host name of the mail server.</p></div></div></td><td><div><div><p>If the Host name value is defined with a property name and the value is empty, then it defaults to the localhost value.</p></div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>User</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Username used to connect with the mail server.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Password</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Username password to connect with the mail server.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Port</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The port number of the mail server.</p></div></div></td><td><div><div><p><code>993</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection</strong></p></td><td><div><div><p><a href="#Reconnection">Reconnection</a></p></div></div></td><td><div><div><p>When the application is deployed, a connectivity test is performed on all connectors. If set to <code>true</code>, deployment fails if the test doesn’t pass after exhausting the associated reconnection strategy.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Pooling Profile</strong></p></td><td><div><div><p><a href="#PoolingProfile">Pooling Profile</a></p></div></div></td><td><div><div><p>Characteristics of the connection pool</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### IMAPS Connection

A connection provider that returns instances of IMAPs (secure) based mailbox connections.

The returned connection is secured by TLS.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Properties</strong></p></td><td><div><div><p>Object</p></div></div></td><td><div><div><p>An additional set of custom properties to configure the connection session.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Timeout Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>A time unit that qualifies the <code>connectionTimeout</code>, <code>writeTimeout</code> and <code>readTimeout</code> attributes.</p></div></div></td><td><div><div><p><code>SECONDS</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Connection Timeout</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The socket connection timeout value. This attribute works in tandem with <code>timeoutUnit</code>.</p></div></div></td><td><div><div><p><code>5</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Read Timeout</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The socket read timeout value. This attribute works in tandem with #timeoutUnit.</p></div></div></td><td><div><div><p><code>5</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Write Timeout</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The socket write timeout value. This attribute works in tandem with #timeoutUnit</p></div></div></td><td><div><div><p><code>5</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Host</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Host name of the mail server</p></div></div></td><td><div><div><p>If the Host name value is defined with a property name and the value is empty, then it defaults to the localhost value.</p></div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>User</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Username used to connect with the mail server</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Password</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Username password to connect with the mail server</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Port</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The port number of the mail server</p></div></div></td><td><div><div><p><code>993</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>TLS Configuration</strong></p></td><td><div><div><p><a href="#Tls">TlS</a></p></div></div></td><td><div><div><p>TLS Configuration for the secure connection of the IMAPS protocol</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Reconnection</strong></p></td><td><div><div><p><a href="#Reconnection">Reconnection</a></p></div></div></td><td><div><div><p>When the application is deployed, a connectivity test is performed on all connectors. If set to <code>true</code>, deployment fails if the test doesn’t pass after exhausting the associated reconnection strategy.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Pooling Profile</strong></p></td><td><div><div><p><a href="#PoolingProfile">Pooling Profile</a></p></div></div></td><td><div><div><p>Characteristics of the connection pool</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

## Operations

- [Delete](#delete)

- [Expunge Folder](#expungeFolder)

- [List - IMAP](#listImap)

- [Mark As Deleted](#markAsDeleted)

- [Mark As Read](#markAsRead)

- [Move To Folder](#moveToFolder)

### Associated Sources

- [On New Email - IMAP](#listener-imap)

### POP3

Configuration for operations that are performed through the POP3 (Post Office Protocol 3) protocol.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name for this configuration. Connectors reference the configuration with this name.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Connection</strong></p></td><td><div><div><ul><li><p><a href="#pop3_pop3">POP3 Connection</a></p></li><li><p><a href="#pop3_pop3s">POP3S Connection</a></p></li></ul></div></div></td><td><div><div><p>Connection types for this configuration</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Attachment Naming Strategy</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NAME</p></li><li><p>NAME_HEADERS</p></li><li><p>NAME_HEADERS_SUBJECT</p></li></ul></div></div></td><td><div><div><p>Enables you to specify a strategy for how to name attachments</p></div></div></td><td><div><div><p><code>NAME</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Expiration Policy</strong></p></td><td><div><div><p><a href="#ExpirationPolicy">Expiration Policy</a></p></div></div></td><td><div><div><p>Configures the minimum amount of time that a dynamic configuration instance can remain idle before Mule considers it eligible for expiration. This does not mean that the instance expires at the exact moment that it becomes eligible. Mule purges the instances when appropriate.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Connection Types

#### POP3 Connection

A connection provider that returns instances of POP-based mailbox connections.

##### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Properties</strong></p></td><td><div><div><p>Object</p></div></div></td><td><div><div><p>An additional set of custom properties to configure the connection session</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Timeout Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>A time unit that qualifies the <code>connectionTimeout</code>, <code>writeTimeout</code> and <code>readTimeout</code> attributes.</p></div></div></td><td><div><div><p><code>SECONDS</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Connection Timeout</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The socket connection timeout value. This attribute works in tandem with <code>timeoutUnit</code>.</p></div></div></td><td><div><div><p><code>5</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Read Timeout</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The socket <code>read</code> timeout value. This attribute works in tandem with <code>timeoutUnit</code>.</p></div></div></td><td><div><div><p><code>5</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Write Timeout</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The socket <code>write</code> timeout value. This attribute works in tandem with <code>timeoutUnit</code>.</p></div></div></td><td><div><div><p><code>5</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Host</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Host name of the mail server.</p></div></div></td><td><div><div><p>If the Host name value is defined with a property name and the value is empty, then it defaults to the localhost value.</p></div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>User</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Username used to connect with the mail server.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Password</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Username password to connect with the mail server.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Port</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The port number of the mail server.</p></div></div></td><td><div><div><p><code>110</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection</strong></p></td><td><div><div><p><a href="#Reconnection">Reconnection</a></p></div></div></td><td><div><div><p>When the application is deployed, a connectivity test is performed on all connectors. If set to <code>true</code>, deployment fails if the test doesn’t pass after exhausting the associated reconnection strategy.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Pooling Profile</strong></p></td><td><div><div><p><a href="#PoolingProfile">Pooling Profile</a></p></div></div></td><td><div><div><p>Characteristics of the connection pool</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

##### POP3S Connection

A connection provider that returns instances of POP3s (secured) based mailbox connections. The
returned connection is secured by TLS.

###### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Properties</strong></p></td><td><div><div><p>Object</p></div></div></td><td><div><div><p>An additional set of custom properties to configure the connection session</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Timeout Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>A TimeUnit which qualifies the <code>connectionTimeout</code>, <code>writeTimeout</code> and <code>readTimeout</code> attributes.</p></div></div></td><td><div><div><p><code>SECONDS</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Connection Timeout</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The socket connection timeout value. This attribute works in tandem with <code>timeoutUnit</code>.</p></div></div></td><td><div><div><p><code>5</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Read Timeout</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The socket read timeout value. This attribute works in tandem with <code>timeoutUnit</code>.</p></div></div></td><td><div><div><p><code>5</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Write Timeout</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The socket write timeout value. This attribute works in tandem with <code>timeoutUnit</code>.</p></div></div></td><td><div><div><p><code>5</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Host</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Host name of the mail server</p></div></div></td><td><div><div><p>If the Host name value is defined with a property name and the value is empty, then it defaults to the localhost value.</p></div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>User</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Username used to connect with the mail server</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Password</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Username password to connect with the mail server</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Port</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The port number of the mail server</p></div></div></td><td><div><div><p><code>995</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>TLS Configuration</strong></p></td><td><div><div><p><a href="#Tls">TlS</a></p></div></div></td><td><div><div><p>TLS configuration for the secure connection of the POP3S protocol</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Reconnection</strong></p></td><td><div><div><p><a href="#Reconnection">Reconnection</a></p></div></div></td><td><div><div><p>When the application is deployed, a connectivity test is performed on all connectors. If set to <code>true</code>, deployment fails if the test doesn’t pass after exhausting the associated reconnection strategy.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Pooling Profile</strong></p></td><td><div><div><p><a href="#PoolingProfile">Pooling Profile</a></p></div></div></td><td><div><div><p>Characteristics of the connection pool</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Supported Operations

- [List - POP3](#listPop3)

#### Associated Sources

- [On New Email - POP3](#listener-pop3)

---

### SMTP

Configuration for operations that are performed through the SMTP (Simple Mail Transfer Protocol)
protocol.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name for this configuration. Connectors reference the configuration with this name.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Connection</strong></p></td><td><div><div><ul><li><p><a href="#smtp_smtp">SMTP Connection</a></p></li><li><p><a href="#smtp_smtps">SMTPS Connection</a></p></li></ul></div></div></td><td><div><div><p>Connection types for this configuration.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>From</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The "From" address of the message sender</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Default Encoding</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Default character encoding to use in all the messages. If not specified, the default charset in the Mule configuration is used.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Default Content Transfer Encoding</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Expiration Policy</strong></p></td><td><div><div><p><a href="#ExpirationPolicy">Expiration Policy</a></p></div></div></td><td><div><div><p>Configures the minimum amount of time that a dynamic configuration instance can remain idle before Mule considers it eligible for expiration. This does not mean that the instance expires at the exact moment that it becomes eligible. Mule purges the instances when appropriate.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Connection Types

##### SMTP Connection

A connection provider that returns instances of SMTP-based sender connections.

###### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Properties</strong></p></td><td><div><div><p>Object</p></div></div></td><td><div><div><p>An additional set of custom properties to configure the connection session</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Timeout Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>A TimeUnit that qualifies the <code>connectionTimeout</code>, <code>writeTimeout</code> and <code>readTimeout</code> attributes.</p></div></div></td><td><div><div><p><code>SECONDS</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Connection Timeout</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The socket connection timeout value. This attribute works in tandem with <code>timeoutUnit</code>.</p></div></div></td><td><div><div><p><code>5</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Read Timeout</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The socket read timeout value. This attribute works in tandem with <code>timeoutUnit</code>.</p></div></div></td><td><div><div><p><code>5</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Write Timeout</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The socket write timeout value. This attribute works in tandem with <code>timeoutUnit</code>.</p></div></div></td><td><div><div><p><code>5</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Host</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Host name of the mail server.</p></div></div></td><td><div><div><p>If the Host name value is defined with a property name and the value is empty, then it defaults to the localhost value.</p></div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>User</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Username used to connect with the mail server.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Password</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Username password to connect with the mail server.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Port</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The port number of the mail server.</p></div></div></td><td><div><div><p><code>25</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection</strong></p></td><td><div><div><p><a href="#Reconnection">Reconnection</a></p></div></div></td><td><div><div><p>When the application is deployed, a connectivity test is performed on all connectors. If set to <code>true</code>, deployment fails if the test doesn’t pass after exhausting the associated reconnection strategy.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Pooling Profile</strong></p></td><td><div><div><p><a href="#PoolingProfile">Pooling Profile</a></p></div></div></td><td><div><div><p>Characteristics of the connection pool</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

##### SMTPS Connection

A connection provider that returns instances of SMTPS-based mailbox connections. The returned
connection is secured by TLS.

###### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Properties</strong></p></td><td><div><div><p>Object</p></div></div></td><td><div><div><p>An additional set of custom properties to configure the connection session</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Timeout Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>A TimeUnit which qualifies the <code>connectionTimeout</code>, <code>writeTimeout</code> and <code>readTimeout</code> attributes.</p></div></div></td><td><div><div><p><code>SECONDS</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Connection Timeout</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The socket connection timeout value. This attribute works in tandem with <code>timeoutUnit</code>.</p></div></div></td><td><div><div><p><code>5</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Read Timeout</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The socket read timeout value. This attribute works in tandem with <code>timeoutUnit</code>.</p></div></div></td><td><div><div><p><code>5</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Write Timeout</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The socket write timeout value. This attribute works in tandem with <code>timeoutUnit</code>.</p></div></div></td><td><div><div><p><code>5</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Host</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Host name of the mail server.</p></div></div></td><td><div><div><p>If the Host name value is defined with a property name and the value is empty, then it defaults to the localhost value.</p></div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>User</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Username used to connect with the mail server.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Password</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Username password to connect with the mail server.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Port</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The port number of the mail server.</p></div></div></td><td><div><div><p><code>465</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>TLS Configuration</strong></p></td><td><div><div><p><a href="#Tls">TlS</a></p></div></div></td><td><div><div><p>TLS Configuration for the secure connection of the SMTPS protocol</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Reconnection</strong></p></td><td><div><div><p><a href="#Reconnection">Reconnection</a></p></div></div></td><td><div><div><p>When the application is deployed, a connectivity test is performed on all connectors. If set to <code>true</code>, deployment fails if the test doesn’t pass after exhausting the associated reconnection strategy.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Pooling Profile</strong></p></td><td><div><div><p><a href="#PoolingProfile">Pooling Profile</a></p></div></div></td><td><div><div><p>Characteristics of the connection pool</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Supported Operations

- [Send](#send)

### Operations

### Count messages - IMAP

`<email:count-messages-imap>`

Counts the emails in the mailboxFolder.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>X</p></td></tr><tr><td><p>Mailbox Folder</p></td><td><div><div><p>String</p></div></div></td><td><p>Mailbox folder where the emails are.</p></td><td><p>INBOX</p></td><td></td></tr><tr><td><p>Count Filter</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>ALL</p></li><li><p>DELETED</p></li><li><p>NEW</p></li><li><p>UNREAD</p></li></ul></div></div></td><td><p>Count only messages specified with this option.</p></td><td><p>ALL</p></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression that evaluates the operation’s output. The expression outcome is stored in the <strong>Target Variable</strong></p></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>Configures a forever reconnection strategy by which the connector source or operation attempts to reconnect at a specified frequency for as long as the Mule app runs.</p></td><td></td><td></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p><strong>Type</strong></p></td><td><div><div><p>Number</p></div></div></td></tr></tbody></table>

#### For Configurations.

- [IMAP](#imap)

#### Throws

- EMAIL:EMAIL\_COUNT\_MESSAGES

- EMAIL:ACCESSING\_FOLDER

- EMAIL:CONNECTIVITY

- EMAIL:RETRY\_EXHAUSTED

### Delete

`<email:delete>`

Deletes the email with the specified email ID from the mailbox.

For IMAP mailboxes, all the messages scheduled for deletion (marked as `DELETED`) are also erased
from the folder.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Mailbox Folder</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Mailbox folder from which to delete the emails</p></div></div></td><td><div><div><p><code>INBOX</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Email ID</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Email ID number of the email to delete</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>Configures a forever reconnection strategy by which the connector source or operation attempts to reconnect at a specified frequency for as long as the Mule app runs.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### For Configurations

- [IMAP](#imap)

#### Throws

- EMAIL:EMAIL\_NOT\_FOUND

- EMAIL:ACCESSING\_FOLDER

- EMAIL:CONNECTIVITY

- EMAIL:RETRY\_EXHAUSTED

### Expunge Folder

`<email:expunge-folder>`

Deletes all the messages scheduled for deletion with the `DELETED` flag set from the mailbox.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Mailbox Folder</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Mailbox folder where the emails with the <code>DELETED</code> flag are scheduled to be permanently deleted</p></div></div></td><td><div><div><p><code>INBOX</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>Configures a forever reconnection strategy by which the connector source or operation attempts to reconnect at a specified frequency for as long as the Mule app runs.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### For Configurations

- [IMAP](#imap)

#### Throws

- EMAIL:ACCESSING\_FOLDER

- EMAIL:CONNECTIVITY

- EMAIL:RETRY\_EXHAUSTED

### List - IMAP

`<email:list-imap>`

List all the emails (with pagination) in the configured IMAP mailbox folder that matches with the
specified IMAP matcher criteria.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use..</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Mailbox Folder</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Mailbox folder from which to fetch the emails</p></div></div></td><td><div><div><p><code>INBOX</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Match with</strong></p></td><td><div><div><p><a href="#imap-matcher">IMAP Matcher</a></p></div></div></td><td><div><div><p>Email Matcher that gives the capability of filtering the retrieved emails</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Delete After Retrieve</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Specifies whether to delete the returned emails after they are retrieved</p></div></div></td><td><div><div><p><code>false</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Page Size</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Size of the page used by the Paging Provider implementation for fetching the emails from the IMAP server</p></div></div></td><td><div><div><p><code>10</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Pagination Offset</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Size of the pagination offset used by the paging provider implementation for fetching the emails from the IMAP server.</p></div></div></td><td><div><div><p>0</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Limit</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Maximum number of emails retrieved by the operation. Take into account that this limit applies only to the emails effectively retrieved by the operation (the emails that match the IMAPEmailPredicateBuilder criteria) and doesn’t imply any restrictions for the amount of emails that are retrieved from the mailbox server.</p></div></div></td><td><div><div><p><code>-1</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Streaming Strategy</strong></p></td><td><div><div><ul><li><p><a href="#repeatable-in-memory-iterable">Repeatable in Memory Iterable</a></p></li><li><p><a href="#repeatable-file-store-iterable">Repeatable File Store Iterable</a></p></li><li><p>non-repeatable-iterable</p></li></ul></div></div></td><td><div><div><p>Configure how Mule processes streams with streaming strategies. Repeatable streams are the default behavior.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Attachment Naming Strategy</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NAME</p></li><li><p>NAME_HEADERS</p></li><li><p>NAME_HEADERS_SUBJECT</p></li></ul></div></div></td><td><div><div><p>Enables you to specify a strategy for how to name attachments</p></div></div></td><td><div><div><p><code>NAME</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression that evaluates the operation’s output. The expression outcome is stored in the <strong>Target Variable</strong></p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>Configures a forever reconnection strategy by which the connector source or operation attempts to reconnect at a specified frequency for as long as the Mule app runs.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Array of Message of [<a href="#StoredEmailContent">Stored Email Content</a>] payload and [<a href="#IMAPEmailAttributes">IMAP Email Attributes</a>] attributes</p></td></tr></tbody></table>

### For Configurations

- [IMAP](#imap)

#### Throws

- EMAIL:EMAIL\_LIST

- EMAIL:ACCESSING\_FOLDER

- EMAIL:CONNECTIVITY

### Mark As Deleted

`<email:mark-as-deleted>`

Marks an incoming email as `DELETED`. Emails that are marked for deletion are scheduled for deletion
when the folder closes, which means that the email is not physically eliminated from the mailbox
folder, but its state changes. All emails that are marked as `DELETED` are eliminated from the
mailbox when `IMAPOperations#expungeFolder(MailboxConnection, String)` or
`IMAPOperations#delete(MailboxConnection, String, long)` is executed. This operation targets a
single email.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use..</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Mailbox Folder</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Mailbox folder where the emails are going to be marked as deleted</p></div></div></td><td><div><div><p><code>INBOX</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Email ID</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Email ID number of the email to mark as deleted.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>Configures a forever reconnection strategy by which the connector source or operation attempts to reconnect at a specified frequency for as long as the Mule app runs.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### For Configurations

- [IMAP](#imap)

#### Throws

- EMAIL:EMAIL\_NOT\_FOUND

- EMAIL:ACCESSING\_FOLDER

- EMAIL:CONNECTIVITY

- EMAIL:RETRY\_EXHAUSTED

### Mark As Read

`<email:mark-as-read>`

Marks a single email as `READ` changing its state in the specified mailbox folder. This operation
can target a single email.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Mailbox Folder</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Folder where the emails are going to be marked as read</p></div></div></td><td><div><div><p><code>INBOX</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Email ID</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Email ID number of the email to mark as read.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>Configures a forever reconnection strategy by which the connector source or operation attempts to reconnect at a specified frequency for as long as the Mule app runs.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### For Configurations

- [IMAP](#imap) ==== Throws

- EMAIL:EMAIL\_NOT\_FOUND

- EMAIL:ACCESSING\_FOLDER

- EMAIL:CONNECTIVITY

- EMAIL:RETRY\_EXHAUSTED

### Move To Folder

`<email:move-to-folder>` Moves the email with ID `emailId` from the source folder to the target
folder.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Source Folder</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Source mailbox folder where emails to move are located.</p></div></div></td><td><div><div><p>INBOX</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Folder</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Target mailbox folder where emails are moved.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Email ID</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Email ID number of the email to move.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Create Target Folder</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Creates the target folder if the folder does not exist.</p></div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>Configures a forever reconnection strategy by which the connector source or operation attempts to reconnect at a specified frequency for as long as the Mule app runs.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### For Configurations

- [IMAP](#imap)

#### Throws

- EMAIL:EMAIL\_NOT\_FOUND

- EMAIL:ACCESSING\_FOLDER

- EMAIL:CONNECTIVITY

- EMAIL:RETRY\_EXHAUSTED

### Count messages - POP3

`<email:count-messages-pop3>`

Counts the emails in the INBOX\_FOLDER.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>X</p></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable to store the operation’s output</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression that evaluates the operation’s output. The expression outcome is stored in the <strong>Target Variable</strong></p></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>Configures a forever reconnection strategy by which the connector source or operation attempts to reconnect at a specified frequency for as long as the Mule app runs.</p></td><td></td><td></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p><strong>Type</strong></p></td><td><div><div><p>Number</p></div></div></td></tr></tbody></table>

#### For Configurations.

- [POP3](#pop3)

#### Throws

- EMAIL:EMAIL\_COUNT\_MESSAGES

- EMAIL:ACCESSING\_FOLDER

- EMAIL:CONNECTIVITY

- EMAIL:RETRY\_EXHAUSTED

### List - POP3

`<email:list-pop3>`

Lists all the emails (with pagination) in the configured POP3 mailbox folder that matches the
specified POP3 Matcher criteria. The POP3 protocol does not support finding a specific email from
its UID in a folder to move or delete it, so a `deleteAfterRetrieve` parameter is available for
deleting the emails from the server immediately after retrieval.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use..</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Mailbox Folder</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Mailbox folder from which to fetch the emails</p></div></div></td><td><div><div><p>INBOX</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Match with</strong></p></td><td><div><div><p><a href="#pop3-matcher">POP3 Matcher</a></p></div></div></td><td><div><div><p>Email Matcher that gives the capability of filtering the retrieved emails</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Delete After Retrieve</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Specifies whether to delete the returned emails after they are retrieved</p></div></div></td><td><div><div><p><code>false</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Page Size</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Size of the page used by the Paging Provider implementation for fetching the emails from the POP3 server</p></div></div></td><td><div><div><p><code>10</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Pagination Offset</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Size of the pagination offset used by the paging provider implementation for fetching the emails from the POP3 server.</p></div></div></td><td><div><div><p>0</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Limit</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Maximum number of emails retrieved by the operation. Take into account that this limit applies only to the emails effectively retrieved by the operation (the emails that matched the <code>IMAPEmailPredicateBuilder</code> criteria) and doesn’t imply any restriction over the number of emails that are retrieved from the mailbox server.</p></div></div></td><td><div><div><p>-1</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Streaming Strategy</strong></p></td><td><div><div><ul><li><p><a href="#repeatable-in-memory-iterable">Repeatable in Memory Iterable</a></p></li><li><p><a href="#repeatable-file-store-iterable">Repeatable File Store Iterable</a></p></li><li><p>non-repeatable-iterable</p></li></ul></div></div></td><td><div><div><p>Configure to use repeatable streams.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Attachment Naming Strategy</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NAME</p></li><li><p>NAME_HEADERS</p></li><li><p>NAME_HEADERS_SUBJECT</p></li></ul></div></div></td><td><div><div><p>Enables you to specify a strategy for how to name attachments</p></div></div></td><td><div><div><p><code>NAME</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression that evaluates the operation’s output. The expression outcome is stored in the <strong>Target Variable</strong></p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>Configures a forever reconnection strategy by which the connector source or operation attempts to reconnect at a specified frequency for as long as the Mule app runs.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Array of Message of [<a href="#StoredEmailContent">Stored Email Content</a>] payload and [<a href="#POP3EmailAttributes">POP3 Email Attributes</a>] attributes</p></td></tr></tbody></table>

### For Configurations

- [POP3](#pop3)

#### Throws

- EMAIL:EMAIL\_LIST

- EMAIL:ACCESSING\_FOLDER

- EMAIL:CONNECTIVITY

### Send

`<email:send>`

This operation sends an email message. The message is sent to all recipient (`To`, `CC`, and `BCC`)
addresses specified in the message. The content of the message is some type of text (`text/plain`,
`text/html`) and is composed of the body and its content type. If no content is specified then the
incoming payload is converted into plain text if possible.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>From Address</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The "From" address of the message sender. If not set, it defaults to the "From" address specified in the config.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>To Addresses</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div><div><p>The recipient addresses of "To" (primary) type</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Cc Addresses</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div><div><p>The recipient addresses of "CC" (carbon copy) type</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Bcc Addresses</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div><div><p>The recipient addresses of "BCC" (blind carbon copy) type</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reply To Addresses</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div><div><p>The email addresses to which to reply to this email</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Subject</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The subject of the email</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Headers</strong></p></td><td><div><div><p>Object</p></div></div></td><td><div><div><p>The headers that this email carries</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Content</strong></p></td><td><div><div><p>Binary</p></div></div></td><td><div><div><p>Text body of the message, which can be in any format</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>ContentType</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Content Type of the body text. Example: "text/plain"</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Encoding</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The character encoding of the body. If it is configured, it overrides the one inferred from the body.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Attachments</strong></p></td><td><div><div><p>Object</p></div></div></td><td><div><div><p>The attachments that are sent along with the email body</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Content Transfer Encoding</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Encoding used to indicate the type of transformation that is used to represent the body in an acceptable manner for transport. The value is case insensitive. Known encodings: BASE64, QUOTED-PRINTABLE, 8BIT, 7BIT, BINARY</p></div></div></td><td><div><div><p><code>Base64</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>Configures a forever reconnection strategy by which the connector source or operation attempts to reconnect at a specified frequency for as long as the Mule app runs.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### For Configurations

- [SMTP](#smtp)

#### Throws

- EMAIL:SEND

- EMAIL:CONNECTIVITY

- EMAIL:RETRY\_EXHAUSTED

## Sources

### On New Email - IMAP

`<email:listener-imap>`

Retrieves all the emails from an IMAP mailbox folder, watermark can be enabled for polled items.

Note that Email Connector currently doesn’t support multipart/signed (digitally signed) emails, and
they are not processed by **On New Email** listeners.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use..</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Folder</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the folder to poll emails from.</p></div></div></td><td><div><div><p><code>INBOX</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Delete After Retrieve</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Specifies whether to delete the returned emails after they are retrieved</p></div></div></td><td><div><div><p><code>false</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Enable Watermark</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Specifies wether to apply watermark to the polled emails.</p></div></div></td><td><div><div><p>true</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Imap Matcher</strong></p></td><td><div><div><p><a href="#imap-matcher">IMAP Matcher</a></p></div></div></td><td><div><div><p>A matcher to filter emails retrieved by this polling source. By default, already-read emails will be filtered.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Enable Remote Search</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>If search filters should be resolved on the server side, set this value to <code>true</code>. The default is <code>false</code>, which means search filters are resolved on the client side. This is because some email servers are not fully compliant with <code>rfc-3501</code> search terms. Activating this feature diminishes traffic by reducing the number of emails sent to the client side for processing.</p></div></div></td><td><div><div><p><code>false</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Primary Node Only</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Whether to execute this source on the primary node only when running in cluster mode</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Scheduling Strategy</strong></p></td><td><div><div><p>scheduling-strategy</p></div></div></td><td><div><div><p>Configures the scheduler that triggers the polling</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Redelivery Policy</strong></p></td><td><div><div><p><a href="#RedeliveryPolicy">Redelivery Policy</a></p></div></div></td><td><div><div><p>Defines a policy for processing the redelivery of the same message</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Attachment Naming Strategy</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NAME</p></li><li><p>NAME_HEADERS</p></li><li><p>NAME_HEADERS_SUBJECT</p></li></ul></div></div></td><td><div><div><p>Enables you to specify a strategy for how to name attachments</p></div></div></td><td><div><div><p><code>NAME</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>Configures a forever reconnection strategy by which the connector source or operation attempts to reconnect at a specified frequency for as long as the Mule app runs.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p><a href="#StoredEmailContent">Stored Email Content</a></p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#BaseEmailAttributes">Base Email Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [IMAP](#imap)

### On New Email - POP3

`<email:listener-pop3>`

Retrieves all the emails from an POP3 mailbox folder.

Note that Email Connector currently doesn’t support multipart/signed (digitally signed) emails, and
they are not processed by **On New Email** listeners.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Folder</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the folder to poll emails from</p></div></div></td><td><div><div><p><code>INBOX</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Delete After Retrieve</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Specifies whether to delete the returned emails after they are retrieved</p></div></div></td><td><div><div><p><code>false</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Pop3 Matcher</strong></p></td><td><div><div><p><a href="#pop3-matcher">POP3 Matcher</a></p></div></div></td><td><div><div><p>A matcher to filter emails retrieved by this polling source</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Primary Node Only</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Whether to execute this source on the primary node only when running in cluster mode</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Scheduling Strategy</strong></p></td><td><div><div><p>scheduling-strategy</p></div></div></td><td><div><div><p>Configures the scheduler that triggers the polling</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Redelivery Policy</strong></p></td><td><div><div><p><a href="#RedeliveryPolicy">Redelivery Policy</a></p></div></div></td><td><div><div><p>Defines a policy for processing the redelivery of the same message</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Attachment Naming Strategy</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NAME</p></li><li><p>NAME_HEADERS</p></li><li><p>NAME_HEADERS_SUBJECT</p></li></ul></div></div></td><td><div><div><p>Enables you to specify a strategy for how to name attachments</p></div></div></td><td><div><div><p><code>NAME</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>Configures a forever reconnection strategy by which the connector source or operation attempts to reconnect at a specified frequency for as long as the Mule app runs.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p><a href="#StoredEmailContent">Stored Email Content</a></p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#BaseEmailAttributes">Base Email Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [POP3](#pop3)

### Types

### Reconnection

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Fails Deployment</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>When the application is deployed, a connectivity test is performed on all connectors. If set to <code>true</code>, deployment fails if the test doesn’t pass after exhausting the associated reconnection strategy.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>The reconnection strategy to use</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Reconnect

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Frequency</p></td><td><div><div><p>Number</p></div></div></td><td><p>How often in milliseconds to reconnect.</p></td><td></td><td></td></tr><tr><td><p>Count</p></td><td><div><div><p>Number</p></div></div></td><td><p>How many reconnection attempts to make.</p></td><td></td><td></td></tr><tr><td><p>blocking</p></td><td><p>Boolean</p></td><td><p>If false, the reconnection strategy runs in a separate, non-blocking thread.</p></td><td><p>true</p></td><td></td></tr></tbody></table>

### Reconnect Forever

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Frequency</p></td><td><div><div><p>Number</p></div></div></td><td><p>How often in milliseconds to reconnect.</p></td><td></td><td></td></tr><tr><td><p>blocking</p></td><td><p>Boolean</p></td><td><p>If false, the reconnection strategy runs in a separate, non-blocking thread.</p></td><td><p>true</p></td><td></td></tr></tbody></table>

### Pooling Profile

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Max Active</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Controls the maximum number of Mule components that can be borrowed from a session at one time. When set to a negative value, there is no limit to the number of components that can be active at one time. When maxActive is exceeded, the pool is said to be exhausted.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Max Idle</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Controls the maximum number of Mule components that can sit idle in the pool at any time. When set to a negative value, there is no limit to the number of Mule components that can be idle at one time.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Max Wait</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Specifies the number of milliseconds to wait for a pooled component to become available when the pool is exhausted and the exhaustedAction is set to <code>WHEN_EXHAUSTED_WAIT</code>.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Min Eviction Millis</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Determines the minimum amount of time an object can sit idle in the pool before it is eligible for eviction. When the value is a negative number, no objects are evicted from the pool due to idle time alone.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Eviction Check Interval Millis</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Specifies the number of milliseconds between runs of the object evictor. When this value is set to a negative number, no object evictor is executed.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Exhausted Action</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>WHEN_EXHAUSTED_GROW</p></li><li><p>WHEN_EXHAUSTED_WAIT</p></li><li><p>WHEN_EXHAUSTED_FAIL</p></li></ul></div></div></td><td><div><div><p>Specifies the behavior of the Mule component pool when the pool is exhausted. Possible values are: <code>WHEN_EXHAUSTED_FAIL</code>, which will throw a <code>NoSuchElementException</code>, <code>WHEN_EXHAUSTED_WAIT</code>, which will block by invoking <code>Object.wait(long)</code> until a new or idle object is available, or <code>WHEN_EXHAUSTED_GROW</code>, which will create a new Mule instance and return it, essentially making <code>maxActive</code> meaningless. If a positive <code>maxWait</code> value is supplied, it will block for, at most, that many milliseconds, after which a <code>NoSuchElementException</code> is thrown. If <code>maxThreadWait</code> is a negative value, it blocks indefinitely.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Initialisation Policy</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>INITIALISE_NONE</p></li><li><p>INITIALISE_ONE</p></li><li><p>INITIALISE_ALL</p></li></ul></div></div></td><td><div><div><p>Determines how components in a pool should be initialized. The possible values are: <code>INITIALISE_NONE</code> (loads no components into the pool on startup), <code>INITIALISE_ONE</code> (loads one initial component into the pool on startup), or <code>INITIALISE_ALL</code> (loads all components in the pool on startup)</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Disabled</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Whether pooling should be disabled</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### TlS

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Enabled Protocols</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>A comma-separated list of protocols enabled for this context</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Enabled Cipher Suites</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>A comma-separated list of cipher suites enabled for this context</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Trust Store</strong></p></td><td><div><div><p><a href="#TrustStore">Trust Store</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Key Store</strong></p></td><td><div><div><p><a href="#KeyStore">Key Store</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Revocation Check</strong></p></td><td><div><div><ul><li><p><a href="#standard-revocation-check">Standard Revocation Check</a></p></li><li><p><a href="#custom-ocsp-responder">Custom OCSP Responder</a></p></li><li><p><a href="#crl-file">CRL File</a></p></li></ul></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Trust Store

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Path</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The location (which will be resolved relative to the current classpath and file system, if possible) of the trust store</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Password</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The password used to protect the trust store</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Type</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The type of store used</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Algorithm</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The algorithm used by the trust store</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Insecure</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>If <code>true</code>, no certificate validations are performed, which makes connections vulnerable to attacks. Use at your own risk.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Key Store

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Path</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The location (which is resolved relative to the current classpath and file system, if possible) of the key store</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Type</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The type of store used</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Alias</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>When the key store contains many private keys, this attribute indicates the alias of the key that should be used. If not defined, the first key in the file will be used by default.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Key Password</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The password used to protect the private key</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Password</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The password used to protect the key store</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Algorithm</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The algorithm used by the key store</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Standard Revocation Check

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Only End Entities</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Verify only the last element of the certificate chain</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Prefer Crls</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Try CRL instead of OCSP first</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>No Fallback</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Do not use the secondary checking method (the one not selected before)</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Soft Fail</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Avoid verification failure when the revocation server cannot be reached or is busy</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Custom OCSP Responder

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Url</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The URL of the OCSP responder</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Cert Alias</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Alias of the signing certificate for the OCSP response (must be in the trust store), if present</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### CRL File

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Path</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The path to the CRL file.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Expiration Policy

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Max Idle Time</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>A scalar time value for the maximum amount of time a dynamic configuration instance should be allowed to be idle before it’s considered eligible for expiration</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Time Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>A time unit that qualifies the maxIdleTime attribute</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Stored Email Content

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Body</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Attachments</strong></p></td><td><div><div><p>Any</p></div></div></td><td><div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr></tbody></table>

### Base Email Attributes

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Number</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>From Addresses</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>To Addresses</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Cc Addresses</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Bcc Addresses</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Reply To Addresses</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Headers</strong></p></td><td><div><div><p>Object</p></div></div></td><td><div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Subject</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Received Date</strong></p></td><td><div><div><p>DateTime</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Sent Date</strong></p></td><td><div><div><p>DateTime</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### IMAP Matcher

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Seen</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>REQUIRE</p></li><li><p>INCLUDE</p></li><li><p>EXCLUDE</p></li></ul></div></div></td><td><div><div><p>Indicates whether to retrieve 'seen' or 'not seen' emails</p></div></div></td><td><div><div><p><code>INCLUDE</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Answered</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>REQUIRE</p></li><li><p>INCLUDE</p></li><li><p>EXCLUDE</p></li></ul></div></div></td><td><div><div><p>Indicates whether to retrieve 'answered' or 'not answered' emails</p></div></div></td><td><div><div><p><code>INCLUDE</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Deleted</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>REQUIRE</p></li><li><p>INCLUDE</p></li><li><p>EXCLUDE</p></li></ul></div></div></td><td><div><div><p>Indicates whether to retrieve 'marked as deleted' or 'not marked as deleted' emails</p></div></div></td><td><div><div><p><code>INCLUDE</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Recent</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>REQUIRE</p></li><li><p>INCLUDE</p></li><li><p>EXCLUDE</p></li></ul></div></div></td><td><div><div><p>Indicates whether to retrieve <code>recent</code> or <code>not recent</code> emails</p></div></div></td><td><div><div><p><code>INCLUDE</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Received Since</strong></p></td><td><div><div><p>DateTime</p></div></div></td><td><div><div><p>Indicates the date after which to retrieve received emails</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Received Until</strong></p></td><td><div><div><p>DateTime</p></div></div></td><td><div><div><p>Indicates the date until which to retrieve the received emails</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Sent Since</strong></p></td><td><div><div><p>DateTime</p></div></div></td><td><div><div><p>Indicates the date after which to retrieve sent emails</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Sent Until</strong></p></td><td><div><div><p>DateTime</p></div></div></td><td><div><div><p>Indicates the date until which to retrieve sent emails</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Subject Regex</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Subject Regex to match with the wanted emails</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>From Regex</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>From Email Address Regex to match with the wanted emails</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Redelivery Policy

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Max Redelivery Count</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The maximum number of times a message can be redelivered and processed unsuccessfully before triggering process-failed-message</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Use Secure Hash</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Whether to use a secure hash algorithm to identify a redelivered message</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Message Digest Algorithm</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The secure hashing algorithm to use. If not set, the default is <code>SHA-256</code>.</p></div></div></td><td><div><div><p><code>SHA-256</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Id Expression</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Defines one or more expressions to use to determine when a message has been redelivered. This property can be set only if <strong>Use secure hash</strong> is <code>false</code>.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Object Store</strong></p></td><td><div><div><p>Object Store</p></div></div></td><td><div><div><p>The object store in which to store the redelivery counter for each message.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### IMAP Email Attributes

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Flags</strong></p></td><td><div><div><p><a href="#EmailFlags">Email Flags</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Number</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>From Addresses</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>To Addresses</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Cc Addresses</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Bcc Addresses</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Reply To Addresses</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Headers</strong></p></td><td><div><div><p>Object</p></div></div></td><td><div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Subject</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Received Date</strong></p></td><td><div><div><p>DateTime</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Sent Date</strong></p></td><td><div><div><p>DateTime</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Email Flags

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Answered</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Deleted</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Draft</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Recent</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Seen</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr></tbody></table>

### Repeatable in Memory Iterable

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Initial Buffer Size</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The number of instances that are initially allowed to be kept in memory to consume the stream and provide random access to it. If the stream contains more data than can fit into this buffer, then the buffer expands according to the bufferSizeIncrement attribute, with an upper limit of maxInMemorySize. Default value is 100 instances.</p></div></div></td><td><div><div><p><code>100</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Buffer Size Increment</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>This is by how much the buffer size expands if it exceeds its initial size. Setting a value of zero or lower means that the buffer should not expand, meaning that a STREAM_MAXIMUM_SIZE_EXCEEDED error is raised when the buffer gets full. Default value is 100 instances.</p></div></div></td><td><div><div><p><code>100</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Max Buffer Size</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The maximum amount of memory to use. If more than that is used then a <code>STREAM_MAXIMUM_SIZE_EXCEEDED</code> error is raised. A value lower than or equal to zero means no limit.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Repeatable File Store Iterable

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>In Memory Objects</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The maximum amount of instances that will be kept in memory. If more than that is required, content starts to buffer on disk.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Buffer Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>BYTE</p></li><li><p>KB</p></li><li><p>MB</p></li><li><p>GB</p></li></ul></div></div></td><td><div><div><p>The unit in which maxInMemorySize is expressed</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### POP3 Matcher

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Received Since</strong></p></td><td><div><div><p>DateTime</p></div></div></td><td><div><div><p>Indicates since which date the received emails must be retrieved</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Received Until</strong></p></td><td><div><div><p>DateTime</p></div></div></td><td><div><div><p>Indicates until which date the received emails must be retrieved</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Sent Since</strong></p></td><td><div><div><p>DateTime</p></div></div></td><td><div><div><p>Indicates since which date the sent emails must be retrieved</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Sent Until</strong></p></td><td><div><div><p>DateTime</p></div></div></td><td><div><div><p>Indicates until which date the sent emails must be retrieved</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Subject Regex</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Subject Regex to match with the wanted emails</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>From Regex</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>From Email Address Regex to match with the wanted emails</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### POP3 Email Attributes

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Number</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>From Addresses</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>To Addresses</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Cc Addresses</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Bcc Addresses</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Reply To Addresses</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Headers</strong></p></td><td><div><div><p>Object</p></div></div></td><td><div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Subject</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Received Date</strong></p></td><td><div><div><p>DateTime</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Sent Date</strong></p></td><td><div><div><p>DateTime</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

## See Also

- [Email Connector Release Notes](https://docs.mulesoft.com/release-notes/connector/connector-email)

- [Email Connector](https://www.mulesoft.com/exchange/org.mule.connectors/mule-email-connector/)
