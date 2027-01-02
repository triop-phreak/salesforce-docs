---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 05adb38b17e714721b30f797efe10e3375466ab43aefe31d82e5eb2a4dd7f9a2
title: WSS Module 2.3 Reference
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/wss-module/latest/wss-reference.md
canonical_url: https://docs.mulesoft.com/wss-module/latest/wss-reference
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c9531bc0dcf0f94fcfa5709d5c9dc2ceaaea957c04cfcea5ffd4ee8895b2c756
description: MuleSoft Documentation Site
products:
  - WSS Module
release: "2.3"
latest: true
---
---
product: WSS Module
version: 2.3
is-latest-version: true
---

# WSS Module 2.3 Reference

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

WSS Module enables you to process and validate an inbound SOAP request against a given Web Service
Security (WSS) extension configuration.

## Configurations

---

### Inbound

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Name</p></td><td><p>String</p></td><td><p>The name for this configuration. Connectors reference the configuration with this name.</p></td><td></td><td><p><strong>x</strong>&nbsp;</p></td></tr><tr><td><p>Actor</p></td><td><div><div><p>String</p></div></div></td><td></td><td></td><td><p>&nbsp;</p></td></tr><tr><td><p>Extract Security Header</p></td><td><div><div><p>Boolean</p></div></div></td><td></td><td><p>false</p></td><td><p>&nbsp;</p></td></tr><tr><td><p>Validate Username Token</p></td><td><div><div><p><a href="#VerifyUsernameTokenConfig">Verify Username Token Config</a></p></div></div></td><td></td><td></td><td><p>&nbsp;</p></td></tr><tr><td><p>Validate Signature</p></td><td><div><div><p><a href="#VerifySignatureConfig">Verify Signature Config</a></p></div></div></td><td></td><td></td><td><p>&nbsp;</p></td></tr><tr><td><p>Decrypt Message</p></td><td><div><div><p><a href="#DecryptionConfig">Decryption Config</a></p></div></div></td><td></td><td></td><td><p>&nbsp;</p></td></tr><tr><td><p>Validate Timestamp</p></td><td><div><div><p><a href="#VerifyTimestampConfig">Verify Timestamp Config</a></p></div></div></td><td></td><td></td><td><p>&nbsp;</p></td></tr><tr><td><p>Validate SAML Assertion</p></td><td><div><div><p><a href="#VerifySamlConfig">Verify Saml Config</a></p></div></div></td><td></td><td></td><td><p>&nbsp;</p></td></tr><tr><td><p>Name</p></td><td><div><div><p>String</p></div></div></td><td><p>The identifier of this element used to reference it in other components.</p></td><td></td><td><p><strong>x</strong></p></td></tr><tr><td><p>Expiration Policy</p></td><td><div><div><p><a href="#ExpirationPolicy">Expiration Policy</a></p></div></div></td><td><p>Configures the minimum amount of time that a dynamic configuration instance can remain idle before the runtime considers it eligible for expiration. This does not mean that the platform will expire the instance at the exact moment that it becomes eligible. The runtime will actually purge the instances when it sees it fit.</p></td><td></td><td><p>&nbsp;</p></td></tr></tbody></table>

#### Associated Operations

