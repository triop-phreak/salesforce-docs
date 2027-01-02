---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 958df81f355636d0c5d2d0365df13a33c505695915b0fa01c78ec8a5e0412c42
title: Amazon Redshift Connector 1.3 Reference
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/amazon-redshift-connector/latest/amazon-redshift-connector-reference.md
canonical_url: https://docs.mulesoft.com/amazon-redshift-connector/latest/amazon-redshift-connector-reference
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 69a85269b1395a7867b03c871165592da82f23a2d975668c0c02a757a497be1d
description: MuleSoft Documentation Site
products:
  - Amazon Redshift Connector
release: "1.3"
latest: true
---
---
product: Amazon Redshift Connector
version: 1.3
is-latest-version: true
---

# Amazon Redshift Connector 1.3 Reference

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Anypoint Connector for Amazon Redshift (Amazon Redshift Connector) is a bulk-load connector that
enables you to connect to the Amazon Redshift database to perform inserts, deletes, updates, and to
execute SQL queries.

## Configurations

### Default Configuration

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Name</p></td><td><p>String</p></td><td><p>The name for this configuration. Connectors reference the configuration with this name.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Connection</p></td><td><div><div><ul><li><p><a href="#Config_BasicConnection">Basic Connection [NOT FIPS COMPLIANT]</a></p></li><li><p><a href="#Config_IamConnection">IAM Connection</a></p></li></ul></div></div></td><td><p>The connection types to provide to this configuration.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Name</p></td><td><div><div><p>String</p></div></div></td><td><p>The identifier of this element used to reference it in other components</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Expiration Policy</p></td><td><div><div><p><a href="#ExpirationPolicy">Expiration Policy</a></p></div></div></td><td><p>Minimum amount of time that a dynamic configuration instance can remain idle before Mule considers it eligible for expiration.</p></td><td></td><td></td></tr></tbody></table>

## Connection Types

### Basic Connection \[NOT FIPS COMPLIANT\]

This connection uses database credentials for authentication.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Pooling Profile</p></td><td><div><div><p><a href="#PoolingProfile">Pooling Profile</a></p></div></div></td><td><p>Provides a way to configure database connection pooling.</p></td><td></td><td></td></tr><tr><td><p>Column Types</p></td><td><div><div><p>Array of <a href="#ColumnType">Column Type</a></p></div></div></td><td><p>Specifies non-standard column types.</p></td><td></td><td></td></tr><tr><td><p>Transaction Isolation</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NONE</p></li><li><p>READ_COMMITTED</p></li><li><p>READ_UNCOMMITTED</p></li><li><p>REPEATABLE_READ</p></li><li><p>SERIALIZABLE</p></li><li><p>NOT_CONFIGURED</p></li></ul></div></div></td><td><p>Transaction isolation level to set on the driver when connecting to the database.</p></td><td><p>NOT_CONFIGURED</p></td><td></td></tr><tr><td><p>Use XA Transactions</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Indicates whether or not the created datasource must support XA transactions. The default is false.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Cluster Id</p></td><td><div><div><p>String</p></div></div></td><td><p>Cluster identifier.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Region Endpoint</p></td><td><div><div><p>String</p></div></div></td><td><p>Region to use for authentication against the database.</p></td><td><p>us-east-1</p></td><td></td></tr><tr><td><p>Cluster Host Address</p></td><td><div><div><p>String</p></div></div></td><td><p>Optional cluster host address. When provided, this host is used directly in the JDBC URL instead of building it from the cluster identifier and region, for example a Network Load Balancer or custom endpoint. When not set, the URL is formed as clusterId.region.redshift.amazonaws.com.</p></td><td></td><td></td></tr><tr><td><p>Port</p></td><td><div><div><p>Number</p></div></div></td><td><p>Configures the port of the database.</p></td><td><p>5439</p></td><td></td></tr><tr><td><p>Database</p></td><td><div><div><p>String</p></div></div></td><td><p>Database name.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User</p></td><td><div><div><p>String</p></div></div></td><td><p>Database user name.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Connection Properties</p></td><td><div><div><p>Object</p></div></div></td><td><p>Specifies a list of custom key-value connection properties to configure on the driver when connecting to the database.</p></td><td></td><td></td></tr><tr><td><p>Password</p></td><td><div><div><p>String</p></div></div></td><td><p>Password to use for authentication against the database.</p></td><td></td><td></td></tr><tr><td><p>Reconnection</p></td><td><div><div><p><a href="#Reconnection">Reconnection</a></p></div></div></td><td><p>When the application is deployed, a connectivity test is performed on all connectors. If set to true, deployment fails if the test doesn’t pass after exhausting the associated reconnection strategy.</p></td><td></td><td></td></tr></tbody></table>

### IAM Connection

