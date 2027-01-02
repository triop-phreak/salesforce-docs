---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 9ddc2140235615ccbbdb29436adf0977f35ff87953dc443b9b695215fea9b7f6
title: ServiceNow Connector 6.18 Reference
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/servicenow-connector/6.18/servicenow-reference.md
canonical_url: https://docs.mulesoft.com/servicenow-connector/6.18/servicenow-reference
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 0a5da05e92de400485c9bad38b6688327ffe55e2f59eef1eb94ae47a93151782
description: MuleSoft Documentation Site
products:
  - ServiceNow Connector
release: "6.18"
latest: false
---
---
product: ServiceNow Connector
version: 6.18
---

# ServiceNow Connector 6.18 Reference

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Anypoint Connector for ServiceNow (ServiceNow Connector) provides connections between Mule runtime
engine (Mule) and ServiceNow apps.

## Configuration

Default Configuration for ServiceNow Connector.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name for this configuration. Connectors reference the configuration with this name.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Connection</strong></p></td><td><div><div><ul><li><p><a href="#config_basic-connection">Basic Authentication</a></p></li><li><p><a href="#config_oauth2-auth-code-connection">OAuth 2.0 Authorization Code</a></p></li></ul></div></div></td><td><div><div><p>Connection types for this configuration.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID used to reference this configuration.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Expiration Policy</strong></p></td><td><div><div><p><a href="#ExpirationPolicy">Expiration Policy</a></p></div></div></td><td><div><div><p>Configures the minimum amount of time that a dynamic configuration instance can remain idle before Mule considers it eligible for expiration.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Basic Authentication Connection Type

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Service Address</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Address of the ServiceNow service.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>ServiceNow Version</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>EUREKA</p></li><li><p>FUJI</p></li><li><p>GENEVA</p></li><li><p>HELSINKI</p></li><li><p>ISTANBUL</p></li><li><p>JAKARTA</p></li><li><p>KINGSTON</p></li><li><p>MADRID</p></li><li><p>NEW_YORK</p></li><li><p>ORLANDO</p></li><li><p>PARIS</p></li><li><p>QUEBEC</p></li><li><p>ROME</p></li><li><p>SAN_DIEGO</p></li><li><p>TOKYO</p></li><li><p>UTAH</p></li><li><p>VANCOUVER</p></li><li><p>WASHINGTON</p></li><li><p>XANADU</p></li><li><p>YOKOHAMA</p></li><li><p>ZURICH</p></li><li><p>AUSTRALIA</p></li></ul></div></div></td><td><div><div><p>ServiceNow API Version.</p></div></div></td><td><div><div><p><code>WASHINGTON</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>User Tables List</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div><div><p>List of user-defined tables.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Encoding</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Character encoding.</p></div></div></td><td><div><div><p><code>UTF-8</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>User Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Username.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Password</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Password.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Transport Configuration</strong></p></td><td><div><div><p>One of:</p></div><div><ul><li><p><a href="#http-requester-based-transport-provider">HTTP Requester Based Transport Provider</a></p></li><li><p><a href="#basic-auth-http-message-dispatcher-provider">Basic Authentication HTTP Message Dispatcher Provider</a></p></li></ul></div></div></td><td><div><div><p>Transport configuration.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Sign Security Strategy</strong></p></td><td><div><div><p><a href="#WssSignSecurityStrategyAdapter">Wss Sign Security Strategy Adapter</a></p></div></div></td><td><div><div><p>WSS configuration for the signature security strategy.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Username Token Security Strategy</strong></p></td><td><div><div><p><a href="#WssUsernameTokenSecurityStrategyAdapter">WSS Username Token Security Strategy Adapter</a></p></div></div></td><td><div><div><p>WSS configuration for the username token security strategy.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection</strong></p></td><td><div><div><p><a href="#Reconnection">Reconnection</a></p></div></div></td><td><div><div><p>Configures a reconnection strategy to use when a connector operation fails to connect to an external server.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Pooling Profile</strong></p></td><td><div><div><p><a href="#PoolingProfile">Pooling Profile</a></p></div></div></td><td><div><div><p>Characteristics of the connection pool.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### OAuth 2.0 Authorization Code Connection Type

