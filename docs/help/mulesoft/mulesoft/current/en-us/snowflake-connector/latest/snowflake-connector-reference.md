---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 8354007abad872eeee112fc959ef6088cd7fe61ff77281601a586fc19ca863f6
title: Snowflake Connector 2.0 Reference
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/snowflake-connector/latest/snowflake-connector-reference.md
canonical_url: https://docs.mulesoft.com/snowflake-connector/latest/snowflake-connector-reference
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d7e0541278a3f75efad1ea91da1c326aeb1c1222e3093c9d01911fa64bbf9a07
description: MuleSoft Documentation Site
products:
  - Snowflake Connector
release: "2.0"
latest: true
---
---
product: Snowflake Connector
version: 2.0
is-latest-version: true
---

# Snowflake Connector 2.0 Reference

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

> [!NOTE] Where possible, we changed noninclusive terms to align with our company value of Equality.
> We maintained certain terms to avoid any effect on customer implementations.

## Snowflake Configuration

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name for this configuration. Connectors reference the configuration with this name.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Connection</strong></p></td><td><div><div><ul><li><p><a href="#key-pair-connection">Key-pair Connection</a></p></li><li><p><a href="#snowflake-config_snowflake-connection">Basic Snowflake Connection (To be deprecated)</a></p></li></ul></div></div></td><td><div><div><p>The connection types to provide to this configuration.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Expiration Policy</strong></p></td><td><div><div><p><a href="#ExpirationPolicy">Expiration Policy</a></p></div></div></td><td><div><div><p>Configures the minimum amount of time that a dynamic configuration instance can remain idle before Mule considers it eligible for expiration.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

## Key-pair Connection