This connection uses IAM credentials to retrieve temporary database credentials for authentication.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Pooling Profile</p></td><td><div><div><p><a href="#PoolingProfile">Pooling Profile</a></p></div></div></td><td><p>Provides a way to configure database connection pooling.</p></td><td></td><td></td></tr><tr><td><p>Column Types</p></td><td><div><div><p>Array of <a href="#ColumnType">Column Type</a></p></div></div></td><td><p>Specifies non-standard column types.</p></td><td></td><td></td></tr><tr><td><p>Transaction Isolation</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NONE</p></li><li><p>READ_COMMITTED</p></li><li><p>READ_UNCOMMITTED</p></li><li><p>REPEATABLE_READ</p></li><li><p>SERIALIZABLE</p></li><li><p>NOT_CONFIGURED</p></li></ul></div></div></td><td><p>Transaction isolation level to set on the driver when connecting to the database.</p></td><td><p>NOT_CONFIGURED</p></td><td></td></tr><tr><td><p>Use XA Transactions</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Indicates whether or not the created datasource must support XA transactions. The default is false.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Cluster Id</p></td><td><div><div><p>String</p></div></div></td><td><p>Cluster identifier.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Region Endpoint</p></td><td><div><div><p>String</p></div></div></td><td><p>Region to use for authentication against the database.</p></td><td><p>us-east-1</p></td><td></td></tr><tr><td><p>Cluster Host Address</p></td><td><div><div><p>String</p></div></div></td><td><p>Optional cluster host address. When provided, this host is used directly in the JDBC URL instead of building it from the cluster identifier and region, for example a Network Load Balancer or custom endpoint. When not set, the URL is formed as clusterId.region.redshift.amazonaws.com.</p></td><td></td><td></td></tr><tr><td><p>Port</p></td><td><div><div><p>Number</p></div></div></td><td><p>Configures the port of the database.</p></td><td><p>5439</p></td><td></td></tr><tr><td><p>Database</p></td><td><div><div><p>String</p></div></div></td><td><p>Database name.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User</p></td><td><div><div><p>String</p></div></div></td><td><p>Database user name.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Connection Properties</p></td><td><div><div><p>Object</p></div></div></td><td><p>Specifies a list of custom key-value connection properties to configure on the driver when connecting to the database.</p></td><td></td><td></td></tr><tr><td><p>Access Key</p></td><td><div><div><p>String</p></div></div></td><td><p>Access key provided by Amazon for retrieving temporary database credentials.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Secret Key</p></td><td><div><div><p>String</p></div></div></td><td><p>Secret key provided by Amazon for retrieving temporary database credentials.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Role</p></td><td><div><div><p><a href="#Role">Role</a></p></div></div></td><td><p>Role configuration.</p></td><td></td><td></td></tr><tr><td><p>Custom STS Endpoint</p></td><td><div><div><p>String</p></div></div></td><td><p>Sets a custom STS endpoint. Useful when a non-standard service endpoint is required, such as a VPC or FIPS endpoint.</p></td><td></td><td></td></tr><tr><td><p>Try Default AWSCredentials Provider Chain</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Set this field to true to obtain credentials from the AWS environment. <strong>Access Key</strong> and <strong>Secret Key</strong> remain required, and the connector does not use them when this field is true. For more information, see <a href="https://docs.aws.amazon.com/sdk-for-java/v2/developer-guide/credentials.html">Using credentials providers in the AWS SDK for Java 2.x</a>.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Reconnection</p></td><td><div><div><p><a href="#Reconnection">Reconnection</a></p></div></div></td><td><p>When the application is deployed, a connectivity test is performed on all connectors. If set to true, deployment fails if the test doesn’t pass after exhausting the associated reconnection strategy.</p></td><td></td><td></td></tr></tbody></table>

## Sources