- [Validate WSS](#validateWss)  

---

### Outbound

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Name</p></td><td><p>String</p></td><td><p>The name for this configuration. Connectors reference the configuration with this name.</p></td><td></td><td><p><strong>x</strong>&nbsp;</p></td></tr><tr><td><p>Signature Configuration</p></td><td><div><div><p><a href="#SignatureConfig">Signature Config</a></p></div></div></td><td></td><td></td><td><p>&nbsp;</p></td></tr><tr><td><p>Encryption Configuration</p></td><td><div><div><p><a href="#EncryptionConfig">Encryption Config</a></p></div></div></td><td></td><td></td><td><p>&nbsp;</p></td></tr><tr><td><p>Timestamp Configuration</p></td><td><div><div><p><a href="#TimestampConfig">Timestamp Config</a></p></div></div></td><td></td><td></td><td><p>&nbsp;</p></td></tr><tr><td><p>'Must Understand' Attribute</p></td><td><div><div><p>Boolean</p></div></div></td><td></td><td><p>false</p></td><td><p>&nbsp;</p></td></tr><tr><td><p>Name</p></td><td><div><div><p>String</p></div></div></td><td><p>The identifier of this element used to reference it in other components.</p></td><td></td><td><p><strong>x</strong></p></td></tr></tbody></table>

#### Associated Operations

- [Apply WSS](#applyWss)  

## Operations

### Validate WSS

`<wss:validate-wss>`

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p><strong>x</strong>&nbsp;</p></td></tr><tr><td><p>Request</p></td><td><div><div><p>Binary</p></div></div></td><td></td><td><p>#[payload]</p></td><td><p>&nbsp;</p></td></tr><tr><td><p>Version</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>SOAP_11</p></li><li><p>SOAP_12</p></li></ul></div></div></td><td></td><td><p>SOAP_12</p></td><td><p>&nbsp;</p></td></tr><tr><td><p>Output Mime Type</p></td><td><div><div><p>String</p></div></div></td><td><p>The mime type of the payload that this operation outputs.</p></td><td></td><td><p>&nbsp;</p></td></tr><tr><td><p>Output Encoding</p></td><td><div><div><p>String</p></div></div></td><td><p>The encoding of the payload that this operation outputs.</p></td><td></td><td><p>&nbsp;</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration used to execute this component.</p></td><td></td><td></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#repeatable-in-memory-stream">Repeatable In Memory Stream</a></p></li><li><p><a href="#repeatable-file-store-stream">Repeatable File Store Stream</a></p></li><li><p>Non-Repeatable Stream</p></li></ul></div></div></td><td><p>Configure if repeatable streams should be used and their behaviour</p></td><td></td><td><p>&nbsp;</p></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable on which the operation's output will be placed</p></td><td></td><td><p>&nbsp;</p></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression that will be evaluated against the operation's output and the outcome of that expression will be stored in the target variable</p></td><td><p>#[payload]</p></td><td><p>&nbsp;</p></td></tr><tr><td><p>Error Mappings</p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><p>Set of error mappings.</p></td><td></td><td></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p><strong>Type</strong></p></td><td><div><div><p>Binary</p></div></div></td></tr></tbody></table>

#### For Configurations.

- [Inbound](#inbound)  

#### Throws

- WSS:MISSING\_CERTIFICATE  

- WSS:SECURITY\_APPLYING  

- WSS:SECURITY\_VALIDATING  

### Apply WSS

`<wss:apply-wss>`

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p><strong>x</strong>&nbsp;</p></td></tr><tr><td><p>Response</p></td><td><div><div><p>Binary</p></div></div></td><td></td><td><p>#[payload]</p></td><td><p>&nbsp;</p></td></tr><tr><td><p>Version</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>SOAP_11</p></li><li><p>SOAP_12</p></li></ul></div></div></td><td></td><td><p>SOAP_12</p></td><td><p>&nbsp;</p></td></tr><tr><td><p>Output Mime Type</p></td><td><div><div><p>String</p></div></div></td><td><p>The mime type of the payload that this operation outputs.</p></td><td></td><td><p>&nbsp;</p></td></tr><tr><td><p>Output Encoding</p></td><td><div><div><p>String</p></div></div></td><td><p>The encoding of the payload that this operation outputs.</p></td><td></td><td><p>&nbsp;</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration used to execute this component.</p></td><td></td><td></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#repeatable-in-memory-stream">Repeatable In Memory Stream</a></p></li><li><p><a href="#repeatable-file-store-stream">Repeatable File Store Stream</a></p></li><li><p>Non-Repeatable Stream</p></li></ul></div></div></td><td><p>Configure if repeatable streams should be used and their behaviour</p></td><td></td><td><p>&nbsp;</p></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of a variable on which the operation's output will be placed</p></td><td></td><td><p>&nbsp;</p></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression that will be evaluated against the operation's output and the outcome of that expression will be stored in the target variable</p></td><td><p>#[payload]</p></td><td><p>&nbsp;</p></td></tr><tr><td><p>Error Mappings</p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><p>Set of error mappings.</p></td><td></td><td></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p><strong>Type</strong></p></td><td><div><div><p>Binary</p></div></div></td></tr></tbody></table>

#### For Configurations.

- [Outbound](#outbound)  

#### Throws

- WSS:MISSING\_CERTIFICATE  

- WSS:SECURITY\_APPLYING  

- WSS:SECURITY\_VALIDATING  

## Types

### Verify Username Token Config

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Authenticate User Config</p></td><td><div><div><p>One of:</p></div><div><ul><li><p><a href="#CredentialsConfig">Credentials Config</a></p></li><li><p><a href="#LDAPConfig">LDAP Config</a></p></li></ul></div></div></td><td><p>Specific type for the authentication configuration. See AuthenticateUserConfig sub-types.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Time To Live</p></td><td><div><div><p>Number</p></div></div></td><td><p>The time difference between creation and expiry time in seconds in the UsernameToken Created element.</p></td><td><p>30</p></td><td></td></tr><tr><td><p>Check Nonce</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether to check the Nonce Element in the UsernameToken. A Nonce is a random value that the sender creates to include in each UsernameToken that it sends. Only checked if included.</p></td><td><p>true</p></td><td></td></tr></tbody></table>

### Verify Signature Config

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Truststore Config</p></td><td><div><div><p><a href="#TrustStoreConfiguration">Trust Store Configuration</a></p></div></div></td><td><p>TrustStore configuration used for validating the signature.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Issuer Pattern</p></td><td><div><div><p>String</p></div></div></td><td><p>Certificate Issuer pattern.</p></td><td></td><td></td></tr><tr><td><p>Subject Pattern</p></td><td><div><div><p>String</p></div></div></td><td><p>Certificate Subject pattern.</p></td><td></td><td></td></tr></tbody></table>

### Trust Store Configuration

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Path</p></td><td><div><div><p>String</p></div></div></td><td></td><td></td><td><p>x</p></td></tr><tr><td><p>Password</p></td><td><div><div><p>String</p></div></div></td><td></td><td></td><td><p>x</p></td></tr><tr><td><p>Type</p></td><td><div><div><p>String</p></div></div></td><td></td><td><p>jks</p></td><td></td></tr></tbody></table>

### Decryption Config

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Keystore Config</p></td><td><div><div><p><a href="#KeyStoreConfiguration">Key Store Configuration</a></p></div></div></td><td><p>KeyStore configuration used for decryption.</p></td><td></td><td><p>x</p></td></tr></tbody></table>

### Key Store Configuration

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Path</p></td><td><div><div><p>String</p></div></div></td><td></td><td></td><td><p>x</p></td></tr><tr><td><p>Password</p></td><td><div><div><p>String</p></div></div></td><td></td><td></td><td><p>x</p></td></tr><tr><td><p>Alias</p></td><td><div><div><p>String</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Key Password</p></td><td><div><div><p>String</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Type</p></td><td><div><div><p>String</p></div></div></td><td></td><td><p>jks</p></td><td></td></tr></tbody></table>

### Verify Timestamp Config

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Time To Live</p></td><td><div><div><p>Number</p></div></div></td><td><p>The time within which the Timestamp element is valid. The default is 5 minutes.</p></td><td><p>300</p></td><td></td></tr><tr><td><p>Skew Time</p></td><td><div><div><p>Number</p></div></div></td><td><p>The time difference between server and client. The default is 60 seconds.</p></td><td><p>60</p></td><td></td></tr><tr><td><p>Time Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit to be used in the timeToLive configuration.</p></td><td><p>SECONDS</p></td><td></td></tr><tr><td><p>Strict</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>If set to true then validates if the timestamp contains an expires element and the semantics are expired.</p></td><td><p>true</p></td><td></td></tr><tr><td><p>Require Expires Header</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether timestamp Expires header is required.</p></td><td><p>true</p></td><td></td></tr><tr><td><p>Precision In Milliseconds</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>If set to true then use timestamps with milliseconds, otherwise omit the milliseconds.</p></td><td><p>true</p></td><td></td></tr></tbody></table>

### Verify Saml Config

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Saml Version</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>SAML10</p></li><li><p>SAML11</p></li><li><p>SAML20</p></li></ul></div></div></td><td><p>SAML Version.</p></td><td><p>SAML10</p></td><td></td></tr><tr><td><p>Time To Live</p></td><td><div><div><p>Number</p></div></div></td><td><p>The time in seconds within which a SAML Assertion is valid, if it does not contain a NotOnOrAfter Condition. The default is 30 minutes.</p></td><td><p>1800</p></td><td></td></tr><tr><td><p>Skew Time</p></td><td><div><div><p>Number</p></div></div></td><td><p>The time difference between server and client. The default is 60 seconds.</p></td><td><p>60</p></td><td></td></tr><tr><td><p>Time Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit to be used in the timeToLive and skewTime configuration.</p></td><td><p>SECONDS</p></td><td></td></tr><tr><td><p>Require Standard Subject Confirmation Method</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>If set, at least one of the standard Subject Confirmation Methods in SamlConfirmationMethod <strong>must</strong> be present in the assertion (Bearer / SenderVouches / HolderOfKey).</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Require Bearer Signature</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>If set, an Assertion with a Bearer Subject Confirmation Method must be signed.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Validate Signature Against Profile</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether to validate the signature of the Assertion (if it exists) against the relevant profile. Default is true.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Required Subject Confirmation Method</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>BEARER</p></li><li><p>HOLDER_OF_KEY</p></li><li><p>SENDER_VOUCHES</p></li></ul></div></div></td><td><p>If set, the value must appear as one of the Subject Confirmation Methods SamlConfirmationMethod.</p></td><td></td><td></td></tr></tbody></table>

### Expiration Policy

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Max Idle Time</p></td><td><div><div><p>Number</p></div></div></td><td><p>A scalar time value for the maximum amount of time a dynamic configuration instance should be allowed to be idle before it’s considered eligible for expiration</p></td><td></td><td></td></tr><tr><td><p>Time Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit that qualifies the maxIdleTime attribute</p></td><td></td><td></td></tr></tbody></table>

### Repeatable In Memory Stream

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Initial Buffer Size</p></td><td><div><div><p>Number</p></div></div></td><td><p>This is the amount of memory that will be allocated in order to consume the stream and provide random access to it. If the stream contains more data than can be fit into this buffer, then it will be expanded by according to the bufferSizeIncrement attribute, with an upper limit of maxInMemorySize.</p></td><td></td><td></td></tr><tr><td><p>Buffer Size Increment</p></td><td><div><div><p>Number</p></div></div></td><td><p>This is by how much will be buffer size by expanded if it exceeds its initial size. Setting a value of zero or lower will mean that the buffer should not expand, meaning that a STREAM_MAXIMUM_SIZE_EXCEEDED error will be raised when the buffer gets full.</p></td><td></td><td></td></tr><tr><td><p>Max Buffer Size</p></td><td><div><div><p>Number</p></div></div></td><td><p>This is the maximum amount of memory that will be used. If more than that is used then a STREAM_MAXIMUM_SIZE_EXCEEDED error will be raised. A value lower or equal to zero means no limit.</p></td><td></td><td></td></tr><tr><td><p>Buffer Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>BYTE</p></li><li><p>KB</p></li><li><p>MB</p></li><li><p>GB</p></li></ul></div></div></td><td><p>The unit in which all these attributes are expressed</p></td><td></td><td></td></tr></tbody></table>

### Repeatable File Store Stream

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>In Memory Size</p></td><td><div><div><p>Number</p></div></div></td><td><p>Defines the maximum memory that the stream should use to keep data in memory. If more than that is consumed then it will start to buffer the content on disk.</p></td><td></td><td></td></tr><tr><td><p>Buffer Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>BYTE</p></li><li><p>KB</p></li><li><p>MB</p></li><li><p>GB</p></li></ul></div></div></td><td><p>The unit in which maxInMemorySize is expressed</p></td><td></td><td></td></tr></tbody></table>

### Error Mapping

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Source</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>ANY</p></li><li><p>REDELIVERY_EXHAUSTED</p></li><li><p>TRANSFORMATION</p></li><li><p>EXPRESSION</p></li><li><p>SECURITY</p></li><li><p>CLIENT_SECURITY</p></li><li><p>SERVER_SECURITY</p></li><li><p>ROUTING</p></li><li><p>CONNECTIVITY</p></li><li><p>RETRY_EXHAUSTED</p></li><li><p>TIMEOUT</p></li></ul></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Target</p></td><td><div><div><p>String</p></div></div></td><td></td><td></td><td><p>x</p></td></tr></tbody></table>

### Signature Config

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Key Identifier</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>ISSUER_SERIAL</p></li><li><p>DIRECT_REFERENCE</p></li><li><p>X509_KEY_IDENTIFIER</p></li><li><p>THUMBPRINT</p></li><li><p>SKI_KEY_IDENTIFIER</p></li><li><p>KEY_VALUE</p></li></ul></div></div></td><td><p>The key identifier type to use for signature. See SignatureKeyIdentifierConstants</p></td><td><p>ISSUER_SERIAL</p></td><td></td></tr><tr><td><p>Algorithm</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>RSAwithSHA256</p></li><li><p>ECDSAwithSHA256</p></li><li><p>DSAwithSHA1</p></li><li><p>RSAwithSHA1</p></li><li><p>RSAwithSHA224</p></li><li><p>RSAwithSHA384</p></li><li><p>RSAwithSHA512</p></li><li><p>ECDSAwithSHA1</p></li><li><p>ECDSAwithSHA224</p></li><li><p>ECDSAwithSHA384</p></li><li><p>ECDSAwithSHA512</p></li><li><p>DSAwithSHA256</p></li></ul></div></div></td><td><p>The signature algorithm to use. The default is set by the data in the certificate. See SignatureAlgorithmConstants</p></td><td></td><td></td></tr><tr><td><p>Digest Algorithm</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>SHA1</p></li><li><p>SHA256</p></li><li><p>SHA224</p></li><li><p>SHA384</p></li><li><p>SHA512</p></li></ul></div></div></td><td><p>The signature digest algorithm to use. See SignatureDigestAlgorithmConstants</p></td><td><p>SHA256</p></td><td></td></tr><tr><td><p>C14n Algorithm</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>CanonicalXML_1_0</p></li><li><p>CanonicalXML_1_1</p></li><li><p>ExclusiveXMLCanonicalization_1_0</p></li></ul></div></div></td><td><p>Defines which signature c14n (canonicalization) algorithm to use. See SignatureC14nAlgorithmConstants</p></td><td><p>ExclusiveXMLCanonicalization_1_0</p></td><td></td></tr><tr><td><p>Keystore Config</p></td><td><div><div><p><a href="#KeyStoreConfiguration">Key Store Configuration</a></p></div></div></td><td><p>KeyStore configuration used for signing.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Wss Parts</p></td><td><div><div><p>Array of <a href="#wss-part">Wss Part</a></p></div></div></td><td><p>Lists of parts to be encrypted. If any part is specified, the SOAP Body will be encrypted.</p></td><td></td><td></td></tr></tbody></table>

### Wss Part

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Encode</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>ELEMENT</p></li><li><p>CONTENT</p></li></ul></div></div></td><td></td><td><p>CONTENT</p></td><td></td></tr><tr><td><p>Namespace</p></td><td><div><div><p>String</p></div></div></td><td></td><td></td><td><p>x</p></td></tr><tr><td><p>Localname</p></td><td><div><div><p>String</p></div></div></td><td></td><td></td><td><p>x</p></td></tr></tbody></table>

### Encryption Config

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Encryption Key Identifier</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>ISSUER_SERIAL</p></li><li><p>DIRECT_REFERENCE</p></li><li><p>X509_KEY_IDENTIFIER</p></li><li><p>THUMBPRINT</p></li><li><p>SKI_KEY_IDENTIFIER</p></li><li><p>ENCRYPTED_KEY_SHA1</p></li></ul></div></div></td><td><p>The key identifier type to use for encryption.</p></td><td><p>ISSUER_SERIAL</p></td><td></td></tr><tr><td><p>Encryption Sym Algorithm</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>TRIPLE_DES</p></li><li><p>AES_128</p></li><li><p>AES_256</p></li><li><p>AES_192</p></li><li><p>AES_128_GCM</p></li><li><p>AES_192_GCM</p></li><li><p>AES_256_GCM</p></li></ul></div></div></td><td><p>The symmetric encryption algorithm to use.</p></td><td><p>AES_128</p></td><td></td></tr><tr><td><p>Encryption Key Transport Algorithm</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>KEYTRANSPORT_RSA15</p></li><li><p>KEYTRANSPORT_RSAOAEP</p></li><li><p>KEYTRANSPORT_RSAOAEP_XENC11</p></li></ul></div></div></td><td><p>The algorithm used to encrypt the generated symmetric key.</p></td><td><p>KEYTRANSPORT_RSAOAEP</p></td><td></td></tr><tr><td><p>Encryption Digest Algorithm</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>SHA1</p></li><li><p>SHA256</p></li><li><p>SHA384</p></li><li><p>SHA512</p></li></ul></div></div></td><td><p>The encryption digest algorithm to use with the key transport algorithm.</p></td><td><p>SHA256</p></td><td></td></tr><tr><td><p>Keystore Config</p></td><td><div><div><p><a href="#KeyStoreConfiguration">Key Store Configuration</a></p></div></div></td><td><p>KeyStore configuration used for encryption.</p></td><td></td><td></td></tr><tr><td><p>Wss Parts</p></td><td><div><div><p>Array of <a href="#wss-part">Wss Part</a></p></div></div></td><td><p>Lists of parts to be encrypted. If any part is specified, the SOAP Body will be encrypted.</p></td><td></td><td></td></tr></tbody></table>

### Timestamp Config

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Time To Live</p></td><td><div><div><p>Number</p></div></div></td><td><p>The time within which the Timestamp element is valid. The default is 5 minutes.</p></td><td><p>300</p></td><td></td></tr><tr><td><p>Time Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit to be used in the timeToLive configuration.</p></td><td><p>SECONDS</p></td><td></td></tr><tr><td><p>Precision In Milliseconds</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>If set to true then use timestamps with milliseconds, otherwise omit the milliseconds.</p></td><td><p>true</p></td><td></td></tr></tbody></table>

### Credentials Config

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Username</p></td><td><div><div><p>String</p></div></div></td><td><p>Username.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Password</p></td><td><div><div><p>String</p></div></div></td><td><p>Password.</p></td><td></td><td><p>x</p></td></tr></tbody></table>

### LDAP Config

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Provider Url</p></td><td><div><div><p>String</p></div></div></td><td><p>LDAP Server URL.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User Dn</p></td><td><div><div><p>String</p></div></div></td><td><p>User that will authenticate to the directory.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Password</p></td><td><div><div><p>String</p></div></div></td><td><p>Credentials to use for getting authenticated contexts.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Search Base</p></td><td><div><div><p>String</p></div></div></td><td><p>The search base defines the starting point for the search in the directory tree.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Search Filter</p></td><td><div><div><p>String</p></div></div></td><td><p>Filters can be used to restrict the numbers of users or groups that are permitted to access an application.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Search In Subtree</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether to search in subtree.</p></td><td><p>false</p></td><td></td></tr></tbody></table>