Use OAuth 2.0 to delegate user authentication to the service hosting the user account. For more
information, refer to
[Configuring OAuth 2.0 for Connectors](https://docs.mulesoft.com/connectors/introduction/intro-config-oauth2),
[Configuring OAuth 2.0 for Connectors on CloudHub](https://docs.mulesoft.com/connectors/introduction/intro-config-oauth2-cloudhub),
or [OAuth Support in the SDK](https://docs.mulesoft.com/mule-sdk/latest/oauth).

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Service Address</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Address of ServiceNow service.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>ServiceNow Version</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>EUREKA</p></li><li><p>FUJI</p></li><li><p>GENEVA</p></li><li><p>HELSINKI</p></li><li><p>ISTANBUL</p></li><li><p>JAKARTA</p></li><li><p>KINGSTON</p></li><li><p>MADRID</p></li><li><p>NEW_YORK</p></li><li><p>ORLANDO</p></li><li><p>PARIS</p></li><li><p>QUEBEC</p></li><li><p>ROME</p></li><li><p>SAN_DIEGO</p></li><li><p>TOKYO</p></li><li><p>UTAH</p></li><li><p>VANCOUVER</p></li><li><p>WASHINGTON</p></li><li><p>XANADU</p></li><li><p>YOKOHAMA</p></li><li><p>ZURICH</p></li><li><p>AUSTRALIA</p></li></ul></div></div></td><td><div><div><p>ServiceNow API Version.</p></div></div></td><td><div><div><p><code>WASHINGTON</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>User Tables List</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div><div><p>List of user-defined tables.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Encoding</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Character encoding.</p></div></div></td><td><div><div><p><code>UTF-8</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Custom Transport Configuration</strong></p></td><td><div><div><p><a href="#oauth2-http-message-dispatcher-provider">OAuth2 HTTP Message Dispatcher Provider</a></p></div></div></td><td><div><div><p>Custom transport configuration.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>State</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>String value that you send when the OAuth dance is initiated and that is returned back by the service provider with the token callback.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Sign Security Strategy</strong></p></td><td><div><div><p><a href="#WssSignSecurityStrategyAdapter">Wss Sign Security Strategy Adapter</a></p></div></div></td><td><div><div><p>WSS configuration for the signature security strategy.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Username Token Security Strategy</strong></p></td><td><div><div><p><a href="#WssUsernameTokenSecurityStrategyAdapter">WSS Username Token Security Strategy Adapter</a></p></div></div></td><td><div><div><p>Username token WSS configuration.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection</strong></p></td><td><div><div><p><a href="#Reconnection">Reconnection</a></p></div></div></td><td><div><div><p>Configures a reconnection strategy to use when a connector operation fails to connect to an external server.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Consumer Key</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>OAuth consumer key, as registered with the service provider.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Consumer Secret</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>OAuth consumer secret, as registered with the service provider.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Authorization Url</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>URL of the service provider’s authorization endpoint.</p></div></div></td><td><div><div><p><code>https://{instance-id}.service-now.com/oauth_auth.do</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Access Token Url</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>URL of the service provider’s access token endpoint.</p></div></div></td><td><div><div><p><code>https://{instance-id}.service-now.com/oauth_token.do</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Scopes</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>OAuth scopes to request during the OAuth dance. This value defaults to the scopes in the annotation.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Resource Owner Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Resource owner ID to use with the authorization code grant type.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Before</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the flow to execute immediately before starting the OAuth dance.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>After</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the flow to execute immediately after receiving an access token.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Listener Config</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Configuration for the HTTP listener that listens for requests on the access token callback endpoint.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Callback Path</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Path of the access token callback endpoint.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Authorize Path</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Path of the local HTTP endpoint that triggers the OAuth dance.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>External Callback Url</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>URL that the OAuth provider uses to access the callback endpoint if the endpoint is behind a proxy or accessed through an indirect URL.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Object Store</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Configures the object store that stores data for each resource owner. If not configured, Mule uses the default object store.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

## Sources

- [New / Updated Record](#new-or-updated-record-listener)

> [!NOTE] To view custom or extended parent tables in ServiceNow Connector, select the **Allow
> access to this table via web services** and **Allow configuration** options in the table
> definition.

### New / Updated Record

`<servicenow:new-or-updated-record-listener>`

Efficiently polls periodically for changes in the selected table and accepts only new records into
the flow.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>ServiceNow Time Zone</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Timezone.</p></div></div></td><td><div><div><p><code>America/Los_Angeles</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Table name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the table from which to retrieve the records.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Query</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Optional query that filters the result set. The syntax is <code>sysparm_query=</code>. All parameters are case-sensitive. Queries can contain more than one entry, such as <code>[]</code>.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Display System References</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Data retrieval operation for reference and choice fields. Retrieves the display value or the actual value from the database. Valid values are:</p></div><div><ul><li><p><code>true</code></p><div><p>Returns the display values for all fields.</p></div></li><li><p><code>false</code></p><div><p>Returns the actual values from the database.</p></div></li><li><p><code>all</code></p><div><p>Returns both the actual and display values.</p></div></li></ul></div></div></td><td><div><div><p><code>FALSE</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Exclude Reference Links</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Flag that indicates whether to exclude table API links for reference fields.</p></div></div></td><td><div><div><p><code>false</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Config Ref</strong></p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><div><div><p>Name of the configuration to use to execute this component.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Primary Node Only</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Determines whether to execute this source on only the primary node when running Mule instances in a cluster.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Scheduling Strategy</strong></p></td><td><div><div><p>Scheduling Strategy</p></div></div></td><td><div><div><p>Configures the scheduler that triggers the polling.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Streaming Strategy</strong></p></td><td><div><div><ul><li><p><a href="#repeatable-in-memory-stream">Repeatable In Memory Stream</a></p></li><li><p><a href="#repeatable-file-store-stream">Repeatable File Store Stream</a></p></li><li><p>Non-repeatable Stream</p></li></ul></div></div></td><td><div><div><p>Configures how Mule processes streams. The default is to use repeatable streams.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Redelivery Policy</strong></p></td><td><div><div><p><a href="#RedeliveryPolicy">Redelivery Policy</a></p></div></div></td><td><div><div><p>Defines a policy for processing the redelivery of the same message.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>Retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><div><div><p>Any</p></div></div></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#SoapAttributes">SOAP Attributes</a></p></div></div></td></tr></tbody></table>

#### Associated Configurations

- [Configuration](#config)

## Operations

- [Invoke](#invoke)

- [Unauthorize](#unauthorize)

> [!NOTE] To view custom or extended parent tables in ServiceNow Connector, select the **Allow
> access to this table via web services** and **Allow configuration** options in the table
> definition.

### Invoke

`<servicenow:invoke>`

Default operation for ServiceNow SOAP invocations.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Allow Empty Value</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Option that enables users to clear a specific field with a null or empty value for the <code>update</code> operation.</p></div></div></td><td><div><div><p><code>false</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Config Ref</strong></p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><div><div><p>Name of the configuration to use to execute this component.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Service</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Service name.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Operation</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Operation name of the service.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Show Reference Values</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Chooses which values are returned for reference fields. Possible options are to return <code>sys_ids</code> or <code>display value</code> or both. Use this option only for <code>get</code> and <code>getRecords</code> operations.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Body</strong></p></td><td><div><div><p>Binary</p></div></div></td><td><div><div><p>XML body to include in the SOAP message, with all the required parameters, or <code>null</code> if no parameters are required.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Headers</strong></p></td><td><div><div><p>Binary</p></div></div></td><td><div><div><p>XML headers to include in the SOAP message.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Attachments</strong></p></td><td><div><div><p>Object</p></div></div></td><td><div><div><p>Attachments to include in the SOAP request.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable that stores the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong> field.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>Retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p><a href="#SoapOutputEnvelope">SOAP Output Envelope</a></p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#SoapAttributes">SOAP Attributes</a></p></div></div></td></tr></tbody></table>

#### Associated Configurations

- [Configuration](#config)

#### Throws

- SERVICENOW:RETRY\_EXHAUSTED

- SERVICENOW:SOAP\_FAULT

- SERVICENOW:PROCESSING\_ERROR

- SERVICENOW:BAD\_RESPONSE

- SERVICENOW:TIMEOUT

- SERVICENOW:CONNECTIVITY

- SERVICENOW:BAD\_REQUEST

- SERVICENOW:CANNOT\_DISPATCH

- SERVICENOW:INVALID\_WSDL

- SERVICENOW:ENCODING

### Unauthorize

`<servicenow:unauthorize>`

Deletes all the access token information of a given resource owner ID so that it is impossible to
execute any operation for that user without repeating the OAuth dance.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Resource Owner Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the resource owner for whom to invalidate access.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Config Ref</strong></p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><div><div><p>Name of the configuration to use to execute this component.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr></tbody></table>

#### Associated Configurations

- [Configuration](#config)

## Object Types

- [Basic Authentication HTTP Message Dispatcher Provider](#basic-auth-http-message-dispatcher-provider)

- [Expiration Policy](#ExpirationPolicy)

- [HTTP Requester Based Transport Provider](#http-requester-based-transport-provider)

- [OAuth2 HTTP Message Dispatcher Provider](#oauth2-http-message-dispatcher-provider)

- [Pooling Profile](#PoolingProfile)

- [Reconnect](#reconnect)

- [Reconnect Forever](#reconnect-forever)

- [Reconnection](#Reconnection)

- [Redelivery Policy](#RedeliveryPolicy)

- [Redelivery Policy Message Identifier](#RedeliveryPolicyMessageIdentifier)

- [Repeatable File Store Stream](#repeatable-file-store-stream)

- [Repeatable In Memory Stream](#repeatable-in-memory-stream)

- [SOAP Attributes](#SoapAttributes)

- [SOAP Output Envelope](#SoapOutputEnvelope)

- [Wss Key Store Configuration](#wss-key-store-configuration)

- [Wss Sign Security Strategy Adapter](#WssSignSecurityStrategyAdapter)

- [WSS Signing Configuration Adapter](#WssSignConfigurationAdapter)

- [WSS Username Token Security Strategy Adapter](#WssUsernameTokenSecurityStrategyAdapter)

### Basic Authentication HTTP Message Dispatcher Provider

Default HTTP transport configuration.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Username</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Username to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Password</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Password to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Read Timeout</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Read timeout value.</p></div></div></td><td><div><div><p><code>15000</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Read Timeout Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>Time unit for the <strong>Read Timeout</strong> field.</p></div></div></td><td><div><div><p><code>MILLISECONDS</code></p></div></div></td><td><div></div></td></tr></tbody></table>

### Expiration Policy

Configures an expiration policy strategy.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Max Idle Time</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Configures the maximum amount of time that a dynamic configuration instance can remain idle before Mule considers it eligible for expiration.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Time Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>Time unit for the <strong>Max Idle Time</strong> field.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### HTTP Requester Based Transport Provider

Custom HTTP transport configuration.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Requester Config</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Requester configuration.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr></tbody></table>

### OAuth2 HTTP Message Dispatcher Provider

OAuth transport configuration.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Read Timeout</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Read timeout value.</p></div></div></td><td><div><div><p><code>15000</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Read Timeout Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>Time unit for the <strong>Read Timeout</strong> field.</p></div></div></td><td><div><div><p><code>MILLISECONDS</code></p></div></div></td><td><div></div></td></tr></tbody></table>

### Pooling Profile

Pooling profile type.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Max Active</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Controls the maximum number of Mule components that is borrowed from a session at one time. When set to a negative value, there is no limit to the number of components that is active at one time. When the specified value for <strong>Max Active</strong> is exceeded, the pool is considered exhausted.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Max Idle</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Controls the maximum number of Mule components that sits idle in the pool at any time. When set to a negative value, there is no limit to the number of Mule components that is idle at one time.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Max Wait</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Specifies the number of milliseconds to wait for a pooled component to become available when the pool is exhausted and the <strong>Exhausted Action</strong> is set to <code>WHEN_EXHAUSTED_WAIT</code>.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Min Eviction Millis</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Determines the minimum amount of time an object sits idle in the pool before it is eligible for eviction. When non-positive, no objects are evicted from the pool due to idle time alone.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Eviction Check Interval Millis</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Specifies the number of milliseconds between runs of the object evictor. When non-positive, no object evictor is executed.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Exhausted Action</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>WHEN_EXHAUSTED_GROW</p></li><li><p>WHEN_EXHAUSTED_WAIT</p></li><li><p>WHEN_EXHAUSTED_FAIL</p></li></ul></div></div></td><td><div><div><p>Specifies the behavior of the Mule component pool when the pool is exhausted:</p></div><div><ul><li><p><code>WHEN_EXHAUSTED_GROW</code><br>Creates a new Mule instance and returns it, which makes <strong>Max Active</strong> ineffective.</p></li><li><p><code>WHEN_EXHAUSTED_WAIT</code><br>Blocks by invoking <code>Object.wait(long)</code> until a new or idle object is available.</p></li><li><p><code>WHEN_EXHAUSTED_FAIL</code><br>Throws a <code>NoSuchElementException</code>.</p></li></ul></div><div><p>If a positive <strong>Max Wait</strong> value is supplied, it blocks for, at most, that many milliseconds, after which a <code>NoSuchElementException</code> is thrown. If <strong>Max Thread Wait</strong> is a negative value, it blocks indefinitely.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Initialisation Policy</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>INITIALISE_NONE</p></li><li><p>INITIALISE_ONE</p></li><li><p>INITIALISE_ALL</p></li></ul></div></div></td><td><div><div><p>Determines how to initialize components in a pool:</p></div><div><ul><li><p><code>INITIALISE_NONE</code><br>Does not load any components into the pool on startup.</p></li><li><p><code>INITIALISE_ONE</code><br>Loads one initial component into the pool on startup.</p></li><li><p><code>INITIALISE_ALL</code><br>Loads all components in the pool on startup.</p></li></ul></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Disabled</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Determines whether to disable pooling.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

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

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Fails Deployment</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>What to do if, when an app is deployed, a connectivity test does not pass after exhausting the associated reconnection strategy:</p></div><div><ul><li><p><code>true</code></p><div><p>Allow the deployment to fail.</p></div></li><li><p><code>false</code></p><div><p>Ignore the results of the connectivity test.</p></div></li></ul></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>Reconnection strategy to use.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Redelivery Policy

Configures the redelivery policy for executing requests that generate errors. You can add a
redelivery policy to any source in a flow.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Max Redelivery Count</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Maximum number of times that a redelivered request can be processed unsuccessfully before returning a REDELIVERY_EXHAUSTED error.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Message Digest Algorithm</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Secure hashing algorithm to use if the <strong>Use Secure Hash</strong> field is <code>true</code>. If the payload of the message is a Java object, Mule ignores this value and returns the value that the payload’s <code>hashCode()</code> returned.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Message Identifier</strong></p></td><td><div><div><p>Redelivery Policy Message Identifier</p></div></div></td><td><div><div><p>One or more expressions that determine if a message was redelivered. This property can be set only if the <strong>Use Secure Hash</strong> field is <code>false</code>.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Object Store</strong></p></td><td><div><div><p>ObjectStore</p></div></div></td><td><div><div><p>Configures the object store that stores the redelivery counter for each message.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Redelivery Policy Message Identifier

Configures how to identify a redelivered message and how to find out when the message was
redelivered.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Use Secure Hash</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>If <code>true</code>, Mule uses a secure hash algorithm to identify a redelivered message.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Id Expression</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>One or more expressions that determine if a message was redelivered. This property can be set only if the <strong>Use Secure Hash</strong> field is <code>false</code>.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Repeatable File Store Stream

Configures the repeatable file-store streaming strategy by which Mule keeps a portion of the stream
content in memory. If the stream content is larger than the configured buffer size, Mule backs up
the buffer’s content to disk and then clears the memory.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>In Memory Size</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Maximum amount of memory that the stream can use for data. If the amount of memory exceeds this value, Mule buffers the content to disk. To optimize performance:</p></div><div><ul><li><p>Configure a larger buffer size to avoid the number of times Mule needs to write the buffer on disk. This increases performance, but it also limits the number of concurrent requests your application can process, because it requires additional memory.</p></li><li><p>Configure a smaller buffer size to decrease memory load at the expense of response time.</p></li></ul></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Buffer Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>BYTE</p></li><li><p>KB</p></li><li><p>MB</p></li><li><p>GB</p></li></ul></div></div></td><td><div><div><p>Unit for the <strong>In Memory Size</strong> field.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Repeatable In Memory Stream

Configures the in-memory streaming strategy by which the request fails if the data exceeds the MAX
buffer size. Always run performance tests to find the optimal buffer size for your specific use
case.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Initial Buffer Size</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Initial amount of memory to allocate to the data stream. If the streamed data exceeds this value, the buffer expands by <strong>Buffer Size Increment</strong>, with an upper limit of <strong>Max In Memory Size value</strong>.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Buffer Size Increment</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Amount by which the buffer size expands if it exceeds its initial size. Setting a value of <code>0</code> or lower specifies that the buffer can’t expand.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Max Buffer Size</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The maximum amount of memory to use. If more than that is used then a STREAM_MAXIMUM_SIZE_EXCEEDED error is raised. A value lower than or equal to zero means no limit.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Buffer Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>BYTE</p></li><li><p>KB</p></li><li><p>MB</p></li><li><p>GB</p></li></ul></div></div></td><td><div><div><p>Unit for the <strong>Initial Buffer Size</strong>, <strong>Buffer Size Increment</strong>, and <strong>Buffer Unit</strong> fields.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### SOAP Attributes

Attributes returned by the consume operation. Carries the protocol specific headers (such as HTTP
headers) and additional transport data (such as the HTTP status line) bounded to the response.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Additional Transport Data</strong></p></td><td><div><div><p>Object</p></div></div></td><td><div><div><p>Additional transport data bundled in the response.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Protocol Headers</strong></p></td><td><div><div><p>Object</p></div></div></td><td><div><div><p>Protocol headers bundled in the response.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### SOAP Output Envelope

Represents the response of the consume operation. Bundles the SOAP body, SOAP headers, and MIME
attachments if there are any.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Attachments</strong></p></td><td><div><div><p>Object</p></div></div></td><td><div><div><p>Set of attachments bounded to the response, or an empty map if there are no attachments.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Body</strong></p></td><td><div><div><p>Binary</p></div></div></td><td><div><div><p>XML response body. Represents the &lt;SOAP:BODY&gt; element.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Headers</strong></p></td><td><div><div><p>Object</p></div></div></td><td><div><div><p>Set of XML SOAP headers. Represents the content in the &lt;SOAP:HEADERS&gt; element.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Wss Key Store Configuration

Implementation for keystores, used for encryption, decryption, and signing.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Key Store Path</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Location of the keystore file.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Alias</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Alias of the private key to use.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Password</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Password to access the store.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Key Password</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Password used to access the private key.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Type</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Type of store, such as <code>fjks</code>, <code>pkcs12</code>, <code>jceks</code>, and so on.</p></div></div></td><td><div><div><p><code>jks</code></p></div></div></td><td><div></div></td></tr></tbody></table>

### Wss Sign Security Strategy Adapter

Signs the SOAP request that is sent, using the private key of the keystore in the provided TLS
context.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Key Store Configuration</strong></p></td><td><div><div><p><a href="#wss-key-store-configuration">Wss Key Store Configuration</a></p></div></div></td><td><div><div><p>Keystore to use when signing the message.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Sign Algorithm Configuration</strong></p></td><td><div><div><p><a href="#WssSignConfigurationAdapter">WSS Signing Configuration Adapter</a></p></div></div></td><td><div><div><p>Algorithms to use on the signing.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### WSS Signing Configuration Adapter

Group that holds the configuration for signing algorithms used in the sign security strategy.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Signature Key Identifier</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>DIRECT_REFERENCE</p></li><li><p>X509_KEY_IDENTIFIER</p></li></ul></div></div></td><td><div><div><p>Key identifier type to use for the signature.</p></div></div></td><td><div><div><p><code>X509_KEY_IDENTIFIER</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Signature Algorithm</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>RSAwithSHA1</p></li><li><p>RSAwithSHA224</p></li><li><p>RSAwithSHA256</p></li><li><p>RSAwithSHA384</p></li><li><p>RSAwithSHA512</p></li></ul></div></div></td><td><div><div><p>Signature algorithm to use. The default is set by the data in the certificate.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Signature Digest Algorithm</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>SHA1</p></li><li><p>SHA256</p></li><li><p>SHA224</p></li><li><p>SHA384</p></li><li><p>SHA512</p></li></ul></div></div></td><td><div><div><p>Signature digest algorithm to use.</p></div></div></td><td><div><div><p><code>SHA1</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Signature C14n Algorithm</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>CanonicalXML_1_0</p></li><li><p>CanonicalXML_1_1</p></li><li><p>ExclusiveXMLCanonicalization_1_0</p></li></ul></div></div></td><td><div><div><p>Defines which signature c14n (canonicalization) algorithm to use.</p></div></div></td><td><div><div><p><code>ExclusiveXMLCanonicalization_1_0</code></p></div></div></td><td><div></div></td></tr></tbody></table>

### WSS Username Token Security Strategy Adapter

Provides the capability to authenticate with a SOAP service using a username and a password by
adding the UsernameToken element in the SOAP request.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Username</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Username required to authenticate with the service.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Password</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Password for the provided username required to authenticate with the service.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Password Type</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>DIGEST</p></li><li><p>TEXT</p></li></ul></div></div></td><td><div><div><p>Password parameter.</p></div></div></td><td><div><div><p><code>DIGEST</code></p></div></div></td><td><div></div></td></tr></tbody></table>

## See Also

- [Introduction to Anypoint Connectors](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)

- [Salesforce Help](https://help.salesforce.com)
