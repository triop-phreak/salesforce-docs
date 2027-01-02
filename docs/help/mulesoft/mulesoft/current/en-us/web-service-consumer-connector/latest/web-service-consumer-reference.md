---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 48fcf6cccea2a398a5b5619a13157b862c23ea68f0712f3885e86b0df322a45d
title: Web Service Consumer Connector 3.0 Reference
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/web-service-consumer-connector/latest/web-service-consumer-reference.md
canonical_url: https://docs.mulesoft.com/web-service-consumer-connector/latest/web-service-consumer-reference
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 74b97d9f24ba27c31f381477ea302ea1930e8cf93a158facec606f56fb140066
description: MuleSoft Documentation Site
products:
  - Web Service Consumer Connector
release: "3.0"
latest: true
---
---
product: Web Service Consumer Connector
version: 3.0
is-latest-version: true
---

# Web Service Consumer Connector 3.0 Reference

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Anypoint Connector for Web Service Consumer (Web Service Consumer Connector) consumes a SOAP Web
service to acquire data from an external source.

Release Notes: [Web Service Consumer Release Notes](https://docs.mulesoft.com/release-notes/connector/connector-wsc)

## Configurations

---

### Config

Default configuration

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name for this configuration. Connectors reference the configuration with this name.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Connection</strong></p></td><td><div><div><p><a href="#config_connection">Connection</a></p></div></div></td><td><div><div><p>The connection types to provide to this configuration.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The identifier of this element used to reference it in other components.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Expiration Policy</strong></p></td><td><div><div><p><a href="#ExpirationPolicy">Expiration Policy</a></p></div></div></td><td><div><div><p>Configures the minimum amount of time that a dynamic configuration instance can remain idle before Mule considers it eligible for expiration.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Connection Types

##### Connection

ConnectionProvider that returns instances of WscSoapClient.

###### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Soap Version</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>SOAP11</p></li><li><p>SOAP12</p></li></ul></div></div></td><td><div><div><p>The soap version of the WSDL.</p></div></div></td><td><div><div><p>SOAP11</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Mtom Enabled</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>If should use the MTOM protocol to manage the attachments or not.</p></div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Encoding</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Default character encoding to use in all the messages. If not specified, the default charset in the mule configuration will be used</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Transport Configuration</strong></p></td><td><div><div><p>One of:</p></div><div><ul><li><p><a href="#http-transport-configuration">HTTP Transport Configuration</a></p></li><li><p><a href="#DefaultHttpTransportConfiguration">Default HTTP Transport Configuration</a></p></li></ul></div></div></td><td><div><div><p>The transport configuration used to dispatch the SOAP messages.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Wsdl Location</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The WSDL file URL remote or local.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Service</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The service name.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Port</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The port name.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Address</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The address of the web service.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection</strong></p></td><td><div><div><p><a href="#Reconnection">Reconnection</a></p></div></div></td><td><div><div><p>When the application is deployed, a connectivity test is performed on all connectors. If set to true, deployment fails if the test doesn’t pass after exhausting the associated reconnection strategy</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Sign Security Strategy</strong></p></td><td><div><div><p><a href="#WssSignSecurityStrategyAdapter">WSS Sign Security Strategy Adapter</a></p></div></div></td><td><div><div><p>A sign WSS configuration</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Verify Signature Security Strategy</strong></p></td><td><div><div><p><a href="#WssVerifySignatureSecurityStrategyAdapter">WSS Verify Signature Security Strategy Adapter</a></p></div></div></td><td><div><div><p>A verify signature WSS configuration</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Username Token Security Strategy</strong></p></td><td><div><div><p><a href="#WssUsernameTokenSecurityStrategyAdapter">Wss Username Token Security Strategy Adapter</a></p></div></div></td><td><div><div><p>A usernameToken WSS configuration</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Outgoing Timestamp Security Strategy</strong></p></td><td><div><div><p><a href="#WssTimestampSecurityStrategyAdapter">WSS Timestamp Security Strategy Adapter</a></p></div></div></td><td><div><div><p>A timestamp WSS configuration</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Decrypt Security Strategy</strong></p></td><td><div><div><p><a href="#wss-decrypt-security-strategy">WSS Decrypt Security Strategy</a></p></div></div></td><td><div><div><p>A decrypt WSS configuration</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Encrypt Security Strategy</strong></p></td><td><div><div><p><a href="#WssEncryptSecurityStrategyAdapter">WSS Encrypt Security Strategy Adapter</a></p></div></div></td><td><div><div><p>an encrypt WSS configuration</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Incoming Timestamp Security Strategy</strong></p></td><td><div><div><p><a href="#WssIncomingTimestampSecurityStrategyAdapter">WSS Incoming Timestamp Security Strategy Adapter</a></p></div></div></td><td><div><div><p>A timestamp verification WSS configuration</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Must Understand</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Value of the mustUnderstand attribute in WS-Security header.</p></div></div></td><td><div><div><p>true</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Actor</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>A SOAP message may travel from a sender to a receiver by passing different endpoints along the message path. The SOAP actor attribute is used to address the wsse:Security header to a specific endpoint. This parameter values must be a URI.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Security Headers Order</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>TimestampAtEnd</p></li><li><p>TimestampAtStart</p></li></ul></div></div></td><td><div><div><p>Select the order of outgoing WS-Security tags.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

## Supported Operations

- [Consume](#consume)

## Operations

### Consume

`<wsc:consume>`

Consumes an operation from a SOAP Web Service.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Operation</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the web service operation that aims to invoke.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Config Ref</strong></p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><div><div><p>The name of the configuration to use to execute this component.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Body</strong></p></td><td><div><div><p>Binary</p></div></div></td><td><div><div><p>The XML body to include in the SOAP message, with all the required parameters, or null if no params are required.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Headers</strong></p></td><td><div><div><p>Binary</p></div></div></td><td><div><div><p>The XML headers to include in the SOAP message.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Attachments</strong></p></td><td><div><div><p>Object</p></div></div></td><td><div><div><p>The attachments to include in the SOAP request.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Headers</strong></p></td><td><div><div><p>Object</p></div></div></td><td><div><div><p>A group of transport headers that will be bounded with the transport request.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Force XML Prolog into body</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>If true, the XML Prolog statement will be appended to the request’s body.</p></div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable that storesoperation’s output will be placed</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Error Mappings</strong></p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><div><div><p>Set of error mappings.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>Retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p><a href="#SoapOutputEnvelope">SOAP Output Envelope</a></p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#SoapAttributes">SOAP Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Config](#config)

#### Throws

- WSC:BAD\_REQUEST

- WSC:BAD\_RESPONSE

- WSC:CANNOT\_DISPATCH

- WSC:CONNECTIVITY

- WSC:EMPTY\_RESPONSE

- WSC:ENCODING

- WSC:INVALID\_WSDL

- WSC:RETRY\_EXHAUSTED

- WSC:SECURITY

- WSC:SOAP\_FAULT

- WSC:TIMEOUT

#### SOAP Fault Error Details

When the Consume operation raises `WSC:SOAP_FAULT`, `error.errorMessage.payload` is the SOAP fault.
Read `error.errorMessage.payload.reason` for the fault text and `error.errorMessage.payload.detail`
for the fault detail. `error.errorMessage.attributes.headers` contains the failed response’s
protocol headers. `error.errorMessage.attributes.statusCode` contains the HTTP status code.
`error.errorMessage.attributes.reasonPhrase` contains the HTTP reason phrase.

`WSC:BAD_RESPONSE` and `WSC:EMPTY_RESPONSE` expose the same attributes. Their payload is empty.

For how a custom HTTP transport maps HTTP error responses to these error types, see
[Read SOAP Fault Details](https://docs.mulesoft.com/web-service-consumer-connector/latest/web-service-consumer-troubleshooting#read-soap-fault-details).

## Types

### Reconnection

Configures a reconnection strategy for an operation.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Fails Deployment</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>When the application is deployed, a connectivity test is performed on all connectors. If set to true, deployment fails if the test doesn’t pass after exhausting the associated reconnection strategy.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>Reconnection strategy to use.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Reconnect

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Frequency</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>How often to attempt to reconnect, in milliseconds.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Blocking</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>If false, the reconnection strategy runs in a separate, non-blocking thread.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Count</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>How many reconnection attempts the Mule app can make.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Reconnect Forever

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Frequency</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>How often to attempt to reconnect, in milliseconds.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Blocking</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>If false, the reconnection strategy runs in a separate, non-blocking thread.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### WSS Sign Security Strategy Adapter

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Key Store Configuration</strong></p></td><td><div><div><p><a href="#wss-key-store-configuration">WSS Key Store Configuration</a></p></div></div></td><td><div><div><p>The keystore to use when signing the message.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Signing algorithms configuration</strong></p></td><td><div><div><p><a href="#WssSignConfigurationAdapter">WSS Sign Configuration Adapter</a></p></div></div></td><td><div><div><p>The algorithms to use on the signing.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### WSS Key Store Configuration

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Key Store Path</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Alias</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Password</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Password to authenticate against the proxy server.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Key Password</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Type</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div><div><p>jks</p></div></div></td><td><div></div></td></tr></tbody></table>

### WSS Sign Configuration Adapter

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Signature Key Identifier</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>ISSUER_SERIAL</p></li><li><p>DIRECT_REFERENCE</p></li><li><p>X509_KEY_IDENTIFIER</p></li><li><p>THUMBPRINT</p></li><li><p>SKI_KEY_IDENTIFIER</p></li><li><p>KEY_VALUE</p></li></ul></div></div></td><td><div></div></td><td><div><div><p>ISSUER_SERIAL</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Signature Algorithm</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>RSAwithSHA256</p></li><li><p>ECDSAwithSHA256</p></li><li><p>DSAwithSHA1</p></li><li><p>RSAwithSHA1</p></li><li><p>RSAwithSHA224</p></li><li><p>RSAwithSHA384</p></li><li><p>RSAwithSHA512</p></li><li><p>ECDSAwithSHA1</p></li><li><p>ECDSAwithSHA224</p></li><li><p>ECDSAwithSHA384</p></li><li><p>ECDSAwithSHA512</p></li><li><p>DSAwithSHA256</p></li></ul></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Signature digest algorithm</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>SHA1</p></li><li><p>SHA256</p></li><li><p>SHA224</p></li><li><p>SHA384</p></li><li><p>SHA512</p></li></ul></div></div></td><td><div></div></td><td><div><div><p>SHA256</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Signature c14n algorithm</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>CanonicalXML_1_0</p></li><li><p>CanonicalXML_1_1</p></li><li><p>ExclusiveXMLCanonicalization_1_0</p></li></ul></div></div></td><td><div></div></td><td><div><div><p>ExclusiveXMLCanonicalization_1_0</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Parts</strong></p></td><td><div><div><p>Array of <a href="#wss-part">WSS Part</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Expand XOP Include</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>TRUE</p></li><li><p>FALSE</p></li></ul></div></div></td><td><div><div><p>Configures whether XOP (XML-binary Optimized Packaging) includes are expanded inline within the SOAP message. If set to true, XOP includes are expanded inline. If set to false, XOP includes are not expanded. When not set, WSS4J uses its default behavior.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### WSS Part

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Encode</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>ELEMENT</p></li><li><p>CONTENT</p></li></ul></div></div></td><td><div></div></td><td><div><div><p>CONTENT</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Namespace</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Localname</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr></tbody></table>

### WSS Verify Signature Security Strategy Adapter

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Trust Store Configuration</strong></p></td><td><div><div><p><a href="#wss-trust-store-configuration">WSS Trust Store Configuration</a></p></div></div></td><td><div><div><p>The truststore to use to verify the signature.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### WSS Trust Store Configuration

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Trust Store Path</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Password</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Password to authenticate against the proxy server.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Type</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div><div><p>jks</p></div></div></td><td><div></div></td></tr></tbody></table>

### Wss Username Token Security Strategy Adapter

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Username</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The username required to authenticate with the service.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Password</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The password for the provided username required to authenticate with the service.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Password Type</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>DIGEST</p></li><li><p>TEXT</p></li></ul></div></div></td><td><div><div><p>A #password parameter.</p></div></div></td><td><div><div><p>TEXT</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Add Nonce</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Specifies a if a cryptographically random nonce should be added to the message.</p></div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Add Created</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Specifies if a timestamp should be created to indicate the creation time of the message.</p></div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr></tbody></table>

### WSS Timestamp Security Strategy Adapter

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Time To Live</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The time difference between creation and expiry time in the time unit specified in timeToLiveUnit. After this time the message is invalid.</p></div><div><div><pre>This parameter values must be greater or equal to 1 second (or similar in other unit). Values lower than 1 second will end up
in 1 second timestamp.</pre></div></div></div></td><td><div><div><p>60</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Time To Live Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>A #timeToLive parameter.</p></div><div><div><pre>Defaults to SECONDS</pre></div></div></div></td><td><div><div><p>SECONDS</p></div></div></td><td><div></div></td></tr></tbody></table>

### WSS Decrypt Security Strategy

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Key Store Configuration</strong></p></td><td><div><div><p><a href="#wss-key-store-configuration">WSS Key Store Configuration</a></p></div></div></td><td><div><div><p>The keystore to use when decrypting the message.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr></tbody></table>

### WSS Encrypt Security Strategy Adapter

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Key Store Configuration</strong></p></td><td><div><div><p><a href="#wss-key-store-configuration">WSS Key Store Configuration</a></p></div></div></td><td><div><div><p>The keystore to use when encrypting the message.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Encryption Algorithms Configuration</strong></p></td><td><div><div><p><a href="#wss-encryption-algorithms-configuration">WSS Encryption Algorithms Configuration</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### WSS Encryption Algorithms Configuration

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Encryption Key Identifier</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>ISSUER_SERIAL</p></li><li><p>DIRECT_REFERENCE</p></li><li><p>X509_KEY_IDENTIFIER</p></li><li><p>THUMBPRINT</p></li><li><p>SKI_KEY_IDENTIFIER</p></li><li><p>ENCRYPTED_KEY_SHA1</p></li><li><p>EMBEDDED_KEY_NAME</p></li></ul></div></div></td><td><div></div></td><td><div><div><p>ISSUER_SERIAL</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Encryption Sym Algorithm</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>TRIPLE_DES</p></li><li><p>AES_128</p></li><li><p>AES_256</p></li><li><p>AES_192</p></li><li><p>AES_128_GCM</p></li><li><p>AES_192_GCM</p></li><li><p>AES_256_GCM</p></li></ul></div></div></td><td><div></div></td><td><div><div><p>AES_128</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Encryption Key Transport Algorithm</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>KEYTRANSPORT_RSA15</p></li><li><p>KEYTRANSPORT_RSAOAEP</p></li><li><p>KEYTRANSPORT_RSAOAEP_XENC11</p></li></ul></div></div></td><td><div></div></td><td><div><div><p>KEYTRANSPORT_RSAOAEP</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Encryption Digest Algorithm</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>SHA1</p></li><li><p>SHA256</p></li><li><p>SHA384</p></li><li><p>SHA512</p></li></ul></div></div></td><td><div></div></td><td><div><div><p>SHA256</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Parts</strong></p></td><td><div><div><p>Array of <a href="#wss-part">WSS Part</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### WSS Incoming Timestamp Security Strategy Adapter

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Future Time To Live</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Specifies the time in the future within which the Created time of an incoming Timestamp is valid. The default value is "60", to avoid problems where clocks are slightly askew. To reject all future-created Timestamps, set this value to "0".</p></div></div></td><td><div><div><p>60</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Future Time To Live Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>A #futureTimeToLive parameter.</p></div><div><div><pre>Defaults to SECONDS</pre></div></div></div></td><td><div><div><p>SECONDS</p></div></div></td><td><div></div></td></tr></tbody></table>

### Expiration Policy

Configures an expiration policy strategy.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Max Idle Time</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Configures the maximum amount of time that a dynamic configuration instance can remain idle before Mule considers it eligible for expiration.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Time Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>Time unit for the <strong>Max Idle Time</strong> field.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### SOAP Output Envelope

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Attachments</strong></p></td><td><div><div><p>Object</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Body</strong></p></td><td><div><div><p>Binary</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Headers</strong></p></td><td><div><div><p>Object</p></div></div></td><td><div><div><p>Map of HTTP headers in the message.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### SOAP Attributes

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Protocol Headers</strong></p></td><td><div><div><p>Object</p></div></div></td><td><div><div><p>The protocol headers bundled in the response.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Additional Transport Data</strong></p></td><td><div><div><p>Object</p></div></div></td><td><div><div><p>The additional transport data bundled in the response.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr></tbody></table>

### Error Mapping

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Source</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>ANY</p></li><li><p>REDELIVERY_EXHAUSTED</p></li><li><p>TRANSFORMATION</p></li><li><p>EXPRESSION</p></li><li><p>SECURITY</p></li><li><p>CLIENT_SECURITY</p></li><li><p>SERVER_SECURITY</p></li><li><p>ROUTING</p></li><li><p>CONNECTIVITY</p></li><li><p>RETRY_EXHAUSTED</p></li><li><p>TIMEOUT</p></li></ul></div></div></td><td><div><div><p>Source of the error.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Target of the error.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr></tbody></table>

### HTTP Transport Configuration

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Requester Config</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr></tbody></table>

### Default HTTP Transport Configuration

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Response timeout</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The time, in milliseconds, to wait for a response.</p></div></div></td><td><div><div><p>5000</p></div></div></td><td><div></div></td></tr></tbody></table>
