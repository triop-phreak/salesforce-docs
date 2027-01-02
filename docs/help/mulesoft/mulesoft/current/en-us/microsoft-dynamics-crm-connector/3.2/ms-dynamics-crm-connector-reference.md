---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 0e03c561ef719f76b6ac2cd7b1627cb2987d9e513be81bf7ac11ed735212dec8
title: Microsoft Dynamics CRM Connector 3.2 Reference
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/microsoft-dynamics-crm-connector/3.2/ms-dynamics-crm-connector-reference.md
canonical_url: https://docs.mulesoft.com/microsoft-dynamics-crm-connector/3.2/ms-dynamics-crm-connector-reference
source_site: docs.mulesoft.com
content_type: documentation
content_hash: bcdebf5a0e52c6acf65a5535d7365df99638a72cdb2e9dfb68967f0e0e87b15d
description: MuleSoft Documentation Site
products:
  - Microsoft Dynamics CRM Connector
release: "3.2"
latest: false
---
---
product: Microsoft Dynamics CRM Connector
version: 3.2
---

# Microsoft Dynamics CRM Connector 3.2 Reference

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Anypoint Connector for Microsoft Dynamics CRM (Microsoft Dynamics CRM Connector) enables the
integration of data to and from Microsoft Dynamics CRM systems.

> [!NOTE] Microsoft Dynamics CRM Connector 3.2.15 and later supports Java 17, but with some
> environment setup restrictions for the Kerberos connection type. Specifically, the CRM instance
> must be configured to support more secure encryption types (`aes128-cts-hmac-sha1-96` or
> `aes128-cts-hmac-sha256-128`), as Java 17 enforces these by default. Alternatively, you can set
> the `allow_weak_crypto` flag to `true` in the `krb5.conf` file as a workaround.

## Dynamics CRM Configurations

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name for this configuration. Connectors reference the configuration with this name.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Connection</strong></p></td><td><div><div><ul><li><p><a href="#dynamics-crm-config_claims">Claims</a></p></li><li><p><a href="#dynamics-crm-config_kerberos">Kerberos</a></p></li><li><p><a href="#dynamics-crm-config_ntlm">Ntlm</a></p></li><li><p><a href="#dynamics-crm-config_online">Online</a></p></li></ul></div></div></td><td><div><div><p>The connection types to provide to this configuration.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Expiration Policy</strong></p></td><td><div><div><p><a href="#ExpirationPolicy">Expiration Policy</a></p></div></div></td><td><div><div><p>Configures the minimum amount of time that a dynamic configuration instance can remain idle before Mule considers it eligible for expiration. This does not mean that the instance expires at the exact moment that it becomes eligible. Mule purges the instances as appropriate.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

## Connection Types

### Claims

This authentication method includes directory sources that contain additional information (claims)
about users to verify their identity.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Username</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Username to connect to Dynamics CRM.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Password</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Microsoft Windows password to connect to Dynamics NAV.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Organization Service Url</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Base URL where the SOAP services are exposed in the form <code>https://&lt;Server&gt;:&lt;WebServicePort&gt;/&lt;ServerInstance&gt;/WS</code>, for example: <code>https://hostname:7047/DynamicsNAV90/WS</code></p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Disable Cn Check</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Disable SSL certificate validation.</p></div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Read Timeout</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Specifies the amount of time in milliseconds that the consumer waits for a response before it times out. Default value is 0, which means infinite.</p></div></div></td><td><div><div><p>0</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Connection Timeout</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Specifies the amount of time in milliseconds that the consumer attempts to establish a connection before it times out. Default value is 0, which means infinite.</p></div></div></td><td><div><div><p>0</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Enable Logging</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>If this is <code>true</code>, requests and responses display in console log.</p></div></div></td><td><div><div><p><code>false</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Host</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Hostname of the proxy. If this property is not set, then no proxy is used, otherwise a proxy is used, but a proxy host must be specified.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Port</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Port of the proxy. If host is set, then this property must be set and cannot be a negative number.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Username</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Username used to authenticate against the proxy. If this property is not set, then no authentication is going to be uses for the proxy, otherwise this value must be specified.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Password</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Password used to authenticate against the proxy.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection</strong></p></td><td><div><div><p><a href="#Reconnection">Reconnection</a></p></div></div></td><td><div><div><p>When the application is deployed, a connectivity test is performed on all connectors. If set to <code>true</code>, deployment fails if the test doesn’t pass after exhausting the associated reconnection strategy.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Pooling Profile</strong></p></td><td><div><div><p><a href="#PoolingProfile">Pooling Profile</a></p></div></div></td><td><div><div><p>Characteristics of the connection pool.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Kerberos

