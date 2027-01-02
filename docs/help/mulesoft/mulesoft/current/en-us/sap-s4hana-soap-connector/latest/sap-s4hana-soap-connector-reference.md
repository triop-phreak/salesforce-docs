---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 7241b76507a00214b5075bbe519b848e0b1e92d65f4c01f363c31a48b2d8d15e
title: SAP S/4HANA SOAP Connector 3.0 Reference
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/sap-s4hana-soap-connector/latest/sap-s4hana-soap-connector-reference.md
canonical_url: https://docs.mulesoft.com/sap-s4hana-soap-connector/latest/sap-s4hana-soap-connector-reference
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d16283627d06fdfd2044f2be0ec73eafe7b8bbca80a0e6fdefd18762c2084408
description: MuleSoft Documentation Site
products:
  - SAP S/4HANA SOAP Connector
release: "3.0"
latest: true
---
---
product: SAP S/4HANA SOAP Connector
version: 3.0
is-latest-version: true
---

# SAP S/4HANA SOAP Connector 3.0 Reference

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Anypoint Connector for SAP S/4HANA SOAP provides full support for the SOAP APIs exposed by SAP
S/4HANA ERP and, starting with 2.1.x, provides support also for SAP S/4HANA On-Premise ERP.

The main class of an extension is the entry point from which configurations, connection providers,
operations, and sources are declared.

## Configurations

---

### Config

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Name</p></td><td><p>String</p></td><td><p>Name for this configuration. Connectors reference the configuration with this name.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Connection</p></td><td><div><div><ul><li><p><a href="#Config_BasicAuthentication">Basic Authentication</a></p></li><li><p><a href="#Config_CertificateAuthentication">Certificate Authentication</a></p></li><li><p><a href="#Config_Oauth2ClientCredentialsAuthentication">Oauth2 Client Credentials Authentication</a></p></li></ul></div></div></td><td><p>Connection types to provide to this configuration.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Encoding</p></td><td><div><div><p>String</p></div></div></td><td><p>Default character encoding to use in all the messages. If not specified, the default charset in the mule configuration will be used.</p></td><td></td><td></td></tr><tr><td><p>Connection timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Connection timeout for the request.</p></td><td><p>30</p></td><td></td></tr><tr><td><p>Connection Timeout Time Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit to use in the timeout configurations.</p></td><td><p><code>SECONDS</code></p></td><td></td></tr><tr><td><p>Name</p></td><td><div><div><p>String</p></div></div></td><td><p>Identifier of this element used to reference it in other components.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Expiration Policy</p></td><td><div><div><p><a href="#ExpirationPolicy">Expiration Policy</a></p></div></div></td><td><p>Configures the minimum amount of time that a dynamic configuration instance can remain idle before Mule considers it eligible for expiration. This does not mean that the instance expires at the exact moment that it becomes eligible. Mule purges the instances as appropriate.</p></td><td></td><td></td></tr><tr><td><p>Version</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>WSA200508</p></li><li><p>WSA200408</p></li></ul></div></div></td><td><p>WS-Addressing version. Defaults to WSA200508.</p></td><td><p>WSA200508</p></td><td></td></tr><tr><td><p>From</p></td><td><div><div><p>String</p></div></div></td><td><p>Reference of the endpoint where the message originated from.</p></td><td></td><td></td></tr></tbody></table>

#### Connection Types

##### Basic Authentication

Basic authentication is the simplest way of enforcing access controls because it does not require
cookies, session identifiers, or login pages. Instead, it uses standard fields in the HTTP header,
removing the need for handshakes. This mechanism provides no confidentiality protection for the
transmitted credentials. They are merely encoded with Base64 in transit, but not encrypted or hashed
in any way.

###### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Service base URL</p></td><td><div><div><p>String</p></div></div></td><td><p>Base URL of the service on SAP S/4HANA to be accessed from the connector.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Username</p></td><td><div><div><p>String</p></div></div></td><td><p>Account username with which to log in to SAP S/4HANA.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Password</p></td><td><div><div><p>String</p></div></div></td><td><p>Account password with which to log in to SAP S/4HANA.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Discovery Service Enabled</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Enables automatic service discovery.</p></td><td><p>true</p></td><td></td></tr><tr><td><p>Discovery Service Path</p></td><td><div><div><p>String</p></div></div></td><td><p>URL to use for automatic services discovery.</p></td><td><p><code>/sap/bc/srt/wsil_ext</code></p></td><td></td></tr><tr><td><p>Service directory</p></td><td><div><div><p>String</p></div></div></td><td><p>Common HTTP directory for all SAP services.</p></td><td></td><td></td></tr><tr><td><p>Unlisted services</p></td><td><div><div><p>Array of String</p></div></div></td><td><p>List of services to add to the list of discovered services.</p></td><td></td><td></td></tr><tr><td><p>Service discovery resolution timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Connection timeout for service discovery.</p></td><td><p><code>30</code></p></td><td></td></tr><tr><td><p>Service Discovery Timeout Time Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit to use in the timeout configuration.</p></td><td><p><code>SECONDS</code></p></td><td></td></tr><tr><td><p>Metadata resolution timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Timeout for retrieving the WSDL and schema documents used for metadata resolution.</p></td><td><p><code>5</code></p></td><td></td></tr><tr><td><p>Metadata Resolution Timeout Time Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the metadata resolution timeout.</p></td><td><p><code>MINUTES</code></p></td><td></td></tr><tr><td><p>Default HTTP headers</p></td><td><div><div><p>Object</p></div></div></td><td><p>Default HTTP headers to include in the message.</p></td><td></td><td></td></tr><tr><td><p>Default query parameters</p></td><td><div><div><p>Object</p></div></div></td><td><p>Default query parameters to include in the request.</p></td><td></td><td></td></tr><tr><td><p>Proxy configuration</p></td><td><div><div><ul><li><p><a href="#Default">Default</a></p></li><li><p><a href="#Ntlm">NTLM</a></p></li></ul></div></div></td><td><p>Configuration for executing requests through a proxy.</p></td><td></td><td></td></tr><tr><td><p>TLS configuration</p></td><td><div><div><p><a href="#Tls">TLS</a></p></div></div></td><td><p>Defines a configuration for TLS, which can be used from both the client and server sides to secure communication for the Mule app. When using the HTTPS protocol, the HTTP communication is secured using TLS or SSL. If HTTPS is configured as the protocol then the user needs to configure at least the keystore in the <code>tls:context</code> child element of the <code>listener-config</code>.</p></td><td><p>HTTP</p></td><td></td></tr><tr><td><p>Reconnection</p></td><td><div><div><p><a href="#Reconnection">Reconnection</a></p></div></div></td><td><p>When the application is deployed, a connectivity test is performed on all connectors. If set to <code>true</code>, deployment fails if the test doesn’t pass after exhausting the associated reconnection strategy.</p></td><td></td><td></td></tr></tbody></table>

##### Certificate Authentication

An X.509 certificate is a digital certificate based on the widely accepted International
Telecommunications Union (ITU) X.509 standard, which defines the format of public key infrastructure
(PKI) certificates. They are used to manage identity and security in internet communications and
computer networking. X.509 authentication requires a discovery service configuration, a valid
certificate, and a secure connection (HTTPS).

###### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Service base URL</p></td><td><div><div><p>String</p></div></div></td><td><p>Base URL of the service on SAP S/4HANA to be accessed from the connector.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Discovery Service Enabled</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Enables automatic service discovery.</p></td><td><p>true</p></td><td></td></tr><tr><td><p>Discovery Service Path</p></td><td><div><div><p>String</p></div></div></td><td><p>URL to use for automatic services discovery.</p></td><td><p><code>/sap/bc/srt/wsil_ext</code></p></td><td></td></tr><tr><td><p>Service directory</p></td><td><div><div><p>String</p></div></div></td><td><p>Common HTTP directory for all SAP services.</p></td><td></td><td></td></tr><tr><td><p>Unlisted services</p></td><td><div><div><p>Array of String</p></div></div></td><td><p>List of services to add to the list of discovered services.</p></td><td></td><td></td></tr><tr><td><p>Service discovery resolution timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Connection timeout for service discovery.</p></td><td><p><code>30</code></p></td><td></td></tr><tr><td><p>Service Discovery Timeout Time Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit to use in the timeout configuration.</p></td><td><p><code>SECONDS</code></p></td><td></td></tr><tr><td><p>Metadata resolution timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Timeout for retrieving the WSDL and schema documents used for metadata resolution.</p></td><td><p><code>5</code></p></td><td></td></tr><tr><td><p>Metadata Resolution Timeout Time Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the metadata resolution timeout.</p></td><td><p><code>MINUTES</code></p></td><td></td></tr><tr><td><p>Default HTTP headers</p></td><td><div><div><p>Object</p></div></div></td><td><p>Default HTTP headers to include in the message.</p></td><td></td><td></td></tr><tr><td><p>Default query parameters</p></td><td><div><div><p>Object</p></div></div></td><td><p>Default query parameters to include in the request.</p></td><td></td><td></td></tr><tr><td><p>Proxy configuration</p></td><td><div><div><ul><li><p><a href="#Default">Default</a></p></li><li><p><a href="#Ntlm">NTLM</a></p></li></ul></div></div></td><td><p>Configuration for executing requests through a proxy.</p></td><td></td><td></td></tr><tr><td><p>TLS configuration</p></td><td><div><div><p><a href="#Tls">TLS</a></p></div></div></td><td><p>Defines a configuration for TLS, which can be used from both the client and server sides to secure communication for the Mule app. When using the HTTPS protocol, the HTTP communication is secured using TLS or SSL. If HTTPS is configured as the protocol then the user needs to configure at least the keystore in the <code>tls:context</code> child element of the <code>listener-config</code>.</p></td><td><p>HTTP</p></td><td></td></tr><tr><td><p>Reconnection</p></td><td><div><div><p><a href="#Reconnection">Reconnection</a></p></div></div></td><td><p>When the application is deployed, a connectivity test is performed on all connectors. If set to <code>true</code>, deployment fails if the test doesn’t pass after exhausting the associated reconnection strategy.</p></td><td></td><td></td></tr></tbody></table>

