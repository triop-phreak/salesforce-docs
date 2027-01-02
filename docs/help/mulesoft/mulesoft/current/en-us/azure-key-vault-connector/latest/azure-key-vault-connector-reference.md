---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 1e3724d39125b9a731f6046f46078f0ebfadd231f84aa10e4eb466263f3af5fb
title: Azure Key Vault Connector 1.2 Reference
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/azure-key-vault-connector/latest/azure-key-vault-connector-reference.md
canonical_url: https://docs.mulesoft.com/azure-key-vault-connector/latest/azure-key-vault-connector-reference
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 3278fd57bcb677222bd3feab76c39198b37c708baa089ec634bc49cd8d690864
description: MuleSoft Documentation Site
products:
  - Azure Key Vault Connector
release: "1.2"
latest: true
---
---
product: Azure Key Vault Connector
version: 1.2
is-latest-version: true
---

# Azure Key Vault Connector 1.2 Reference

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Anypoint Connector for Azure Key Vault (Azure Key Vault Connector) enables you to retrieve secrets,
keys, or certificates, and encrypt or decrypt content.

## Configuration

Default Configuration for Azure Key Vault Connector.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name for this configuration. Connectors reference the configuration with this name.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Connection</strong></p></td><td><div><div><p><a href="#Config_Connection">Connection</a></p></div></div></td><td><div><div><p>Connection types for this configuration.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID used to reference this configuration.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Expiration Policy</strong></p></td><td><div><div><p><a href="#ExpirationPolicy">Expiration Policy</a></p></div></div></td><td><div><div><p>Configures the minimum amount of time that a dynamic configuration instance can remain idle before Mule considers it eligible for expiration.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Connection - Connection Type

Uses a client ID, client secret, and cryptography client cache for authentication. Note that the
connector configuration does not allow properties such as `client_id` and `client_secret` to be hard
coded.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Client Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Client ID.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Tenant Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Tenant ID.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Client Secret</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Client secret.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Vault Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Vault name.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Uri Override</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The URI override for the key vault. If you configure this field, then the value for the Vault Name field is not considered for the connection configuration. If the key vault is not located on Azure Commercial Cloud, then configure this field.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Use Azure Default Credential</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Uses the authentication parameters taken from environment variables.</p></div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Cryptography Client Cache</strong></p></td><td><div><div><p><a href="#CachedCryptographyClientConfiguration">Cached Cryptography Client Configuration</a></p></div></div></td><td><div><div><p>The cryptography client is created based on a key. If the key does not change (no new versions are created), the client is cached and the <strong>Encrypt Message</strong> and <strong>Decrypt Message</strong> operations take less time. When encrypting or decrypting a message, a key must be retrieved internally. Retrieving a key every time makes the operation take longer to execute. Enable <strong>Cryptography Client Cache</strong> to save time when retrieving the key.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection</strong></p></td><td><div><div><p><a href="#Reconnection">Reconnection</a></p></div></div></td><td><div><div><p>Configures a reconnection strategy to use when a connector operation fails to connect to an external server.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Pooling Profile</strong></p></td><td><div><div><p><a href="#PoolingProfile">Pooling Profile</a></p></div></div></td><td><div><div><p>Characteristics of the connection pool.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

## Operations