Clients obtain tickets from the Kerberos Key Distribution Center (KDC) and present the tickets to
the server when the connection is established.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Username</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Username that you want to login with. Domain should not be included.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Password</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Password for the user that you are going to login.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Organization Service Url</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>URL for the SharePoint instance that the connector is going to interact with.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>SPN</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Service Principal Names (SPN) for the SharePoint web service.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Realm</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The case-sensitive default realm (domain name) that the user belongs to.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>KDC</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The Key Distribution Center (KDC), usually the domain controller name, to authenticate the user.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Login Properties File Path</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Path to a customized login properties file. When not specified, default values which usually work for most cases are set up.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Kerberos Properties File Path</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Path to a customized Kerberos properties file.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Disable SSL certificate validation</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>When dealing with HTTPS certificates, if the certificate is not signed by a trusted partner, the server might respond with an exception. To prevent this, you can disable the Common Name (CN) check. <strong>Note:</strong> This is not recommended for production environments.</p></div></div></td><td><div><div><p><code>false</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Host</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Hostname of the proxy. If this property is not set, then no proxy is used, otherwise a proxy is used, but a proxy host must be specified.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Port</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Port of the proxy. If a <strong>Host</strong> value is set, then this property must be set and cannot be a negative number.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Username</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Username used to authenticate against the proxy. If this property is not set, then no authentication is used with the proxy, otherwise this value must be specified.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Password</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Password used to authenticate against the proxy.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Read Timeout</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Specifies the amount of time in milliseconds that the consumer waits for a response before it times out. Default value is 0, which means infinite.</p></div></div></td><td><div><div><p>0</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Connection Timeout</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Specifies the amount of time in milliseconds that the consumer attempts to establish a connection before it times out. Default value is 0, which means infinite.</p></div></div></td><td><div><div><p>0</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Enable Logging</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>If this is <code>true</code>, requests and responses display in the console log.</p></div></div></td><td><div><div><p><code>false</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection</strong></p></td><td><div><div><p><a href="#Reconnection">Reconnection</a></p></div></div></td><td><div><div><p>When the application is deployed, a connectivity test is performed on all connectors. If set to <code>true</code>, deployment fails if the test doesn’t pass after exhausting the associated reconnection strategy.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Pooling Profile</strong></p></td><td><div><div><p><a href="#PoolingProfile">Pooling Profile</a></p></div></div></td><td><div><div><p>Characteristics of the connection pool</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### NTLM

This authentication type is used on networks that include systems running on both Windows and
stand-alone systems and uses an encrypted challenge-response protocol to authenticate the user.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Username</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Username to connect to Dynamics CRM.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Password</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The Windows password to connect to Dynamics NAV.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Organization Service Url</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Base URL where the SOAP services are exposed in the form <code>https://&lt;Server&gt;:&lt;WebServicePort&gt;/&lt;ServerInstance&gt;/WS</code>. Example: <code>https://hostname:7047/DynamicsNAV90/WS</code></p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Disable Cn Check</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Disable SSL certificate validation.</p></div></div></td><td><div><div><p><code>false</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Gateway Router Service Address</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Gateway router service address.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Read Timeout</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Specifies the amount of time in milliseconds that the consumer waits for a response before it times out. Default value is 0, which means infinite.</p></div></div></td><td><div><div><p>0</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Connection Timeout</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Specifies the amount of time in milliseconds that the consumer attempts to establish a connection before it times out. Default value is 0, which means infinite.</p></div></div></td><td><div><div><p>0</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Enable Logging</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>If this is true, requests and responses display in the console log.</p></div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Host</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Hostname of the proxy. If this property is not set, then no proxy is used, otherwise a proxy is used, but a proxy host must be specified.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Port</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Port of the proxy. If a <strong>Host</strong> value is set, then this property must be set and cannot be a negative number.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Username</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Username used to authenticate against the proxy. If this property is not set, then no authentication is going to use against the proxy, otherwise this value must be specified.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Password</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Password used to authenticate against the proxy.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection</strong></p></td><td><div><div><p><a href="#Reconnection">Reconnection</a></p></div></div></td><td><div><div><p>When the application is deployed, a connectivity test is performed on all connectors. If set to <code>true</code>, deployment fails if the test doesn’t pass after exhausting the associated reconnection strategy.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Pooling Profile</strong></p></td><td><div><div><p><a href="#PoolingProfile">Pooling Profile</a></p></div></div></td><td><div><div><p>Characteristics of the connection pool.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Online

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Username</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Username to connect to Dynamics CRM</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Password</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Windows password to connect to Dynamics NAV</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Organization Service Url</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Base URL where the SOAP services are exposed in the form <code>https://&lt;Server&gt;:&lt;WebServicePort&gt;/&lt;ServerInstance&gt;/WS</code>. Example: <code>https://hostname:7047/DynamicsNAV90/WS</code></p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Disable Cn Check</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Disable SSL certificate validation.</p></div></div></td><td><div><div><p><code>false</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Authentication Retries</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>If the authentication process to Microsoft fails the first time, the connector attempts to re-authenticate this many times.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Read Timeout</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Specifies the amount of time in milliseconds that the consumer waits for a response before it times out. Default value is 0, which means infinite.</p></div></div></td><td><div><div><p>0</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Connection Timeout</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Specifies the amount of time in milliseconds that the consumer attempts to establish a connection before it times out. Default value is 0, which means infinite.</p></div></div></td><td><div><div><p>0</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Enable Logging</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>If this is <code>true</code>, requests and responses display in the console log.</p></div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Host</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Hostname of the proxy. If this property is not set, then no proxy is used, otherwise a proxy is used, but a proxy host must be specified.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Port</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Port of the proxy. If a <strong>Host</strong> value is set, this property must be set and cannot be a negative number.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Username</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Username used to authenticate against the proxy. If this property is not set, then no authentication is going to use against the proxy, otherwise this value must be specified.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Password</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Password used to authenticate against the proxy.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Sts Metadata Url</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The security token service’s metadata exchange URL. For Active Directory federation services (ADFS), this is usually <code>https://mycompany-sts.com/adfs/services/trust/mex</code>.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Sts Username Port Qname</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of port that accepts username and password credentials as described in the STS’s metadata exchange URL. This value has to be specified as a QName in the format <code>{http://schemas.microsoft.com/ws/2008/06/identity/securitytokenservice}UserNameWSTrustBinding_IWSTrust13Async</code>.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection</strong></p></td><td><div><div><p><a href="#Reconnection">Reconnection</a></p></div></div></td><td><div><div><p>When the application is deployed, a connectivity test is performed on all connectors. If set to <code>true</code>, deployment fails if the test doesn’t pass after exhausting the associated reconnection strategy.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Pooling Profile</strong></p></td><td><div><div><p><a href="#PoolingProfile">Pooling Profile</a></p></div></div></td><td><div><div><p>Characteristics of the connection pool</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