- [On Table Row](#Listener)

## On Table Row

`<redshift:listener>`

Selects from a table at a regular interval and generates one message per row that is obtained.
Optionally, watermark and ID columns can be provided. If a watermark column is provided, the values
taken from that column will be used to filter the contents of the next poll, so that only rows with
a greater watermark value are returned. If an ID column is provided, this component automatically
ensures that the same row is not picked twice by concurrent polls.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Table</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the table to select from.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Watermark Column</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the column to use for the watermark. Values taken from the watermark column will be used to filter the contents of the next poll, so that only rows with a greater watermark value are processed.</p></td><td></td><td></td></tr><tr><td><p>Id Column</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the column to use as the row ID. If provided, this component ensures that the same row is not processed twice by concurrent polls.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Transactional Action</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>ALWAYS_BEGIN</p></li><li><p>NONE</p></li></ul></div></div></td><td><p>The type of beginning action that sources can take for transactions.</p></td><td><p>NONE</p></td><td></td></tr><tr><td><p>Transaction Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>LOCAL</p></li><li><p>XA</p></li></ul></div></div></td><td><p>The type of transaction to create. Availability depends on Mule version.</p></td><td><p>LOCAL</p></td><td></td></tr><tr><td><p>Primary Node Only</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether this source should only be executed on the primary node when running in a cluster</p></td><td></td><td></td></tr><tr><td><p>Scheduling Strategy</p></td><td><div><div><p>scheduling-strategy</p></div></div></td><td><p>Configures the scheduler that triggers the polling</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Redelivery Policy</p></td><td><div><div><p><a href="#RedeliveryPolicy">Redelivery Policy</a></p></div></div></td><td><p>Defines a policy for processing the redelivery of the same message</p></td><td></td><td></td></tr><tr><td><p>Query Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Indicates the minimum amount of time before a running statement is canceled. By default, no timeout is used.</p></td><td><p>0</p></td><td></td></tr><tr><td><p>Query Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td></td><td><p>SECONDS</p></td><td></td></tr><tr><td><p>Fetch Size</p></td><td><div><div><p>Number</p></div></div></td><td><p>Limit for the number of records to retrieve in a single page.</p></td><td></td><td></td></tr><tr><td><p>Max Rows</p></td><td><div><div><p>Number</p></div></div></td><td><p>Indicates the maximum number of rows to fetch from the result set.</p></td><td></td><td></td></tr><tr><td><p>Use Column Numbers</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>When <code>true</code>, uses column numbers (1, 2, 3, and so on) instead of column names as keys in the result metadata. This is useful when the query returns duplicate column names, which otherwise causes a metadata error.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Object</p></td></tr></tbody></table>

### For Configurations

- [Default Configuration](#config)

## Operations

- [Bulk Delete](#BulkDelete)

- [Bulk Insert](#BulkInsert)

- [Bulk Update](#BulkUpdate)

- [Delete](#Delete)

- [Execute DDL](#ExecuteDdl)

- [Execute Script](#ExecuteScript)

- [Insert](#Insert)

- [Query Single](#QuerySingle)

- [Select](#Select)

- [Stored Procedure](#StoredProcedure)

- [Update](#Update)

## Bulk Delete

`<redshift:bulk-delete>`

Enables the execution of one delete statement at various times using different parameter bindings.
This uses a single database statement, which has performance advantages compared to executing a
single delete operation at various times.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Input Parameters</p></td><td><div><div><p>Array of Object</p></div></div></td><td><p>A <code>java.util.List</code> of <code>java.util.Maps</code> in which every list item represents a row to be inserted. The map contains the parameter names as keys and the value the parameter is bound to.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Transactional Action</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>ALWAYS_JOIN</p></li><li><p>JOIN_IF_POSSIBLE</p></li><li><p>NOT_SUPPORTED</p></li></ul></div></div></td><td><p>The type of joining action that operations can take for transactions.</p></td><td><p>JOIN_IF_POSSIBLE</p></td><td></td></tr><tr><td><p>Query Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Indicates the minimum amount of time before a running statement is canceled. By default, no timeout is used.</p></td><td><p>0</p></td><td></td></tr><tr><td><p>Query Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>Query Timeout</strong> field.</p></td><td><p>SECONDS</p></td><td></td></tr><tr><td><p>Fetch Size</p></td><td><div><div><p>Number</p></div></div></td><td><p>Limit for the number of records to retrieve in a single page.</p></td><td></td><td></td></tr><tr><td><p>Max Rows</p></td><td><div><div><p>Number</p></div></div></td><td><p>Indicates the maximum number of rows to fetch from the result set.</p></td><td></td><td></td></tr><tr><td><p>SQL Query Text</p></td><td><div><div><p>String</p></div></div></td><td><p>SQL query to execute.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Parameter Types</p></td><td><div><div><p>Array of <a href="#ParameterType">Parameter Type</a></p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong>.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Array of Number</p></td></tr></tbody></table>

### For Configurations

- [Default Configuration](#config)

### Throws

- REDSHIFT:BAD\_SQL\_SYNTAX

- REDSHIFT:CONNECTIVITY

- REDSHIFT:QUERY\_EXECUTION

- REDSHIFT:RETRY\_EXHAUSTED

## Bulk Insert

`<redshift:bulk-insert>`

Enables the execution of one insert statement at various times using different parameter bindings.
This uses a single database statement, which has performance advantages compared to executing a
single update operation at various times.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Input Parameters</p></td><td><div><div><p>Array of Object</p></div></div></td><td><p>A java.util.List of java.util.Maps in which every list item represents a row to be inserted. The map contains the parameter names as keys and the value the parameter is bound to.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Transactional Action</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>ALWAYS_JOIN</p></li><li><p>JOIN_IF_POSSIBLE</p></li><li><p>NOT_SUPPORTED</p></li></ul></div></div></td><td><p>The type of joining action that operations can take for transactions.</p></td><td><p>JOIN_IF_POSSIBLE</p></td><td></td></tr><tr><td><p>Query Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Indicates the minimum amount of time before a running statement is canceled. By default, no timeout is used.</p></td><td><p>0</p></td><td></td></tr><tr><td><p>Query Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>Query Timeout</strong> field.</p></td><td><p>SECONDS</p></td><td></td></tr><tr><td><p>Fetch Size</p></td><td><div><div><p>Number</p></div></div></td><td><p>Limit for the number of records to retrieve in a single page.</p></td><td></td><td></td></tr><tr><td><p>Max Rows</p></td><td><div><div><p>Number</p></div></div></td><td><p>Indicates the maximum number of rows to fetch from the result set.</p></td><td></td><td></td></tr><tr><td><p>SQL Query Text</p></td><td><div><div><p>String</p></div></div></td><td><p>SQL query to execute.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Parameter Types</p></td><td><div><div><p>Array of <a href="#ParameterType">Parameter Type</a></p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong>.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Array of Number</p></td></tr></tbody></table>

### For Configurations

- [Default Configuration](#config)

### Throws

- REDSHIFT:BAD\_SQL\_SYNTAX

- REDSHIFT:CONNECTIVITY

- REDSHIFT:QUERY\_EXECUTION

- REDSHIFT:RETRY\_EXHAUSTED

## Bulk Update

`<redshift:bulk-update>`

Enables the execution of one update statement at various times using different parameter bindings.
This uses a single database statement, which has performance advantages compared to executing a
single update operation at various times.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Input Parameters</p></td><td><div><div><p>Array of Object</p></div></div></td><td><p>A java.util.List of java.util.Maps in which every list item represents a row to be inserted. The map contains the parameter names as keys and the value the parameter is bound to.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Transactional Action</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>ALWAYS_JOIN</p></li><li><p>JOIN_IF_POSSIBLE</p></li><li><p>NOT_SUPPORTED</p></li></ul></div></div></td><td><p>The type of joining action that operations can take for transactions.</p></td><td><p>JOIN_IF_POSSIBLE</p></td><td></td></tr><tr><td><p>Query Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Indicates the minimum amount of time before a running statement is canceled. By default, no timeout is used.</p></td><td><p>0</p></td><td></td></tr><tr><td><p>Query Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>Query Timeout</strong> field.</p></td><td><p>SECONDS</p></td><td></td></tr><tr><td><p>Fetch Size</p></td><td><div><div><p>Number</p></div></div></td><td><p>Limit for the number of records to retrieve in a single page.</p></td><td></td><td></td></tr><tr><td><p>Max Rows</p></td><td><div><div><p>Number</p></div></div></td><td><p>Indicates the maximum number of rows to fetch from the result set.</p></td><td></td><td></td></tr><tr><td><p>SQL Query Text</p></td><td><div><div><p>String</p></div></div></td><td><p>SQL query to execute.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Parameter Types</p></td><td><div><div><p>Array of <a href="#ParameterType">Parameter Type</a></p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong>.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Array of Number</p></td></tr></tbody></table>

### For Configurations

- [Default Configuration](#config)

### Throws

- REDSHIFT:BAD\_SQL\_SYNTAX

- REDSHIFT:CONNECTIVITY

- REDSHIFT:QUERY\_EXECUTION

- REDSHIFT:RETRY\_EXHAUSTED

## Delete

`<redshift:delete>`

Deletes data in a database.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Transactional Action</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>ALWAYS_JOIN</p></li><li><p>JOIN_IF_POSSIBLE</p></li><li><p>NOT_SUPPORTED</p></li></ul></div></div></td><td><p>The type of joining action that operations can take for transactions.</p></td><td><p>JOIN_IF_POSSIBLE</p></td><td></td></tr><tr><td><p>Query Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Indicates the minimum amount of time before a running statement is canceled. By default, no timeout is used.</p></td><td><p>0</p></td><td></td></tr><tr><td><p>Query Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>Query Timeout</strong> field.</p></td><td><p>SECONDS</p></td><td></td></tr><tr><td><p>Fetch Size</p></td><td><div><div><p>Number</p></div></div></td><td><p>Limit for the number of records to retrieve in a single page.</p></td><td></td><td></td></tr><tr><td><p>Max Rows</p></td><td><div><div><p>Number</p></div></div></td><td><p>Indicates the maximum number of rows to fetch from the result set.</p></td><td></td><td></td></tr><tr><td><p>SQL Query Text</p></td><td><div><div><p>String</p></div></div></td><td><p>SQL query to execute.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Parameter Types</p></td><td><div><div><p>Array of <a href="#ParameterType">Parameter Type</a></p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Input Parameters</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong>.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Number</p></td></tr></tbody></table>

### For Configurations

- [Default Configuration](#config)

### Throws

- REDSHIFT:BAD\_SQL\_SYNTAX

- REDSHIFT:CONNECTIVITY

- REDSHIFT:QUERY\_EXECUTION

- REDSHIFT:RETRY\_EXHAUSTED

## Execute DDL

`<redshift:execute-ddl>`

Enables execution of DDL queries against a database.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>SQL Query Text</p></td><td><div><div><p>String</p></div></div></td><td><p>Text of the SQL query to execute.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>Name of the configuration to use to execute this component.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Transactional Action</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>ALWAYS_JOIN</p></li><li><p>JOIN_IF_POSSIBLE</p></li><li><p>NOT_SUPPORTED</p></li></ul></div></div></td><td><p>The type of joining action that operations can take for transactions.</p></td><td><p>JOIN_IF_POSSIBLE</p></td><td></td></tr><tr><td><p>Query Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Indicates the minimum amount of time before a running statement is canceled. By default, no timeout is used.</p></td><td><p>0</p></td><td></td></tr><tr><td><p>Query Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>Query Timeout</strong> field.</p></td><td><p>SECONDS</p></td><td></td></tr><tr><td><p>Fetch Size</p></td><td><div><div><p>Number</p></div></div></td><td><p>Limit for the number of records to retrieve in a single page.</p></td><td></td><td></td></tr><tr><td><p>Max Rows</p></td><td><div><div><p>Number</p></div></div></td><td><p>Indicates the maximum number of rows to fetch from the result set.</p></td><td></td><td></td></tr><tr><td><p>Use Column Numbers</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>When <code>true</code>, uses column numbers (1, 2, 3, and so on) instead of column names as keys in the result metadata. This is useful when the query returns duplicate column names, which otherwise causes a metadata error.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong>.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Number</p></td></tr></tbody></table>

### For Configurations

- [Default Configuration](#config)

### Throws

- REDSHIFT:BAD\_SQL\_SYNTAX

- REDSHIFT:CONNECTIVITY

- REDSHIFT:QUERY\_EXECUTION

- REDSHIFT:RETRY\_EXHAUSTED

## Execute Script

`<redshift:execute-script>`

Executes a SQL script in a single database statement. The script is executed as provided by the
user, without any parameter binding.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>Name of the configuration to use to execute this component.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Transactional Action</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>ALWAYS_JOIN</p></li><li><p>JOIN_IF_POSSIBLE</p></li><li><p>NOT_SUPPORTED</p></li></ul></div></div></td><td><p>The type of joining action that operations can take for transactions.</p></td><td><p>JOIN_IF_POSSIBLE</p></td><td></td></tr><tr><td><p>SQL Query Text</p></td><td><div><div><p>String</p></div></div></td><td><p>SQL query to execute.</p></td><td></td><td></td></tr><tr><td><p>Script Path</p></td><td><div><div><p>String</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Query Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Indicates the minimum amount of time before a running statement is canceled. By default, no timeout is used.</p></td><td><p>0</p></td><td></td></tr><tr><td><p>Query Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>Query Timeout</strong> field.</p></td><td><p>SECONDS</p></td><td></td></tr><tr><td><p>Fetch Size</p></td><td><div><div><p>Number</p></div></div></td><td><p>Limit for the number of records to retrieve in a single page.</p></td><td></td><td></td></tr><tr><td><p>Max Rows</p></td><td><div><div><p>Number</p></div></div></td><td><p>Indicates the maximum number of rows to fetch from the result set.</p></td><td></td><td></td></tr><tr><td><p>Use Column Numbers</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>When <code>true</code>, uses column numbers (1, 2, 3, and so on) instead of column names as keys in the result metadata. This is useful when the query returns duplicate column names, which otherwise causes a metadata error.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong>.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Array of Number</p></td></tr></tbody></table>

### For Configurations

- [Default Configuration](#config)

### Throws

- REDSHIFT:BAD\_SQL\_SYNTAX

- REDSHIFT:CONNECTIVITY

- REDSHIFT:QUERY\_EXECUTION

- REDSHIFT:RETRY\_EXHAUSTED

## Insert

`<redshift:insert>`

Inserts data into a database.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>Name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Transactional Action</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>ALWAYS_JOIN</p></li><li><p>JOIN_IF_POSSIBLE</p></li><li><p>NOT_SUPPORTED</p></li></ul></div></div></td><td><p>The type of joining action that operations can take for transactions.</p></td><td><p>JOIN_IF_POSSIBLE</p></td><td></td></tr><tr><td><p>Query Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Indicates the minimum amount of time before a running statement is canceled. By default, no timeout is used.</p></td><td><p>0</p></td><td></td></tr><tr><td><p>Query Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>Query Timeout</strong> field.</p></td><td><p>SECONDS</p></td><td></td></tr><tr><td><p>Fetch Size</p></td><td><div><div><p>Number</p></div></div></td><td><p>Limit for the number of records to retrieve in a single page.</p></td><td></td><td></td></tr><tr><td><p>Max Rows</p></td><td><div><div><p>Number</p></div></div></td><td><p>Indicates the maximum number of rows to fetch from the result set.</p></td><td></td><td></td></tr><tr><td><p>SQL Query Text</p></td><td><div><div><p>String</p></div></div></td><td><p>SQL query to execute.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Parameter Types</p></td><td><div><div><p>Array of <a href="#ParameterType">Parameter Type</a></p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Input Parameters</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Auto Generate Keys</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Indicates when to make auto-generated keys available for retrieval.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Auto Generated Keys Column Indexes</p></td><td><div><div><p>Array of Number</p></div></div></td><td><p>List of column indexes that indicates which auto-generated keys to make available for retrieval.</p></td><td></td><td></td></tr><tr><td><p>Auto Generated Keys Column Names</p></td><td><div><div><p>Array of String</p></div></div></td><td><p>List of column names that indicates which auto-generated keys to make available for retrieval.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong>.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p><a href="#StatementResult">Statement Result</a></p></td></tr></tbody></table>

### For Configurations

- [Default Configuration](#config)

### Throws

- REDSHIFT:BAD\_SQL\_SYNTAX

- REDSHIFT:CONNECTIVITY

- REDSHIFT:QUERY\_EXECUTION

- REDSHIFT:RETRY\_EXHAUSTED

## Query Single

`<redshift:query-single>`

Selects a single result from a database. If the specified SQL query returns more than one record,
only the first record is returned. Streaming is not used for this operation, so you must be careful
because all selected fields will be loaded to memory.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Transactional Action</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>ALWAYS_JOIN</p></li><li><p>JOIN_IF_POSSIBLE</p></li><li><p>NOT_SUPPORTED</p></li></ul></div></div></td><td><p>The type of joining action that operations can take for transactions.</p></td><td><p>JOIN_IF_POSSIBLE</p></td><td></td></tr><tr><td><p>Query Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Indicates the minimum amount of time before a running statement is canceled. By default, no timeout is used.</p></td><td><p>0</p></td><td></td></tr><tr><td><p>Query Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>Query Timeout</strong> field.</p></td><td><p>SECONDS</p></td><td></td></tr><tr><td><p>Fetch Size</p></td><td><div><div><p>Number</p></div></div></td><td><p>Limit for the number of records to retrieve in a single page.</p></td><td></td><td></td></tr><tr><td><p>Max Rows</p></td><td><div><div><p>Number</p></div></div></td><td><p>Indicates the maximum number of rows to fetch from the result set.</p></td><td></td><td></td></tr><tr><td><p>SQL Query Text</p></td><td><div><div><p>String</p></div></div></td><td><p>SQL query to execute.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Parameter Types</p></td><td><div><div><p>Array of <a href="#ParameterType">Parameter Type</a></p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Input Parameters</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong>.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Object</p></td></tr></tbody></table>

### For Configurations

- [Default Configuration](#config)

### Throws

- REDSHIFT:BAD\_SQL\_SYNTAX

- REDSHIFT:CONNECTIVITY

- REDSHIFT:QUERY\_EXECUTION

- REDSHIFT:RETRY\_EXHAUSTED

## Select

`<redshift:select>`

Selects data from a database. Streaming is automatically applied to avoid performance and memory
issues that can be caused by preemptive consumption of results.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Transactional Action</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>ALWAYS_JOIN</p></li><li><p>JOIN_IF_POSSIBLE</p></li><li><p>NOT_SUPPORTED</p></li></ul></div></div></td><td><p>The type of joining action that operations can take for transactions.</p></td><td><p>JOIN_IF_POSSIBLE</p></td><td></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryIterable">Repeatable In Memory Iterable</a></p></li><li><p><a href="#RepeatableFileStoreIterable">Repeatable File Store Iterable</a></p></li><li><p>non-repeatable-iterable</p></li></ul></div></div></td><td><p>Configure if repeatable streams should be used and their behavior</p></td><td></td><td></td></tr><tr><td><p>Query Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Indicates the minimum amount of time before a running statement is canceled. By default, no timeout is used.</p></td><td><p>0</p></td><td></td></tr><tr><td><p>Query Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>Query Timeout</strong> field.</p></td><td><p>SECONDS</p></td><td></td></tr><tr><td><p>Fetch Size</p></td><td><div><div><p>Number</p></div></div></td><td><p>Limit for the number of records to retrieve in a single page.</p></td><td></td><td></td></tr><tr><td><p>Max Rows</p></td><td><div><div><p>Number</p></div></div></td><td><p>Indicates the maximum number of rows to fetch from the result set.</p></td><td></td><td></td></tr><tr><td><p>SQL Query Text</p></td><td><div><div><p>String</p></div></div></td><td><p>SQL query to execute.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Parameter Types</p></td><td><div><div><p>Array of <a href="#ParameterType">Parameter Type</a></p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Input Parameters</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong>.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Array of Object</p></td></tr></tbody></table>

### For Configurations

- [Default Configuration](#config)

### Throws

- REDSHIFT:BAD\_SQL\_SYNTAX

- REDSHIFT:CONNECTIVITY

- REDSHIFT:QUERY\_EXECUTION

## Stored Procedure

`<redshift:stored-procedure>`

Invokes a Stored Procedure on the database. When the stored procedure returns one or more
java.sql.ResultSet instances, streaming is automatically applied to avoid performance and memory
issues that can be caused by preemptive consumption of results.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Transactional Action</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>ALWAYS_JOIN</p></li><li><p>JOIN_IF_POSSIBLE</p></li><li><p>NOT_SUPPORTED</p></li></ul></div></div></td><td><p>The type of joining action that operations can take for transactions.</p></td><td><p>JOIN_IF_POSSIBLE</p></td><td></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. The default is to use repeatable streams.</p></td><td></td><td></td></tr><tr><td><p>Query Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Indicates the minimum amount of time before a running statement is canceled. By default, no timeout is used.</p></td><td><p>0</p></td><td></td></tr><tr><td><p>Query Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>Query Timeout</strong> field.</p></td><td><p>SECONDS</p></td><td></td></tr><tr><td><p>Fetch Size</p></td><td><div><div><p>Number</p></div></div></td><td><p>Limit for the number of records to retrieve in a single page.</p></td><td></td><td></td></tr><tr><td><p>Max Rows</p></td><td><div><div><p>Number</p></div></div></td><td><p>Indicates the maximum number of rows to fetch from the result set.</p></td><td></td><td></td></tr><tr><td><p>SQL Query Text</p></td><td><div><div><p>String</p></div></div></td><td><p>SQL query to execute.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Parameter Types</p></td><td><div><div><p>Array of <a href="#ParameterType">Parameter Type</a></p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Input Parameters</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Input - Output Parameters</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Output Parameters</p></td><td><div><div><p>Array of <a href="#OutputParameter">Output Parameter</a></p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Auto Generate Keys</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Indicates when to make auto-generated keys available for retrieval.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Auto Generated Keys Column Indexes</p></td><td><div><div><p>Array of Number</p></div></div></td><td><p>List of column indexes that indicates which auto-generated keys to make available for retrieval.</p></td><td></td><td></td></tr><tr><td><p>Auto Generated Keys Column Names</p></td><td><div><div><p>Array of String</p></div></div></td><td><p>List of column names that indicates which auto-generated keys to make available for retrieval.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong>.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Object</p></td></tr></tbody></table>

### For Configurations

- [Default Configuration](#config)

### Throws

- REDSHIFT:BAD\_SQL\_SYNTAX

- REDSHIFT:CONNECTIVITY

- REDSHIFT:QUERY\_EXECUTION

- REDSHIFT:RETRY\_EXHAUSTED

## Update

`<redshift:update>`

Updates data in a database.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>Name of the configuration to use to execute this component</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Transactional Action</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>ALWAYS_JOIN</p></li><li><p>JOIN_IF_POSSIBLE</p></li><li><p>NOT_SUPPORTED</p></li></ul></div></div></td><td><p>The type of joining action that operations can take for transactions.</p></td><td><p>JOIN_IF_POSSIBLE</p></td><td></td></tr><tr><td><p>Query Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Indicates the minimum amount of time before a running statement is canceled. By default, no timeout is used.</p></td><td><p>0</p></td><td></td></tr><tr><td><p>Query Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>Query Timeout</strong> field.</p></td><td><p>SECONDS</p></td><td></td></tr><tr><td><p>Fetch Size</p></td><td><div><div><p>Number</p></div></div></td><td><p>Limit for the number of records to retrieve in a single page.</p></td><td></td><td></td></tr><tr><td><p>Max Rows</p></td><td><div><div><p>Number</p></div></div></td><td><p>Indicates the maximum number of rows to fetch from the result set.</p></td><td></td><td></td></tr><tr><td><p>SQL Query Text</p></td><td><div><div><p>String</p></div></div></td><td><p>SQL query to execute.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Parameter Types</p></td><td><div><div><p>Array of <a href="#ParameterType">Parameter Type</a></p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Input Parameters</p></td><td><div><div><p>Object</p></div></div></td><td></td><td></td><td></td></tr><tr><td><p>Auto Generate Keys</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Indicates when to make auto-generated keys available for retrieval.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Auto Generated Keys Column Indexes</p></td><td><div><div><p>Array of Number</p></div></div></td><td><p>List of column indexes that indicates which auto-generated keys to make available for retrieval.</p></td><td></td><td></td></tr><tr><td><p>Auto Generated Keys Column Names</p></td><td><div><div><p>Array of String</p></div></div></td><td><p>List of column names that indicates which auto-generated keys to make available for retrieval.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong>.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p><a href="#StatementResult">Statement Result</a></p></td></tr></tbody></table>

### For Configurations

- [Default Configuration](#config)

### Throws

- REDSHIFT:BAD\_SQL\_SYNTAX

- REDSHIFT:CONNECTIVITY

- REDSHIFT:QUERY\_EXECUTION

- REDSHIFT:RETRY\_EXHAUSTED

## Types

### Pooling Profile

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Max Pool Size</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div></div></td><td><div><div><p>5</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Min Pool Size</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div></div></td><td><div><div><p>0</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Acquire Increment</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div></div></td><td><div><div><p>1</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Prepared Statement Cache Size</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div></div></td><td><div><div><p>5</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Max Wait</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div></div></td><td><div><div><p>0</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Max Wait Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div></div></td><td><div><div><p>SECONDS</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Max Idle Time</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div></div></td><td><div><div><p>0</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Additional Properties</strong></p></td><td><div><div><p>Object</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Column Type

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Id</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Type Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Class Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Reconnection

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Fails Deployment</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>When the application is deployed, a connectivity test is performed on all connectors. If set to true, deployment fails if the test doesn’t pass after exhausting the associated reconnection strategy.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>The reconnection strategy to use.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Reconnect

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Frequency</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>How often in milliseconds to reconnect</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Blocking</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>If false, the reconnection strategy will run in a separate, non-blocking thread</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Count</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>How many reconnection attempts to make.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Reconnect Forever

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Frequency</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>How often in milliseconds to reconnect</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Blocking</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>If false, the reconnection strategy will run in a separate, non-blocking thread</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Role

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Arn</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The Amazon Resource Name (ARN) of the role to assume.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>External Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>A unique identifier that might be required when you assume a role in another account. If the administrator of the account to which the role belongs provides an external ID, then provide that value in this field.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Duration</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The duration of the role session.</p></div></div></td><td><div><div><p>3600</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Duration Time Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>Time unit for the Duration value.</p></div></div></td><td><div><div><p>SECONDS</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Referred Policy Arns</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div><div><p>The Amazon Resource Names (ARNs) of the IAM-managed policies to use as managed session policies. The policies must exist in the same account as the role.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Tags</strong></p></td><td><div><div><p>Object</p></div></div></td><td><div><div><p>A list of session tags that you want to pass. Each session tag consists of a key name and an associated value.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Expiration Policy

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Max Idle Time</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>A scalar time value for the maximum amount of time a dynamic configuration instance is allowed to be idle before it’s considered eligible for expiration.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Time Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>Time unit for the <strong>Max Idle Time</strong> field.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Redelivery Policy

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Max Redelivery Count</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The maximum number of times a message can be redelivered and processed unsuccessfully before triggering process-failed-message</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Message Digest Algorithm</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The secure hashing algorithm to use. If not set, the default is SHA-256.</p></div></div></td><td><div><div><p>SHA-256</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Message Identifier</strong></p></td><td><div><div><p><a href="#RedeliveryPolicyMessageIdentifier">Redelivery Policy Message Identifier</a></p></div></div></td><td><div><div><p>Defines which strategy is used to identify the messages.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Object Store</strong></p></td><td><div><div><p>ObjectStore</p></div></div></td><td><div><div><p>The object store where the redelivery counter for each message is stored.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Redelivery Policy Message Identifier

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Use Secure Hash</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Whether to use a secure hash algorithm to identify a redelivered message.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Id Expression</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Defines one or more expressions to use to determine when a message has been redelivered. This property may only be set if <strong>Use Secure Hash</strong> is false.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Parameter Type

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Key</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Type Classifier</strong></p></td><td><div><div><p><a href="#TypeClassifier">Type Classifier</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr></tbody></table>

### Type Classifier

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Type</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>BIT</p></li><li><p>TINYINT</p></li><li><p>SMALLINT</p></li><li><p>INTEGER</p></li><li><p>BIGINT</p></li><li><p>FLOAT</p></li><li><p>REAL</p></li><li><p>DOUBLE</p></li><li><p>NUMERIC</p></li><li><p>DECIMAL</p></li><li><p>CHAR</p></li><li><p>VARCHAR</p></li><li><p>LONGVARCHAR</p></li><li><p>DATE</p></li><li><p>TIME</p></li><li><p>TIMESTAMP</p></li><li><p>BINARY</p></li><li><p>VARBINARY</p></li><li><p>LONGVARBINARY</p></li><li><p>NULL</p></li><li><p>OTHER</p></li><li><p>JAVA_OBJECT</p></li><li><p>DISTINCT</p></li><li><p>STRUCT</p></li><li><p>ARRAY</p></li><li><p>BLOB</p></li><li><p>CLOB</p></li><li><p>REF</p></li><li><p>DATALINK</p></li><li><p>BOOLEAN</p></li><li><p>ROWID</p></li><li><p>NCHAR</p></li><li><p>NVARCHAR</p></li><li><p>LONGNVARCHAR</p></li><li><p>NCLOB</p></li><li><p>SQLXML</p></li><li><p>UNKNOWN</p></li></ul></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Custom Type</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Statement Result

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Affected Rows</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Generated Keys</strong></p></td><td><div><div><p>Object</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Repeatable In Memory Iterable

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Initial Buffer Size</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The number of instances to initially keep in memory to consume the stream and provide random access to it. If the stream contains more data than can fit into this buffer, then the buffer expands according to the bufferSizeIncrement attribute, with an upper limit of maxInMemorySize. Default value is 100 instances.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Buffer Size Increment</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>This is by how much the buffer size expands if it exceeds its initial size. Setting a value of zero or lower means that the buffer should not expand, meaning that a STREAM_MAXIMUM_SIZE_EXCEEDED error is raised when the buffer gets full. Default value is 100 instances.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Max Buffer Size</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The maximum amount of memory to use. If more than that is used then a STREAM_MAXIMUM_SIZE_EXCEEDED error is raised. A value lower than or equal to zero means no limit.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Repeatable File Store Iterable

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>In Memory Objects</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The maximum amount of instances to keep in memory. If more than that is required, content on the disk is buffered.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Buffer Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>BYTE</p></li><li><p>KB</p></li><li><p>MB</p></li><li><p>GB</p></li></ul></div></div></td><td><div><div><p>The unit in which maxInMemorySize is expressed</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Repeatable In Memory Stream

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Initial Buffer Size</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The amount of memory that will be allocated to consume the stream and provide random access to it. If the stream contains more data than can be fit into this buffer, then the buffer expands according to the bufferSizeIncrement attribute, with an upper limit of maxInMemorySize.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Buffer Size Increment</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>This is by how much the buffer size expands if it exceeds its initial size. Setting a value of zero or lower means that the buffer should not expand, meaning that a STREAM_MAXIMUM_SIZE_EXCEEDED error is raised when the buffer gets full.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Max Buffer Size</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The maximum amount of memory to use. If more than that is used then a STREAM_MAXIMUM_SIZE_EXCEEDED error is raised. A value lower than or equal to zero means no limit.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Buffer Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>BYTE</p></li><li><p>KB</p></li><li><p>MB</p></li><li><p>GB</p></li></ul></div></div></td><td><div><div><p>The unit in which all these attributes are expressed</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Repeatable File Store Stream

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>In Memory Size</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Defines the maximum memory that the stream should use to keep data in memory. If more than that is consumed content on the disk is buffered.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Buffer Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>BYTE</p></li><li><p>KB</p></li><li><p>MB</p></li><li><p>GB</p></li></ul></div></div></td><td><div><div><p>The unit in which maxInMemorySize is expressed</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Output Parameter

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Key</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Type Classifier</strong></p></td><td><div><div><p><a href="#TypeClassifier">Type Classifier</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr></tbody></table>

## See Also

- [Salesforce Help](https://help.salesforce.com)