For further details on how to configure key-pair authentication, refer to
[configure key-pair authentication](https://docs.snowflake.com/en/user-guide/key-pair-auth#configuring-key-pair-authentication)
Snowflake documentation.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Pooling Profile</strong></p></td><td><div><div><p><a href="#SnowflakeDbPoolingProfile">Snowflake Db Pooling Profile</a></p></div></div></td><td><div><div><p>Configures database connection pooling.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Account Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Account name provided when registering for the Snowflake account. The account name is in the <code>&lt;OrgId&gt;.&lt;AccountId&gt;</code> format. Specify the account name with a cloud region or cloud name, for example, <code>&lt;OrgId&gt;.&lt;AccountId&gt;.&lt;CloudRegion&gt;</code> or <code>&lt;OrgId&gt;.&lt;AccountId&gt;.&lt;CloudRegion&gt;.&lt;CloudName&gt;</code>.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Warehouse</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the Snowflake warehouse to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Database</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Snowflake database to connect to.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Schema</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Snowflake database schema to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>User</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Snowflake database username used to initialize the session.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Private Key File Path</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Path to the private key file used to authenticate the user. The path can be absolute, relative to the Mule runtime working directory, or a file on the application classpath, such as a file in <code>src/main/resources</code>.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Private Key Password</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Password to decrypt an encrypted private key. Only for encrypted private keys.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Role</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Role assigned to the user.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection</strong></p></td><td><div><div><p><a href="#Reconnection">Reconnection</a></p></div></div></td><td><div><div><p>When the application is deployed, a connectivity test is performed on all connectors. If set to true, deployment fails if the test doesn’t pass after exhausting the associated reconnection strategy.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

## Basic Snowflake Connection \[To be deprecated\]

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Pooling Profile</strong></p></td><td><div><div><p><a href="#SnowflakeDbPoolingProfile">Snowflake Db Pooling Profile</a></p></div></div></td><td><div><div><p>Provides a way to configure database connection pooling.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Account Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Account name that was provided when registering for the Snowflake account. The account name is in the <code>&lt;OrgId&gt;.&lt;AccountId&gt;</code> format. You can also specify the account name with a cloud region or cloud name, for example, <code>&lt;OrgId&gt;.&lt;AccountId&gt;.&lt;CloudRegion&gt;</code> or <code>&lt;OrgId&gt;.&lt;AccountId&gt;.&lt;CloudRegion&gt;.&lt;CloudName&gt;</code>.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Warehouse</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the Snowflake warehouse to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Database</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Snowflake database to connect to.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Schema</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Snowflake database schema to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>User</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Snowflake database username used to initialize the session.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Password</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Snowflake database password used to authenticate the user.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Role</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Role assigned to the user.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection</strong></p></td><td><div><div><p><a href="#Reconnection">Reconnection</a></p></div></div></td><td><div><div><p>When the application is deployed, a connectivity test is performed on all connectors. If set to true, deployment fails if the test doesn’t pass after exhausting the associated reconnection strategy.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

## Supported Operations

- [Bulk Delete](#bulkDelete)

- [Bulk Insert](#bulkInsert)

- [Bulk Update](#bulkUpdate)

- [Copy Into Location](#copyIntoLocation)

- [Copy Into Table](#copyIntoTable)

- [Copy Into Table With Transformation](#copyIntoTableWithTransformation)

- [Create Pipe](#createPipe)

- [Create Stage](#createStage)

- [Create Task](#createTask)

- [Delete](#delete)

- [Execute Ddl](#executeDdl)

- [Execute Script](#executeScript)

- [Insert](#insert)

- [Insert Multi Table](#insertMultiTable)

- [Merge](#merge)

- [Select](#select)

- [Stored Procedure](#storedProcedure)

- [Update](#update)

## Associated Sources

- [On Table Row](#Listener)

## Operations

### Bulk Delete

`<snowflake:bulk-delete>`

Enables execution of a single delete statement at various times using different parameter bindings.
Using a single database statement has performance advantages compared to executing a single
operation at various times.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Input Parameters</strong></p></td><td><div><div><p>Array of Object</p></div></div></td><td><div><div><p>A list of maps in which every list item represents a row to delete. The map contains the parameter names as keys and the value the parameter is bound to.</p></div></div></td><td><div><div><p>#[payload]</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Transactional Action</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>ALWAYS_JOIN</p></li><li><p>JOIN_IF_POSSIBLE</p></li><li><p>NOT_SUPPORTED</p></li></ul></div></div></td><td><div><div><p>Type of joining action that operations can perform for transactions.</p></div></div></td><td><div><div><p>JOIN_IF_POSSIBLE</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Query Timeout</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Indicates the minimum amount of time before the JDBC driver attempts to cancel a running statement. No timeout is used by default.</p></div></div></td><td><div><div><p>0</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Query Timeout Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>Time unit for the <strong>Query Timeout</strong> field.</p></div></div></td><td><div><div><p>SECONDS</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Fetch Size</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Indicates how many rows to fetch from the database when rows are read from a result set. This property is required when streaming is true, in which case a default value of 10 is used.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Max Rows</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Sets the limit for the maximum number of rows that any result set object generated by this message processor can contain for the given number. If the limit is exceeded, the excess rows are silently dropped.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>SQL String</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Text of the SQL query to execute.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Parameter Types</strong></p></td><td><div><div><p>Array of <a href="#ParameterType">Parameter Type</a></p></div></div></td><td><div><div><p>Optionally specifies the type of one or more of the parameters in the query. If provided, you’re not required to reference all of the parameters, but you can’t reference a parameter that isn’t present in the input values.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable that stores the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong> field.</p></div></div></td><td><div><div><p>#[payload]</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Array of Number</p></td></tr></tbody></table>

### For Configurations

- [Snowflake Configuration](#snowflake-config)

#### Throws

- SNOWFLAKE:RETRY\_EXHAUSTED

- SNOWFLAKE:CONNECTIVITY

- SNOWFLAKE:NOT\_FOUND

- SNOWFLAKE:QUERY\_EXECUTION

- SNOWFLAKE:INVALID\_CREDENTIALS

- SNOWFLAKE:INVALID\_INPUT

- SNOWFLAKE:CANNOT\_LOAD\_DRIVER

- SNOWFLAKE:UNKNOWN\_SNOWFLAKE\_ERROR

- SNOWFLAKE:DATABASE

### Bulk Insert

`<snowflake:bulk-insert>`

Enables execution of a single insert statement at various times using different parameter bindings.
Using a single database statement has performance advantages compared to executing a single update
operation at various times.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Input Parameters</strong></p></td><td><div><div><p>Array of Object</p></div></div></td><td><div><div><p>A list of maps in which every list item represents a row to insert. The map contains the parameter names as keys and the value the parameter is bound to.</p></div></div></td><td><div><div><p>#[payload]</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Transactional Action</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>ALWAYS_JOIN</p></li><li><p>JOIN_IF_POSSIBLE</p></li><li><p>NOT_SUPPORTED</p></li></ul></div></div></td><td><div><div><p>Type of joining action that operations can perform for transactions.</p></div></div></td><td><div><div><p>JOIN_IF_POSSIBLE</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Query Timeout</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Indicates the minimum amount of time before the JDBC driver attempts to cancel a running statement. No timeout is used by default.</p></div></div></td><td><div><div><p>0</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Query Timeout Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>Time unit for the <strong>Query Timeout</strong> field.</p></div></div></td><td><div><div><p>SECONDS</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Fetch Size</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Indicates how many rows to fetch from the database when rows are read from a result set. This property is required when streaming is true, in which case a default value of 10 is used.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Max Rows</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Sets the limit for the maximum number of rows that any result set object generated by the message processor can contain for the given number. If the limit is exceeded, the excess rows are silently dropped.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>SQL String</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Text of the SQL query to execute.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Parameter Types</strong></p></td><td><div><div><p>Array of <a href="#ParameterType">Parameter Type</a></p></div></div></td><td><div><div><p>Allows you to optionally specify the type of one or more of the parameters in the query. If provided, you’re not required to reference all of the parameters, but you can’t reference a parameter that isn’t present in the input values.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable that stores the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong> field.</p></div></div></td><td><div><div><p>#[payload]</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Array of Number</p></td></tr></tbody></table>

### For Configurations

- [Snowflake Configuration](#snowflake-config)

#### Throws

- SNOWFLAKE:RETRY\_EXHAUSTED

- SNOWFLAKE:CONNECTIVITY

- SNOWFLAKE:NOT\_FOUND

- SNOWFLAKE:QUERY\_EXECUTION

- SNOWFLAKE:INVALID\_CREDENTIALS

- SNOWFLAKE:INVALID\_INPUT

- SNOWFLAKE:CANNOT\_LOAD\_DRIVER

- SNOWFLAKE:UNKNOWN\_SNOWFLAKE\_ERROR

- SNOWFLAKE:DATABASE

### Bulk Update

`<snowflake:bulk-update>`

Enables execution of a single update statement at various times using different parameter bindings.
Using a single database statement has performance advantages compared to executing a single update
operation at various times.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Input Parameters</strong></p></td><td><div><div><p>Array of Object</p></div></div></td><td><div><div><p>A list of maps in which every list item represents a row to update. The map contains the parameter names as keys and the value the parameter is bound to.</p></div></div></td><td><div><div><p>#[payload]</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Transactional Action</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>ALWAYS_JOIN</p></li><li><p>JOIN_IF_POSSIBLE</p></li><li><p>NOT_SUPPORTED</p></li></ul></div></div></td><td><div><div><p>The type of joining action that operations can take regarding transactions.</p></div></div></td><td><div><div><p>JOIN_IF_POSSIBLE</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Query Timeout</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Indicates the minimum amount of time before the JDBC driver attempts to cancel a running statement. No timeout is used by default.</p></div></div></td><td><div><div><p>0</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Query Timeout Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>Time unit for the <strong>Query Timeout</strong> field.</p></div></div></td><td><div><div><p>SECONDS</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Fetch Size</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Indicates how many rows to fetch from the database when rows are read from a result set. This property is required when streaming is true, in which case a default value (<code>10</code>) is used.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Max Rows</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Sets the limit for the maximum number of rows that any result set object generated by the message processor can contain for the given number. If the limit is exceeded, the excess rows are silently dropped.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>SQL String</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Text of the SQL query to execute.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Parameter Types</strong></p></td><td><div><div><p>Array of <a href="#ParameterType">Parameter Type</a></p></div></div></td><td><div><div><p>Enables you to optionally specify the type of one or more of the parameters in the query. If provided, you’re not required to reference all of the parameters, but you can’t reference a parameter that isn’t present in the input values.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable that stores the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong> field.</p></div></div></td><td><div><div><p>#[payload]</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Array of Number</p></td></tr></tbody></table>

### For Configurations

- [Snowflake Configuration](#snowflake-config)

#### Throws

- SNOWFLAKE:RETRY\_EXHAUSTED

- SNOWFLAKE:CONNECTIVITY

- SNOWFLAKE:NOT\_FOUND

- SNOWFLAKE:QUERY\_EXECUTION

- SNOWFLAKE:INVALID\_CREDENTIALS

- SNOWFLAKE:INVALID\_INPUT

- SNOWFLAKE:CANNOT\_LOAD\_DRIVER

- SNOWFLAKE:UNKNOWN\_SNOWFLAKE\_ERROR

- SNOWFLAKE:DATABASE

### Copy Into Location

`<snowflake:copy-into-location>`

Unloads data from a table (or query) into one or more files.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Location</strong></p></td><td><div><div><p>One of:</p></div><div><ul><li><p><a href="#SnowflakeLocation">Snowflake Location</a></p></li><li><p><a href="#ExternalLocation">External Location</a></p></li></ul></div></div></td><td><div><div><p>Specifies the internal or external location where the files containing the data to load are staged.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Table Query Source</strong></p></td><td><div><div><p>One of:</p></div><div><ul><li><p><a href="#table">Table</a></p></li><li><p><a href="#query">Query</a></p></li></ul></div></div></td><td><div><div><p>Specifies the table or query used as the source of the data to unload.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>File Format</strong></p></td><td><div><div><p>One of:</p></div><div><ul><li><p><a href="#DefinitionByNameForCopyIntoLocation">Definition By Name For Copy Into Location</a></p></li><li><p><a href="#DefinitionByTypeForCopyIntoLocation">Definition By Type For Copy Into Location</a></p></li></ul></div></div></td><td><div><div><p>Specifies the format of the data files to load.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Include Header</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Specifies whether to include the table column headings in the output files.</p></div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Transactional Action</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>ALWAYS_JOIN</p></li><li><p>JOIN_IF_POSSIBLE</p></li><li><p>NOT_SUPPORTED</p></li></ul></div></div></td><td><div><div><p>Type of joining action that operations can perform for transactions.</p></div></div></td><td><div><div><p>JOIN_IF_POSSIBLE</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Overwrite</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Boolean that specifies whether the COPY command overwrites existing files with matching names in the location where the files are stored.</p></div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Single</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Boolean that specifies whether to generate a single file or multiple files. If <code>false</code>, a filename prefix must be included in the path.</p></div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Max File Size</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Number (&gt; 0) that specifies the upper size limit (in bytes) of each file to generate in parallel per thread.</p></div></div></td><td><div><div><p>16000000</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Include Query Id</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Boolean that specifies whether to uniquely identify unloaded files by including a universally unique identifier (UUID) in the filenames of unloaded data files.</p></div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Detailed Output</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Specifies whether to load data into columns in the target table that match corresponding columns represented in the data.</p></div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable that stores the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong> field.</p></div></div></td><td><div><div><p>#[payload]</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>Retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Array of Object</p></td></tr></tbody></table>

### For Configurations

- [Snowflake Configuration](#snowflake-config)

#### Throws

- SNOWFLAKE:RETRY\_EXHAUSTED

- SNOWFLAKE:CONNECTIVITY

- SNOWFLAKE:NOT\_FOUND

- SNOWFLAKE:QUERY\_EXECUTION

- SNOWFLAKE:INVALID\_CREDENTIALS

- SNOWFLAKE:INVALID\_INPUT

- SNOWFLAKE:CANNOT\_LOAD\_DRIVER

- SNOWFLAKE:UNKNOWN\_SNOWFLAKE\_ERROR

- SNOWFLAKE:DATABASE

### Copy Into Table

`<snowflake:copy-into-table>`

Loads data from staged files to an existing table. The files must already be staged in one of the
following locations:

- Named internal stage (or table/user stage). Files can be staged using the PUT command.

- Named external stage that references an external location (Amazon S3, Google Cloud Storage, or
  Microsoft Azure).

- External location (Amazon S3, Google Cloud Storage, or Microsoft Azure).

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Destination Table Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Specifies the name of the table into which data is loaded.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Location</strong></p></td><td><div><div><p>One of:</p></div><div><ul><li><p><a href="#SnowflakeLocation">Snowflake Location</a></p></li><li><p><a href="#ExternalLocation">External Location</a></p></li></ul></div></div></td><td><div><div><p>Specifies the internal or external location where the files containing the data to be loaded are staged.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Files</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div><div><p>Specifies a list of one or more files to load from a staged internal or external location.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Pattern</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Specifies the file names or paths to match based on a regex pattern.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>File Format</strong></p></td><td><div><div><p>One of:</p></div><div><ul><li><p><a href="#DefinitionByNameForCopyIntoTable">Definition By Name For Copy Into Table</a></p></li><li><p><a href="#DefinitionByTypeForCopyIntoTable">Definition By Type For Copy Into Table</a></p></li></ul></div></div></td><td><div><div><p>Specifies the format of the data files to load.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Validation Mode</strong></p></td><td><div><div><p>One of:</p></div><div><ul><li><p><a href="#ValidationModeReturnErrors">Validation Mode Return Errors</a></p></li><li><p><a href="#ValidationModeReturnMaxRows">Validation Mode Return Max Rows</a></p></li></ul></div></div></td><td><div><div><p>Specifies that the load operation should only validate data and return the results based on validation options rather than loading data into the specified table.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Transactional Action</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>ALWAYS_JOIN</p></li><li><p>JOIN_IF_POSSIBLE</p></li><li><p>NOT_SUPPORTED</p></li></ul></div></div></td><td><div><div><p>Type of joining action that operations can perform for transactions.</p></div></div></td><td><div><div><p>JOIN_IF_POSSIBLE</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>On Error</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Action to perform when an error is seen while loading data from a file.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Size Limit</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Maximum size in bytes of data to load with a given copy statement.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Purge</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Specifies whether to remove the data files from the stage automatically after the data is loaded successfully.</p></div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Return Failed Only</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Specifies whether to return only files that have failed to load in the statement result.</p></div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Match By Column Name</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>CASE_SENSITIVE</p></li><li><p>CASE_INSENSITIVE</p></li><li><p>NONE</p></li></ul></div></div></td><td><div><div><p>Specifies whether to load data into columns in the target table that match corresponding columns represented in the data.</p></div></div></td><td><div><div><p>NONE</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Enforce Length</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Specifies whether to truncate text strings that exceed the target column length.</p></div></div></td><td><div><div><p>true</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Truncate Columns</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Specifies whether to truncate text strings that exceed the target column length.</p></div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Force</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>If <code>true</code>, loads all files, regardless of whether they’ve been loaded previously and have not changed since they were loaded.</p></div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Load Uncertain Files</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Specifies to load files for which the load status is unknown.</p></div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable that stores the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong> field.</p></div></div></td><td><div><div><p>#[payload]</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Array of Object</p></td></tr></tbody></table>

### For Configurations

- [Snowflake Configuration](#snowflake-config)

#### Throws

- SNOWFLAKE:RETRY\_EXHAUSTED

- SNOWFLAKE:CONNECTIVITY

- SNOWFLAKE:NOT\_FOUND

- SNOWFLAKE:QUERY\_EXECUTION

- SNOWFLAKE:INVALID\_CREDENTIALS

- SNOWFLAKE:INVALID\_INPUT

- SNOWFLAKE:CANNOT\_LOAD\_DRIVER

- SNOWFLAKE:UNKNOWN\_SNOWFLAKE\_ERROR

- SNOWFLAKE:DATABASE

### Copy Into Table With Transformation

`<snowflake:copy-into-table-with-transformation>`

Loads data from staged files to an existing table. The files must already be staged in one of the
following locations:

- Named internal stage (or table/user stage). Files can be staged using the PUT command.

- Named external stage that references an external location (Amazon S3, Google Cloud Storage, or
  Microsoft Azure).

- External location (Amazon S3, Google Cloud Storage, or Microsoft Azure).

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Destination Table Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Specifies the name of the table into which data is loaded.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Column Names</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div><div><p>Specifies an explicit list of table columns (separated by commas) into which you want to insert data.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Transformation Select SQL</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Specifies an explicit set of fields or columns (separated by commas) to load from the staged data files.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Stage Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Specifies the internal or external location where the files containing the data to be loaded are staged.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Stage Alias</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Specifies an optional alias for the FROM value (for example <code>d</code> in <code>COPY INTO t1 (c1) FROM (SELECT d.$1 FROM @mystage/file1.csv.gz d));</code>).</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Files</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div><div><p>Specifies a list of one or more files to load from a staged internal or external location.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Pattern</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Specifies the file names or paths to match based on a regular expression pattern.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>File Format</strong></p></td><td><div><div><p>One of:</p></div><div><ul><li><p><a href="#DefinitionByNameForCopyIntoTable">Definition By Name For Copy Into Table</a></p></li><li><p><a href="#DefinitionByTypeForCopyIntoTable">Definition By Type For Copy Into Table</a></p></li></ul></div></div></td><td><div><div><p>Specifies the format of the data files to load.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Transactional Action</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>ALWAYS_JOIN</p></li><li><p>JOIN_IF_POSSIBLE</p></li><li><p>NOT_SUPPORTED</p></li></ul></div></div></td><td><div><div><p>Type of joining action that operations can perform for transactions.</p></div></div></td><td><div><div><p>JOIN_IF_POSSIBLE</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>On Error</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Action to perform when an error is seen while loading data from a file.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Size Limit</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Maximum size in bytes of data to be loaded with a given copy statement.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Purge</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Specifies whether to remove the data files from the stage automatically after the data is loaded successfully.</p></div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Return Failed Only</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Specifies whether to return only files that have failed to load in the statement result.</p></div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Match By Column Name</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>CASE_SENSITIVE</p></li><li><p>CASE_INSENSITIVE</p></li><li><p>NONE</p></li></ul></div></div></td><td><div><div><p>Specifies whether to load data into columns in the target table that match corresponding columns represented in the data.</p></div></div></td><td><div><div><p>NONE</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Enforce Length</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Specifies whether to truncate text strings that exceed the target column length.</p></div></div></td><td><div><div><p>true</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Truncate Columns</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Specifies whether to truncate text strings that exceed the target column length.</p></div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Force</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>If true, loads all files, regardless of whether they’ve been loaded previously and have not changed since they were loaded.</p></div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Load Uncertain Files</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Specifies to load files for which the load status is unknown.</p></div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable that stores the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong> field.</p></div></div></td><td><div><div><p>#[payload]</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Array of Object</p></td></tr></tbody></table>

### For Configurations

- [Snowflake Configuration](#snowflake-config)

#### Throws

- SNOWFLAKE:RETRY\_EXHAUSTED

- SNOWFLAKE:CONNECTIVITY

- SNOWFLAKE:NOT\_FOUND

- SNOWFLAKE:QUERY\_EXECUTION

- SNOWFLAKE:INVALID\_CREDENTIALS

- SNOWFLAKE:INVALID\_INPUT

- SNOWFLAKE:CANNOT\_LOAD\_DRIVER

- SNOWFLAKE:UNKNOWN\_SNOWFLAKE\_ERROR

- SNOWFLAKE:DATABASE

### Create Pipe

`<snowflake:create-pipe>`

Creates a new pipe in the system for defining the COPY INTO <table> statement used by Snowpipe to
load data from an ingestion queue into tables.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Pipe Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Specifies the identifier for the pipe; must be unique for the schema in which the pipe is created.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Copy Statement</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Specifies the statement used to load data from queued files into a Snowflake table. This statement serves as the text/definition for the pipe and is displayed in the SHOW PIPES output.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Replace Existing Pipe</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Specifies if an already existing pipe should be overwritten by the one being created.</p></div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>If Not Exists</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Specifies if the pipe should be created if there isn’t already an existing pipe with the same name.</p></div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Auto Ingest</strong></p></td><td><div><div><p>One of:</p></div><div><ul><li><p><a href="#true">True</a></p></li><li><p>false</p></li></ul></div></div></td><td><div><div><p>Specifies whether data should be automatically loaded from the specified external stage and optional path when event notifications are received from a configured message service.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Comment</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Specifies a comment for the pipe.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Transactional Action</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>ALWAYS_JOIN</p></li><li><p>JOIN_IF_POSSIBLE</p></li><li><p>NOT_SUPPORTED</p></li></ul></div></div></td><td><div><div><p>The type of joining action that operations can perform for transactions.</p></div></div></td><td><div><div><p>JOIN_IF_POSSIBLE</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable that stores the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong> field.</p></div></div></td><td><div><div><p>#[payload]</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Boolean</p></td></tr></tbody></table>

### For Configurations

- [Snowflake Configuration](#snowflake-config)

#### Throws

- SNOWFLAKE:RETRY\_EXHAUSTED

- SNOWFLAKE:CONNECTIVITY

- SNOWFLAKE:NOT\_FOUND

- SNOWFLAKE:QUERY\_EXECUTION

- SNOWFLAKE:INVALID\_CREDENTIALS

- SNOWFLAKE:INVALID\_INPUT

- SNOWFLAKE:CANNOT\_LOAD\_DRIVER

- SNOWFLAKE:UNKNOWN\_SNOWFLAKE\_ERROR

- SNOWFLAKE:DATABASE

### Create Stage

`<snowflake:create-stage>`

Creates a new named stage to use for loading data from files into Snowflake tables and unloading
data from tables into files.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Stage Location</strong></p></td><td><div><div><p>One of:</p></div><div><ul><li><p><a href="#InternalStageLocation">Internal Stage Location</a></p></li><li><p><a href="#ExternalStageLocation">External Stage Location</a></p></li></ul></div></div></td><td><div><div><p>Snowflake internal or external location to create the stage.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>If Not Exists</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Specifies if the stage should not be created if there is already an existing stage with the same name.</p></div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Replace Already Existing Stage</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Specifies if an already existing stage should be overwritten by the one being created.</p></div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Is Temporary</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Specifies whether or not the stage being created is temporary.</p></div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>File Format</strong></p></td><td><div><div><p>One of:</p></div><div><ul><li><p><a href="#FileFormatDefinitionByName">File Format Definition By Name</a></p></li><li><p><a href="#FileFormatDefinitionByTypeOptions">File Format Definition By Type Options</a></p></li></ul></div></div></td><td><div><div><p>Specifies the type of files for the stage.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Comment</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Specifies a comment for the stage.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Transactional Action</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>ALWAYS_JOIN</p></li><li><p>JOIN_IF_POSSIBLE</p></li><li><p>NOT_SUPPORTED</p></li></ul></div></div></td><td><div><div><p>The type of joining action that operations can perform for transactions.</p></div></div></td><td><div><div><p>JOIN_IF_POSSIBLE</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>On Error</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Action to perform when an error is seen while loading data from a file.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Size Limit</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Maximum size in bytes of data to load with a given copy statement.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Purge</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Specifies whether to remove the data files from the stage automatically after the data is loaded successfully.</p></div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Return Failed Only</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Specifies whether to return only files that have failed to load in the statement result.</p></div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Match By Column Name</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>CASE_SENSITIVE</p></li><li><p>CASE_INSENSITIVE</p></li><li><p>NONE</p></li></ul></div></div></td><td><div><div><p>Specifies whether to load data into columns in the target table that match corresponding columns represented in the data.</p></div></div></td><td><div><div><p>NONE</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Enforce Length</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Specifies whether to truncate text strings that exceed the target column length.</p></div></div></td><td><div><div><p>true</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Truncate Columns</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Specifies whether to truncate text strings that exceed the target column length.</p></div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Force Load</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>If <code>true</code>, loads all files, regardless of whether they’ve been loaded previously and have not changed since they were loaded.</p></div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable that stores the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong> field.</p></div></div></td><td><div><div><p>#[payload]</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Boolean</p></td></tr></tbody></table>

### For Configurations

- [Snowflake Configuration](#snowflake-config)

#### Throws

- SNOWFLAKE:RETRY\_EXHAUSTED

- SNOWFLAKE:CONNECTIVITY

- SNOWFLAKE:NOT\_FOUND

- SNOWFLAKE:QUERY\_EXECUTION

- SNOWFLAKE:INVALID\_CREDENTIALS

- SNOWFLAKE:INVALID\_INPUT

- SNOWFLAKE:CANNOT\_LOAD\_DRIVER

- SNOWFLAKE:UNKNOWN\_SNOWFLAKE\_ERROR

- SNOWFLAKE:DATABASE

### Create Task

`<snowflake:create-task>`

Creates a new named external stage to use for:

- Loading data from files into Snowflake tables

- Unloading data from tables into files

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Task Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Specifies the name of the task; must be unique for the schema in which the task is created.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Warehouse Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Specifies the name of the warehouse.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Sql</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Specifies the query to run.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Replace Existing Task</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Specifies if an existing task should be overwritten by the one being created.</p></div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>If Not Exists</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Specifies if the task should be created if there isn’t already an existing task with the same name.</p></div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Session Parameters</strong></p></td><td><div><div><p>Object</p></div></div></td><td><div><div><p>Specifies the session parameters to set for the session when the task runs.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Run Timeout</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Specifies a time limit in milliseconds on a single task run before it times out.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Copy Grants</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Specifies whether access permissions from the original task should be retained when cloning or replacing an existing task.</p></div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Comment</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Specifies a comment for the task.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>After Task</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Specifies the name of a predecessor task which would trigger the created task whenever the predecessor task is run.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>When</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>SQL expression to determine whether a task should run.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Transactional Action</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>ALWAYS_JOIN</p></li><li><p>JOIN_IF_POSSIBLE</p></li><li><p>NOT_SUPPORTED</p></li></ul></div></div></td><td><div><div><p>The type of joining action that operations can perform for transactions.</p></div></div></td><td><div><div><p>JOIN_IF_POSSIBLE</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Schedule Option Cron Expression</strong></p></td><td><div><div><p><a href="#ScheduleOptionCronExpression">Schedule Option Cron Expression</a></p></div></div></td><td><div><div><p>Specifies a cron expression and time zone for periodically running the task. Supports a subset of standard cron utility syntax.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Schedule Option Time Interval</strong></p></td><td><div><div><p><a href="#ScheduleOptionTimeInterval">Schedule Option Time Interval</a></p></div></div></td><td><div><div><p>Specifies an interval (in minutes) of wait time inserted between runs of the task. Accepts positive integers only.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable that stores the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong> field.</p></div></div></td><td><div><div><p>#[payload]</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Boolean</p></td></tr></tbody></table>

### For Configurations

- [Snowflake Configuration](#snowflake-config)

#### Throws

- SNOWFLAKE:RETRY\_EXHAUSTED

- SNOWFLAKE:CONNECTIVITY

- SNOWFLAKE:NOT\_FOUND

- SNOWFLAKE:QUERY\_EXECUTION

- SNOWFLAKE:INVALID\_CREDENTIALS

- SNOWFLAKE:INVALID\_INPUT

- SNOWFLAKE:CANNOT\_LOAD\_DRIVER

- SNOWFLAKE:UNKNOWN\_SNOWFLAKE\_ERROR

- SNOWFLAKE:DATABASE

### Delete

`<snowflake:delete>`

Removes data from a table using an optional WHERE clause and/or additional tables.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Transactional Action</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>ALWAYS_JOIN</p></li><li><p>JOIN_IF_POSSIBLE</p></li><li><p>NOT_SUPPORTED</p></li></ul></div></div></td><td><div><div><p>The type of joining action that operations can perform for transactions.</p></div></div></td><td><div><div><p>JOIN_IF_POSSIBLE</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Query Timeout</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Indicates the minimum amount of time before the JDBC driver attempts to cancel a running statement. No timeout is used by default.</p></div></div></td><td><div><div><p>0</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Query Timeout Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>Time unit for the <strong>Query Timeout</strong> field.</p></div></div></td><td><div><div><p>SECONDS</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Fetch Size</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Indicates how many rows to fetch from the database when rows are read from a result set. This property is required when streaming is true, in which case a default value of 10 is used.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Max Rows</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Sets the limit for the maximum number of rows that any result set object generated by the message processor can contain for the given number. If the limit is exceeded, the excess rows are silently dropped.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>SQL String</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Text of the SQL query to execute.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Parameter Types</strong></p></td><td><div><div><p>Array of <a href="#ParameterType">Parameter Type</a></p></div></div></td><td><div><div><p>Optionally specify the type of one or more of the parameters in the query. If provided, you’re not required to reference all of the parameters, but you can’t reference a parameter that isn’t present in the input values.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Input Parameters</strong></p></td><td><div><div><p>Object</p></div></div></td><td><div><div><p>Map in which keys are the name of an input parameter to set on the JDBC prepared statement. Reference each parameter in the SQL text using a colon as the prefix, for example where <code>ID = :myParamName</code>. The map’s values will contain the actual assignation for each parameter.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable that stores the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong> field.</p></div></div></td><td><div><div><p>#[payload]</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Number</p></td></tr></tbody></table>

### For Configurations

- [Snowflake Configuration](#snowflake-config)

#### Throws

- SNOWFLAKE:RETRY\_EXHAUSTED

- SNOWFLAKE:CONNECTIVITY

- SNOWFLAKE:NOT\_FOUND

- SNOWFLAKE:QUERY\_EXECUTION

- SNOWFLAKE:INVALID\_CREDENTIALS

- SNOWFLAKE:INVALID\_INPUT

- SNOWFLAKE:CANNOT\_LOAD\_DRIVER

- SNOWFLAKE:UNKNOWN\_SNOWFLAKE\_ERROR

- SNOWFLAKE:DATABASE

### Execute Ddl

`<snowflake:execute-ddl>`

Data Definition Language (DDL) commands are used to create, manipulate, and modify objects in
Snowflake, such as users, virtual warehouses, databases, schemas, tables, views, columns, functions,
and stored procedures.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>SQL String</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>SQL DDL statement to execute.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Transactional Action</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>ALWAYS_JOIN</p></li><li><p>JOIN_IF_POSSIBLE</p></li><li><p>NOT_SUPPORTED</p></li></ul></div></div></td><td><div><div><p>The type of joining action that operations can perform for transactions.</p></div></div></td><td><div><div><p>JOIN_IF_POSSIBLE</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Query Timeout</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Indicates the minimum amount of time before the JDBC driver attempts to cancel a running statement. No timeout is used by default.</p></div></div></td><td><div><div><p>0</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Query Timeout Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>Time unit for the <strong>Query Timeout</strong> field.</p></div></div></td><td><div><div><p>SECONDS</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Fetch Size</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Indicates how many rows to fetch from the database when rows are read from a result set. This property is required when streaming is true, in which case a default value of 10 is used.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Max Rows</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Sets the limit for the maximum number of rows that any result set object generated by the message processor can contain for the given number. If the limit is exceeded, the excess rows are silently dropped.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable that stores the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong> field.</p></div></div></td><td><div><div><p>#[payload]</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Number</p></td></tr></tbody></table>

### For Configurations

- [Snowflake Configuration](#snowflake-config)

#### Throws

- SNOWFLAKE:RETRY\_EXHAUSTED

- SNOWFLAKE:CONNECTIVITY

- SNOWFLAKE:NOT\_FOUND

- SNOWFLAKE:QUERY\_EXECUTION

- SNOWFLAKE:INVALID\_CREDENTIALS

- SNOWFLAKE:INVALID\_INPUT

- SNOWFLAKE:CANNOT\_LOAD\_DRIVER

- SNOWFLAKE:UNKNOWN\_SNOWFLAKE\_ERROR

- SNOWFLAKE:DATABASE

### Execute Script

`<snowflake:execute-script>`

Executes a SQL script in one single database statement. The script is executed as provided by the
user, without any parameter binding.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Transactional Action</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>ALWAYS_JOIN</p></li><li><p>JOIN_IF_POSSIBLE</p></li><li><p>NOT_SUPPORTED</p></li></ul></div></div></td><td><div><div><p>The type of joining action that operations can perform for transactions.</p></div></div></td><td><div><div><p>JOIN_IF_POSSIBLE</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>SQL Query Text</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Script Path</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Query Timeout</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Indicates the minimum amount of time before the JDBC driver attempts to cancel a running statement. No timeout is used by default.</p></div></div></td><td><div><div><p>0</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Query Timeout Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>Time unit for the <strong>Query Timeout</strong> field.</p></div></div></td><td><div><div><p>SECONDS</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Fetch Size</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Indicates how many rows to fetch from the database when rows are read from a result set. This property is required when streaming is true, in which case a default value of 10 is used.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Max Rows</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Sets the limit for the maximum number of rows that any result set object generated by the message processor can contain for the given number. If the limit is exceeded, the excess rows are silently dropped.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable that stores the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong> field.</p></div></div></td><td><div><div><p>#[payload]</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Array of Number</p></td></tr></tbody></table>

### For Configurations

- [Snowflake Configuration](#snowflake-config)

#### Throws

- SNOWFLAKE:RETRY\_EXHAUSTED

- SNOWFLAKE:CONNECTIVITY

### Insert

`<snowflake:insert>`

Updates a table by inserting one or more rows into the table. The values inserted into each column
in the table can be explicitly specified or they can be the results of a query.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Transactional Action</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>ALWAYS_JOIN</p></li><li><p>JOIN_IF_POSSIBLE</p></li><li><p>NOT_SUPPORTED</p></li></ul></div></div></td><td><div><div><p>The type of joining action that operations can perform for transactions.</p></div></div></td><td><div><div><p>JOIN_IF_POSSIBLE</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Query Timeout</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Indicates the minimum amount of time before the JDBC driver attempts to cancel a running statement. No timeout is used by default.</p></div></div></td><td><div><div><p>0</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Query Timeout Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>Time unit for the <strong>Query Timeout</strong> field.</p></div></div></td><td><div><div><p>SECONDS</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Fetch Size</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Indicates how many rows to fetch from the database when rows are read from a result set. This property is required when streaming is true, in which case a default value of 10 is used.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Max Rows</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Sets the limit for the maximum number of rows that any result set object generated by the message processor can contain for the given number. If the limit is exceeded, the excess rows are silently dropped.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>SQL String</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Text of the SQL query to execute.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Parameter Types</strong></p></td><td><div><div><p>Array of <a href="#ParameterType">Parameter Type</a></p></div></div></td><td><div><div><p>Optionally specify the type of one or more of the parameters in the query. If provided, you’re not required to reference all of the parameters, but you can’t reference a parameter that isn’t present in the input values.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Input Parameters</strong></p></td><td><div><div><p>Object</p></div></div></td><td><div><div><p>Map in which keys are the name of an input parameter to set on the JDBC prepared statement. Reference each parameter in the SQL text using a colon as the prefix, for example where <code>ID = :myParamName</code>. The map’s values will contain the actual assignation for each parameter.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Auto Generate Keys</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Indicates when to make auto-generated keys available for retrieval.</p></div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Auto Generated Keys Column Indexes</strong></p></td><td><div><div><p>Array of Number</p></div></div></td><td><div><div><p>List of column indexes that indicates which auto-generated keys to make available for retrieval.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Auto Generated Keys Column Names</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div><div><p>List of column names that indicates which auto-generated keys to make available for retrieval.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable that stores the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong> field.</p></div></div></td><td><div><div><p>#[payload]</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p><a href="#StatementResult">Statement Result</a></p></td></tr></tbody></table>

### For Configurations

- [Snowflake Configuration](#snowflake-config)

#### Throws

- SNOWFLAKE:RETRY\_EXHAUSTED

- SNOWFLAKE:CONNECTIVITY

### Insert Multi Table

`<snowflake:insert-multi-table>`

Updates multiple tables by inserting one or more rows with column values (from a query) into the
tables. Supports both unconditional and conditional inserts.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Insert Into Multi Table Parameters</strong></p></td><td><div><div><p>One of:</p></div><div><ul><li><p><a href="#Conditional">Conditional</a></p></li><li><p><a href="#Unconditional">Unconditional</a></p></li></ul></div></div></td><td><div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Transactional Action</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>ALWAYS_JOIN</p></li><li><p>JOIN_IF_POSSIBLE</p></li><li><p>NOT_SUPPORTED</p></li></ul></div></div></td><td><div><div><p>Type of joining action that operations can perform for transactions.</p></div></div></td><td><div><div><p>JOIN_IF_POSSIBLE</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable that stores the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong> field.</p></div></div></td><td><div><div><p>#[payload]</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Boolean</p></td></tr></tbody></table>

### For Configurations

- [Snowflake Configuration](#snowflake-config)

#### Throws

- SNOWFLAKE:RETRY\_EXHAUSTED

- SNOWFLAKE:CONNECTIVITY

### Merge

`<snowflake:merge>`

Inserts, updates, and deletes values in a table based on values in a second table or a subquery.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Target Table</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Specifies the table to merge.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Source</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Specifies the table or subquery to join with the target table.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Join Expr</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Specifies the expression on which to join the target table and source.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Match Clauses</strong></p></td><td><div><div><p>Array of One of:</p></div><div><ul><li><p><a href="#NotMatchedInsertClause">Not Matched Insert Clause</a></p></li><li><p><a href="#MatchedUpdateClause">Matched Update Clause</a></p></li><li><p><a href="#MatchedDeleteClause">Matched Delete Clause</a></p></li></ul></div></div></td><td><div><div><p>Specifies a list of clauses and actions to perform when a match occurs or does not occur.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Transactional Action</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>ALWAYS_JOIN</p></li><li><p>JOIN_IF_POSSIBLE</p></li><li><p>NOT_SUPPORTED</p></li></ul></div></div></td><td><div><div><p>Type of joining action that operations can perform for transactions.</p></div></div></td><td><div><div><p>JOIN_IF_POSSIBLE</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable that stores the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong> field.</p></div></div></td><td><div><div><p>#[payload]</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Boolean</p></td></tr></tbody></table>

### For Configurations

- [Snowflake Configuration](#snowflake-config)

#### Throws

- SNOWFLAKE:RETRY\_EXHAUSTED

- SNOWFLAKE:CONNECTIVITY

- SNOWFLAKE:NOT\_FOUND

- SNOWFLAKE:QUERY\_EXECUTION

- SNOWFLAKE:INVALID\_CREDENTIALS

- SNOWFLAKE:INVALID\_INPUT

- SNOWFLAKE:CANNOT\_LOAD\_DRIVER

- SNOWFLAKE:UNKNOWN\_SNOWFLAKE\_ERROR

- SNOWFLAKE:DATABASE

### Select

`<snowflake:select>`

SELECT can be used in both a statement and a clause within a SELECT statement. As a statement, the
SELECT statement is the most commonly executed SQL statement; it queries the database and retrieves
a set of rows. As a clause, SELECT defines the set of columns returned by a query.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Transactional Action</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>ALWAYS_JOIN</p></li><li><p>JOIN_IF_POSSIBLE</p></li><li><p>NOT_SUPPORTED</p></li></ul></div></div></td><td><div><div><p>Type of joining action that operations can perform for transactions.</p></div></div></td><td><div><div><p>JOIN_IF_POSSIBLE</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Streaming Strategy</strong></p></td><td><div><div><ul><li><p><a href="#repeatable-in-memory-iterable">Repeatable In Memory Iterable</a></p></li><li><p><a href="#repeatable-file-store-iterable">Repeatable File Store Iterable</a></p></li><li><p>non-repeatable-iterable</p></li></ul></div></div></td><td><div><div><p>Configures how Mule processes streams. The default is to use repeatable streams.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Query Timeout</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Indicates the minimum amount of time before the JDBC driver attempts to cancel a running statement. No timeout is used by default.</p></div></div></td><td><div><div><p>0</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Query Timeout Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>Time unit for the <strong>Query Timeout</strong> field.</p></div></div></td><td><div><div><p>SECONDS</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Fetch Size</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Indicates how many rows to fetch from the database when rows are read from a result set. This property is required when streaming is true, in which case a default value of 10 is used.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Max Rows</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Sets the limit for the maximum number of rows that any result set object generated by the message processor can contain for the given number. If the limit is exceeded, the excess rows are silently dropped.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>SQL String</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Text of the SQL query to execute.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Parameter Types</strong></p></td><td><div><div><p>Array of <a href="#ParameterType">Parameter Type</a></p></div></div></td><td><div><div><p>Optionally specify the type of one or more of the parameters in the query. If provided, you’re not required to reference all of the parameters, but you can’t reference a parameter that isn’t present in the input values.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Input Parameters</strong></p></td><td><div><div><p>Object</p></div></div></td><td><div><div><p>Map in which keys are the name of an input parameter to set on the JDBC prepared statement. Reference each parameter in the SQL text using a colon as the prefix, for example where <code>ID = :myParamName</code>. The map’s values will contain the actual assignation for each parameter.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable that stores the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong> field.</p></div></div></td><td><div><div><p>#[payload]</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Array of Object</p></td></tr></tbody></table>

### For Configurations

- [Snowflake Configuration](#snowflake-config)

#### Throws

- SNOWFLAKE:CONNECTIVITY

- SNOWFLAKE:NOT\_FOUND

- SNOWFLAKE:QUERY\_EXECUTION

- SNOWFLAKE:INVALID\_CREDENTIALS

- SNOWFLAKE:INVALID\_INPUT

- SNOWFLAKE:CANNOT\_LOAD\_DRIVER

- SNOWFLAKE:UNKNOWN\_SNOWFLAKE\_ERROR

- SNOWFLAKE:DATABASE

### Stored Procedure

`<snowflake:stored-procedure>`

Invokes a stored procedure on the database. When the stored procedure returns one or more result set
instances, streaming is automatically applied to avoid preemptive consumption of such results, which
can lead to performance and memory issues.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Transactional Action</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>ALWAYS_JOIN</p></li><li><p>JOIN_IF_POSSIBLE</p></li><li><p>NOT_SUPPORTED</p></li></ul></div></div></td><td><div><div><p>The type of joining action that operations can perform for transactions.</p></div></div></td><td><div><div><p>JOIN_IF_POSSIBLE</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Streaming Strategy</strong></p></td><td><div><div><ul><li><p><a href="#repeatable-in-memory-stream">Repeatable In Memory Stream</a></p></li><li><p><a href="#repeatable-file-store-stream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><div><div><p>Configures how Mule processes streams. The default is to use repeatable streams.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Query Timeout</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Indicates the minimum amount of time before the JDBC driver attempts to cancel a running statement. No timeout is used by default.</p></div></div></td><td><div><div><p>0</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Query Timeout Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>Time unit for the <strong>Query Timeout</strong> field.</p></div></div></td><td><div><div><p>SECONDS</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Fetch Size</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Indicates how many rows to fetch from the database when rows are read from a result set. This property is required when streaming is true, in which case a default value of 10 is used.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Max Rows</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Sets the limit for the maximum number of rows that any result set object generated by the message processor can contain for the given number. If the limit is exceeded, the excess rows are silently dropped.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>SQL String</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Text of the SQL query to execute.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Parameter Types</strong></p></td><td><div><div><p>Array of <a href="#ParameterType">Parameter Type</a></p></div></div></td><td><div><div><p>Optionally specify the type of one or more of the parameters in the query. If provided, you’re not required to reference all of the parameters, but you can’t reference a parameter that isn’t present in the input values.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Input Parameters</strong></p></td><td><div><div><p>Object</p></div></div></td><td><div><div><p>Map in which keys are the name of an input parameter to set on the JDBC prepared statement. Reference each parameter in the SQL text using a colon as the prefix, for example where <code>ID = :myParamName</code>. The map’s values will contain the actual assignation for each parameter.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Auto Generate Keys</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Indicates when to make auto-generated keys available for retrieval.</p></div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Auto Generated Keys Column Indexes</strong></p></td><td><div><div><p>Array of Number</p></div></div></td><td><div><div><p>List of column indexes that indicates which auto-generated keys to make available for retrieval.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Auto Generated Keys Column Names</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div><div><p>List of column names that indicates which auto-generated keys should be made available for retrieval.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable that stores the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong> field.</p></div></div></td><td><div><div><p>#[payload]</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Object</p></td></tr></tbody></table>

### For Configurations

- [Snowflake Configuration](#snowflake-config)

#### Throws

- SNOWFLAKE:RETRY\_EXHAUSTED

- SNOWFLAKE:CONNECTIVITY

- SNOWFLAKE:NOT\_FOUND

- SNOWFLAKE:QUERY\_EXECUTION

- SNOWFLAKE:INVALID\_CREDENTIALS

- SNOWFLAKE:INVALID\_INPUT

- SNOWFLAKE:CANNOT\_LOAD\_DRIVER

- SNOWFLAKE:UNKNOWN\_SNOWFLAKE\_ERROR

- SNOWFLAKE:DATABASE

### Update

`<snowflake:update>`

Updates specified rows in the target table with new values.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Transactional Action</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>ALWAYS_JOIN</p></li><li><p>JOIN_IF_POSSIBLE</p></li><li><p>NOT_SUPPORTED</p></li></ul></div></div></td><td><div><div><p>Type of joining action that operations can perform for transactions.</p></div></div></td><td><div><div><p>JOIN_IF_POSSIBLE</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Query Timeout</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Indicates the minimum amount of time before the JDBC driver attempts to cancel a running statement. No timeout is used by default.</p></div></div></td><td><div><div><p>0</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Query Timeout Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>Time unit for the <strong>Query Timeout</strong> field.</p></div></div></td><td><div><div><p>SECONDS</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Fetch Size</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Indicates how many rows to fetch from the database when rows are read from a resultSet. This property is required when streaming is true, in which case a default value of 10 is used.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Max Rows</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Sets the limit for the maximum number of rows that any Result set object generated by the message processor can contain for the given number. If the limit is exceeded, the excess rows are silently dropped.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>SQL String</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Text of the SQL query to execute.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Parameter Types</strong></p></td><td><div><div><p>Array of <a href="#ParameterType">Parameter Type</a></p></div></div></td><td><div><div><p>Optionally specify the type of one or more of the parameters in the query. If provided, you’re not required to reference all of the parameters, but you can’t reference a parameter that’s not present in the input values.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Input Parameters</strong></p></td><td><div><div><p>Object</p></div></div></td><td><div><div><p>Map in which keys are the name of an input parameter to set on the JDBC prepared statement. Reference each parameter in the SQL text using a colon as the prefix, for example where <code>ID = :myParamName</code>. The map’s values will contain the actual assignation for each parameter.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Auto Generate Keys</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Indicates when to make auto-generated keys available for retrieval.</p></div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Auto Generated Keys Column Indexes</strong></p></td><td><div><div><p>Array of Number</p></div></div></td><td><div><div><p>List of column indexes that indicates which auto-generated keys to make available for retrieval.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Auto Generated Keys Column Names</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div><div><p>List of column names that indicates which auto-generated keys to make available for retrieval.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable that stores the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong> field.</p></div></div></td><td><div><div><p>#[payload]</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p><a href="#StatementResult">Statement Result</a></p></td></tr></tbody></table>

### For Configurations

- [Snowflake Configuration](#snowflake-config)

#### Throws

- SNOWFLAKE:RETRY\_EXHAUSTED

- SNOWFLAKE:CONNECTIVITY

- SNOWFLAKE:NOT\_FOUND

- SNOWFLAKE:QUERY\_EXECUTION

- SNOWFLAKE:INVALID\_CREDENTIALS

- SNOWFLAKE:INVALID\_INPUT

- SNOWFLAKE:CANNOT\_LOAD\_DRIVER

- SNOWFLAKE:UNKNOWN\_SNOWFLAKE\_ERROR

- SNOWFLAKE:DATABASE

## Sources

### On Table Row

`<snowflake:row-listener>`

Returns all rows of a table based on a watermark.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>Name of the configuration used to execute this component.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Transactional Action</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>ALWAYS_BEGIN</p></li><li><p>NONE</p></li></ul></div></div></td><td><p>Type of joining action that sources can perform for transactions.</p></td><td><p>NONE</p></td><td></td></tr><tr><td><p>Transaction Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>LOCAL</p></li><li><p>XA</p></li></ul></div></div></td><td><p>Type of transaction to create. Availability depends on the Mule runtime version.</p></td><td><p>LOCAL</p></td><td></td></tr><tr><td><p>Primary Node Only</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Determines whether to execute this source on only the primary node when running Mule instances in a cluster.</p></td><td></td><td></td></tr><tr><td><p>Scheduling Strategy</p></td><td><div><div><p>scheduling-strategy</p></div></div></td><td><p>Configures the scheduler that triggers the polling.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Redelivery Policy</p></td><td><div><div><p>RedeliveryPolicy</p></div></div></td><td><p>Defines a policy for processing the redelivery of the same message.</p></td><td></td><td></td></tr><tr><td><p>Table</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the table to select rows from.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Watermark Column</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the column to use for the watermark. Values taken from this column are used to filter the contents of the next poll, so that rows only with a greater watermark value are processed. A null value in this column is skipped. A value that isn’t serializable is logged and skipped, and the poll continues with the remaining rows.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Id Column</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of the column to consider as the row ID. If provided, this parameter ensures the same row is not processed twice by concurrent polls.</p></td><td></td><td></td></tr><tr><td><p>Since</p></td><td><div><div><p>String</p></div></div></td><td><p>Limits the initial amount of registers returned in the results.</p></td><td></td><td></td></tr><tr><td><p>Query Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Indicates the minimum amount of time before the JDBC driver attempts to cancel a running statement. No timeout is used by default.</p></td><td><p>0</p></td><td></td></tr><tr><td><p>Query Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit for the <strong>Query Timeout</strong> field.</p></td><td><p>SECONDS</p></td><td></td></tr><tr><td><p>Fetch Size</p></td><td><div><div><p>Number</p></div></div></td><td><p>Indicates how many rows to fetch from the database when rows are read from a result set. This parameter is required when streaming is true, in which case a default value (<code>10</code>) is used.</p></td><td></td><td></td></tr><tr><td><p>Max Rows</p></td><td><div><div><p>Number</p></div></div></td><td><p>Sets the limit for the maximum number of rows that any ResultSet object generated by this message processor can contain for the given number. If the limit is exceeded, the excess rows are silently dropped.</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>Retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><div><div><p>Object</p></div></div></td></tr></tbody></table>

#### For Configurations

- [Snowflake Configuration](#snowflake-config)

## Types

### Snowflake Db Pooling Profile

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Max Pool Size</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Maximum number of connections a pool maintains at any given time</p></div></div></td><td><div><div><p>5</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Min Pool Size</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Minimum number of connections a pool maintains at any given time</p></div></div></td><td><div><div><p>0</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Acquire Increment</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Determines how many connections at a time to try to acquire when the pool is exhausted</p></div></div></td><td><div><div><p>1</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Prepared Statement Cache Size</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Determines how many statements are cached per pooled connection. Setting this to zero will disable statement caching</p></div></div></td><td><div><div><p>5</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Max Wait</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The amount of time a client trying to obtain a connection waits for it to be acquired when the pool is exhausted. Zero (default) means wait indefinitely. A non-zero value fails the checkout with <code>SNOWFLAKE:CONNECTIVITY</code> after the wait elapses. The wait is applied in milliseconds and capped at 2,147,483,647 milliseconds.</p></div></div></td><td><div><div><p>0</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Max Wait Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>Time unit for the <strong>Max Wait</strong> field.</p></div></div></td><td><div><div><p>SECONDS</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Max Idle Time</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Determines how many seconds a Connection can remain pooled but unused before being discarded. Zero means idle connections never expire.</p></div></div></td><td><div><div><p>10800</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Additional Properties</strong></p></td><td><div><div><p>Object</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Reconnection

Reconnection strategy to use.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Fails Deployment</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>When the application is deployed, a connectivity test is performed on all connectors. If set to <code>true</code>, deployment fails if the test doesn’t pass after exhausting the associated reconnection strategy.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>The reconnection strategy to use.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Reconnect

Configures a standard reconnection strategy, which specifies how often to reconnect and how many
reconnection attempts the connector source or operation can make.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Frequency</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>How often in milliseconds to reconnect</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Count</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>How many reconnection attempts to make.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Reconnect Forever

Configures a forever reconnection strategy by which the connector operation source or operation
attempts to reconnect at a specified frequency for as long as the Mule app runs.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Frequency</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>How often in milliseconds to reconnect.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Expiration Policy

Configures the minimum amount of time that a dynamic configuration instance can remain idle before
Mule considers it eligible for expiration.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Max Idle Time</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>A scalar time value for the maximum amount of time a dynamic configuration instance should be allowed to be idle before it’s considered eligible for expiration</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Time Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>A time unit that qualifies the maxIdleTime attribute</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Parameter Type

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Key</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the input parameter.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Type Classifier</strong></p></td><td><div><div><p><a href="#TypeClassifier">Type Classifier</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr></tbody></table>

### Type Classifier

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Type</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>BIT</p></li><li><p>TINYINT</p></li><li><p>SMALLINT</p></li><li><p>INTEGER</p></li><li><p>BIGINT</p></li><li><p>FLOAT</p></li><li><p>REAL</p></li><li><p>DOUBLE</p></li><li><p>NUMERIC</p></li><li><p>DECIMAL</p></li><li><p>CHAR</p></li><li><p>VARCHAR</p></li><li><p>LONGVARCHAR</p></li><li><p>DATE</p></li><li><p>TIME</p></li><li><p>TIMESTAMP</p></li><li><p>BINARY</p></li><li><p>VARBINARY</p></li><li><p>LONGVARBINARY</p></li><li><p>NULL</p></li><li><p>OTHER</p></li><li><p>JAVA_OBJECT</p></li><li><p>DISTINCT</p></li><li><p>STRUCT</p></li><li><p>ARRAY</p></li><li><p>BLOB</p></li><li><p>CLOB</p></li><li><p>REF</p></li><li><p>DATALINK</p></li><li><p>BOOLEAN</p></li><li><p>ROWID</p></li><li><p>NCHAR</p></li><li><p>NVARCHAR</p></li><li><p>LONGNVARCHAR</p></li><li><p>NCLOB</p></li><li><p>SQLXML</p></li><li><p>UNKNOWN</p></li></ul></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Custom Type</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Schedule Option Cron Expression

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Cron Expression</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Specifies a cron expression that identifies when to repeat runs of the task.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Time Zone</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Specifies the time zone to use for the cron expression.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr></tbody></table>

### Schedule Option Time Interval

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Time Interval In Minutes</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Specifies a time interval in minutes to wait between periodic runs of the task. Also supports num M syntax.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr></tbody></table>

### Statement Result

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Affected Rows</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Generated Keys</strong></p></td><td><div><div><p>Object</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Repeatable In Memory Iterable

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Initial Buffer Size</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The number of instances to initially keep in memory to consume the stream and provide random access to it. If the stream contains more data than can fit into this buffer, then the buffer expands according to the bufferSizeIncrement attribute, with an upper limit of maxInMemorySize. Default value is 100 instances.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Buffer Size Increment</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>This is by how much the buffer size expands if it exceeds its initial size. Setting a value of zero or lower means that the buffer should not expand, meaning that a STREAM_MAXIMUM_SIZE_EXCEEDED error is raised when the buffer gets full. Default value is 100 instances.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Max Buffer Size</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The maximum amount of memory to use. If more than that is used then a STREAM_MAXIMUM_SIZE_EXCEEDED error is raised. A value lower than or equal to zero means no limit.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Repeatable File Store Iterable

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>In Memory Objects</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The maximum amount of instances to keep in memory. If more than that is required, content on the disk is buffered.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Buffer Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>BYTE</p></li><li><p>KB</p></li><li><p>MB</p></li><li><p>GB</p></li></ul></div></div></td><td><div><div><p>The unit in which maxInMemorySize is expressed</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Repeatable In Memory Stream

When streaming in this mode, Mule does not use the disk to buffer the contents. If you exceed the
buffer size, the message fails.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Initial Buffer Size</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The amount of memory to allocate to consume the stream and provide random access to it. If the stream contains more data than can fit into this buffer, the buffer expands according to the bufferSizeIncrement attribute, with an upper limit of maxInMemorySize.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Buffer Size Increment</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>This is by how much the buffer size expands if it exceeds its initial size. Setting a value of zero or lower means that the buffer should not expand, meaning that a STREAM_MAXIMUM_SIZE_EXCEEDED error is raised when the buffer gets full.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Max Buffer Size</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Maximum amount of memory to use. If more than what is specified is used then a STREAM_MAXIMUM_SIZE_EXCEEDED error is raised. A value lower than or equal to zero means no limit.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Buffer Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>BYTE</p></li><li><p>KB</p></li><li><p>MB</p></li><li><p>GB</p></li></ul></div></div></td><td><div><div><p>The unit in which all these attributes are expressed</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Repeatable File Store Stream

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>In Memory Size</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Defines the maximum memory that the stream should use to keep data in memory. If more than that is consumed content on the disk is buffered.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Buffer Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>BYTE</p></li><li><p>KB</p></li><li><p>MB</p></li><li><p>GB</p></li></ul></div></div></td><td><div><div><p>The unit in which maxInMemorySize is expressed</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Avro

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Compression</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>GZIP</p></li><li><p>BZ2</p></li><li><p>BROTLI</p></li><li><p>ZSTD</p></li><li><p>DEFLATE</p></li><li><p>RAW_DEFLATE</p></li><li><p>NONE</p></li></ul></div></div></td><td><div><div><p>Specifies a compression algorithm to use for compressing the unloaded data files.</p></div></div></td><td><div><div><p>AUTO</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Trim Space</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Null Ifs</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div><div><p>Specifies a list of values from which Snowflake selects the first value to convert to from SQL NULL.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### File Format Options CSV

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Compression</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>GZIP</p></li><li><p>BZ2</p></li><li><p>BROTLI</p></li><li><p>ZSTD</p></li><li><p>DEFLATE</p></li><li><p>RAW_DEFLATE</p></li><li><p>NONE</p></li></ul></div></div></td><td><div><div><p>Specifies a compression algorithm to use for compressing the unloaded data files.</p></div></div></td><td><div><div><p>AUTO</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Record Delimiter</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>One or more single-byte or multibyte characters that separate records in an input file or unloaded file.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Field Delimiter</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>One or more single-byte or multibyte characters that separate records in an input file or unloaded file.</p></div></div></td><td><div><div><p>,</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>File Extension</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Skip Header Count</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div></div></td><td><div><div><p>0</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Skip Blank Lines</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Specifies whether to skip any blank lines encountered in data, instead of resulting in an end-of-record error.</p></div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Date Format</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div><div><p>Auto</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Time Format</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div><div><p>Auto</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Timestamp Format</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div><div><p>Auto</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Binary Format</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>HEX</p></li><li><p>BASE64</p></li><li><p>UTF8</p></li></ul></div></div></td><td><div></div></td><td><div><div><p>HEX</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Escape Character</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Escape Unenclosed Field Character</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Specifies a single character used as the escape character for unenclosed field values only.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Trim Space</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Field Optionally Enclosed By</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Null Ifs</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div><div><p>Specifies a list of values from which Snowflake selects the first one to convert to from SQL NULL.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Error On Column Count Mismatch</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Specifies whether to generate a parsing error if the number of delimited columns (i.e. fields) in an input file does not match the number of columns in the corresponding table.</p></div></div></td><td><div><div><p>true</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Replace Invalid Characters</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Specifies whether to replace invalid UTF-8 characters with a default Unicode character instead of resulting in an error.</p></div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Validate UTF8</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div></div></td><td><div><div><p>true</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Empty Field As Null</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>When set to <code>false</code>, allows empty strings to be loaded in tables without enclosing the field values in quotes.</p></div></div></td><td><div><div><p>true</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Skip Byte Order Mark</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Specifies whether to skip any byte order mark information from input files so that they wouldn’t cause errors or be merged into the first table column.</p></div></div></td><td><div><div><p>true</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Encoding</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>BIG5</p></li><li><p>EUCJP</p></li><li><p>EUCKR</p></li><li><p>GB18030</p></li><li><p>IBM420</p></li><li><p>IBM424</p></li><li><p>ISO2022CN</p></li><li><p>ISO2022JP</p></li><li><p>ISO2022KR</p></li><li><p>ISO88591</p></li><li><p>ISO88592</p></li><li><p>ISO88595</p></li><li><p>ISO88596</p></li><li><p>ISO88597</p></li><li><p>ISO88598</p></li><li><p>ISO88599</p></li><li><p>KOI8R</p></li><li><p>SHIFTJIS</p></li><li><p>UTF8</p></li><li><p>UTF16</p></li><li><p>UTF16BE</p></li><li><p>UTF16LE</p></li><li><p>UTF32</p></li><li><p>UTF32BE</p></li><li><p>UTF32LE</p></li><li><p>WINDOWS1250</p></li><li><p>WINDOWS1251</p></li><li><p>WINDOWS1252</p></li><li><p>WINDOWS1253</p></li><li><p>WINDOWS1254</p></li><li><p>WINDOWS1255</p></li><li><p>WINDOWS1256</p></li></ul></div></div></td><td><div></div></td><td><div><div><p>UTF8</p></div></div></td><td><div></div></td></tr></tbody></table>

### File Format Options JSON

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Compression</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>GZIP</p></li><li><p>BZ2</p></li><li><p>BROTLI</p></li><li><p>ZSTD</p></li><li><p>DEFLATE</p></li><li><p>RAW_DEFLATE</p></li><li><p>NONE</p></li></ul></div></div></td><td><div><div><p>Specifies a compression algorithm to use for compressing the unloaded data files.</p></div></div></td><td><div><div><p>AUTO</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Date Format</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div><div><p>Auto</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Time Format</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div><div><p>Auto</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Timestamp Format</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div><div><p>Auto</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Binary Format</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>HEX</p></li><li><p>BASE64</p></li><li><p>UTF8</p></li></ul></div></div></td><td><div></div></td><td><div><div><p>HEX</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Trim Space</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Null Ifs</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div><div><p>Specifies a list of values from which Snowflake selects the first value to convert to from SQL NULL.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>File Extension</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Enable Octal</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Allow Duplicate</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Strip Outer Array</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Strip Null Values</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Specifies that the JSON parser should remove object fields or array elements containing null values.</p></div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Replace Invalid Characters</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Specifies whether to replace invalid UTF-8 characters with a default Unicode character instead of resulting in an error.</p></div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Ignore UTF8 Errors</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Specifies whether to suppress UTF-8 encoding errors and silently replace with a default Unicode character.</p></div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Skip Byte Order Mark</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Specifies whether to skip any byte order mark information from input files so that they won’t cause errors or be merged into the first table column.</p></div></div></td><td><div><div><p>true</p></div></div></td><td><div></div></td></tr></tbody></table>

### ORC

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Trim Space</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Null Ifs</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div><div><p>Specifies a list of values from which Snowflake selects the first value to convert to from SQL NULL.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Parquet

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Compression</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>LZO</p></li><li><p>SNAPPY</p></li><li><p>NONE</p></li></ul></div></div></td><td><div><div><p>Specifies a compression algorithm to use for compressing the unloaded data files.</p></div></div></td><td><div><div><p>AUTO</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Binary As Text</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Specifies whether to interpret columns with no defined logical data type as UTF-8 text when set to true, or binary data when set to false.</p></div></div></td><td><div><div><p>true</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Trim Space</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Null Ifs</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div><div><p>Specifies a list of values from which Snowflake selects the first value to convert to from SQL NULL.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### XML

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Compression</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>GZIP</p></li><li><p>BZ2</p></li><li><p>BROTLI</p></li><li><p>ZSTD</p></li><li><p>DEFLATE</p></li><li><p>RAW_DEFLATE</p></li><li><p>NONE</p></li></ul></div></div></td><td><div><div><p>Specifies a compression algorithm to use for compressing the unloaded data files.</p></div></div></td><td><div><div><p>AUTO</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Ignore UTF8 Errors</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Specifies whether to suppress UTF-8 encoding errors and silently replace with a default Unicode character.</p></div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Preserve Space</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Specifies whether the XML parser preserves leading and trailing spaces in element content.</p></div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Strip Outer Element</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Specifies whether the XML parser strips out the outer XML element, exposing second-level elements as separate documents.</p></div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Disable Snowflake Data</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Specifies whether the XML parser disables recognition of Snowflake semi-structured data tags.</p></div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Disable Auto Convert</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Specifies whether the XML parser disables automatic conversion of numeric and Boolean values from text to native representation.</p></div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Skip Byte Order Mark</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Specifies whether to skip any byte order mark information from input files so that they won’t cause errors or be merged into the first table column.</p></div></div></td><td><div><div><p>true</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Null Ifs</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div><div><p>Specifies a list of values from which Snowflake selects the first value to convert to from SQL NULL.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### File Format Definition By Name

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>File Format Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Specifies an existing named file format to use for loading and unloading data into or from the table. The named file format determines the format type (CSV, JSON, PARQUET), as well as any other format options, for the data files.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr></tbody></table>

### File Format Definition By Type Options

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Format Type Options</strong></p></td><td><div><div><p>One of:</p></div><div><ul><li><p><a href="#Avro">Avro</a></p></li><li><p><a href="#FileFormatOptionsCsv">File Format Options CSV</a></p></li><li><p><a href="#FileFormatOptionsJson">File Format Options JSON</a></p></li><li><p><a href="#ORC">ORC</a></p></li><li><p><a href="#Parquet">Parquet</a></p></li><li><p><a href="#XML">XML</a></p></li></ul></div></div></td><td><div><div><p>Specifies the type of files loaded and unloaded into or from the table. If a format type is specified, additional format-specific options can be specified.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr></tbody></table>

### True

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Sns Topic</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Required only when configuring AUTO_INGEST for Amazon S3 stages using Amazon Simple Notification Service (SNS). Specifies the Amazon Resource Name (ARN) for the SNS topic for your S3 bucket. The CREATE PIPE statement subscribes the Amazon Simple Queue Service (SQS) queue to the specified SNS topic. The pipe copies files to the ingest queue triggered by event notifications via the SNS topic.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Integration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Required only when configuring AUTO_INGEST for Google Cloud Storage or Microsoft Azure stages. Specifies the existing notification integration used to access the storage queue.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Validation Mode Return Errors

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Validation Error Type</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>RETURN_ERRORS</p></li><li><p>RETURN_ALL_ERRORS</p></li></ul></div></div></td><td><div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr></tbody></table>

### Validation Mode Return Max Rows

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Max Rows</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr></tbody></table>

### Snowflake Location

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Stage Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Files are unloaded to the specified Snowflake location (internal/external stage, table, path):</p></div><div><ul><li><p>[namespace.]int_stage_name[/path] = Files are unloaded to the specified named internal stage.</p></li><li><p>[namespace.]ext_stage_name[/path] = Files are unloaded to the specified named external stage.</p></li><li><p>[namespace.]%table_name[/path] = Files are unloaded to the stage for the specified table.</p></li><li><p>~[/path] = Files are unloaded to the stage for the current user.</p></li></ul></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr></tbody></table>

### External Location

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>External Location Provider</strong></p></td><td><div><div><p>One of:</p></div><div><ul><li><p><a href="#MicrosoftAzure">Microsoft Azure</a></p></li><li><p><a href="#GoogleCloudStorage">Google Cloud Storage</a></p></li><li><p><a href="#AmazonS3">Amazon S3</a></p></li></ul></div></div></td><td><div><div><p>External system to integrate with Snowflake</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr></tbody></table>

### Internal Stage Location

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Stage Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Internal stage name.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr></tbody></table>

### External Stage Location

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Stage Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>External stage name.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>External Location Provider</strong></p></td><td><div><div><p>One of:</p></div><div><ul><li><p><a href="#MicrosoftAzure">Microsoft Azure</a></p></li><li><p><a href="#GoogleCloudStorage">Google Cloud Storage</a></p></li><li><p><a href="#AmazonS3">Amazon S3</a></p></li></ul></div></div></td><td><div><div><p>External system to integrate with Snowflake</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr></tbody></table>

### Microsoft Azure

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Url</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>URL for the Microsoft Azure.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Microsoft Azure Storage Integration Credentials</strong></p></td><td><div><div><p>One of:</p></div><div><ul><li><p><a href="#MicrosoftAzureStorageIntegration">Microsoft Azure Storage Integration</a></p></li><li><p><a href="#MicrosoftAzureKeyCredentials">Microsoft Azure Key Credentials</a></p></li><li><p>MicrosoftAzureNoCredentials</p></li></ul></div></div></td><td><div><div><p>Security credentials for connecting to Microsoft Azure.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Encryption</strong></p></td><td><div><div><p>One of:</p></div><div><ul><li><p><a href="#AzureCse">Azure Cse</a></p></li></ul></div></div></td><td><div><div><p>Required only for loading from or unloading into encrypted files; not required if storage location and files are unencrypted.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Google Cloud Storage

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Url</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>URL for the Google Cloud Storage.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Storage Integration Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the storage integration used to delegate authentication responsibility for external cloud storage.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Encryption</strong></p></td><td><div><div><p>One of:</p></div><div><ul><li><p><a href="#GcsSseMks">Gcs Sse Mks</a></p></li></ul></div></div></td><td><div><div><p>Required only for loading from/unloading into encrypted files; not required if storage location and files are unencrypted.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Amazon S3

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Url</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>URL for the Amazon S3.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Amazon S3 Storage Integration Credentials</strong></p></td><td><div><div><p>One of:</p></div><div><ul><li><p><a href="#AmazonS3StorageIntegration">Amazon S3 Storage Integration</a></p></li><li><p><a href="#AmazonS3KeyCredentials">Amazon S3 Key Credentials</a></p></li><li><p><a href="#AmazonS3RoleCredentials">Amazon S3 Role Credentials</a></p></li><li><p>AmazonS3NoCredentials</p></li></ul></div></div></td><td><div><div><p>The security credentials for connecting to AWS and accessing the private/protected S3 bucket where the files to load/unload are staged.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Encryption</strong></p></td><td><div><div><p>One of:</p></div><div><ul><li><p><a href="#AwsCse">AWS CSE</a></p></li><li><p>AwsSseS3</p></li><li><p><a href="#AwsSseKms">Aws Sse Kms</a></p></li></ul></div></div></td><td><div><div><p>Required only for loading from/unloading into encrypted files; not required if storage location and files are unencrypted.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### AWS CSE

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Master Key</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Specifies the client-side master key used to encrypt the files in the bucket. The master key must be a 128-bit or 256-bit key in Base64-encoded form. Client-side encryption (requires a MASTER_KEY value). Currently, the client-side master key you provide can only be a symmetric key.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr></tbody></table>

### Aws Sse Kms

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Kms Key Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Optionally specifies the ID for the AWS KMS-managed key used to encrypt files unloaded into the bucket. If no value is provided, your default KMS key ID is used to encrypt files on unload. Note that this value is ignored for data loading.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Gcs Sse Mks

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Kms Key Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Key for Gcs Sse Mks encryption algorithm.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Azure Cse

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Master Key</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Specifies the client-side master key used to encrypt files. The master key must be a 128-bit or 256-bit key in Base64-encoded form.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr></tbody></table>

### Amazon S3 Storage Integration

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Storage Integration Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the storage integration used to delegate authentication responsibility for external cloud storage.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr></tbody></table>

### Amazon S3 Key Credentials

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Aws Key Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>AWS Key Id.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Aws Key Secret</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>AWS Key Secret.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Aws Token</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>AWS Token.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Amazon S3 Role Credentials

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Aws Role</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>AWS Role.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr></tbody></table>

### Microsoft Azure Storage Integration

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Storage Integration Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the storage integration used to delegate authentication responsibility for external cloud storage.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr></tbody></table>

### Microsoft Azure Key Credentials

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Azure Sas Token</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Specifies the SAS (shared access signature) token for connecting to Azure and accessing the private container where the files containing data are staged. Credentials are generated by Azure.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr></tbody></table>

### Table

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Table Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Specifies the name of the table from which data is unloaded.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr></tbody></table>

### Query

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Sql</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>SELECT statement that returns data to be unloaded into files. You can limit the number of rows returned by specifying a LIMIT / FETCH clause in the query.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Validation Mode</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Execute COPY in validation mode to return the result of a query and view the data that will be unloaded from the orderstiny table if COPY is executed in normal mode: copy into @my_stage from (select * from orderstiny limit 5) validation_mode='RETURN_ROWS';</p></div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr></tbody></table>

### Definition By Name For Copy Into Location

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>File Format Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Specifies an existing named file format to use for unloading data from the table. The named file format determines the format type (CSV, JSON, PARQUET), as well as any other format options, for the data files.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr></tbody></table>

### Definition By Type For Copy Into Location

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>File Format Options For Copy Into Location</strong></p></td><td><div><div><p>One of:</p></div><div><ul><li><p><a href="#CsvForCopyIntoLocation">Csv For Copy Into Location</a></p></li><li><p><a href="#JsonForCopyIntoLocation">Json For Copy Into Location</a></p></li><li><p><a href="#ParquetForCopyIntoLocation">Parquet For Copy Into Location</a></p></li></ul></div></div></td><td><div><div><p>Specifies the type of files unloaded from the table. If a format type is specified, additional format-specific options can be specified.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr></tbody></table>

### Csv For Copy Into Location

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Compression</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>GZIP</p></li><li><p>BZ2</p></li><li><p>BROTLI</p></li><li><p>ZSTD</p></li><li><p>DEFLATE</p></li><li><p>RAW_DEFLATE</p></li><li><p>NONE</p></li></ul></div></div></td><td><div><div><p>Specifies a compression algorithm to use for compressing the unloaded data files.</p></div></div></td><td><div><div><p>AUTO</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Record Delimiter</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>One or more single-byte or multibyte characters that separate records in an input file or unloaded file.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Field Delimiter</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>One or more single-byte or multibyte characters that separate fields in an input file or unloaded file.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>File Extension</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>String that specifies the extension for files unloaded to a stage. Accepts any extension. The user is responsible for specifying a valid file extension that can be read by the desired software or service.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Date Format</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div><div><p>Auto</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Time Format</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div><div><p>Auto</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Timestamp Format</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div><div><p>Auto</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Binary Format</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>HEX</p></li><li><p>BASE64</p></li><li><p>UTF8</p></li></ul></div></div></td><td><div></div></td><td><div><div><p>HEX</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Escape Character</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div><div><p>NONE</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Escape Unenclosed Field Character</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Field Optionally Enclosed By</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div><div><p>NONE</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Null Ifs</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div><div><p>Specifies a list of values from which Snowflake selects the first one to convert to from SQL NULL.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Empty Field As Null</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Used in combination with emptyFieldAsNull when set as false allows empty strings to be loaded in tables without enclosing the field values in quotes.</p></div></div></td><td><div><div><p>true</p></div></div></td><td><div></div></td></tr></tbody></table>

### Json For Copy Into Location

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Compression</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>GZIP</p></li><li><p>BZ2</p></li><li><p>BROTLI</p></li><li><p>ZSTD</p></li><li><p>DEFLATE</p></li><li><p>RAW_DEFLATE</p></li><li><p>NONE</p></li></ul></div></div></td><td><div><div><p>Specifies a compression algorithm to use for compressing the unloaded data files.</p></div></div></td><td><div><div><p>AUTO</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>File Extension</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Parquet For Copy Into Location

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Compression</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>LZO</p></li><li><p>SNAPPY</p></li><li><p>NONE</p></li></ul></div></div></td><td><div><div><p>Specifies a compression algorithm to use for compressing the unloaded data files.</p></div></div></td><td><div><div><p>AUTO</p></div></div></td><td><div></div></td></tr></tbody></table>

### Definition By Name For Copy Into Table

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>File Format Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Specifies an existing named file format to use for loading data into the table. The named file format determines the format type (CSV, JSON, PARQUET), as well as any other format options, for the data files.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr></tbody></table>

### Definition By Type For Copy Into Table

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>File Format Options For Copy Into Table</strong></p></td><td><div><div><p>One of:</p></div><div><ul><li><p><a href="#AvroForCopyIntoTable">Avro For Copy Into Table</a></p></li><li><p><a href="#CsvForCopyIntoTable">Csv For Copy Into Table</a></p></li><li><p><a href="#JsonForCopyIntoTable">Json For Copy Into Table</a></p></li><li><p><a href="#OrcForCopyIntoTable">Orc For Copy Into Table</a></p></li><li><p><a href="#ParquetForCopyIntoTable">Parquet For Copy Into Table</a></p></li><li><p><a href="#XmlForCopyIntoTable">Xml For Copy Into Table</a></p></li></ul></div></div></td><td><div><div><p>Specifies the type of files loaded into the table. If a format type is specified, additional format-specific options can be specified.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr></tbody></table>

### Avro For Copy Into Table

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Compression</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>GZIP</p></li><li><p>BZ2</p></li><li><p>BROTLI</p></li><li><p>ZSTD</p></li><li><p>DEFLATE</p></li><li><p>RAW_DEFLATE</p></li><li><p>NONE</p></li></ul></div></div></td><td><div><div><p>Specifies a compression algorithm to use for compressing the unloaded data files.</p></div></div></td><td><div><div><p>AUTO</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Trim Space</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Null Ifs</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div><div><p>Specifies a list of values from which Snowflake selects the first one to convert to from SQL NULL.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Csv For Copy Into Table

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Compression</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>GZIP</p></li><li><p>BZ2</p></li><li><p>BROTLI</p></li><li><p>ZSTD</p></li><li><p>DEFLATE</p></li><li><p>RAW_DEFLATE</p></li><li><p>NONE</p></li></ul></div></div></td><td><div><div><p>Specifies a compression algorithm to use for compressing the unloaded data files.</p></div></div></td><td><div><div><p>AUTO</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Record Delimiter</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>One or more single-byte or multibyte characters that separate records in an input file or unloaded file.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Field Delimiter</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>One or more single-byte or multibyte characters that separate records in an input file or unloaded file.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Skip Header Count</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div></div></td><td><div><div><p>0</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Skip Blank Lines</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Specifies whether to skip any blank lines encountered in data, instead of resulting in an end-of-record error.</p></div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Date Format</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div><div><p>Auto</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Time Format</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div><div><p>Auto</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Timestamp Format</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div><div><p>Auto</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Binary Format</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>HEX</p></li><li><p>BASE64</p></li><li><p>UTF8</p></li></ul></div></div></td><td><div></div></td><td><div><div><p>HEX</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Escape Character</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Escape Unenclosed Field Character</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Specifies a single character used as the escape character for unenclosed field values only.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Trim Space</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Field Optionally Enclosed By</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Null Ifs</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div><div><p>Specifies a list of values from which Snowflake selects the first one to convert to from SQL NULL.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Error On Column Count Mismatch</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Specifies whether to generate a parsing error if the number of delimited columns (i.e. fields) in an input file does not match the number of columns in the corresponding table.</p></div></div></td><td><div><div><p>true</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Replace Invalid Characters</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Specifies whether to replace invalid UTF-8 characters with a default Unicode character instead of resulting in an error.</p></div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Validate UTF8</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div></div></td><td><div><div><p>true</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Empty Field As Null</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Used in combination with emptyFieldAsNull when set as false allows empty strings to be loaded in tables without enclosing the field values in quotes.</p></div></div></td><td><div><div><p>true</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Skip Byte Order Mark</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Specifies whether to skip any byte order mark information from input files so that they wouldn’t cause errors or be merged into the first table column.</p></div></div></td><td><div><div><p>true</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Encoding</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>BIG5</p></li><li><p>EUCJP</p></li><li><p>EUCKR</p></li><li><p>GB18030</p></li><li><p>IBM420</p></li><li><p>IBM424</p></li><li><p>ISO2022CN</p></li><li><p>ISO2022JP</p></li><li><p>ISO2022KR</p></li><li><p>ISO88591</p></li><li><p>ISO88592</p></li><li><p>ISO88595</p></li><li><p>ISO88596</p></li><li><p>ISO88597</p></li><li><p>ISO88598</p></li><li><p>ISO88599</p></li><li><p>KOI8R</p></li><li><p>SHIFTJIS</p></li><li><p>UTF8</p></li><li><p>UTF16</p></li><li><p>UTF16BE</p></li><li><p>UTF16LE</p></li><li><p>UTF32</p></li><li><p>UTF32BE</p></li><li><p>UTF32LE</p></li><li><p>WINDOWS1250</p></li><li><p>WINDOWS1251</p></li><li><p>WINDOWS1252</p></li><li><p>WINDOWS1253</p></li><li><p>WINDOWS1254</p></li><li><p>WINDOWS1255</p></li><li><p>WINDOWS1256</p></li></ul></div></div></td><td><div></div></td><td><div><div><p>UTF8</p></div></div></td><td><div></div></td></tr></tbody></table>

### Json For Copy Into Table

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Compression</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>GZIP</p></li><li><p>BZ2</p></li><li><p>BROTLI</p></li><li><p>ZSTD</p></li><li><p>DEFLATE</p></li><li><p>RAW_DEFLATE</p></li><li><p>NONE</p></li></ul></div></div></td><td><div><div><p>Specifies a compression algorithm to use for compressing the unloaded data files.</p></div></div></td><td><div><div><p>AUTO</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Date Format</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div><div><p>Auto</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Time Format</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div><div><p>Auto</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Timestamp Format</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div><div><p>Auto</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Binary Format</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>HEX</p></li><li><p>BASE64</p></li><li><p>UTF8</p></li></ul></div></div></td><td><div></div></td><td><div><div><p>HEX</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Trim Space</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Null Ifs</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div><div><p>Specifies a list of values from which Snowflake selects the first one to convert to from SQL NULL.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Enable Octal</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Allow Duplicate</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Strip Outer Array</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Strip Null Values</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Specifies that the JSON parser should remove object fields or array elements containing null values.</p></div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Ignore UTF8 Errors</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Specifies whether to suppress UTF-8 encoding errors and silently replace with a default Unicode character.</p></div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Skip Byte Order Mark</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Specifies whether to skip any byte order mark information from input files so that they wouldn’t cause errors or be merged into the first table column.</p></div></div></td><td><div><div><p>true</p></div></div></td><td><div></div></td></tr></tbody></table>

### Orc For Copy Into Table

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Trim Space</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Null Ifs</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div><div><p>Specifies a list of values from which Snowflake selects the first one to convert to from SQL NULL.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Parquet For Copy Into Table

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Compression</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>SNAPPY</p></li><li><p>NONE</p></li></ul></div></div></td><td><div><div><p>Specifies a compression algorithm to use for compressing the unloaded data files.</p></div></div></td><td><div><div><p>AUTO</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Binary As Text</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Specifies whether to interpret columns with no defined logical data type as UTF-8 text when set to True, or binary data when set to False.</p></div></div></td><td><div><div><p>true</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Trim Space</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Null Ifs</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div><div><p>Specifies a list of values from which Snowflake selects the first one to convert to from SQL NULL.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Xml For Copy Into Table

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Compression</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AUTO</p></li><li><p>GZIP</p></li><li><p>BZ2</p></li><li><p>BROTLI</p></li><li><p>ZSTD</p></li><li><p>DEFLATE</p></li><li><p>RAW_DEFLATE</p></li><li><p>NONE</p></li></ul></div></div></td><td><div><div><p>Specifies a compression algorithm to use for compressing the unloaded data files.</p></div></div></td><td><div><div><p>AUTO</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Ignore UTF8 Errors</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Specifies whether to suppress UTF-8 encoding errors and silently replace with a default Unicode character.</p></div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Preserve Space</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Specifies whether the XML parser preserves leading and trailing spaces in element content.</p></div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Strip Outer Element</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Specifies whether the XML parser strips out the outer XML element, exposing 2nd level elements as separate documents.</p></div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Disable Snowflake Data</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Specifies whether the XML parser disables recognition of Snowflake semi-structured data tags.</p></div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Disable Auto Convert</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Specifies whether the XML parser disables automatic conversion of numeric and Boolean values from text to native representation.</p></div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Skip Byte Order Mark</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Specifies whether to skip any byte order mark information from input files so that they wouldn’t cause errors or be merged into the first table column.</p></div></div></td><td><div><div><p>true</p></div></div></td><td><div></div></td></tr></tbody></table>

### Conditional

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Execution Mode</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>ALL</p></li><li><p>FIRST</p></li></ul></div></div></td><td><div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Conditions</strong></p></td><td><div><div><p>Array of <a href="#ConditionStatement">Condition Statement</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Else Into Clause</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Overwrite</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Subquery</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr></tbody></table>

### Condition Statement

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>When Condition</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Into Clauses</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr></tbody></table>

### Unconditional

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Into Clauses</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Overwrite</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Subquery</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr></tbody></table>

### Not Matched Insert Clause

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Column Names</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Column Values</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Case Predicate</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Matched Update Clause

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Update Expression</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Case Predicate</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Matched Delete Clause

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Case Predicate</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>