- [Decrypt Message](#DecryptMessage)

- [Encrypt Message](#EncryptMessage)

- [Get Certificate](#GetCertificate)

- [Get Secret](#GetSecret)

### Decrypt Message

`<azure-key-vault:decrypt-message>`

Decrypts a message.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Algorithm</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>RSA_OAEP</p></li><li><p>RSA_OAEP_256</p></li><li><p>RSA1_5</p></li></ul></div></div></td><td><div><div><p>Algorithm type.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Key Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Key name.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Key Version</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Key version.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Message</strong></p></td><td><div><div><p>Any</p></div></div></td><td><div><div><p>Message to decrypt.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Config Ref</strong></p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><div><div><p>Name of the configuration to use to execute this component.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable that stores the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong> field.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>Retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p><a href="#CryptographyResult">Cryptography Result</a></p></td></tr></tbody></table>

#### Associated Configurations

- [Configuration](#Config)

#### Throws

- AZURE-KEY-VAULT:CONNECTIVITY

- AZURE-KEY-VAULT:DECRYPT\_ERROR

- AZURE-KEY-VAULT:ENCRYPT\_ERROR

- AZURE-KEY-VAULT:INVALID\_CREDENTIALS

- AZURE-KEY-VAULT:INVALID\_VAULT

- AZURE-KEY-VAULT:RESOURCE\_NOT\_FOUND

- AZURE-KEY-VAULT:RETRY\_EXHAUSTED

### Encrypt Message

`<azure-key-vault:encrypt-message>`

Encrypts a message.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Algorithm</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>RSA_OAEP</p></li><li><p>RSA_OAEP_256</p></li><li><p>RSA1_5</p></li></ul></div></div></td><td><div><div><p>Algorithm type.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Key Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Key name.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Key Version</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Key version.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Message</strong></p></td><td><div><div><p>Any</p></div></div></td><td><div><div><p>Message to encrypt.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Config Ref</strong></p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><div><div><p>Name of the configuration to use to execute this component.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable that stores the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong> field.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>Retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p><a href="#CryptographyResult">Cryptography Result</a></p></td></tr></tbody></table>

#### Associated Configurations

- [Configuration](#Config)

#### Throws

- AZURE-KEY-VAULT:CONNECTIVITY

- AZURE-KEY-VAULT:DECRYPT\_ERROR

- AZURE-KEY-VAULT:ENCRYPT\_ERROR

- AZURE-KEY-VAULT:INVALID\_CREDENTIALS

- AZURE-KEY-VAULT:INVALID\_VAULT

- AZURE-KEY-VAULT:RESOURCE\_NOT\_FOUND

- AZURE-KEY-VAULT:RETRY\_EXHAUSTED

### Get Certificate

`<azure-key-vault:get-certificate>`

Retrieves a certificate.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Certificate Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Certificate name.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Certificate Version</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Certificate version.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Config Ref</strong></p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><div><div><p>Name of the configuration to use to execute this component.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable that stores the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong> field.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>Retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p><a href="#VaultCertificate">Vault Certificate</a></p></td></tr></tbody></table>

#### Associated Configurations

- [Configuration](#Config)

#### Throws

- AZURE-KEY-VAULT:CONNECTIVITY

- AZURE-KEY-VAULT:DECRYPT\_ERROR

- AZURE-KEY-VAULT:ENCRYPT\_ERROR

- AZURE-KEY-VAULT:INVALID\_CREDENTIALS

- AZURE-KEY-VAULT:INVALID\_VAULT

- AZURE-KEY-VAULT:RESOURCE\_NOT\_FOUND

- AZURE-KEY-VAULT:RETRY\_EXHAUSTED

### Get Secret

`<azure-key-vault:get-secret>`

Retrieves a secret.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Secret Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Secret name.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Secret Version</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Secret version.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Config Ref</strong></p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><div><div><p>Name of the configuration to use to execute this component.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable that stores the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong> field.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>Retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p><a href="#VaultSecret">Vault Secret</a></p></td></tr></tbody></table>

#### Associated Configurations

- [Configuration](#Config)

#### Throws

- AZURE-KEY-VAULT:CONNECTIVITY

- AZURE-KEY-VAULT:DECRYPT\_ERROR

- AZURE-KEY-VAULT:ENCRYPT\_ERROR

- AZURE-KEY-VAULT:INVALID\_CREDENTIALS

- AZURE-KEY-VAULT:INVALID\_VAULT

- AZURE-KEY-VAULT:RESOURCE\_NOT\_FOUND

- AZURE-KEY-VAULT:RETRY\_EXHAUSTED

## Object Types

- [Cached Cryptography Client Configuration](#CachedCryptographyClientConfiguration)

- [Cryptography Result](#CryptographyResult)

- [Expiration Policy](#ExpirationPolicy)

- [Pooling Profile](#PoolingProfile)

- [Reconnect](#Reconnect)

- [Reconnect Forever](#ReconnectForever)

- [Reconnection](#Reconnection)

- [Vault Certificate](#VaultCertificate)

- [Vault Secret](#VaultSecret)

### Cached Cryptography Client Configuration

Configures the cached cryptography client configuration.

The cryptography client is created based on a key. If the key does not change (no new versions are
created), the client is cached and the **Encrypt Message** and **Decrypt Message** operations take
less time.

When encrypting or decrypting a message, a key must be retrieved internally. Retrieving a key every
time makes the operation take longer to execute. Enable **Cryptography Client Cache** to save time
when retrieving the key.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Cached Crypto Client Ttl</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Cached crypto client time-to-live (TTL) value.</p></div></div></td><td><div><div><p><code>10</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>Time unit for the <strong>Cached Crypto Client Ttl</strong> field.</p></div></div></td><td><div><div><p><code>MINUTES</code></p></div></div></td><td><div></div></td></tr></tbody></table>

### Cryptography Result

Configures the cryptography result type.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Data</strong></p></td><td><div><div><p>Binary</p></div></div></td><td><div><div><p>Data.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Encryption Algorithm</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>RSA_OAEP</p></li><li><p>RSA_OAEP_256</p></li><li><p>RSA1_5</p></li></ul></div></div></td><td><div><div><p>Encryption algorithm type.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Key</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Key.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Expiration Policy

Configures an expiration policy strategy.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Max Idle Time</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Configures the maximum amount of time that a dynamic configuration instance can remain idle before Mule considers it eligible for expiration.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Time Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>Time unit for the <strong>Max Idle Time</strong> field.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Pooling Profile

Configures the pooling profile type.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Max Active</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Controls the maximum number of Mule components that can be borrowed from a session at one time. When set to a negative value, there is no limit to the number of components that are active at one time. When <strong>Max Active</strong> is exceeded, the pool is exhausted.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Max Idle</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Controls the maximum number of Mule components that sit idle in the pool at any time. When set to a negative value, there is no limit to the number of Mule components that are idle at one time.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Max Wait</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Specifies the number of milliseconds to wait for a pooled component to become available when the pool is exhausted and when <strong>Exhausted Action</strong> is set to <code>WHEN_EXHAUSTED_WAIT</code>.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Min Eviction Millis</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Determines the minimum amount of time an object sits idle in the pool before the object is eligible for eviction. When non-positive, no objects are evicted from the pool due to idle time alone.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Eviction Check Interval Millis</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Specifies the number of milliseconds between runs of the object evictor. When non-positive, no object evictor is executed.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Exhausted Action</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>WHEN_EXHAUSTED_GROW</p></li><li><p>WHEN_EXHAUSTED_WAIT</p></li><li><p>WHEN_EXHAUSTED_FAIL</p></li></ul></div></div></td><td><div><div><p>Specifies the behavior of the Mule component pool when the pool is exhausted:</p></div><div><ul><li><p><code>WHEN_EXHAUSTED_FAIL</code></p><div><p>Throws a <code>NoSuchElementException</code></p></div></li><li><p><code>WHEN_EXHAUSTED_WAIT</code></p><div><p>Blocks by invoking Object.wait(long) until a new or idle object is available</p></div></li><li><p><code>WHEN_EXHAUSTED_GROW</code></p><div><p>Creates a new Mule instance and returns it, essentially making <strong>Max Active</strong> meaningless. If <strong>Max Wait</strong> is positive, <code>WHEN_EXHAUSTED_GROW</code> blocks for at most that many milliseconds, after which a <code>NoSuchElementException</code> is thrown. If <strong>Max Wait</strong> is negative, <code>WHEN_EXHAUSTED_GROW</code> blocks indefinitely.</p></div></li></ul></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Initialisation Policy</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>INITIALISE_NONE</p></li><li><p>INITIALISE_ONE</p></li><li><p>INITIALISE_ALL</p></li></ul></div></div></td><td><div><div><p>Determines how components in a pool should be initialized:</p></div><div><ul><li><p><code>INITIALISE_NONE</code></p><div><p>Does not load any components into the pool on startup</p></div></li><li><p><code>INITIALISE_ONE</code></p><div><p>Loads one initial component into the pool on startup</p></div></li><li><p><code>INITIALISE_ALL</code></p><div><p>Loads all components in the pool on startup</p></div></li></ul></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Disabled</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Specifies whether pooling is disabled or not.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Reconnect

Configures a standard reconnection strategy, which specifies how often to reconnect and how many
reconnection attempts the connector source or operation can make.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Frequency</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>How often to attempt to reconnect, in milliseconds.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Blocking</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>If <code>false</code>, the reconnection strategy runs in a separate, non-blocking thread.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Count</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>How many reconnection attempts the Mule app can make.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Reconnect Forever

Configures a forever reconnection strategy by which the connector source or operation attempts to
reconnect at a specified frequency for as long as the Mule app runs.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Frequency</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>How often to attempt to reconnect, in milliseconds.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Blocking</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>If <code>false</code>, the reconnection strategy runs in a separate, non-blocking thread.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Reconnection

Configures a reconnection strategy for an operation.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Fails Deployment</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Configures a reconnection strategy to use when a connector operation fails to connect to an external server.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>Reconnection strategy to use.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Vault Certificate

Configures the vault certificate type.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Certificate</strong></p></td><td><div><div><p>Binary</p></div></div></td><td><div><div><p>Certificate.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Certificate Content Type</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Certificate content type.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Certificate Key Type</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Certificate key type.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Certificate Secret</strong></p></td><td><div><div><p><a href="#VaultSecret">Vault Secret</a></p></div></div></td><td><div><div><p>Certificate secret.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Certificate Type</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Certificate type.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Created On</strong></p></td><td><div><div><p>DateTime</p></div></div></td><td><div><div><p>Date the vault certificate is created.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Enabled</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Specifies whether the vault certificate is enabled.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Expires On</strong></p></td><td><div><div><p>DateTime</p></div></div></td><td><div><div><p>Specifies the expiration of the vault certificate.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Key Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Key ID.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Not Before</strong></p></td><td><div><div><p>DateTime</p></div></div></td><td><div><div><p>Specifies which DateTime the vault certificate must be not before.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Recovery Level</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Recovery level.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Secret Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Secret ID.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Updated On</strong></p></td><td><div><div><p>DateTime</p></div></div></td><td><div><div><p>Specifies which DateTime the vault certificate is updated on.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Version</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Version of the vault certificate.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Vault Secret

Configures the vault secret type.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Content Type</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Content type.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Created On</strong></p></td><td><div><div><p>DateTime</p></div></div></td><td><div><div><p>Date the vault secret is created.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Enabled</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Specifies whether the vault secret is enabled.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Expires On</strong></p></td><td><div><div><p>DateTime</p></div></div></td><td><div><div><p>Specifies the expiration of the vault secret.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Not Before</strong></p></td><td><div><div><p>DateTime</p></div></div></td><td><div><div><p>Specifies which DateTime the vault secret must be not before.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Recovery Level</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Recovery level.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Updated On</strong></p></td><td><div><div><p>DateTime</p></div></div></td><td><div><div><p>Specifies which DateTime the vault secret is updated on.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Value.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Version</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Version of the vault secret.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

## See Also

- [Introduction to Anypoint Connectors](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)

- [Salesforce Help](https://help.salesforce.com)