##### Oauth2 Client Credentials Authentication

Use OAuth 2.0 to delegate user authentication to the service hosting the user account. For more
information, refer to
[Configuring OAuth 2.0 for Connectors](https://docs.mulesoft.com/connectors/introduction/intro-config-oauth2),
[Configuring OAuth 2.0 for Connectors on CloudHub](https://docs.mulesoft.com/connectors/introduction/intro-config-oauth2-cloudhub),
or [OAuth Support in the SDK](https://docs.mulesoft.com/mule-sdk/latest/oauth).

OAuth 2.0 authentication provides a secure way of authenticating against the resource using the
provided client ID and client secret. Authentication is ensured using an access token generated by
the resource. The generated token has a limited lifespan and is automatically refreshed by
initiating a refresh dance, after the token expires.

###### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Service base URL</p></td><td><div><div><p>String</p></div></div></td><td><p>Base URL of the SAP S/4HANA SOAP service to access from the connector.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Discovery Service Enabled</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Enables automatic service discovery.</p></td><td><p>true</p></td><td></td></tr><tr><td><p>Discovery Service Path</p></td><td><div><div><p>String</p></div></div></td><td><p>URL to use for automatic services discovery.</p></td><td><p><code>/sap/bc/srt/wsil_ext</code></p></td><td></td></tr><tr><td><p>Service directory</p></td><td><div><div><p>String</p></div></div></td><td><p>Common HTTP directory for all SAP services.</p></td><td></td><td></td></tr><tr><td><p>Unlisted services</p></td><td><div><div><p>Array of String</p></div></div></td><td><div><div><p>List of services that will be added to the list of discovered services, for example: <code>/sap/bc/srt/wsdl_ext/flv_10002S111AD1/srvc_url/sap/bc/srt/scs_ext/sap/creditmanagementaccountbyidqu1</code><br>If the <code>Service directory</code> parameter is not specified, then the HTTP directory needs to be prepended before every service name in this list, in the following format: <code>{directory}/{service-name}</code>.</p></div></div></td><td></td><td></td></tr><tr><td><p>Service discovery resolution timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Connection timeout for service discovery.</p></td><td><p>30</p></td><td></td></tr><tr><td><p>Service Discovery Timeout Time Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit to use in the timeout configuration.</p></td><td><p>SECONDS</p></td><td></td></tr><tr><td><p>Metadata resolution timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Timeout for retrieving the WSDL and schema documents used for metadata resolution.</p></td><td><p><code>5</code></p></td><td></td></tr><tr><td><p>Metadata Resolution Timeout Time Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the metadata resolution timeout.</p></td><td><p><code>MINUTES</code></p></td><td></td></tr><tr><td><p>Default HTTP headers</p></td><td><div><div><p>Object</p></div></div></td><td><p>Default HTTP headers the message should include.</p></td><td></td><td></td></tr><tr><td><p>Default query parameters</p></td><td><div><div><p>Object</p></div></div></td><td><p>Default query parameters the request should include.</p></td><td></td><td></td></tr><tr><td><p>Proxy configuration</p></td><td><div><div><ul><li><p><a href="#Default">Default</a></p></li><li><p><a href="#Ntlm">NTLM</a></p></li></ul></div></div></td><td><p>Configuration for executing requests through a proxy.</p></td><td></td><td></td></tr><tr><td><p>TLS configuration</p></td><td><div><div><p><a href="#Tls">TLS</a></p></div></div></td><td><p>Defines a configuration for TLS, which can be used from both the client and server sides to secure communication for the Mule app. When using the HTTPS protocol, the HTTP communication is secured using TLS or SSL. If HTTPS is configured as the protocol then the user needs to configure at least the keystore in the <code>tls:context</code> child element of the <code>listener-config</code>.</p></td><td><p>HTTP</p></td><td></td></tr><tr><td><p>Reconnection</p></td><td><div><div><p><a href="#Reconnection">Reconnection</a></p></div></div></td><td><p>When the application is deployed, a connectivity test is performed on all connectors. If set to <code>true</code>, deployment fails if the test doesn’t pass after exhausting the associated reconnection strategy.</p></td><td></td><td></td></tr><tr><td><p>Client Id</p></td><td><div><div><p>String</p></div></div></td><td><p>OAuth client ID as registered with the service provider.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Client Secret</p></td><td><div><div><p>String</p></div></div></td><td><p>OAuth client secret as registered with the service provider.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Token Url</p></td><td><div><div><p>String</p></div></div></td><td><p>Service provider’s token endpoint URL.</p></td><td><p><code>https://{host-name}/{oauth-service}/{generate-token-resource}</code></p></td><td></td></tr><tr><td><p>Scopes</p></td><td><div><div><p>String</p></div></div></td><td><p>OAuth scopes requested during the dance. If not provided, it defaults to those in the annotation.</p></td><td></td><td></td></tr><tr><td><p>Object Store</p></td><td><div><div><p>String</p></div></div></td><td><p>Reference to the object store used to store each resource owner ID’s data. If not specified, the default object store is automatically provisioned by Mule.</p></td><td></td><td></td></tr></tbody></table>

#### Associated Operations

- [Invoke](#Invoke)

- [Unauthorize](#Unauthorize)

---

### Listener Config

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Name</p></td><td><p>String</p></td><td><p>Name for this configuration. Connectors reference the configuration with this name.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Encoding</p></td><td><div><div><p>String</p></div></div></td><td><p>Default character encoding to use in all the messages. If not specified, the default charset in the Mule configuration is used.</p></td><td></td><td></td></tr><tr><td><p>HTTP Listener</p></td><td><div><div><p>String</p></div></div></td><td><p>Reference to the global HTTP Listener that will be used to receive SOAP S/4HANA messages.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>WSDL Paths</p></td><td><div><div><p>Array of <a href="#WsdlPath">WSDL Path</a></p></div></div></td><td><p>Specify the locations of the WSDL definitions.</p></td><td></td><td></td></tr><tr><td><p>Name</p></td><td><div><div><p>String</p></div></div></td><td><p>Identifier of this element; used by other components to reference it.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Security</p></td><td><div><div><p><a href="#ListenerSecurityConfig">Listener Security Config</a></p></div></div></td><td><p>Message-level security configuration.</p></td><td></td><td></td></tr><tr><td><p>Expiration Policy</p></td><td><div><div><p><a href="#ExpirationPolicy">Expiration Policy</a></p></div></div></td><td><p>Configures the minimum amount of time that a dynamic configuration instance can remain idle before Mule considers it eligible for expiration. This does not mean that the instance expires at the exact moment that it becomes eligible. Mule purges the instances as appropriate.</p></td><td></td><td></td></tr></tbody></table>

#### Associated Sources

- [Outbound Message Listener](#OutboundMessageListener)

## Supported Operations

- [Invoke](#Invoke)

- [Unauthorize](#Unauthorize)

## Invoke

`<s4hana-soap:invoke>`

Consumes an operation from an S/4HANA SOAP Web Service.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Web Service Addressing</p></td><td><div><div><p><a href="#AddressingSettings">Addressing Settings</a></p></div></div></td><td><p>Configuration of the WS-Addressing specific SOAP headers.</p></td><td></td><td></td></tr><tr><td><p>Custom Soap Headers</p></td><td><div><div><p>Object</p></div></div></td><td><p>Additional soap headers to be wrapped in the soap envelope.</p></td><td></td><td></td></tr><tr><td><p>Encoding</p></td><td><div><div><p>String</p></div></div></td><td><p>Character encoding for the messages in this operation. If this value isn’t specified, the connector uses the encoding from the configuration.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>Name of the configuration to use to execute this component.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Service name</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the service.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Operation name</p></td><td><div><div><p>String</p></div></div></td><td><p>Operation name of the service.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Message</p></td><td><div><div><p>Binary</p></div></div></td><td><p>Content of the message.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Connection timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Connection timeout for the request.</p></td><td></td><td></td></tr><tr><td><p>Connection Timeout Time Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit to use in the timeout configurations</p></td><td></td><td></td></tr><tr><td><p>Custom HTTP headers</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom headers that the request will include. The headers specified here will be merged with the default headers specified in the configuration.</p></td><td></td><td></td></tr><tr><td><p>Custom query parameters</p></td><td><div><div><p>Object</p></div></div></td><td><p>Custom query parameters that the request will include. The query parameters specified here will be merged with the default query parameters specified in the config.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable in which to store the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Expression to evaluate against the operation’s output and store the expression outcome in the target variable.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>Retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr><tr><td><p>Error Mappings</p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><p>Set of error mappings.</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type a</p></td><td><p><a href="#SoapOutputEnvelope">SOAP Output Envelope</a></p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#SoapAttributes">SOAP Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Config](#s4hana-soap)

### Throws

- S4HANA-SOAP:BAD\_REQUEST

- S4HANA-SOAP:CONNECTIVITY

- S4HANA-SOAP:NOT\_FOUND

- S4HANA-SOAP:PROCESSING\_ERROR

- S4HANA-SOAP:UNAUTHORIZED

## Unauthorize

`<s4hana-soap:unauthorize>`

Deletes all of the access token information of a given resource owner ID so that it’s impossible to
execute any operation for that user without repeating the authorization dance.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>Name of the configuration to use to execute this component.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Error Mappings</p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><p>Set of error mappings.</p></td><td></td><td></td></tr></tbody></table>

### For Configurations

- [Config](#s4hana-soap)

## Sources

## Outbound Message Listener

`<s4hana-soap:outbound-message-listener>`

Creates an input source that listens for incoming SAP S/4HANA SOAP outbound messages.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Path</p></td><td><div><div><p>String</p></div></div></td><td><p>Path where server listens for the outbound messages.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Allowed Methods</p></td><td><div><div><p>String</p></div></div></td><td><p>Comma-separated list of methods. Leave empty to allow all.</p></td><td><p>GET, POST</p></td><td></td></tr><tr><td><p>Message Type</p></td><td><div><div><p>String</p></div></div></td><td><p>Message type the source listens for.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Allowed S4Hana systems</p></td><td><div><div><p>Array of <a href="#AllowedOutboundSystemParameter">Allowed Outbound System Parameter</a></p></div></div></td><td><p>Parameter for securing the Outbound Message Listener to receive outbound messages only from allowed S/4HANA systems.</p></td><td></td><td></td></tr><tr><td><p>Encoding</p></td><td><div><div><p>String</p></div></div></td><td><p>Character encoding for messages received by this source. If this value isn’t specified, the connector uses the encoding from the configuration.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>Name of the configuration to use to execute this component.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Primary Node Only</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether this source should be executed only on the primary node when running in a cluster.</p></td><td></td><td></td></tr><tr><td><p>On Capacity Overload</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>WAIT</p></li><li><p>FAIL</p></li><li><p>DROP</p></li></ul></div></div></td><td><p>Strategy that the Mule applies when the flow receives more messages to process than it has the capacity for</p></td><td><p>WAIT</p></td><td></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p><a href="#non-repeatable-stream">Non-repeatable Stream</a></p></li></ul></div></div></td><td><p>Configure how Mule processes streams with streaming strategies. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Redelivery Policy</p></td><td><div><div><p><a href="#RedeliveryPolicy">Redelivery Policy</a></p></div></div></td><td><p>Defines a policy for processing the redelivery of the same message.</p></td><td></td><td></td></tr><tr><td><p>Body</p></td><td><div><div><p>Binary</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Headers</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Status Code</p></td><td><div><div><p>Number</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Reason Phrase</p></td><td><div><div><p>String</p></div></div></td><td></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p><strong>Type</strong></p></td><td><div><div><p>Any</p></div></div></td></tr><tr><td><p><strong>Attributes Type</strong></p></td><td><div><div><p><a href="#OutboundMessageAttributes">Outbound Message Attributes</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Listener Config](#ListenerConfig)

### Throws

- `S4HANA-SOAP:SOURCE_SUBSCRIPTION_CONFLICT`

The connector raises this error when two sources on the same path use different character encodings.
The error message is `Two sources using different encodings in the same path are not supported.`

## Types

### Default

Proxy type selected with the `default` child of `proxy-config`. In XML:

```xml
<s4hana-soap:proxy-config>
    <s4hana-soap:default host="127.0.0.1" port="8080"/>
</s4hana-soap:proxy-config>
```

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Host</p></td><td><div><div><p>String</p></div></div></td><td><p>Host where the proxy requests are sent.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Port</p></td><td><div><div><p>Number</p></div></div></td><td><p>Port where the proxy requests are sent.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Username</p></td><td><div><div><p>String</p></div></div></td><td><p>Username to authenticate against the proxy.</p></td><td></td><td></td></tr><tr><td><p>Password</p></td><td><div><div><p>String</p></div></div></td><td><p>Password to authenticate against the proxy.</p></td><td></td><td></td></tr><tr><td><p>Non Proxy Hosts</p></td><td><div><div><p>Array of String</p></div></div></td><td><p>List of hosts against which the proxy shouldn’t be used.</p></td><td></td><td></td></tr></tbody></table>

### NTLM

Proxy type selected with the `NTLM` child of `proxy-config`. **NTLM Domain** is required.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Ntlm Domain</p></td><td><div><div><p>String</p></div></div></td><td><p>Domain to authenticate against the proxy.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Host</p></td><td><div><div><p>String</p></div></div></td><td><p>Host where the proxy requests are sent.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Port</p></td><td><div><div><p>Number</p></div></div></td><td><p>Port where the proxy requests are sent.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Username</p></td><td><div><div><p>String</p></div></div></td><td><p>Username to authenticate against the proxy.</p></td><td></td><td></td></tr><tr><td><p>Password</p></td><td><div><div><p>String</p></div></div></td><td><p>Password to authenticate against the proxy.</p></td><td></td><td></td></tr><tr><td><p>Non Proxy Hosts</p></td><td><div><div><p>Array of String</p></div></div></td><td><p>List of hosts against which the proxy shouldn’t be used.</p></td><td></td><td></td></tr></tbody></table>

### TLS

Defines a configuration for TLS, which can be used from both the client and server sides to secure
communication for the Mule app. When using the HTTPS protocol, the HTTP communication is secured
using TLS or SSL. If HTTPS is configured as the protocol then the user needs to configure at least
the keystore in the `tls:context` child element of the `listener-config`.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Enabled Protocols</p></td><td><div><div><p>String</p></div></div></td><td><p>Comma-separated list of protocols enabled for this context.</p></td><td></td><td></td></tr><tr><td><p>Enabled Cipher Suites</p></td><td><div><div><p>String</p></div></div></td><td><p>Comma-separated list of cipher suites enabled for this context.</p></td><td></td><td></td></tr><tr><td><p>Truststore</p></td><td><div><div><p><a href="#TrustStore">Truststore</a></p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Keystore</p></td><td><div><div><p><a href="#KeyStore">Keystore</a></p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Revocation Check</p></td><td><div><div><ul><li><p><a href="#StandardRevocationCheck">Standard Revocation Check</a></p></li><li><p><a href="#CustomOcspResponder">Custom OCSP Responder</a></p></li><li><p><a href="#CrlFile">CRL File</a></p></li></ul></div></div></td><td></td><td></td><td></td></tr></tbody></table>

### Truststore

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Path</p></td><td><div><div><p>String</p></div></div></td><td><p>Location of the truststore, which will be resolved relative to the current classpath and file system, if possible.</p></td><td></td><td></td></tr><tr><td><p>Password</p></td><td><div><div><p>String</p></div></div></td><td><p>Password used to protect the truststore.</p></td><td></td><td></td></tr><tr><td><p>Type</p></td><td><div><div><p>String</p></div></div></td><td><p>Type of store used.</p></td><td></td><td></td></tr><tr><td><p>Algorithm</p></td><td><div><div><p>String</p></div></div></td><td><p>Algorithm used by the truststore.</p></td><td></td><td></td></tr><tr><td><p>Insecure</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>If <code>true</code>, no certificate validations will be performed, rendering connections vulnerable to attacks. Use at your own risk.</p></td><td></td><td></td></tr></tbody></table>

### Keystore

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Path</p></td><td><div><div><p>String</p></div></div></td><td><p>Location of the keystore, which will be resolved relative to the current classpath and file system, if possible.</p></td><td></td><td></td></tr><tr><td><p>Type</p></td><td><div><div><p>String</p></div></div></td><td><p>Type of store used.</p></td><td></td><td></td></tr><tr><td><p>Alias</p></td><td><div><div><p>String</p></div></div></td><td><p>When the keystore contains many private keys, this attribute indicates the alias of the key that should be used. If not defined, the first key in the file will be used by default.</p></td><td></td><td></td></tr><tr><td><p>Key Password</p></td><td><div><div><p>String</p></div></div></td><td><p>Password used to protect the private key.</p></td><td></td><td></td></tr><tr><td><p>Password</p></td><td><div><div><p>String</p></div></div></td><td><p>Password used to protect the keystore.</p></td><td></td><td></td></tr><tr><td><p>Algorithm</p></td><td><div><div><p>String</p></div></div></td><td><p>Algorithm used by the keystore.</p></td><td></td><td></td></tr></tbody></table>

### Standard Revocation Check

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Only End Entities</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Only verify the last element of the certificate chain.</p></td><td></td><td></td></tr><tr><td><p>Prefer Crls</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Try CRL instead of OCSP first.</p></td><td></td><td></td></tr><tr><td><p>No Fallback</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Do not use the secondary checking method (the one not selected before).</p></td><td></td><td></td></tr><tr><td><p>Soft Fail</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Avoid verification failure when the revocation server can not be reached or is busy.</p></td><td></td><td></td></tr></tbody></table>

### Custom OCSP Responder

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Url</p></td><td><div><div><p>String</p></div></div></td><td><p>URL of the OCSP responder.</p></td><td></td><td></td></tr><tr><td><p>Cert Alias</p></td><td><div><div><p>String</p></div></div></td><td><p>Alias of the signing certificate for the OCSP response (must be in the truststore) if present.</p></td><td></td><td></td></tr></tbody></table>

### CRL File

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Path</p></td><td><div><div><p>String</p></div></div></td><td><p>Path to the CRL file.</p></td><td></td><td></td></tr></tbody></table>

### Error Mapping

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Source</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>ANY</p></li><li><p>REDELIVERY_EXHAUSTED</p></li><li><p>TRANSFORMATION</p></li><li><p>EXPRESSION</p></li><li><p>SECURITY</p></li><li><p>CLIENT_SECURITY</p></li><li><p>SERVER_SECURITY</p></li><li><p>ROUTING</p></li><li><p>CONNECTIVITY</p></li><li><p>RETRY_EXHAUSTED</p></li><li><p>TIMEOUT</p></li></ul></div></div></td><td><p>Source error to map.</p></td><td></td><td></td></tr><tr><td><p>Target</p></td><td><div><div><p>String</p></div></div></td><td><p>Target error type.</p></td><td></td><td><p>x</p></td></tr></tbody></table>

### Reconnection

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Fails Deployment</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>When the application is deployed, a connectivity test is performed on all connectors. If set to <code>true</code>, deployment fails if the test doesn’t pass after exhausting the associated reconnection strategy.</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>Reconnection strategy to use.</p></td><td></td><td></td></tr></tbody></table>

### Reconnect

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Frequency</p></td><td><div><div><p>Number</p></div></div></td><td><p>How often in milliseconds to reconnect.</p></td><td></td><td></td></tr><tr><td><p>Blocking</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>If <code>false</code>, the reconnection strategy will run in a separate, non-blocking thread.</p></td><td></td><td></td></tr><tr><td><p>Count</p></td><td><div><div><p>Number</p></div></div></td><td><p>How many reconnection attempts to make.</p></td><td></td><td></td></tr></tbody></table>

### Reconnect Forever

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Frequency</p></td><td><div><div><p>Number</p></div></div></td><td><p>How often in milliseconds to reconnect.</p></td><td></td><td></td></tr><tr><td><p>Blocking</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>If <code>false</code>, the reconnection strategy will run in a separate, non-blocking thread.</p></td><td></td><td></td></tr></tbody></table>

### Expiration Policy

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Max Idle Time</p></td><td><div><div><p>Number</p></div></div></td><td><p>Scalar time value for the maximum amount of time a dynamic configuration instance can be idle before it’s considered eligible for expiration.</p></td><td></td><td></td></tr><tr><td><p>Time Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit that qualifies the maxIdleTime attribute.</p></td><td></td><td></td></tr></tbody></table>

### Listener Security Config

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Service Credentials</p></td><td><div><div><p><a href="#UsernamePasswordSecurityStrategyConfig">Username Password Security Strategy Config</a></p></div></div></td><td><p>Listener client credentials configuration.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Signature Verification Strategy</p></td><td><div><div><p>One of:</p></div><div><ul><li><p><a href="#TrustStoreStrategy">Trust Store Strategy</a></p></li><li><p><a href="#DefaultStrategy">Default Strategy</a></p></li></ul></div></div></td><td><p>Strategy used to verify signed SOAP messages.</p></td><td></td><td></td></tr></tbody></table>

### Username Password Security Strategy Config

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Clients</p></td><td><div><div><p>Array of <a href="#UsernamePasswordEntry">Username Password Entry</a></p></div></div></td><td><p>List of authorized usernames and passwords.</p></td><td></td><td></td></tr></tbody></table>

### Username Password Entry

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Username</p></td><td><div><div><p>String</p></div></div></td><td><p>Client’s username.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Password</p></td><td><div><div><p>String</p></div></div></td><td><p>Client’s password.</p></td><td></td><td><p>x</p></td></tr></tbody></table>

### Default Strategy

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>CACerts Password</p></td><td><div><div><p>String</p></div></div></td><td><p>Password for the default Java cacerts truststore. This store is located in <code>&lt;JAVA_HOME&gt;/lib/security/cacerts</code>.</p></td><td><p><code>changeit</code></p></td><td></td></tr></tbody></table>

### Trust Store Strategy

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Trust store path</p></td><td><div><div><p>String</p></div></div></td><td><p>Path to your truststore. This is either an absolute path or a path relative to your <code>resources</code> folder.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Trust store password</p></td><td><div><div><p>String</p></div></div></td><td><p>Password for the truststore.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Trust store type</p></td><td><div><div><p>One of:</p></div><div><ul><li><p>JCEKS</p></li><li><p>JKS</p></li><li><p>PKCS12</p></li></ul></div></div></td><td><p>Type of truststore.</p></td><td><p><code>PKCS12</code></p></td><td></td></tr></tbody></table>

### SOAP Output Envelope

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Attachments</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Body</p></td><td><div><div><p>Binary</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Headers</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr></tbody></table>

### SOAP Attributes

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Transport Additional Data</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Transport Headers</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr></tbody></table>

### Addressing Settings

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Wsa To</p></td><td><div><div><p>String</p></div></div></td><td><p>Address of the intended receiver of this message.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Wsa Version</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>WSA200508</p></li><li><p>WSA200408</p></li></ul></div></div></td><td><p>WS-Addressing version. If not specified, the connector uses the value from the configuration.</p></td><td></td><td></td></tr><tr><td><p>Wsa From</p></td><td><div><div><p>String</p></div></div></td><td><p>Reference of the endpoint from which the message originated. If not specified, the connector uses the value from the configuration.</p></td><td></td><td></td></tr><tr><td><p>Wsa Message ID</p></td><td><div><div><p>String</p></div></div></td><td><p>Identifier that uniquely identifies this message in time and space. If not specified, the connector uses time-based UUID.</p></td><td></td><td></td></tr><tr><td><p>Wsa Relates To</p></td><td><div><div><p>String</p></div></div></td><td><p>Message ID to which the message relates.</p></td><td></td><td></td></tr></tbody></table>

### WSDL Path

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Wsdl Path</p></td><td><div><div><p>String</p></div></div></td><td><p>Location of the WSDL definition.</p></td><td></td><td><p>x</p></td></tr></tbody></table>

### Outbound Message Attributes

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Http Request Attributes</p></td><td><div><div><p><a href="#HttpRequestAttributes">Http Request Attributes</a></p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Message Type</p></td><td><div><div><p>String</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Soap Headers</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr></tbody></table>

### Http Request Attributes

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Client Certificate</p></td><td><div><div><p>Any</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Http Headers</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Listener Path</p></td><td><div><div><p>String</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Local Address</p></td><td><div><div><p>String</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Method</p></td><td><div><div><p>String</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Query Params</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Raw Request Uri</p></td><td><div><div><p>String</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Remote Address</p></td><td><div><div><p>String</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Scheme</p></td><td><div><div><p>String</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Uri Params</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Version</p></td><td><div><div><p>String</p></div></div></td><td></td><td></td><td></td></tr></tbody></table>

### Allowed Outbound System Parameter

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Recipient Business System ID</p></td><td><div><div><p>String</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Sender Business System ID</p></td><td><div><div><p>String</p></div></div></td><td></td><td></td><td></td></tr></tbody></table>

### Repeatable In Memory Stream

When streaming in this mode, Mule does not use the disk to buffer the contents. If you exceed the
buffer size, the message fails.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Initial Buffer Size</p></td><td><div><div><p>Number</p></div></div></td><td><p>Amount of memory to allocate to consume the stream and provide random access to it. If the stream contains more data than can fit into the specified buffer size, then the buffer is expanded according to the <code>bufferSizeIncrement</code> attribute, with an upper limit of what is specified for <code>maxInMemorySize</code>.</p></td><td></td><td></td></tr><tr><td><p>Buffer Size Increment</p></td><td><div><div><p>Number</p></div></div></td><td><p>How much the buffer size expands if it exceeds the amount specified for its initial size. Setting a value of zero or lower means that the buffer should not expand, and a <code>STREAM_MAXIMUM_SIZE_EXCEEDED</code> error is thrown when the buffer gets full.</p></td><td></td><td></td></tr><tr><td><p>Max Buffer Size</p></td><td><div><div><p>Number</p></div></div></td><td><p>Maximum amount of memory to use. If the specified maximum is exceeded, a <code>STREAM_MAXIMUM_SIZE_EXCEEDED</code> error is thrown. A value lower than or equal to zero means there is no limit on the buffer size.</p></td><td></td><td></td></tr><tr><td><p>Buffer Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>BYTE</p></li><li><p>KB</p></li><li><p>MB</p></li><li><p>GB</p></li></ul></div></div></td><td><p>The unit in which all these buffer size attributes are expressed</p></td><td></td><td></td></tr></tbody></table>

### Repeatable File Store Stream

File store repeatable streams require buffering. Mule keeps a portion of the stream contents in
memory. If the stream contents are larger than the configured buffer size, Mule backs up the
buffer’s content to disk and then clears the memory.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>In Memory Size</p></td><td><div><div><p>Number</p></div></div></td><td><p>Defines the maximum memory that the stream should use to keep data in memory. If more than that is consumed, then the contents start to buffer on the disk.</p></td><td></td><td></td></tr><tr><td><p>Buffer Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>BYTE</p></li><li><p>KB</p></li><li><p>MB</p></li><li><p>GB</p></li></ul></div></div></td><td><p>Unit in which maxInMemorySize is expressed.</p></td><td></td><td></td></tr></tbody></table>

### Non-repeatable Stream

In some cases, you may want to disable the repeatable stream functionality and use non-repeatable
streams, which can have less performance overhead, memory use, and cost.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Transactional Action</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>ALWAYS_JOIN</p></li><li><p>JOIN_IF_POSSIBLE</p></li><li><p>NOT_SUPPORTED</p></li></ul></div></div></td><td><p>Type of joining action that operations can take regarding transactions.</p></td><td><p><code>JOIN_IF_POSSIBLE</code></p></td><td></td></tr></tbody></table>

### Redelivery Policy

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Max Redelivery Count</p></td><td><div><div><p>Number</p></div></div></td><td><p>Maximum number of times a message can be redelivered and processed unsuccessfully before triggering process-failed-message.</p></td><td></td><td></td></tr><tr><td><p>Message Digest Algorithm</p></td><td><div><div><p>String</p></div></div></td><td><p>Secure hashing algorithm to use. If not set, the default is SHA-256.</p></td><td></td><td></td></tr><tr><td><p>Message Identifier</p></td><td><div><div><p><a href="#RedeliveryPolicyMessageIdentifier">Redelivery Policy Message Identifier</a></p></div></div></td><td><p>Defines which strategy is used to identify the messages.</p></td><td></td><td></td></tr><tr><td><p>Object Store</p></td><td><div><div><p>ObjectStore</p></div></div></td><td><p>Object store where the redelivery counter for each message is going to be stored.</p></td><td></td><td></td></tr></tbody></table>

### Redelivery Policy Message Identifier

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Use Secure Hash</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether to use a secure hash algorithm to identify a redelivered message.</p></td><td></td><td></td></tr><tr><td><p>Id Expression</p></td><td><div><div><p>String</p></div></div></td><td><p>Defines one or more expressions to use to determine when a message has been redelivered. This property may only be set if useSecureHash is false.</p></td><td></td><td></td></tr></tbody></table>

## See Also

- [Introduction to Anypoint Connectors](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)

- [Salesforce Help](https://help.salesforce.com)