## Sources

- [Deleted Object](#deleted-object)

- [Modified Object](#modified-object)

- [New Object](#new-object)

> [!NOTE] Microsoft Dynamics CRM Connector sources (listeners) use Object Store to save watermarks.
> You might experience limitations that are specific to the Object Store implementation you are
> using (Object Store for CloudHub deployments or Object Store for on-premises deployments), so
> configure Object Store to suit your needs.  
> For more information, see
> [The Different Types of Object Stores Explained](https://help.salesforce.com/s/articleView?id=001123185&type=1).

### Deleted Object

`<microsoft-dynamics-crm:deleted-object>`

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Since</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Required date format is <code>'yyyy-MM-dd’T’HH:mm:ss’Z'</code></p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Field Type</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Primary Node Only</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Whether this source should only be executed on the primary node when running in a cluster.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Scheduling Strategy</strong></p></td><td><div><div><p>scheduling-strategy</p></div></div></td><td><div><div><p>Configures the scheduler that triggers the polling</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Redelivery Policy</strong></p></td><td><div><div><p><a href="#RedeliveryPolicy">Redelivery Policy</a></p></div></div></td><td><div><div><p>Defines a policy for processing the redelivery of the same message</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Object</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p>Any</p></div></div></td></tr></tbody></table>

### For Configurations

- [Dynamics CRM Configurations](#dynamics-crm-config)

### Modified Object

`<microsoft-dynamics-crm:modified-object>`

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Since</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Required date format is <code>'yyyy-MM-dd’T’HH:mm:ss’Z'</code></p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Field Type</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Primary Node Only</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Whether this source should only be executed on the primary node when running in a cluster.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Scheduling Strategy</strong></p></td><td><div><div><p>scheduling-strategy</p></div></div></td><td><div><div><p>Configures the scheduler that triggers the polling</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Redelivery Policy</strong></p></td><td><div><div><p><a href="#RedeliveryPolicy">Redelivery Policy</a></p></div></div></td><td><div><div><p>Defines a policy for processing the redelivery of the same message</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Object</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p>Any</p></div></div></td></tr></tbody></table>

### For Configurations

- [Dynamics CRM Configurations](#dynamics-crm-config)

### New Object

`<microsoft-dynamics-crm:new-object>`

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Since</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Required date format is <code>'yyyy-MM-dd’T’HH:mm:ss’Z'</code></p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Field Type</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Primary Node Only</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Whether this source should only be executed on the primary node when running in a cluster.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Scheduling Strategy</strong></p></td><td><div><div><p>scheduling-strategy</p></div></div></td><td><div><div><p>Configures the scheduler that triggers the polling.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Redelivery Policy</strong></p></td><td><div><div><p><a href="#RedeliveryPolicy">Redelivery Policy</a></p></div></div></td><td><div><div><p>Defines a policy for processing the redelivery of the same message.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Object</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p>Any</p></div></div></td></tr></tbody></table>

### For Configurations

- [Dynamics CRM Configurations](#dynamics-crm-config)

## Operations

Supported operations:

- [Associate](#associate)

- [Create](#create)

- [Create Multiple](#createMultiple)

- [Delete](#delete)

- [Delete Multiple](#deleteMultiple)

- [Disassociate](#disassociate)

- [Execute](#execute)

- [Execute Multiple](#executeMultiple)

- [Retrieve](#retrieve)

- [Retrieve Multiple By Query](#retrieveMultipleByQuery)

- [Update](#update)

- [Update Multiple](#updateMultiple)

### Associate

`<microsoft-dynamics-crm:associate>`

Create links between records.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Logical Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The logical name of the entity.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The ID of the record to which the related records are associated.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Relationship Entity Role Is Referenced</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><ul><li><p><code>false</code>: When the primary entity record is referencing the record to associate.</p></li><li><p><code>true</code>: When the primary entity record is referenced by the record to associate.</p></li></ul></div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Relationship Schema Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the relationship to create the link.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Related Entities IDs</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div><div><p>A List&lt;String&gt; with the related entity records IDs to associate.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### For Configurations

- [Dynamics CRM Configurations](#dynamics-crm-config)

#### Throws

- MICROSOFT-DYNAMICS-CRM:CONNECTIVITY

- MICROSOFT-DYNAMICS-CRM:INCOMPLETE\_WSDL

- MICROSOFT-DYNAMICS-CRM:INVALID\_CERTIFICATE

- MICROSOFT-DYNAMICS-CRM:INVALID\_CREDENTIALS

- MICROSOFT-DYNAMICS-CRM:INVALID\_CRYPTOGRAPHIC\_ALGORITHM

- MICROSOFT-DYNAMICS-CRM:INVALID\_JDK\_VERSION

- MICROSOFT-DYNAMICS-CRM:INVALID\_SESSION

- MICROSOFT-DYNAMICS-CRM:INVALID\_URL

- MICROSOFT-DYNAMICS-CRM:RETRY\_EXHAUSTED

- MICROSOFT-DYNAMICS-CRM:TRANSACTION

- MICROSOFT-DYNAMICS-CRM:TRANSFORMATION

- MICROSOFT-DYNAMICS-CRM:UNKNOWN

- MICROSOFT-DYNAMICS-CRM:VALIDATION

### Create

`<microsoft-dynamics-crm:create>`

Create a new record.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Logical Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The logical name of the entity.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Attributes</strong></p></td><td><div><div><p>Object</p></div></div></td><td><div><div><p>The attributes of the record as a <code>Map&lt;String, Object&gt;</code>.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Dynamics CRM Configurations](#dynamics-crm-config)

#### Throws

- MICROSOFT-DYNAMICS-CRM:CONNECTIVITY

- MICROSOFT-DYNAMICS-CRM:INCOMPLETE\_WSDL

- MICROSOFT-DYNAMICS-CRM:INVALID\_CERTIFICATE

- MICROSOFT-DYNAMICS-CRM:INVALID\_CREDENTIALS

- MICROSOFT-DYNAMICS-CRM:INVALID\_CRYPTOGRAPHIC\_ALGORITHM

- MICROSOFT-DYNAMICS-CRM:INVALID\_JDK\_VERSION

- MICROSOFT-DYNAMICS-CRM:INVALID\_SESSION

- MICROSOFT-DYNAMICS-CRM:INVALID\_URL

- MICROSOFT-DYNAMICS-CRM:RETRY\_EXHAUSTED

- MICROSOFT-DYNAMICS-CRM:TRANSACTION

- MICROSOFT-DYNAMICS-CRM:TRANSFORMATION

- MICROSOFT-DYNAMICS-CRM:UNKNOWN

- MICROSOFT-DYNAMICS-CRM:VALIDATION

### Create Multiple

`<microsoft-dynamics-crm:create-multiple>`

Create multiple new records.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Logical Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The logical name of the entity.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>List Of Attributes</strong></p></td><td><div><div><p>Array of Object</p></div></div></td><td><div><div><p>The list of attributes of the record as a <code>List&lt;Map&lt;String, Object&gt;&gt;</code>.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Use Single Transaction</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>If supported (CRM 2016 and above), use a single transaction to create all items, if anyone fails then rollback all.</p></div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p><a href="#BulkOperationResult">Bulk Operation Result</a></p></td></tr></tbody></table>

### For Configurations

- [Dynamics CRM Configurations](#dynamics-crm-config)

#### Throws

- MICROSOFT-DYNAMICS-CRM:CONNECTIVITY

- MICROSOFT-DYNAMICS-CRM:INCOMPLETE\_WSDL

- MICROSOFT-DYNAMICS-CRM:INVALID\_CERTIFICATE

- MICROSOFT-DYNAMICS-CRM:INVALID\_CREDENTIALS

- MICROSOFT-DYNAMICS-CRM:INVALID\_CRYPTOGRAPHIC\_ALGORITHM

- MICROSOFT-DYNAMICS-CRM:INVALID\_JDK\_VERSION

- MICROSOFT-DYNAMICS-CRM:INVALID\_SESSION

- MICROSOFT-DYNAMICS-CRM:INVALID\_URL

- MICROSOFT-DYNAMICS-CRM:RETRY\_EXHAUSTED

- MICROSOFT-DYNAMICS-CRM:TRANSACTION

- MICROSOFT-DYNAMICS-CRM:TRANSFORMATION

- MICROSOFT-DYNAMICS-CRM:UNKNOWN

- MICROSOFT-DYNAMICS-CRM:VALIDATION

### Delete

`<microsoft-dynamics-crm:delete>`

Delete a record.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Logical Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The logical name of the entity.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The ID of the record to delete.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### For Configurations

- [Dynamics CRM Configurations](#dynamics-crm-config)

#### Throws

- MICROSOFT-DYNAMICS-CRM:CONNECTIVITY

- MICROSOFT-DYNAMICS-CRM:INCOMPLETE\_WSDL

- MICROSOFT-DYNAMICS-CRM:INVALID\_CERTIFICATE

- MICROSOFT-DYNAMICS-CRM:INVALID\_CREDENTIALS

- MICROSOFT-DYNAMICS-CRM:INVALID\_CRYPTOGRAPHIC\_ALGORITHM

- MICROSOFT-DYNAMICS-CRM:INVALID\_JDK\_VERSION

- MICROSOFT-DYNAMICS-CRM:INVALID\_SESSION

- MICROSOFT-DYNAMICS-CRM:INVALID\_URL

- MICROSOFT-DYNAMICS-CRM:RETRY\_EXHAUSTED

- MICROSOFT-DYNAMICS-CRM:TRANSACTION

- MICROSOFT-DYNAMICS-CRM:TRANSFORMATION

- MICROSOFT-DYNAMICS-CRM:UNKNOWN

- MICROSOFT-DYNAMICS-CRM:VALIDATION

### Delete Multiple

`<microsoft-dynamics-crm:delete-multiple>`

Delete multiple records.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Logical Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The logical name of the entity.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>IDs</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div><div><p>The IDs of the records to delete.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Use Single Transaction</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>If supported (CRM 2016 and above) use a single transaction to delete all items, if anyone fails then rollback all.</p></div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p><a href="#BulkOperationResult">Bulk Operation Result</a></p></td></tr></tbody></table>

### For Configurations

- [Dynamics CRM Configurations](#dynamics-crm-config)

#### Throws

- MICROSOFT-DYNAMICS-CRM:CONNECTIVITY

- MICROSOFT-DYNAMICS-CRM:INCOMPLETE\_WSDL

- MICROSOFT-DYNAMICS-CRM:INVALID\_CERTIFICATE

- MICROSOFT-DYNAMICS-CRM:INVALID\_CREDENTIALS

- MICROSOFT-DYNAMICS-CRM:INVALID\_CRYPTOGRAPHIC\_ALGORITHM

- MICROSOFT-DYNAMICS-CRM:INVALID\_JDK\_VERSION

- MICROSOFT-DYNAMICS-CRM:INVALID\_SESSION

- MICROSOFT-DYNAMICS-CRM:INVALID\_URL

- MICROSOFT-DYNAMICS-CRM:RETRY\_EXHAUSTED

- MICROSOFT-DYNAMICS-CRM:TRANSACTION

- MICROSOFT-DYNAMICS-CRM:TRANSFORMATION

- MICROSOFT-DYNAMICS-CRM:UNKNOWN

- MICROSOFT-DYNAMICS-CRM:VALIDATION

### Disassociate

`<microsoft-dynamics-crm:disassociate>`

Delete a link between records.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Logical Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The logical name of entity.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The ID of the record from which the related records are disassociated.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Relationship Entity Role Is Referenced</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>false: when the primary entity record is Referencing the record to associate; true: when the primary entity record is Referenced by the record to associate.</p></div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Relationship Schema Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the relationship to delete the link.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Related Entities IDs</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div><div><p>A List&lt;String&gt; with the related entity records IDs to disassociate.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### For Configurations

- [Dynamics CRM Configurations](#dynamics-crm-config)

#### Throws

- MICROSOFT-DYNAMICS-CRM:CONNECTIVITY

- MICROSOFT-DYNAMICS-CRM:INCOMPLETE\_WSDL

- MICROSOFT-DYNAMICS-CRM:INVALID\_CERTIFICATE

- MICROSOFT-DYNAMICS-CRM:INVALID\_CREDENTIALS

- MICROSOFT-DYNAMICS-CRM:INVALID\_CRYPTOGRAPHIC\_ALGORITHM

- MICROSOFT-DYNAMICS-CRM:INVALID\_JDK\_VERSION

- MICROSOFT-DYNAMICS-CRM:INVALID\_SESSION

- MICROSOFT-DYNAMICS-CRM:INVALID\_URL

- MICROSOFT-DYNAMICS-CRM:RETRY\_EXHAUSTED

- MICROSOFT-DYNAMICS-CRM:TRANSACTION

- MICROSOFT-DYNAMICS-CRM:TRANSFORMATION

- MICROSOFT-DYNAMICS-CRM:UNKNOWN

- MICROSOFT-DYNAMICS-CRM:VALIDATION

### Execute

`<microsoft-dynamics-crm:execute>`

Executes a message in the form of a request, and returns a response.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Request Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The logical name of request make.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Request Parameters</strong></p></td><td><div><div><p>Any</p></div></div></td><td><div><div><p>[DEPRECATED] This parameter will be removed from the configuration in the near future. Set the <code>#[payload]</code> correctly before calling the connector.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Request Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The ID of the request to make.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr></tbody></table>

### For Configurations

- [Dynamics CRM Configurations](#dynamics-crm-config)

#### Throws

- MICROSOFT-DYNAMICS-CRM:CONNECTIVITY

- MICROSOFT-DYNAMICS-CRM:INCOMPLETE\_WSDL

- MICROSOFT-DYNAMICS-CRM:INVALID\_CERTIFICATE

- MICROSOFT-DYNAMICS-CRM:INVALID\_CREDENTIALS

- MICROSOFT-DYNAMICS-CRM:INVALID\_CRYPTOGRAPHIC\_ALGORITHM

- MICROSOFT-DYNAMICS-CRM:INVALID\_JDK\_VERSION

- MICROSOFT-DYNAMICS-CRM:INVALID\_SESSION

- MICROSOFT-DYNAMICS-CRM:INVALID\_URL

- MICROSOFT-DYNAMICS-CRM:RETRY\_EXHAUSTED

- MICROSOFT-DYNAMICS-CRM:TRANSACTION

- MICROSOFT-DYNAMICS-CRM:TRANSFORMATION

- MICROSOFT-DYNAMICS-CRM:UNKNOWN

- MICROSOFT-DYNAMICS-CRM:VALIDATION

### Execute Multiple

`<microsoft-dynamics-crm:execute-multiple>`

Executes multiple messages in the form of a request, and returns their respective responses.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Requests</strong></p></td><td><div><div><p>Array of Any</p></div></div></td><td><div><div><p>This parameter is a list of the requests (<code>OrganizationRequest</code> or <code>Map</code>). Set the <code>#[payload]</code> correctly before calling the connector.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Use Single Transaction</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>If supported (CRM 2016 and above) use a single transaction to execute all requests, if anyone fails then rollback all.</p></div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p><a href="#BulkOperationResult">Bulk Operation Result</a></p></td></tr></tbody></table>

### For Configurations

- [Dynamics CRM Configurations](#dynamics-crm-config)

#### Throws

- MICROSOFT-DYNAMICS-CRM:CONNECTIVITY

- MICROSOFT-DYNAMICS-CRM:INCOMPLETE\_WSDL

- MICROSOFT-DYNAMICS-CRM:INVALID\_CERTIFICATE

- MICROSOFT-DYNAMICS-CRM:INVALID\_CREDENTIALS

- MICROSOFT-DYNAMICS-CRM:INVALID\_CRYPTOGRAPHIC\_ALGORITHM

- MICROSOFT-DYNAMICS-CRM:INVALID\_JDK\_VERSION

- MICROSOFT-DYNAMICS-CRM:INVALID\_SESSION

- MICROSOFT-DYNAMICS-CRM:INVALID\_URL

- MICROSOFT-DYNAMICS-CRM:RETRY\_EXHAUSTED

- MICROSOFT-DYNAMICS-CRM:TRANSACTION

- MICROSOFT-DYNAMICS-CRM:TRANSFORMATION

- MICROSOFT-DYNAMICS-CRM:UNKNOWN

- MICROSOFT-DYNAMICS-CRM:VALIDATION

### Retrieve

`<microsoft-dynamics-crm:retrieve>`

Retrieve a record.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Logical Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The logical name of the entity.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The ID of the record to retrieve.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Object</p></td></tr></tbody></table>

### For Configurations

- [Dynamics CRM Configurations](#dynamics-crm-config)

#### Throws

- MICROSOFT-DYNAMICS-CRM:CONNECTIVITY

- MICROSOFT-DYNAMICS-CRM:INCOMPLETE\_WSDL

- MICROSOFT-DYNAMICS-CRM:INVALID\_CERTIFICATE

- MICROSOFT-DYNAMICS-CRM:INVALID\_CREDENTIALS

- MICROSOFT-DYNAMICS-CRM:INVALID\_CRYPTOGRAPHIC\_ALGORITHM

- MICROSOFT-DYNAMICS-CRM:INVALID\_JDK\_VERSION

- MICROSOFT-DYNAMICS-CRM:INVALID\_SESSION

- MICROSOFT-DYNAMICS-CRM:INVALID\_URL

- MICROSOFT-DYNAMICS-CRM:RETRY\_EXHAUSTED

- MICROSOFT-DYNAMICS-CRM:TRANSACTION

- MICROSOFT-DYNAMICS-CRM:TRANSFORMATION

- MICROSOFT-DYNAMICS-CRM:UNKNOWN

- MICROSOFT-DYNAMICS-CRM:VALIDATION

### Retrieve Multiple By Query

`<microsoft-dynamics-crm:retrieve-multiple-by-query>`

Use a query to retrieve multiple records. You can find the definition of the Microsoft XML query
language in the schema definition in `http://msdn.microsoft.com/en-us/library/gg328332.aspx`.

You can find the aggregation examples here `http://msdn.microsoft.com/en-us/library/gg328122.aspx`.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Query</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>For DataSense Query Language, the DSQL query. For native query language, the Fetch XML query.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Items Per Page</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The number of items returned per page.</p></div></div></td><td><div><div><p>50</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Single Page Number</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>If greater than 0, returns only that specific page.</p></div></div></td><td><div><div><p>-1</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Streaming Strategy</strong></p></td><td><div><div><ul><li><p><a href="#repeatable-in-memory-iterable">Repeatable In Memory Iterable</a></p></li><li><p><a href="#repeatable-file-store-iterable">Repeatable File Store Iterable</a></p></li><li><p>non-repeatable-iterable</p></li></ul></div></div></td><td><div><div><p>Configure to use repeatable streams.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Array of Object</p></td></tr></tbody></table>

### For Configurations

- [Dynamics CRM Configurations](#dynamics-crm-config)

#### Throws

- MICROSOFT-DYNAMICS-CRM:CONNECTIVITY

- MICROSOFT-DYNAMICS-CRM:INCOMPLETE\_WSDL

- MICROSOFT-DYNAMICS-CRM:INVALID\_CERTIFICATE

- MICROSOFT-DYNAMICS-CRM:INVALID\_CREDENTIALS

- MICROSOFT-DYNAMICS-CRM:INVALID\_CRYPTOGRAPHIC\_ALGORITHM

- MICROSOFT-DYNAMICS-CRM:INVALID\_JDK\_VERSION

- MICROSOFT-DYNAMICS-CRM:INVALID\_SESSION

- MICROSOFT-DYNAMICS-CRM:INVALID\_URL

- MICROSOFT-DYNAMICS-CRM:TRANSACTION

- MICROSOFT-DYNAMICS-CRM:TRANSFORMATION

- MICROSOFT-DYNAMICS-CRM:UNKNOWN

- MICROSOFT-DYNAMICS-CRM:VALIDATION

### Update

`<microsoft-dynamics-crm:update>`

Update a record’s attributes.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Logical Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The logical name of the entity.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The ID of the record to update.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Attributes</strong></p></td><td><div><div><p>Object</p></div></div></td><td><div><div><p>The attributes to update as a <code>Map&lt;String, Object&gt;</code>.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### For Configurations

- [Dynamics CRM Configurations](#dynamics-crm-config)

#### Throws

- MICROSOFT-DYNAMICS-CRM:CONNECTIVITY

- MICROSOFT-DYNAMICS-CRM:INCOMPLETE\_WSDL

- MICROSOFT-DYNAMICS-CRM:INVALID\_CERTIFICATE

- MICROSOFT-DYNAMICS-CRM:INVALID\_CREDENTIALS

- MICROSOFT-DYNAMICS-CRM:INVALID\_CRYPTOGRAPHIC\_ALGORITHM

- MICROSOFT-DYNAMICS-CRM:INVALID\_JDK\_VERSION

- MICROSOFT-DYNAMICS-CRM:INVALID\_SESSION

- MICROSOFT-DYNAMICS-CRM:INVALID\_URL

- MICROSOFT-DYNAMICS-CRM:RETRY\_EXHAUSTED

- MICROSOFT-DYNAMICS-CRM:TRANSACTION

- MICROSOFT-DYNAMICS-CRM:TRANSFORMATION

- MICROSOFT-DYNAMICS-CRM:UNKNOWN

- MICROSOFT-DYNAMICS-CRM:VALIDATION

### Update Multiple

`<microsoft-dynamics-crm:update-multiple>`

Update a record’s attributes.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Logical Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The logical name of the entity.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>List Of Attributes</strong></p></td><td><div><div><p>Array of Object</p></div></div></td><td><div><div><p>The list of attributes of the record as a <code>List&lt;Map&lt;String, Object&gt;&gt;</code>.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Use Single Transaction</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>If supported (CRM 2016 and above) use a single transaction to update all items, if anyone fails then rollback all.</p></div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p><a href="#BulkOperationResult">Bulk Operation Result</a></p></td></tr></tbody></table>

### For Configurations

- [Dynamics CRM Configurations](#dynamics-crm-config)

#### Throws

- MICROSOFT-DYNAMICS-CRM:CONNECTIVITY

- MICROSOFT-DYNAMICS-CRM:INCOMPLETE\_WSDL

- MICROSOFT-DYNAMICS-CRM:INVALID\_CERTIFICATE

- MICROSOFT-DYNAMICS-CRM:INVALID\_CREDENTIALS

- MICROSOFT-DYNAMICS-CRM:INVALID\_CRYPTOGRAPHIC\_ALGORITHM

- MICROSOFT-DYNAMICS-CRM:INVALID\_JDK\_VERSION

- MICROSOFT-DYNAMICS-CRM:INVALID\_SESSION

- MICROSOFT-DYNAMICS-CRM:INVALID\_URL

- MICROSOFT-DYNAMICS-CRM:RETRY\_EXHAUSTED

- MICROSOFT-DYNAMICS-CRM:TRANSACTION

- MICROSOFT-DYNAMICS-CRM:TRANSFORMATION

- MICROSOFT-DYNAMICS-CRM:UNKNOWN

- MICROSOFT-DYNAMICS-CRM:VALIDATION

## Types

### Reconnection

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Fails Deployment</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>When the application is deployed, a connectivity test is performed on all connectors. If set to <code>true</code>, deployment fails if the test doesn’t pass after exhausting the associated reconnection strategy.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>The reconnection strategy to use.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Reconnect

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Frequency</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>How often to reconnect (in milliseconds).</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Count</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The number of reconnection attempts to make.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>blocking</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>If false, the reconnection strategy runs in a separate, non-blocking thread.</p></div></div></td><td><div><div><p>true</p></div></div></td><td><div></div></td></tr></tbody></table>

### Reconnect Forever

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Frequency</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>How often in milliseconds to reconnect.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>blocking</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>If false, the reconnection strategy runs in a separate, non-blocking thread.</p></div></div></td><td><div><div><p>true</p></div></div></td><td><div></div></td></tr></tbody></table>

### Pooling Profile

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Max Active</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Controls the maximum number of Mule components that can be borrowed from a session at one time. When set to a negative value, there is no limit to the number of components that may be active at one time. When maxActive is exceeded, the pool is said to be exhausted.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Max Idle</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Controls the maximum number of Mule components that can sit idle in the pool at any time. When set to a negative value, there is no limit to the number of Mule components that may be idle at one time.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Max Wait</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Specifies the number of milliseconds to wait for a pooled component to become available when the pool is exhausted and the exhaustedAction is set to WHEN_EXHAUSTED_WAIT.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Min Eviction Millis</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Determines the minimum amount of time an object may sit idle in the pool before it is eligible for eviction. When non-positive, no objects will be evicted from the pool due to idle time alone.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Eviction Check Interval Millis</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Specifies the number of milliseconds between runs of the object evictor. When non-positive, no object evictor is executed.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Exhausted Action</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>WHEN_EXHAUSTED_GROW</p></li><li><p>WHEN_EXHAUSTED_WAIT</p></li><li><p>WHEN_EXHAUSTED_FAIL</p></li></ul></div></div></td><td><div><div><p>Specifies the behavior of the Mule component pool when the pool is exhausted. Possible values are:</p></div><div><ul><li><p>WHEN_EXHAUSTED_FAIL - Throws a NoSuchElementException.</p></li><li><p>WHEN_EXHAUSTED_WAIT - Blocks by invoking <code>Object.wait(long)</code> until a new or idle object is available.</p></li><li><p>WHEN_EXHAUSTED_GROW - Creates a new Mule instance and returns it, essentially making the <strong>Max Active</strong> value meaningless. If a positive <strong>Max Wait</strong> value is supplied, it blocks for at most that many milliseconds, after which a NoSuchElementException is thrown. If <code>maxThreadWait</code> is a negative value, it blocks indefinitely.</p></li></ul></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Initialisation Policy</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>INITIALISE_NONE</p></li><li><p>INITIALISE_ONE</p></li><li><p>INITIALISE_ALL</p></li></ul></div></div></td><td><div><div><p>Determines how components in a pool should be initialized. The possible values are:</p></div><div><ul><li><p>INITIALISE_NONE - Does not load any components into the pool on startup.</p></li><li><p>INITIALISE_ONE - Loads one initial component into the pool on startup.</p></li><li><p>INITIALISE_ALL - Loads all components in the pool on startup.</p></li></ul></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Disabled</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Whether pooling should be disabled.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Expiration Policy

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Max Idle Time</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>A scalar time value for the maximum amount of time a dynamic configuration instance should be allowed to be idle before it’s considered eligible for expiration</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Time Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>A time unit that qualifies the maxIdleTime attribute</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Redelivery Policy

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Max Redelivery Count</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The maximum number of times a message can be redelivered and processed unsuccessfully before triggering process-failed-message</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Use Secure Hash</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Whether to use a secure hash algorithm to identify a redelivered message.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Message Digest Algorithm</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The secure hashing algorithm to use. If not set, the default is SHA-256.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Id Expression</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Defines one or more expressions to use to determine when a message has been redelivered. This property may only be set if <strong>Use Secure Hash</strong> is <code>false</code>.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Object Store</strong></p></td><td><div><div><p>Object Store</p></div></div></td><td><div><div><p>The object store where the redelivery counter for each message is stored.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Bulk Operation Result

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Id</strong></p></td><td><div><div><p>Any</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Items</strong></p></td><td><div><div><p>Array of <a href="#BulkItem">Bulk Item</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Successful</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Bulk Item

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Exception</strong></p></td><td><div><div><p>Any</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Id</strong></p></td><td><div><div><p>Any</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Message</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Payload</strong></p></td><td><div><div><p>Object</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Status Code</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Successful</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Repeatable In Memory Iterable

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Initial Buffer Size</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The amount of instances to initially keep in memory to consume the stream and provide random access to it. If the stream contains more data than can fit into this buffer, then the buffer expands according to the <strong>Buffer Size Increment</strong> attribute, with an upper limit of <strong>Max Buffer Size</strong>. Default value is 100 instances.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Buffer Size Increment</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>This is by how much the buffer size expands if it exceeds its initial size. Setting a value of zero or lower means that the buffer should not expand, meaning that a STREAM_MAXIMUM_SIZE_EXCEEDED error is raised when the buffer gets full. Default value is 100 instances.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Max Buffer Size</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The maximum amount of memory to use. If more than that is used then a STREAM_MAXIMUM_SIZE_EXCEEDED error is raised. A value lower than or equal to zero means no limit.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Repeatable File Store Iterable

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>In Memory Objects</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The maximum amount of instances to keep in memory. If more than that is required, then it starts to buffer the content on disk.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Buffer Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>BYTE</p></li><li><p>KB</p></li><li><p>MB</p></li><li><p>GB</p></li></ul></div></div></td><td><div><div><p>The unit in which maxInMemorySize is expressed.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

## See Also

[Salesforce Help](https://help.salesforce.com)
