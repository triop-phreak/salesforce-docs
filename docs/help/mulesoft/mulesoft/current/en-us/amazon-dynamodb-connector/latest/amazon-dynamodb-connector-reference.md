---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e628765c9a4648bb2b0dc64292b45cb59d9412ea1491d19e0ab4779a6baf88c1
title: Amazon DynamoDB Connector 2.0 Reference
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/amazon-dynamodb-connector/latest/amazon-dynamodb-connector-reference.md
canonical_url: https://docs.mulesoft.com/amazon-dynamodb-connector/latest/amazon-dynamodb-connector-reference
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 6c49eb8ed2147645ca062c27d54f3ba3cccf103e651e28874741d8eeeaf2bcfd
description: MuleSoft Documentation Site
products:
  - Amazon DynamoDB Connector
release: "2.0"
latest: true
---
---
product: Amazon DynamoDB Connector
version: 2.0
is-latest-version: true
---

# Amazon DynamoDB Connector 2.0 Reference

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Release Notes:
[Amazon DynamoDB Connector Release Notes](https://docs.mulesoft.com/release-notes/connector/amazon-dynamodb-connector-release-notes-mule-4)

## Configurations

---

### Default Configuration

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name for this configuration. Connectors reference the configuration with this name.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Connection</strong></p></td><td><div><div><ul><li><p><a href="#config_basic">Basic</a></p></li><li><p><a href="#config_role">Role</a></p></li></ul></div></div></td><td><div><div><p>The connection types to provide to this configuration.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Connection Timeout</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The default maximum time for one DynamoDB request attempt, including the connection and response. Retries aren’t included. The <strong>Connection Timeout Unit</strong> field sets the time unit. You can override this value on an operation.</p></div></div></td><td><div><div><p>50</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Connection Timeout Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>Time unit for the <strong>Connection Timeout</strong> field.</p></div></div></td><td><div><div><p>SECONDS</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Socket Timeout</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The default maximum time for the whole DynamoDB call, including all retries. The <strong>Socket Timeout Unit</strong> field sets the time unit. You can override this value on an operation.</p></div></div></td><td><div><div><p>50</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Socket Timeout Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>Time unit for the <strong>Socket Timeout</strong> field.</p></div></div></td><td><div><div><p>SECONDS</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Expiration Policy</strong></p></td><td><div><div><p><a href="#ExpirationPolicy">Expiration Policy</a></p></div></div></td><td><div><div><p>Configures the minimum amount of time that a dynamic configuration instance can remain idle before Mule considers it eligible for expiration. This does not mean that the platform expires the instance at the exact moment that it becomes eligible. Mule purges the instances as appropriate.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Connection Types

##### Basic

###### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Session Token</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The session token provided by Amazon STS.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Max Connections</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Sets the maximum number of allowed open HTTP connections.</p></div></div></td><td><div><div><p>50</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Access Key</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The access key provided by Amazon.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Secret Key</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The secret key provided by Amazon.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Try Default AWSCredentials Provider Chain</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Set this field to true to obtain credentials from the AWS environment, See: <code>https://docs.aws.amazon.com/sdk-for-java/v2/developer-guide/credentials.html</code>.</p></div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Custom Service Endpoint</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Sets a custom service endpoint. Useful when a non-standard service endpoint is required, such as a VPC endpoint. For local connections, set this field to <code>http://localhost:8000/</code>.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Region Endpoint</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Set the topic region endpoint.</p></div></div></td><td><div><div><p>us-east-1</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>TLS Configuration</strong></p></td><td><div><div><p><a href="#Tls">TLS</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection</strong></p></td><td><div><div><p><a href="#Reconnection">Reconnection</a></p></div></div></td><td><div><div><p>When the application is deployed, a connectivity test is performed on all connectors. If set to true, deployment fails if the test doesn’t pass after exhausting the associated reconnection strategy.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Host</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The optional proxy host.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Port</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The optional proxy port.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Username</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The optional proxy username.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Password</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The optional proxy password.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Domain</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The optional proxy domain.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Workstation</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The optional proxy workstation.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

##### Role

###### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Role ARN</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The Role ARN unique identifies role to assume to gain cross account access.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Custom STS Endpoint</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Sets a custom STS endpoint. Useful when a non-standard service endpoint is required, such as a VPC endpoint.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>External ID</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>A unique identifier used when assuming an IAM role in an external account. Provide the value specified by the administrator of the target account for added security.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Max Connections</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Sets the maximum number of allowed open HTTP connections.</p></div></div></td><td><div><div><p>50</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Access Key</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The access key provided by Amazon.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Secret Key</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The secret key provided by Amazon.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Try Default AWSCredentials Provider Chain</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Set this field to true to obtain credentials from the AWS environment. A role connection uses the default AWS credentials provider chain for AWS STS when this field is true. See <code>https://docs.aws.amazon.com/sdk-for-java/v2/developer-guide/credentials.html</code>.</p></div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Custom Service Endpoint</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Sets a custom service endpoint. Useful when a non-standard service endpoint is required, such as a VPC endpoint. For local connections, set this field to <code>http://localhost:8000/</code>.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Region Endpoint</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Set the topic region endpoint.</p></div></div></td><td><div><div><p>us-east-1</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>TLS Configuration</strong></p></td><td><div><div><p><a href="#Tls">TLS</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection</strong></p></td><td><div><div><p><a href="#Reconnection">Reconnection</a></p></div></div></td><td><div><div><p>When the application is deployed, a connectivity test is performed on all connectors. If set to true, deployment fails if the test doesn’t pass after exhausting the associated reconnection strategy.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Host</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The optional proxy host.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Port</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The optional proxy port.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Username</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The optional proxy username.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Password</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The optional proxy password.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Domain</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The optional proxy domain.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Workstation</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The optional proxy workstation.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Streams Configuration

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name for this configuration. Connectors reference the configuration with this name.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Connection</strong></p></td><td><div><div><p><a href="#streams-config_streams">Streams</a></p></div></div></td><td><div><div><p>The connection types to provide to this configuration.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Connection Timeout</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The default maximum time for one DynamoDB request attempt, including the connection and response. Retries aren’t included. The <strong>Connection Timeout Unit</strong> field sets the time unit. You can override this value on an operation.</p></div></div></td><td><div><div><p>50</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Connection Timeout Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>Time unit for the <strong>Connection Timeout</strong> field.</p></div></div></td><td><div><div><p>SECONDS</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Socket Timeout</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The default maximum time for the whole DynamoDB call, including all retries. The <strong>Socket Timeout Unit</strong> field sets the time unit. You can override this value on an operation.</p></div></div></td><td><div><div><p>50</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Socket Timeout Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>Time unit for the <strong>Socket Timeout</strong> field.</p></div></div></td><td><div><div><p>SECONDS</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Expiration Policy</strong></p></td><td><div><div><p><a href="#ExpirationPolicy">Expiration Policy</a></p></div></div></td><td><div><div><p>Configures the minimum amount of time that a dynamic configuration instance can remain idle before Mule considers it eligible for expiration. This does not mean that the platform expires the instance at the exact moment that it becomes eligible. Mule purges the instances as appropriate.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Connection Types

##### Streams

###### Supported Operations

- [Describe Stream](#describeStream)

- [Get Records](#getRecords)

- [Get Shard Iterator](#getShardIterator)

- [List Streams](#listStreams)

###### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Session Token</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The session token provided by Amazon STS.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Max Connections</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Sets the maximum number of allowed open HTTP connections.</p></div></div></td><td><div><div><p>50</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Access Key</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The access key provided by Amazon.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Secret Key</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The secret key provided by Amazon.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Try Default AWSCredentials Provider Chain</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Set this field to true to obtain credentials from the AWS environment, See: <code>https://docs.aws.amazon.com/sdk-for-java/v2/developer-guide/credentials.html</code>.</p></div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Custom Service Endpoint</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Sets a custom service endpoint. Useful when a non-standard service endpoint is required, such as a VPC endpoint. For local connections, set this field to <code>http://localhost:8000/</code>.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Region Endpoint</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Set the topic region endpoint.</p></div></div></td><td><div><div><p>us-east-1</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>TLS Configuration</strong></p></td><td><div><div><p><a href="#Tls">TLS</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection</strong></p></td><td><div><div><p><a href="#Reconnection">Reconnection</a></p></div></div></td><td><div><div><p>When the application is deployed, a connectivity test is performed on all connectors. If set to true, deployment fails if the test doesn’t pass after exhausting the associated reconnection strategy.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Host</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The optional proxy host.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Port</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The optional proxy port.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Username</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The optional proxy username.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Password</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The optional proxy password.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Domain</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The optional proxy domain.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Workstation</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The optional proxy workstation.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

## Operations

- [Batch Delete Item](#batchDeleteItem)

- [Batch Get Item](#batchGetItem)

- [Batch Put Item](#batchPutItem)

- [Create Table](#createTable)

- [Delete Item](#deleteItem)

- [Delete Table](#deleteTable)

- [Describe Table](#describeTable)

- [Get Item](#getItem)

- [List Tables](#listTables)

- [Paginated Query](#paginatedQuery)

- [Put Item](#putItem)

- [Query](#query)

- [Scan](#scan)

- [Update Item](#updateItem)

- [Update Table](#updateTable)

### Batch Delete Item

`<dynamodb:batch-delete-item>`

The Batch Delete Item operation deletes multiple items in one or more tables.

For information, see the
[Amazon DynamoDB API Reference](https://docs.aws.amazon.com/amazondynamodb/latest/APIReference/API_BatchWriteItem.html)
for this operation.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Request Delete Items</strong></p></td><td><div><div><p>Object</p></div></div></td><td><div><div><p>One or more items to delete from the table.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Connection Timeout</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The maximum time for one DynamoDB request attempt, including the connection and response. Retries aren’t included. The <strong>Connection Timeout Unit</strong> field sets the time unit. When you don’t set this field, the operation uses the configuration value.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Connection Timeout Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>Time unit for the <strong>Connection Timeout</strong> field. When you don’t set this field, the operation uses the configuration value.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Socket Timeout</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The maximum time for the whole DynamoDB call, including all retries. The <strong>Socket Timeout Unit</strong> field sets the time unit. When you don’t set this field, the operation uses the configuration value.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Socket Timeout Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>Time unit for the <strong>Socket Timeout</strong> field. When you don’t set this field, the operation uses the configuration value.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p><a href="#BatchWriteItemResult">Batch Write Item Result</a></p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#RequestIDAttribute">Request ID Attribute</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Default Configuration](#config)

#### Throws

- DYNAMODB:ACCESS\_DENIED\_EXCEPTION

- DYNAMODB:CONDITIONAL\_CHECK\_FAILED\_EXCEPTION

- DYNAMODB:CONNECTIVITY

- DYNAMODB:INCOMPLETE\_SIGNATURE\_EXCEPTION

- DYNAMODB:ITEM\_COLLECTION\_SIZE\_LIMIT\_EXCEEDED\_EXCEPTION

- DYNAMODB:LIMIT\_EXCEEDED\_EXCEPTION

- DYNAMODB:MISSING\_AUTHENTICATION\_TOKEN\_EXCEPTION

- DYNAMODB:PROVISIONED\_THROUGHPUT\_EXCEEDED\_EXCEPTION

- DYNAMODB:RESOURCE\_IN\_USE\_EXCEPTION

- DYNAMODB:RESOURCE\_NOT\_FOUND\_EXCEPTION

- DYNAMODB:RETRY\_EXHAUSTED

- DYNAMODB:THROTTLING\_EXCEPTION

- DYNAMODB:UNEXPECTED\_SERVICE\_ERROR

- DYNAMODB:UNRECOGNIZED\_CLIENT\_EXCEPTION

- DYNAMODB:VALIDATION\_EXCEPTION

- DYNAMODB:AUTHORIZATION\_NOT\_FOUND

### Batch Get Item

`<dynamodb:batch-get-item>`

The Batch Get Item operation returns the attributes of one or more items from one or more tables.
You identify requested items by primary key.

For information, see the
[Amazon DynamoDB API Reference](https://docs.aws.amazon.com/amazondynamodb/latest/APIReference/API_BatchGetItem.html)
for this operation.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Request Items</strong></p></td><td><div><div><p>Object</p></div></div></td><td><div><div><p>A map of one or more table names and, for each table, a map that describes one or more items to retrieve from that table.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Return Consumed Capacity</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>INDEXES</p></li><li><p>TOTAL</p></li><li><p>NONE</p></li></ul></div></div></td><td><div><div><p>Determines the level of detail about provisioned throughput consumption that is returned in the response.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Connection Timeout</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The maximum time for one DynamoDB request attempt, including the connection and response. Retries aren’t included. The <strong>Connection Timeout Unit</strong> field sets the time unit. When you don’t set this field, the operation uses the configuration value.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Connection Timeout Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>Time unit for the <strong>Connection Timeout</strong> field. When you don’t set this field, the operation uses the configuration value.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Socket Timeout</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The maximum time for the whole DynamoDB call, including all retries. The <strong>Socket Timeout Unit</strong> field sets the time unit. When you don’t set this field, the operation uses the configuration value.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Socket Timeout Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>Time unit for the <strong>Socket Timeout</strong> field. When you don’t set this field, the operation uses the configuration value.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p><a href="#BatchGetItemResult">Batch Get Item Result</a></p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#RequestIDAttribute">Request ID Attribute</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Default Configuration](#config)

#### Throws

- DYNAMODB:ACCESS\_DENIED\_EXCEPTION

- DYNAMODB:CONDITIONAL\_CHECK\_FAILED\_EXCEPTION

- DYNAMODB:CONNECTIVITY

- DYNAMODB:INCOMPLETE\_SIGNATURE\_EXCEPTION

- DYNAMODB:ITEM\_COLLECTION\_SIZE\_LIMIT\_EXCEEDED\_EXCEPTION

- DYNAMODB:LIMIT\_EXCEEDED\_EXCEPTION

- DYNAMODB:MISSING\_AUTHENTICATION\_TOKEN\_EXCEPTION

- DYNAMODB:PROVISIONED\_THROUGHPUT\_EXCEEDED\_EXCEPTION

- DYNAMODB:RESOURCE\_IN\_USE\_EXCEPTION

- DYNAMODB:RESOURCE\_NOT\_FOUND\_EXCEPTION

- DYNAMODB:RETRY\_EXHAUSTED

- DYNAMODB:THROTTLING\_EXCEPTION

- DYNAMODB:UNEXPECTED\_SERVICE\_ERROR

- DYNAMODB:UNRECOGNIZED\_CLIENT\_EXCEPTION

- DYNAMODB:VALIDATION\_EXCEPTION

- DYNAMODB:AUTHORIZATION\_NOT\_FOUND

### Batch Put Item

`<dynamodb:batch-put-item>`

The Batch Put Item operation puts multiple items in one or more tables.

For information, see the
[Amazon DynamoDB API Reference](https://docs.aws.amazon.com/amazondynamodb/latest/APIReference/API_BatchWriteItem.html)
for this operation.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Request Put Items</strong></p></td><td><div><div><p>Object</p></div></div></td><td><div><div><p>One or more items to insert into table.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Connection Timeout</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The maximum time for one DynamoDB request attempt, including the connection and response. Retries aren’t included. The <strong>Connection Timeout Unit</strong> field sets the time unit. When you don’t set this field, the operation uses the configuration value.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Connection Timeout Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>Time unit for the <strong>Connection Timeout</strong> field. When you don’t set this field, the operation uses the configuration value.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Socket Timeout</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The maximum time for the whole DynamoDB call, including all retries. The <strong>Socket Timeout Unit</strong> field sets the time unit. When you don’t set this field, the operation uses the configuration value.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Socket Timeout Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>Time unit for the <strong>Socket Timeout</strong> field. When you don’t set this field, the operation uses the configuration value.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p><a href="#BatchWriteItemResult">Batch Write Item Result</a></p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#RequestIDAttribute">Request ID Attribute</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Default Configuration](#config)

#### Throws

- DYNAMODB:ACCESS\_DENIED\_EXCEPTION

- DYNAMODB:CONDITIONAL\_CHECK\_FAILED\_EXCEPTION

- DYNAMODB:CONNECTIVITY

- DYNAMODB:INCOMPLETE\_SIGNATURE\_EXCEPTION

- DYNAMODB:ITEM\_COLLECTION\_SIZE\_LIMIT\_EXCEEDED\_EXCEPTION

- DYNAMODB:LIMIT\_EXCEEDED\_EXCEPTION

- DYNAMODB:MISSING\_AUTHENTICATION\_TOKEN\_EXCEPTION

- DYNAMODB:PROVISIONED\_THROUGHPUT\_EXCEEDED\_EXCEPTION

- DYNAMODB:RESOURCE\_IN\_USE\_EXCEPTION

- DYNAMODB:RESOURCE\_NOT\_FOUND\_EXCEPTION

- DYNAMODB:RETRY\_EXHAUSTED

- DYNAMODB:THROTTLING\_EXCEPTION

- DYNAMODB:UNEXPECTED\_SERVICE\_ERROR

- DYNAMODB:UNRECOGNIZED\_CLIENT\_EXCEPTION

- DYNAMODB:VALIDATION\_EXCEPTION

- DYNAMODB:AUTHORIZATION\_NOT\_FOUND

### Create Table

`<dynamodb:create-table>`

The Create Table operation adds a new table to your account. In an AWS account, table names must be
unique within each region.

For information, see the
[Amazon DynamoDB API Reference](https://docs.aws.amazon.com/amazondynamodb/latest/APIReference/API_CreateTable.html)
for this operation.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Table Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the table to create.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Attribute Definitions</strong></p></td><td><div><div><p>Array of <a href="#AttributeDefinition">Attribute Definition</a></p></div></div></td><td><div><div><p>An array of attributes that describe the key schema for the table and indexes.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Key Schemas</strong></p></td><td><div><div><p>Array of <a href="#KeySchemaElement">Key Schema Element</a></p></div></div></td><td><div><div><p>Specifies the attributes that make up the primary key for a table or an index.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Read Capacity Units</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The maximum number of strongly consistent reads consumed per second before DynamoDB returns a ThrottlingException.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Write Capacity Units</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The maximum number of writes consumed per second before DynamoDB returns a ThrottlingException.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Global Secondary Indexes</strong></p></td><td><div><div><p>Array of <a href="#GlobalSecondaryIndex">Global Secondary Index</a></p></div></div></td><td><div><div><p>One or more global secondary indexes (the maximum is five) to be created on the table.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Local Secondary Indexes</strong></p></td><td><div><div><p>Array of <a href="#LocalSecondaryIndex">Local Secondary Index</a></p></div></div></td><td><div><div><p>One or more local secondary indexes (the maximum is five) to be created on the table.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Stream View Type</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NEW_IMAGE</p></li><li><p>OLD_IMAGE</p></li><li><p>NEW_AND_OLD_IMAGES</p></li><li><p>KEYS_ONLY</p></li></ul></div></div></td><td><div><div><p>Specifies the information that a database stream captures and writes when you modify an item in the table.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Stream Enabled</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Indicates whether to enable Streams (true) or disable Streams (false).</p></div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Connection Timeout</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The maximum time for one DynamoDB request attempt, including the connection and response. Retries aren’t included. The <strong>Connection Timeout Unit</strong> field sets the time unit. When you don’t set this field, the operation uses the configuration value.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Connection Timeout Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>Time unit for the <strong>Connection Timeout</strong> field. When you don’t set this field, the operation uses the configuration value.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Socket Timeout</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The maximum time for the whole DynamoDB call, including all retries. The <strong>Socket Timeout Unit</strong> field sets the time unit. When you don’t set this field, the operation uses the configuration value.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Socket Timeout Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>Time unit for the <strong>Socket Timeout</strong> field. When you don’t set this field, the operation uses the configuration value.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p><a href="#TableDescription">Table Description</a></p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#RequestIDAttribute">Request ID Attribute</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Default Configuration](#config)

#### Throws

- DYNAMODB:ACCESS\_DENIED\_EXCEPTION

- DYNAMODB:CONDITIONAL\_CHECK\_FAILED\_EXCEPTION

- DYNAMODB:CONNECTIVITY

- DYNAMODB:INCOMPLETE\_SIGNATURE\_EXCEPTION

- DYNAMODB:ITEM\_COLLECTION\_SIZE\_LIMIT\_EXCEEDED\_EXCEPTION

- DYNAMODB:LIMIT\_EXCEEDED\_EXCEPTION

- DYNAMODB:MISSING\_AUTHENTICATION\_TOKEN\_EXCEPTION

- DYNAMODB:PROVISIONED\_THROUGHPUT\_EXCEEDED\_EXCEPTION

- DYNAMODB:RESOURCE\_IN\_USE\_EXCEPTION

- DYNAMODB:RESOURCE\_NOT\_FOUND\_EXCEPTION

- DYNAMODB:RETRY\_EXHAUSTED

- DYNAMODB:THROTTLING\_EXCEPTION

- DYNAMODB:UNEXPECTED\_SERVICE\_ERROR

- DYNAMODB:UNRECOGNIZED\_CLIENT\_EXCEPTION

- DYNAMODB:VALIDATION\_EXCEPTION

- DYNAMODB:AUTHORIZATION\_NOT\_FOUND

### Delete Item

`<dynamodb:delete-item>`

This operation deletes a single item in a table by primary key. `attributes` and
`itemCollectionMetrics` are null when the operation doesn’t return them, instead of empty
collections.

For information, see the
[Amazon DynamoDB API Reference](https://docs.aws.amazon.com/amazondynamodb/latest/APIReference/API_DeleteItem.html)
for this operation.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Table Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Table name.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Primarykey</strong></p></td><td><div><div><p>Object</p></div></div></td><td><div><div><p>Primary key name and value map.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Connection Timeout</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The maximum time for one DynamoDB request attempt, including the connection and response. Retries aren’t included. The <strong>Connection Timeout Unit</strong> field sets the time unit. When you don’t set this field, the operation uses the configuration value.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Connection Timeout Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>Time unit for the <strong>Connection Timeout</strong> field. When you don’t set this field, the operation uses the configuration value.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Socket Timeout</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The maximum time for the whole DynamoDB call, including all retries. The <strong>Socket Timeout Unit</strong> field sets the time unit. When you don’t set this field, the operation uses the configuration value.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Socket Timeout Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>Time unit for the <strong>Socket Timeout</strong> field. When you don’t set this field, the operation uses the configuration value.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p><a href="#DeleteItemResult">Delete Item Result</a></p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#RequestIDAttribute">Request ID Attribute</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Default Configuration](#config)

#### Throws

- DYNAMODB:ACCESS\_DENIED\_EXCEPTION

- DYNAMODB:CONDITIONAL\_CHECK\_FAILED\_EXCEPTION

- DYNAMODB:CONNECTIVITY

- DYNAMODB:INCOMPLETE\_SIGNATURE\_EXCEPTION

- DYNAMODB:ITEM\_COLLECTION\_SIZE\_LIMIT\_EXCEEDED\_EXCEPTION

- DYNAMODB:LIMIT\_EXCEEDED\_EXCEPTION

- DYNAMODB:MISSING\_AUTHENTICATION\_TOKEN\_EXCEPTION

- DYNAMODB:PROVISIONED\_THROUGHPUT\_EXCEEDED\_EXCEPTION

- DYNAMODB:RESOURCE\_IN\_USE\_EXCEPTION

- DYNAMODB:RESOURCE\_NOT\_FOUND\_EXCEPTION

- DYNAMODB:RETRY\_EXHAUSTED

- DYNAMODB:THROTTLING\_EXCEPTION

- DYNAMODB:UNEXPECTED\_SERVICE\_ERROR

- DYNAMODB:UNRECOGNIZED\_CLIENT\_EXCEPTION

- DYNAMODB:VALIDATION\_EXCEPTION

- DYNAMODB:AUTHORIZATION\_NOT\_FOUND

### Delete Table

`<dynamodb:delete-table>`

The Delete Table operation deletes a table and all of its items.

For information, see the
[Amazon DynamoDB API Reference](https://docs.aws.amazon.com/amazondynamodb/latest/APIReference/API_DeleteTable.html)
for this operation.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Table Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the table to delete.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Connection Timeout</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The maximum time for one DynamoDB request attempt, including the connection and response. Retries aren’t included. The <strong>Connection Timeout Unit</strong> field sets the time unit. When you don’t set this field, the operation uses the configuration value.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Connection Timeout Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>Time unit for the <strong>Connection Timeout</strong> field. When you don’t set this field, the operation uses the configuration value.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Socket Timeout</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The maximum time for the whole DynamoDB call, including all retries. The <strong>Socket Timeout Unit</strong> field sets the time unit. When you don’t set this field, the operation uses the configuration value.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Socket Timeout Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>Time unit for the <strong>Socket Timeout</strong> field. When you don’t set this field, the operation uses the configuration value.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p><a href="#TableDescription">Table Description</a></p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#RequestIDAttribute">Request ID Attribute</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Default Configuration](#config)

#### Throws

- DYNAMODB:ACCESS\_DENIED\_EXCEPTION

- DYNAMODB:CONDITIONAL\_CHECK\_FAILED\_EXCEPTION

- DYNAMODB:CONNECTIVITY

- DYNAMODB:INCOMPLETE\_SIGNATURE\_EXCEPTION

- DYNAMODB:ITEM\_COLLECTION\_SIZE\_LIMIT\_EXCEEDED\_EXCEPTION

- DYNAMODB:LIMIT\_EXCEEDED\_EXCEPTION

- DYNAMODB:MISSING\_AUTHENTICATION\_TOKEN\_EXCEPTION

- DYNAMODB:PROVISIONED\_THROUGHPUT\_EXCEEDED\_EXCEPTION

- DYNAMODB:RESOURCE\_IN\_USE\_EXCEPTION

- DYNAMODB:RESOURCE\_NOT\_FOUND\_EXCEPTION

- DYNAMODB:RETRY\_EXHAUSTED

- DYNAMODB:THROTTLING\_EXCEPTION

- DYNAMODB:UNEXPECTED\_SERVICE\_ERROR

- DYNAMODB:UNRECOGNIZED\_CLIENT\_EXCEPTION

- DYNAMODB:VALIDATION\_EXCEPTION

- DYNAMODB:AUTHORIZATION\_NOT\_FOUND

### Describe Table

`<dynamodb:describe-table>`

This operation returns information about the table, including the current status of the table, when
it was created, the primary key schema, and any indexes on the table.

For information, see the
[Amazon DynamoDB API Reference](https://docs.aws.amazon.com/amazondynamodb/latest/APIReference/API_DescribeTable.html)
for this operation.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Table Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the table to describe.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Connection Timeout</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The maximum time for one DynamoDB request attempt, including the connection and response. Retries aren’t included. The <strong>Connection Timeout Unit</strong> field sets the time unit. When you don’t set this field, the operation uses the configuration value.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Connection Timeout Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>Time unit for the <strong>Connection Timeout</strong> field. When you don’t set this field, the operation uses the configuration value.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Socket Timeout</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The maximum time for the whole DynamoDB call, including all retries. The <strong>Socket Timeout Unit</strong> field sets the time unit. When you don’t set this field, the operation uses the configuration value.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Socket Timeout Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>Time unit for the <strong>Socket Timeout</strong> field. When you don’t set this field, the operation uses the configuration value.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p><a href="#TableDescription">Table Description</a></p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#RequestIDAttribute">Request ID Attribute</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Default Configuration](#config)

#### Throws

- DYNAMODB:ACCESS\_DENIED\_EXCEPTION

- DYNAMODB:CONDITIONAL\_CHECK\_FAILED\_EXCEPTION

- DYNAMODB:CONNECTIVITY

- DYNAMODB:INCOMPLETE\_SIGNATURE\_EXCEPTION

- DYNAMODB:ITEM\_COLLECTION\_SIZE\_LIMIT\_EXCEEDED\_EXCEPTION

- DYNAMODB:LIMIT\_EXCEEDED\_EXCEPTION

- DYNAMODB:MISSING\_AUTHENTICATION\_TOKEN\_EXCEPTION

- DYNAMODB:PROVISIONED\_THROUGHPUT\_EXCEEDED\_EXCEPTION

- DYNAMODB:RESOURCE\_IN\_USE\_EXCEPTION

- DYNAMODB:RESOURCE\_NOT\_FOUND\_EXCEPTION

- DYNAMODB:RETRY\_EXHAUSTED

- DYNAMODB:THROTTLING\_EXCEPTION

- DYNAMODB:UNEXPECTED\_SERVICE\_ERROR

- DYNAMODB:UNRECOGNIZED\_CLIENT\_EXCEPTION

- DYNAMODB:VALIDATION\_EXCEPTION

- DYNAMODB:AUTHORIZATION\_NOT\_FOUND

### Get Item

`<dynamodb:get-item>`

The Get Item operation returns a set of attributes for the item with the given primary key. An unset
`bool` or `nullvalue` stays null. The connector doesn’t send that unset value as `false`. An unset
string set, number set, binary set, map, or list is null instead of an empty collection.

For information, see the
[Amazon DynamoDB API Reference](https://docs.aws.amazon.com/amazondynamodb/latest/APIReference/API_GetItem.html)
for this operation.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Table Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the table containing the requested item.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Key</strong></p></td><td><div><div><p>Object</p></div></div></td><td><div><div><p>A map of attribute names to AttributeValue objects, representing the primary key of the item to retrieve.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Attributes To Gets</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div><div><p>This is a legacy parameter. Use ProjectionExpression instead.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Consistent Read</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Determines the read consistency model: If set to true, then the operation uses strongly consistent reads; otherwise, the operation uses eventually consistent reads.</p></div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Expression Attribute Names</strong></p></td><td><div><div><p>Object</p></div></div></td><td><div><div><p>One or more substitution tokens for attribute names in an expression. The following are some use cases for using ExpressionAttributeNames:</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Projection Expression</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>A string that identifies one or more attributes to retrieve from the table.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Return Consumed Capacity</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>INDEXES</p></li><li><p>TOTAL</p></li><li><p>NONE</p></li></ul></div></div></td><td><div><div><p>Determines the level of detail about provisioned throughput consumption returned in the response.</p></div></div></td><td><div><div><p>NONE</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Connection Timeout</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The maximum time for one DynamoDB request attempt, including the connection and response. Retries aren’t included. The <strong>Connection Timeout Unit</strong> field sets the time unit. When you don’t set this field, the operation uses the configuration value.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Connection Timeout Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>Time unit for the <strong>Connection Timeout</strong> field. When you don’t set this field, the operation uses the configuration value.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Socket Timeout</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The maximum time for the whole DynamoDB call, including all retries. The <strong>Socket Timeout Unit</strong> field sets the time unit. When you don’t set this field, the operation uses the configuration value.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Socket Timeout Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>Time unit for the <strong>Socket Timeout</strong> field. When you don’t set this field, the operation uses the configuration value.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p><a href="#GetItemResult">Get Item Result</a></p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#RequestIDAttribute">Request ID Attribute</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Default Configuration](#config)

#### Throws

- DYNAMODB:ACCESS\_DENIED\_EXCEPTION

- DYNAMODB:CONDITIONAL\_CHECK\_FAILED\_EXCEPTION

- DYNAMODB:CONNECTIVITY

- DYNAMODB:INCOMPLETE\_SIGNATURE\_EXCEPTION

- DYNAMODB:ITEM\_COLLECTION\_SIZE\_LIMIT\_EXCEEDED\_EXCEPTION

- DYNAMODB:LIMIT\_EXCEEDED\_EXCEPTION

- DYNAMODB:MISSING\_AUTHENTICATION\_TOKEN\_EXCEPTION

- DYNAMODB:PROVISIONED\_THROUGHPUT\_EXCEEDED\_EXCEPTION

- DYNAMODB:RESOURCE\_IN\_USE\_EXCEPTION

- DYNAMODB:RESOURCE\_NOT\_FOUND\_EXCEPTION

- DYNAMODB:RETRY\_EXHAUSTED

- DYNAMODB:THROTTLING\_EXCEPTION

- DYNAMODB:UNEXPECTED\_SERVICE\_ERROR

- DYNAMODB:UNRECOGNIZED\_CLIENT\_EXCEPTION

- DYNAMODB:VALIDATION\_EXCEPTION

- DYNAMODB:AUTHORIZATION\_NOT\_FOUND

### List Tables

`<dynamodb:list-tables>`

This operation returns an array of table names associated with the current account and endpoint.

For information, see the
[Amazon DynamoDB API Reference](https://docs.aws.amazon.com/amazondynamodb/latest/APIReference/API_ListTables.html)
for this operation.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Exclusive Start Table Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The first table name that this operation will evaluate. Use the value that was returned for LastEvaluatedTableName in a previous operation.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Limit</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>A maximum number of table names to return. If this parameter is not specified, the limit is 100.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Connection Timeout</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The maximum time for one DynamoDB request attempt, including the connection and response. Retries aren’t included. The <strong>Connection Timeout Unit</strong> field sets the time unit. When you don’t set this field, the operation uses the configuration value.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Connection Timeout Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>Time unit for the <strong>Connection Timeout</strong> field. When you don’t set this field, the operation uses the configuration value.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Socket Timeout</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The maximum time for the whole DynamoDB call, including all retries. The <strong>Socket Timeout Unit</strong> field sets the time unit. When you don’t set this field, the operation uses the configuration value.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Socket Timeout Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>Time unit for the <strong>Socket Timeout</strong> field. When you don’t set this field, the operation uses the configuration value.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p><a href="#ListTablesResult">List Tables Result</a></p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#RequestIDAttribute">Request ID Attribute</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Default Configuration](#config)

#### Throws

- DYNAMODB:ACCESS\_DENIED\_EXCEPTION

- DYNAMODB:CONDITIONAL\_CHECK\_FAILED\_EXCEPTION

- DYNAMODB:CONNECTIVITY

- DYNAMODB:INCOMPLETE\_SIGNATURE\_EXCEPTION

- DYNAMODB:ITEM\_COLLECTION\_SIZE\_LIMIT\_EXCEEDED\_EXCEPTION

- DYNAMODB:LIMIT\_EXCEEDED\_EXCEPTION

- DYNAMODB:MISSING\_AUTHENTICATION\_TOKEN\_EXCEPTION

- DYNAMODB:PROVISIONED\_THROUGHPUT\_EXCEEDED\_EXCEPTION

- DYNAMODB:RESOURCE\_IN\_USE\_EXCEPTION

- DYNAMODB:RESOURCE\_NOT\_FOUND\_EXCEPTION

- DYNAMODB:RETRY\_EXHAUSTED

- DYNAMODB:THROTTLING\_EXCEPTION

- DYNAMODB:UNEXPECTED\_SERVICE\_ERROR

- DYNAMODB:UNRECOGNIZED\_CLIENT\_EXCEPTION

- DYNAMODB:VALIDATION\_EXCEPTION

- DYNAMODB:AUTHORIZATION\_NOT\_FOUND

### Paginated Query

`<dynamodb:paginated-query>`

The **Paginated query** operation finds items based on primary key values. You can query any table
or secondary index that has a composite primary key, a partition key, and a sort key. The operation
returns pages with a limit specified in the **Limit** field or the maximum amount of 1MB data. This
behavior differentiates from the existing **Query** operation that truncates the response ignoring
the DynamoDB value of the **Last Evaluated Key** field, which indicates that the query has more
matching items.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Key Condition Expression</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The condition that specifies the key values for items to retrieve by the <strong>Query</strong> operation.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Key Conditions</strong></p></td><td><div><div><p>Object</p></div></div></td><td><div><div><p>This is a legacy parameter. Use <strong>Key Condition Expression</strong> instead.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Scan Index Forward</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Specifies the order for index traversal: If true (default), the traversal is performed in ascending order; if false, the traversal is performed in descending order.</p></div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Select</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>ALL_ATTRIBUTES</p></li><li><p>ALL_PROJECTED_ATTRIBUTES</p></li><li><p>SPECIFIC_ATTRIBUTES</p></li><li><p>COUNT</p></li></ul></div></div></td><td><div><div><p>The attributes to return in the result.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Streaming Strategy</strong></p></td><td><div><div><ul><li><p><a href="#repeatable-in-memory-iterable">Repeatable In Memory Iterable</a></p></li><li><p><a href="#repeatable-file-store-iterable">Repeatable File Store Iterable</a></p></li><li><p>non-repeatable-iterable</p></li></ul></div></div></td><td><div><div><p>Configure to use repeatable streams.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Attribute Names</strong></p></td><td><div><div><p>Object</p></div></div></td><td><div><div><p>One or more substitution tokens for attribute names in an expression.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Attribute Values</strong></p></td><td><div><div><p>Object</p></div></div></td><td><div><div><p>One or more values to substitute in an expression.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Table Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the table containing the requested item.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Attributes To Gets</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div><div><p>This is a legacy parameter. Use the <strong>Projection Expression</strong> field instead.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Conditional Operator</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AND</p></li><li><p>OR</p></li></ul></div></div></td><td><div><div><p>A logical operator to apply to the conditions.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Consistent Read</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Determines the read consistency model: If set to true, then the operation uses strongly consistent reads; otherwise, the operation uses eventually consistent reads.</p></div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Exclusive Start Key</strong></p></td><td><div><div><p>Object</p></div></div></td><td><div><div><p>The primary key of the first item that this operation evaluates.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Filter Expression</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>A string that contains conditions that DynamoDB applies after the operation, but before the data is returned to you. Items that do not satisfy the criteria are not returned.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Index Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a secondary index to scan. This index can be any local secondary index or global secondary index.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Limit</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The maximum number of items to evaluate (not necessarily the number of matching items).</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Projection Expression</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>A string that identifies one or more attributes to retrieve from the table.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Condition Filter</strong></p></td><td><div><div><p>Object</p></div></div></td><td><div><div><p>The condition that evaluates the query results after the items are read and returns only the desired values.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Return Consumed Capacity</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>INDEXES</p></li><li><p>TOTAL</p></li><li><p>NONE</p></li></ul></div></div></td><td><div><div><p>The level of detail of the provisioned throughput consumption returned in the response.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Connection Timeout</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The maximum time for one DynamoDB request attempt, including the connection and response. Retries aren’t included. The <strong>Connection Timeout Unit</strong> field sets the time unit. When you don’t set this field, the operation uses the configuration value.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Connection Timeout Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>Time unit for the <strong>Connection Timeout</strong> field. When you don’t set this field, the operation uses the configuration value.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Socket Timeout</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The maximum time for the whole DynamoDB call, including all retries. The <strong>Socket Timeout Unit</strong> field sets the time unit. When you don’t set this field, the operation uses the configuration value.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Socket Timeout Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>Time unit for the <strong>Socket Timeout</strong> field. When you don’t set this field, the operation uses the configuration value.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable that stores the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p><strong>Type</strong></p></td><td><div><div><p>Array of Message of Array of Object payload and <a href="#RequestIDAttribute">Request ID Attribute</a> attributes</p></div></div></td></tr></tbody></table>

### For Configurations

- [Default Configuration](#config)

#### Throws

- DYNAMODB:THROTTLING\_EXCEPTION

- DYNAMODB:UNRECOGNIZED\_CLIENT\_EXCEPTION

- DYNAMODB:RESOURCE\_IN\_USE\_EXCEPTION

- DYNAMODB:ITEM\_COLLECTION\_SIZE\_LIMIT\_EXCEEDED\_EXCEPTION

- DYNAMODB:PROVISIONED\_THROUGHPUT\_EXCEEDED\_EXCEPTION

- DYNAMODB:INCOMPLETE\_SIGNATURE\_EXCEPTION

- DYNAMODB:LIMIT\_EXCEEDED\_EXCEPTION

- DYNAMODB:UNEXPECTED\_SERVICE\_ERROR

- DYNAMODB:RESOURCE\_NOT\_FOUND\_EXCEPTION

- DYNAMODB:CONDITIONAL\_CHECK\_FAILED\_EXCEPTION

- DYNAMODB:VALIDATION\_EXCEPTION

- DYNAMODB:MISSING\_AUTHENTICATION\_TOKEN\_EXCEPTION

- DYNAMODB:ACCESS\_DENIED\_EXCEPTION

- DYNAMODB:AUTHORIZATION\_NOT\_FOUND

- DYNAMODB:CONNECTIVITY

### Put Item

`<dynamodb:put-item>`

This operation creates a new item, or replaces an old item with a new item. If an item that has the
same primary key as the new item already exists in the specified table, the new item replaces the
existing item. `attributes` and `itemCollectionMetrics` are null when the operation doesn’t return
them, instead of empty collections.

For information, see the
[Amazon DynamoDB API Reference](https://docs.aws.amazon.com/amazondynamodb/latest/APIReference/API_PutItem.html)
for this operation.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Table Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Table name.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Item</strong></p></td><td><div><div><p>Object</p></div></div></td><td><div><div><p>Item to be inserted.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Connection Timeout</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The maximum time for one DynamoDB request attempt, including the connection and response. Retries aren’t included. The <strong>Connection Timeout Unit</strong> field sets the time unit. When you don’t set this field, the operation uses the configuration value.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Connection Timeout Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>Time unit for the <strong>Connection Timeout</strong> field. When you don’t set this field, the operation uses the configuration value.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Socket Timeout</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The maximum time for the whole DynamoDB call, including all retries. The <strong>Socket Timeout Unit</strong> field sets the time unit. When you don’t set this field, the operation uses the configuration value.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Socket Timeout Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>Time unit for the <strong>Socket Timeout</strong> field. When you don’t set this field, the operation uses the configuration value.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p><a href="#PutItemResult">Put Item Result</a></p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#RequestIDAttribute">Request ID Attribute</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Default Configuration](#config)

#### Throws

- DYNAMODB:ACCESS\_DENIED\_EXCEPTION

- DYNAMODB:CONDITIONAL\_CHECK\_FAILED\_EXCEPTION

- DYNAMODB:CONNECTIVITY

- DYNAMODB:INCOMPLETE\_SIGNATURE\_EXCEPTION

- DYNAMODB:ITEM\_COLLECTION\_SIZE\_LIMIT\_EXCEEDED\_EXCEPTION

- DYNAMODB:LIMIT\_EXCEEDED\_EXCEPTION

- DYNAMODB:MISSING\_AUTHENTICATION\_TOKEN\_EXCEPTION

- DYNAMODB:PROVISIONED\_THROUGHPUT\_EXCEEDED\_EXCEPTION

- DYNAMODB:RESOURCE\_IN\_USE\_EXCEPTION

- DYNAMODB:RESOURCE\_NOT\_FOUND\_EXCEPTION

- DYNAMODB:RETRY\_EXHAUSTED

- DYNAMODB:THROTTLING\_EXCEPTION

- DYNAMODB:UNEXPECTED\_SERVICE\_ERROR

- DYNAMODB:UNRECOGNIZED\_CLIENT\_EXCEPTION

- DYNAMODB:VALIDATION\_EXCEPTION

- DYNAMODB:AUTHORIZATION\_NOT\_FOUND

### Query

`<dynamodb:query>`

The Query operation finds items based on primary key values. You can query any table or secondary
index that has a composite primary key (a partition key and a sort key).

For information, see the
[Amazon DynamoDB API Reference](https://docs.aws.amazon.com/amazondynamodb/latest/APIReference/API_Query.html)
for this operation.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Key Condition Expression</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The condition that specifies the key values for items to be retrieved by the Query action.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Key Conditions</strong></p></td><td><div><div><p>Object</p></div></div></td><td><div><div><p>This is a legacy parameter. Use KeyConditionExpression instead.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Scan Index Forward</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Specifies the order for index traversal: If true (default), the traversal is performed in ascending order; if false, the traversal is performed in descending order.</p></div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Select</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>ALL_ATTRIBUTES</p></li><li><p>ALL_PROJECTED_ATTRIBUTES</p></li><li><p>SPECIFIC_ATTRIBUTES</p></li><li><p>COUNT</p></li></ul></div></div></td><td><div><div><p>The attributes to be returned in the result.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Attribute Names</strong></p></td><td><div><div><p>Object</p></div></div></td><td><div><div><p>One or more substitution tokens for attribute names in an expression.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Attribute Values</strong></p></td><td><div><div><p>Object</p></div></div></td><td><div><div><p>One or more values to substitute in an expression.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Table Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the table containing the requested item.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Attributes To Gets</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div><div><p>This is a legacy parameter. Use the Projection Expression field instead.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Conditional Operator</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AND</p></li><li><p>OR</p></li></ul></div></div></td><td><div><div><p>A logical operator to apply to the conditions.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Consistent Read</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Determines the read consistency model: If set to true, then the operation uses strongly consistent reads; otherwise, the operation uses eventually consistent reads.</p></div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Exclusive Start Key</strong></p></td><td><div><div><p>Object</p></div></div></td><td><div><div><p>The primary key of the first item that this operation evaluates.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Filter Expression</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>A string that contains conditions that DynamoDB applies after the operation, but before the data is returned to you. Items that do not satisfy the criteria are not returned.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Index Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a secondary index to scan. This index can be any local secondary index or global secondary index.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Limit</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The maximum number of items to evaluate (not necessarily the number of matching items).</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Projection Expression</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>A string that identifies one or more attributes to retrieve from the table.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Condition Filter</strong></p></td><td><div><div><p>Object</p></div></div></td><td><div><div><p>The condition that evaluates the query results after the items are read and returns only the desired values.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Return Consumed Capacity</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>INDEXES</p></li><li><p>TOTAL</p></li><li><p>NONE</p></li></ul></div></div></td><td><div><div><p>The level of detail of the provisioned throughput consumption returned in the response.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Connection Timeout</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The maximum time for one DynamoDB request attempt, including the connection and response. Retries aren’t included. The <strong>Connection Timeout Unit</strong> field sets the time unit. When you don’t set this field, the operation uses the configuration value.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Connection Timeout Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>Time unit for the <strong>Connection Timeout</strong> field. When you don’t set this field, the operation uses the configuration value.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Socket Timeout</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The maximum time for the whole DynamoDB call, including all retries. The <strong>Socket Timeout Unit</strong> field sets the time unit. When you don’t set this field, the operation uses the configuration value.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Socket Timeout Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>Time unit for the <strong>Socket Timeout</strong> field. When you don’t set this field, the operation uses the configuration value.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p><a href="#QueryResult">Query Result</a></p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#RequestIDAttribute">Request ID Attribute</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Default Configuration](#config)

#### Throws

- DYNAMODB:ACCESS\_DENIED\_EXCEPTION

- DYNAMODB:CONDITIONAL\_CHECK\_FAILED\_EXCEPTION

- DYNAMODB:CONNECTIVITY

- DYNAMODB:INCOMPLETE\_SIGNATURE\_EXCEPTION

- DYNAMODB:ITEM\_COLLECTION\_SIZE\_LIMIT\_EXCEEDED\_EXCEPTION

- DYNAMODB:LIMIT\_EXCEEDED\_EXCEPTION

- DYNAMODB:MISSING\_AUTHENTICATION\_TOKEN\_EXCEPTION

- DYNAMODB:PROVISIONED\_THROUGHPUT\_EXCEEDED\_EXCEPTION

- DYNAMODB:RESOURCE\_IN\_USE\_EXCEPTION

- DYNAMODB:RESOURCE\_NOT\_FOUND\_EXCEPTION

- DYNAMODB:RETRY\_EXHAUSTED

- DYNAMODB:THROTTLING\_EXCEPTION

- DYNAMODB:UNEXPECTED\_SERVICE\_ERROR

- DYNAMODB:UNRECOGNIZED\_CLIENT\_EXCEPTION

- DYNAMODB:VALIDATION\_EXCEPTION

- DYNAMODB:AUTHORIZATION\_NOT\_FOUND

### Scan

`<dynamodb:scan>`

The Scan operation returns one or more items and item attributes by accessing every item in a table
or secondary index. To have DynamoDB return fewer items, you can provide a Filter Expression
operation.

For information, see the
[Amazon DynamoDB API Reference](https://docs.aws.amazon.com/amazondynamodb/latest/APIReference/API_Scan.html)
for this operation.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Segment</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>For a parallel Scan request, Segment identifies an individual segment to be scanned by an application worker.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Select</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>ALL_ATTRIBUTES</p></li><li><p>ALL_PROJECTED_ATTRIBUTES</p></li><li><p>SPECIFIC_ATTRIBUTES</p></li><li><p>COUNT</p></li></ul></div></div></td><td><div><div><p>The attributes to be returned in the result.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Total Segments</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>For a parallel Scan request, TotalSegments represents the total number of segments into which the Scan operation is divided.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Attribute Names</strong></p></td><td><div><div><p>Object</p></div></div></td><td><div><div><p>One or more substitution tokens for attribute names in an expression.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Attribute Values</strong></p></td><td><div><div><p>Object</p></div></div></td><td><div><div><p>One or more values to substitute in an expression.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Table Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the table containing the requested item.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Attributes To Gets</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div><div><p>This is a legacy field. Use the Projection Expression field instead.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Conditional Operator</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AND</p></li><li><p>OR</p></li></ul></div></div></td><td><div><div><p>A logical operator to apply to the conditions.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Consistent Read</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Determines the read consistency model: If set to true, then the operation uses strongly consistent reads; otherwise, the operation uses eventually consistent reads.</p></div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Exclusive Start Key</strong></p></td><td><div><div><p>Object</p></div></div></td><td><div><div><p>The primary key of the first item that this operation evaluates.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Filter Expression</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>A string that contains conditions that DynamoDB applies after the operation, but before the data is returned to you. Items that do not satisfy the criteria are not returned.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Index Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a secondary index to scan. This index can be any local secondary index or global secondary index.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Limit</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The maximum number of items to evaluate (not necessarily the number of matching items).</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Projection Expression</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>A string that identifies one or more attributes to retrieve from the table.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Condition Filter</strong></p></td><td><div><div><p>Object</p></div></div></td><td><div><div><p>The condition that evaluates the query results after the items are read and returns only the desired values.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Return Consumed Capacity</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>INDEXES</p></li><li><p>TOTAL</p></li><li><p>NONE</p></li></ul></div></div></td><td><div><div><p>The level of detail of the provisioned throughput consumption returned in the response..</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Connection Timeout</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The maximum time for one DynamoDB request attempt, including the connection and response. Retries aren’t included. The <strong>Connection Timeout Unit</strong> field sets the time unit. When you don’t set this field, the operation uses the configuration value.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Connection Timeout Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>Time unit for the <strong>Connection Timeout</strong> field. When you don’t set this field, the operation uses the configuration value.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Socket Timeout</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The maximum time for the whole DynamoDB call, including all retries. The <strong>Socket Timeout Unit</strong> field sets the time unit. When you don’t set this field, the operation uses the configuration value.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Socket Timeout Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>Time unit for the <strong>Socket Timeout</strong> field. When you don’t set this field, the operation uses the configuration value.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p><a href="#ScanResult">Scan Result</a></p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#RequestIDAttribute">Request ID Attribute</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Default Configuration](#config)

#### Throws

- DYNAMODB:ACCESS\_DENIED\_EXCEPTION

- DYNAMODB:CONDITIONAL\_CHECK\_FAILED\_EXCEPTION

- DYNAMODB:CONNECTIVITY

- DYNAMODB:INCOMPLETE\_SIGNATURE\_EXCEPTION

- DYNAMODB:ITEM\_COLLECTION\_SIZE\_LIMIT\_EXCEEDED\_EXCEPTION

- DYNAMODB:LIMIT\_EXCEEDED\_EXCEPTION

- DYNAMODB:MISSING\_AUTHENTICATION\_TOKEN\_EXCEPTION

- DYNAMODB:PROVISIONED\_THROUGHPUT\_EXCEEDED\_EXCEPTION

- DYNAMODB:RESOURCE\_IN\_USE\_EXCEPTION

- DYNAMODB:RESOURCE\_NOT\_FOUND\_EXCEPTION

- DYNAMODB:RETRY\_EXHAUSTED

- DYNAMODB:THROTTLING\_EXCEPTION

- DYNAMODB:UNEXPECTED\_SERVICE\_ERROR

- DYNAMODB:UNRECOGNIZED\_CLIENT\_EXCEPTION

- DYNAMODB:VALIDATION\_EXCEPTION

- DYNAMODB:AUTHORIZATION\_NOT\_FOUND

### Update Item

`<dynamodb:update-item>`

This operation edits an existing item’s attributes, or adds a new item to the table if it does not
already exist.

For information, see the
[Amazon DynamoDB API Reference](https://docs.aws.amazon.com/amazondynamodb/latest/APIReference/API_UpdateItem.html)
for this operation.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Table Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Table name.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Key</strong></p></td><td><div><div><p>Object</p></div></div></td><td><div><div><p>Primary key.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Return Consumed Capacity</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>INDEXES</p></li><li><p>TOTAL</p></li><li><p>NONE</p></li></ul></div></div></td><td><div><div><p>Determines the level of detail about provisioned throughput consumption that is returned in the response.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Return Item Collection Metrics</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>SIZE</p></li><li><p>NONE</p></li></ul></div></div></td><td><div><div><p>Determines whether item collection metrics are returned.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Return Values</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NONE</p></li><li><p>ALL_OLD</p></li><li><p>UPDATED_OLD</p></li><li><p>ALL_NEW</p></li><li><p>UPDATED_NEW</p></li></ul></div></div></td><td><div><div><p>Use if you want to get the item attributes as they appear before or after they are updated.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Update Expression</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression that defines one or more attributes to be updated, the action to be performed on them, and new value(s) for them.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Attribute Updates</strong></p></td><td><div><div><p>Object</p></div></div></td><td><div><div><p>This is a legacy parameter. Use updateExpression instead.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Expected</strong></p></td><td><div><div><p>Object</p></div></div></td><td><div><div><p>This is a legacy parameter. Use conditionExpression instead.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Conditional Operator</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AND</p></li><li><p>OR</p></li></ul></div></div></td><td><div><div><p>A logical operator to apply to the conditions.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Condition Expression</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Attribute Names</strong></p></td><td><div><div><p>Object</p></div></div></td><td><div><div><p>One or more substitution tokens for attribute names in an expression.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Attribute Values</strong></p></td><td><div><div><p>Object</p></div></div></td><td><div><div><p>One or more values to substitute in an expression.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Connection Timeout</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The maximum time for one DynamoDB request attempt, including the connection and response. Retries aren’t included. The <strong>Connection Timeout Unit</strong> field sets the time unit. When you don’t set this field, the operation uses the configuration value.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Connection Timeout Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>Time unit for the <strong>Connection Timeout</strong> field. When you don’t set this field, the operation uses the configuration value.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Socket Timeout</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The maximum time for the whole DynamoDB call, including all retries. The <strong>Socket Timeout Unit</strong> field sets the time unit. When you don’t set this field, the operation uses the configuration value.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Socket Timeout Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>Time unit for the <strong>Socket Timeout</strong> field. When you don’t set this field, the operation uses the configuration value.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p><a href="#UpdateItemResult">Update Item Result</a></p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#RequestIDAttribute">Request ID Attribute</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Default Configuration](#config)

#### Throws

- DYNAMODB:ACCESS\_DENIED\_EXCEPTION

- DYNAMODB:CONDITIONAL\_CHECK\_FAILED\_EXCEPTION

- DYNAMODB:CONNECTIVITY

- DYNAMODB:INCOMPLETE\_SIGNATURE\_EXCEPTION

- DYNAMODB:ITEM\_COLLECTION\_SIZE\_LIMIT\_EXCEEDED\_EXCEPTION

- DYNAMODB:LIMIT\_EXCEEDED\_EXCEPTION

- DYNAMODB:MISSING\_AUTHENTICATION\_TOKEN\_EXCEPTION

- DYNAMODB:PROVISIONED\_THROUGHPUT\_EXCEEDED\_EXCEPTION

- DYNAMODB:RESOURCE\_IN\_USE\_EXCEPTION

- DYNAMODB:RESOURCE\_NOT\_FOUND\_EXCEPTION

- DYNAMODB:RETRY\_EXHAUSTED

- DYNAMODB:THROTTLING\_EXCEPTION

- DYNAMODB:UNEXPECTED\_SERVICE\_ERROR

- DYNAMODB:UNRECOGNIZED\_CLIENT\_EXCEPTION

- DYNAMODB:VALIDATION\_EXCEPTION

- DYNAMODB:AUTHORIZATION\_NOT\_FOUND

### Update Table

`<dynamodb:update-table>`

This operation modifies the provisioned throughput settings, global secondary indexes, or DynamoDB
Streams settings for a given table.

For information, see the
[Amazon DynamoDB API Reference](https://docs.aws.amazon.com/amazondynamodb/latest/APIReference/API_UpdateTable.html)
for this operation.

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Table Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the table to update.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Attribute Definitions</strong></p></td><td><div><div><p>Array of <a href="#AttributeDefinition">Attribute Definition</a></p></div></div></td><td><div><div><p>An array of attributes that describe the key schema for the table and indexes. If you are adding a new global secondary index to the table, AttributeDefinitions must include the key elements of the new index.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Read Capacity Units</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The maximum number of strongly consistent reads consumed per second before DynamoDB returns a ThrottlingException.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Write Capacity Units</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The maximum number of writes consumed per second before DynamoDB returns a ThrottlingException.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Global Secondary Index Updates</strong></p></td><td><div><div><p>Array of <a href="#GlobalSecondaryIndexUpdate">Global Secondary Index Update</a></p></div></div></td><td><div><div><p>An array of one or more global secondary indexes for the table.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Stream View Type</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NEW_IMAGE</p></li><li><p>OLD_IMAGE</p></li><li><p>NEW_AND_OLD_IMAGES</p></li><li><p>KEYS_ONLY</p></li></ul></div></div></td><td><div><div><p>When an item in the table is modified, StreamViewType determines what information is written to the stream for this table.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Stream Enabled</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Indicates whether DynamoDB Streams is enabled (true) or disabled (false) on the table.</p></div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Connection Timeout</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The maximum time for one DynamoDB request attempt, including the connection and response. Retries aren’t included. The <strong>Connection Timeout Unit</strong> field sets the time unit. When you don’t set this field, the operation uses the configuration value.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Connection Timeout Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>Time unit for the <strong>Connection Timeout</strong> field. When you don’t set this field, the operation uses the configuration value.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Socket Timeout</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The maximum time for the whole DynamoDB call, including all retries. The <strong>Socket Timeout Unit</strong> field sets the time unit. When you don’t set this field, the operation uses the configuration value.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Socket Timeout Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>Time unit for the <strong>Socket Timeout</strong> field. When you don’t set this field, the operation uses the configuration value.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p><a href="#TableDescription">Table Description</a></p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#RequestIDAttribute">Request ID Attribute</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Default Configuration](#config)

#### Throws

- DYNAMODB:ACCESS\_DENIED\_EXCEPTION

- DYNAMODB:CONDITIONAL\_CHECK\_FAILED\_EXCEPTION

- DYNAMODB:CONNECTIVITY

- DYNAMODB:INCOMPLETE\_SIGNATURE\_EXCEPTION

- DYNAMODB:ITEM\_COLLECTION\_SIZE\_LIMIT\_EXCEEDED\_EXCEPTION

- DYNAMODB:LIMIT\_EXCEEDED\_EXCEPTION

- DYNAMODB:MISSING\_AUTHENTICATION\_TOKEN\_EXCEPTION

- DYNAMODB:PROVISIONED\_THROUGHPUT\_EXCEEDED\_EXCEPTION

- DYNAMODB:RESOURCE\_IN\_USE\_EXCEPTION

- DYNAMODB:RESOURCE\_NOT\_FOUND\_EXCEPTION

- DYNAMODB:RETRY\_EXHAUSTED

- DYNAMODB:THROTTLING\_EXCEPTION

- DYNAMODB:UNEXPECTED\_SERVICE\_ERROR

- DYNAMODB:UNRECOGNIZED\_CLIENT\_EXCEPTION

- DYNAMODB:VALIDATION\_EXCEPTION

- DYNAMODB:AUTHORIZATION\_NOT\_FOUND

### Describe Stream

`<dynamodb:describe-stream>`

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Stream ARN</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Connection Timeout</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The maximum time for one DynamoDB request attempt, including the connection and response. Retries aren’t included. The <strong>Connection Timeout Unit</strong> field sets the time unit. When you don’t set this field, the operation uses the configuration value.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Connection Timeout Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>Time unit for the <strong>Connection Timeout</strong> field. When you don’t set this field, the operation uses the configuration value.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Socket Timeout</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The maximum time for the whole DynamoDB call, including all retries. The <strong>Socket Timeout Unit</strong> field sets the time unit. When you don’t set this field, the operation uses the configuration value.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Socket Timeout Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>Time unit for the <strong>Socket Timeout</strong> field. When you don’t set this field, the operation uses the configuration value.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p><a href="#StreamDescription">Stream Description</a></p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#RequestIDAttribute">Request ID Attribute</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Streams Configuration](#streams-config)

#### Throws

- DYNAMODB:ACCESS\_DENIED\_EXCEPTION

- DYNAMODB:CONDITIONAL\_CHECK\_FAILED\_EXCEPTION

- DYNAMODB:CONNECTIVITY

- DYNAMODB:INCOMPLETE\_SIGNATURE\_EXCEPTION

- DYNAMODB:ITEM\_COLLECTION\_SIZE\_LIMIT\_EXCEEDED\_EXCEPTION

- DYNAMODB:LIMIT\_EXCEEDED\_EXCEPTION

- DYNAMODB:MISSING\_AUTHENTICATION\_TOKEN\_EXCEPTION

- DYNAMODB:PROVISIONED\_THROUGHPUT\_EXCEEDED\_EXCEPTION

- DYNAMODB:RESOURCE\_IN\_USE\_EXCEPTION

- DYNAMODB:RESOURCE\_NOT\_FOUND\_EXCEPTION

- DYNAMODB:RETRY\_EXHAUSTED

- DYNAMODB:THROTTLING\_EXCEPTION

- DYNAMODB:UNEXPECTED\_SERVICE\_ERROR

- DYNAMODB:UNRECOGNIZED\_CLIENT\_EXCEPTION

- DYNAMODB:VALIDATION\_EXCEPTION

- DYNAMODB:AUTHORIZATION\_NOT\_FOUND

### Get Records

`<dynamodb:get-records>`

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Shard Iterator</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>A shard iterator that was retrieved from a previous <strong>Get Shard Iterator</strong> operation.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Streaming Strategy</strong></p></td><td><div><div><ul><li><p><a href="#repeatable-in-memory-iterable">Repeatable In Memory Iterable</a></p></li><li><p><a href="#repeatable-file-store-iterable">Repeatable File Store Iterable</a></p></li><li><p>non-repeatable-iterable</p></li></ul></div></div></td><td><div><div><p>Configure to use repeatable streams.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Connection Timeout</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The maximum time for one DynamoDB request attempt, including the connection and response. Retries aren’t included. The <strong>Connection Timeout Unit</strong> field sets the time unit. When you don’t set this field, the operation uses the configuration value.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Connection Timeout Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>Time unit for the <strong>Connection Timeout</strong> field. When you don’t set this field, the operation uses the configuration value.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Socket Timeout</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The maximum time for the whole DynamoDB call, including all retries. The <strong>Socket Timeout Unit</strong> field sets the time unit. When you don’t set this field, the operation uses the configuration value.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Socket Timeout Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>Time unit for the <strong>Socket Timeout</strong> field. When you don’t set this field, the operation uses the configuration value.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Array of Message of <a href="#Record">Record</a> payload and <a href="#RequestIDAttribute">Request ID Attribute</a> attributes</p></td></tr></tbody></table>

### For Configurations

- [Streams Configuration](#streams-config)

#### Throws

- DYNAMODB:ACCESS\_DENIED\_EXCEPTION

- DYNAMODB:CONDITIONAL\_CHECK\_FAILED\_EXCEPTION

- DYNAMODB:INCOMPLETE\_SIGNATURE\_EXCEPTION

- DYNAMODB:ITEM\_COLLECTION\_SIZE\_LIMIT\_EXCEEDED\_EXCEPTION

- DYNAMODB:LIMIT\_EXCEEDED\_EXCEPTION

- DYNAMODB:MISSING\_AUTHENTICATION\_TOKEN\_EXCEPTION

- DYNAMODB:PROVISIONED\_THROUGHPUT\_EXCEEDED\_EXCEPTION

- DYNAMODB:RESOURCE\_IN\_USE\_EXCEPTION

- DYNAMODB:RESOURCE\_NOT\_FOUND\_EXCEPTION

- DYNAMODB:THROTTLING\_EXCEPTION

- DYNAMODB:UNEXPECTED\_SERVICE\_ERROR

- DYNAMODB:UNRECOGNIZED\_CLIENT\_EXCEPTION

- DYNAMODB:VALIDATION\_EXCEPTION

- DYNAMODB:AUTHORIZATION\_NOT\_FOUND

- DYNAMODB:CONNECTIVITY

### Get Shard Iterator

`<dynamodb:get-shard-iterator>`

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Shard Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Shard Iterator Type</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Specifies how to use the shard iterator.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Starting Sequence Number</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Stream ARN</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Connection Timeout</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The maximum time for one DynamoDB request attempt, including the connection and response. Retries aren’t included. The <strong>Connection Timeout Unit</strong> field sets the time unit. When you don’t set this field, the operation uses the configuration value.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Connection Timeout Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>Time unit for the <strong>Connection Timeout</strong> field. When you don’t set this field, the operation uses the configuration value.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Socket Timeout</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The maximum time for the whole DynamoDB call, including all retries. The <strong>Socket Timeout Unit</strong> field sets the time unit. When you don’t set this field, the operation uses the configuration value.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Socket Timeout Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>Time unit for the <strong>Socket Timeout</strong> field. When you don’t set this field, the operation uses the configuration value.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#RequestIDAttribute">Request ID Attribute</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Streams Configuration](#streams-config)

#### Throws

- DYNAMODB:ACCESS\_DENIED\_EXCEPTION

- DYNAMODB:CONDITIONAL\_CHECK\_FAILED\_EXCEPTION

- DYNAMODB:CONNECTIVITY

- DYNAMODB:INCOMPLETE\_SIGNATURE\_EXCEPTION

- DYNAMODB:ITEM\_COLLECTION\_SIZE\_LIMIT\_EXCEEDED\_EXCEPTION

- DYNAMODB:LIMIT\_EXCEEDED\_EXCEPTION

- DYNAMODB:MISSING\_AUTHENTICATION\_TOKEN\_EXCEPTION

- DYNAMODB:PROVISIONED\_THROUGHPUT\_EXCEEDED\_EXCEPTION

- DYNAMODB:RESOURCE\_IN\_USE\_EXCEPTION

- DYNAMODB:RESOURCE\_NOT\_FOUND\_EXCEPTION

- DYNAMODB:RETRY\_EXHAUSTED

- DYNAMODB:THROTTLING\_EXCEPTION

- DYNAMODB:UNEXPECTED\_SERVICE\_ERROR

- DYNAMODB:UNRECOGNIZED\_CLIENT\_EXCEPTION

- DYNAMODB:VALIDATION\_EXCEPTION

- DYNAMODB:AUTHORIZATION\_NOT\_FOUND

### List Streams

`<dynamodb:list-streams>`

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Table Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Streaming Strategy</strong></p></td><td><div><div><ul><li><p><a href="#repeatable-in-memory-iterable">Repeatable In Memory Iterable</a></p></li><li><p><a href="#repeatable-file-store-iterable">Repeatable File Store Iterable</a></p></li><li><p>non-repeatable-iterable</p></li></ul></div></div></td><td><div><div><p>Configure to use repeatable streams.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Connection Timeout</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The maximum time for one DynamoDB request attempt, including the connection and response. Retries aren’t included. The <strong>Connection Timeout Unit</strong> field sets the time unit. When you don’t set this field, the operation uses the configuration value.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Connection Timeout Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>Time unit for the <strong>Connection Timeout</strong> field. When you don’t set this field, the operation uses the configuration value.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Socket Timeout</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The maximum time for the whole DynamoDB call, including all retries. The <strong>Socket Timeout Unit</strong> field sets the time unit. When you don’t set this field, the operation uses the configuration value.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Socket Timeout Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>Time unit for the <strong>Socket Timeout</strong> field. When you don’t set this field, the operation uses the configuration value.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Array of Message of <a href="#Stream">Stream</a> payload and <a href="#RequestIDAttribute">Request ID Attribute</a> attributes</p></td></tr></tbody></table>

### For Configurations

- [Streams Configuration](#streams-config)

#### Throws

- DYNAMODB:ACCESS\_DENIED\_EXCEPTION

- DYNAMODB:CONDITIONAL\_CHECK\_FAILED\_EXCEPTION

- DYNAMODB:INCOMPLETE\_SIGNATURE\_EXCEPTION

- DYNAMODB:ITEM\_COLLECTION\_SIZE\_LIMIT\_EXCEEDED\_EXCEPTION

- DYNAMODB:LIMIT\_EXCEEDED\_EXCEPTION

- DYNAMODB:MISSING\_AUTHENTICATION\_TOKEN\_EXCEPTION

- DYNAMODB:PROVISIONED\_THROUGHPUT\_EXCEEDED\_EXCEPTION

- DYNAMODB:RESOURCE\_IN\_USE\_EXCEPTION

- DYNAMODB:RESOURCE\_NOT\_FOUND\_EXCEPTION

- DYNAMODB:THROTTLING\_EXCEPTION

- DYNAMODB:UNEXPECTED\_SERVICE\_ERROR

- DYNAMODB:UNRECOGNIZED\_CLIENT\_EXCEPTION

- DYNAMODB:VALIDATION\_EXCEPTION

- DYNAMODB:AUTHORIZATION\_NOT\_FOUND

- DYNAMODB:CONNECTIVITY

## Types

### TLS

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Enabled Protocols</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>A comma-separated list of protocols enabled for this context.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Enabled Cipher Suites</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>A comma separated list of cipher suites enabled for this context.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Trust Store</strong></p></td><td><div><div><p><a href="#TrustStore">Trust Store</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Key Store</strong></p></td><td><div><div><p><a href="#KeyStore">Key Store</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Revocation Check</strong></p></td><td><div><div><ul><li><p><a href="#standard-revocation-check">Standard Revocation Check</a></p></li><li><p><a href="#custom-ocsp-responder">Custom OCSP Responder</a></p></li><li><p><a href="#crl-file">CRL File</a></p></li></ul></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Trust Store

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Path</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The location (which will be resolved relative to the current classpath and file system, if possible) of the trust store.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Password</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The password used to protect the trust store.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Type</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The type of store used.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Algorithm</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The algorithm used by the trust store.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Insecure</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>If true, no certificate validations will be performed, rendering connections vulnerable to attacks. Use at your own risk.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Key Store

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Path</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The location (which will be resolved relative to the current classpath and file system, if possible) of the key store.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Type</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The type of store used.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Alias</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>When the key store contains many private keys, this attribute indicates the alias of the key that should be used. If not defined, the first key in the file will be used by default.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Key Password</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The password used to protect the private key.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Password</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The password used to protect the key store.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Algorithm</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The algorithm used by the key store.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Standard Revocation Check

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Only End Entities</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Only verify the last element of the certificate chain.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Prefer Crls</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Try CRL instead of OCSP first.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>No Fallback</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Do not use the secondary checking method (the one not selected before).</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Soft Fail</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Avoid verification failure when the revocation server can not be reached or is busy.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Custom OCSP Responder

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Url</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The URL of the OCSP responder.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Cert Alias</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Alias of the signing certificate for the OCSP response (must be in the trust store), if present.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### CRL File

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Path</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The path to the CRL file.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Reconnection

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Fails Deployment</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>When the application is deployed, a connectivity test is performed on all connectors. If set to true, deployment fails if the test doesn’t pass after exhausting the associated reconnection strategy.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>The reconnection strategy to use.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Reconnect

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Frequency</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>How often to reconnect (in milliseconds)</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Count</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The number of reconnection attempts to make</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>blocking</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>If false, the reconnection strategy runs in a separate, non-blocking thread</p></div></div></td><td><div><div><p>true</p></div></div></td><td><div></div></td></tr></tbody></table>

### Reconnect Forever

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Frequency</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>How often in milliseconds to reconnect.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>blocking</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>If false, the reconnection strategy runs in a separate, non-blocking thread</p></div></div></td><td><div><div><p>true</p></div></div></td><td><div></div></td></tr></tbody></table>

### Expiration Policy

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Max Idle Time</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>A scalar time value for the maximum amount of time a dynamic configuration instance should be allowed to be idle before it’s considered eligible for expiration.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Time Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>A time unit that qualifies the <strong>Max Idle Time</strong> attribute.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Batch Write Item Result

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Consumed Capacity</strong></p></td><td><div><div><p>Array of <a href="#ConsumedCapacity">Consumed Capacity</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Item Collection Metrics</strong></p></td><td><div><div><p>Object</p></div></div></td><td><div><div><p>Item collection metrics for the tables in the request. This value is null when the response doesn’t include metrics.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Unprocessed Items</strong></p></td><td><div><div><p>Object</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Consumed Capacity

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Capacity Units</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Global Secondary Indexes</strong></p></td><td><div><div><p>Object</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Local Secondary Indexes</strong></p></td><td><div><div><p>Object</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Table</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Table Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Request ID Attribute

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Request Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Batch Get Item Result

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Consumed Capacity</strong></p></td><td><div><div><p>Array of <a href="#ConsumedCapacity">Consumed Capacity</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Responses</strong></p></td><td><div><div><p>Object</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Unprocessed Keys</strong></p></td><td><div><div><p>Object</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Table Description

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Attribute Definitions</strong></p></td><td><div><div><p>Array of <a href="#AttributeDefinition">Attribute Definition</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Creation Date Time</strong></p></td><td><div><div><p>DateTime</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Global Secondary Indexes</strong></p></td><td><div><div><p>Array of <a href="#GlobalSecondaryIndexDescription">Global Secondary Index Description</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Item Count</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Key Schema</strong></p></td><td><div><div><p>Array of <a href="#KeySchemaElement">Key Schema Element</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Latest Stream Arn</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Latest Stream Label</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Local Secondary Indexes</strong></p></td><td><div><div><p>Array of <a href="#LocalSecondaryIndexDescription">Local Secondary Index Description</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Provisioned Throughput</strong></p></td><td><div><div><p><a href="#ProvisionedThroughputDescription">Provisioned Throughput Description</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Stream Specification</strong></p></td><td><div><div><p><a href="#StreamSpecification">Stream Specification</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Table Arn</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Table Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Table Size Bytes</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Table Status</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Attribute Definition

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Attribute Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Attribute Type</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>STRING</p></li><li><p>NUMBER</p></li><li><p>BINARY</p></li></ul></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Global Secondary Index Description

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Backfilling</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Index Arn</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Index Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Index Size Bytes</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Index Status</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>CREATING</p></li><li><p>UPDATING</p></li><li><p>DELETING</p></li><li><p>ACTIVE</p></li></ul></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Item Count</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Key Schema</strong></p></td><td><div><div><p>Array of <a href="#KeySchemaElement">Key Schema Element</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Projection</strong></p></td><td><div><div><p><a href="#Projection">Projection</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Provisioned Throughput</strong></p></td><td><div><div><p><a href="#ProvisionedThroughputDescription">Provisioned Throughput Description</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Key Schema Element

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Attribute Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Key Type</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>HASH</p></li><li><p>RANGE</p></li></ul></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Projection

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Non Key Attributes</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Projection Type</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>ALL</p></li><li><p>KEYS_ONLY</p></li><li><p>INCLUDE</p></li></ul></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Provisioned Throughput Description

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Last Decrease Date Time</strong></p></td><td><div><div><p>DateTime</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Last Increase Date Time</strong></p></td><td><div><div><p>DateTime</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Number Of Decreases Today</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Read Capacity Units</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Write Capacity Units</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Local Secondary Index Description

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Index Arn</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Index Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Index Size Bytes</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Item Count</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Key Schema</strong></p></td><td><div><div><p>Array of <a href="#KeySchemaElement">Key Schema Element</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Projection</strong></p></td><td><div><div><p><a href="#Projection">Projection</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Stream Specification

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Stream Enabled</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Stream View Type</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NEW_IMAGE</p></li><li><p>OLD_IMAGE</p></li><li><p>NEW_AND_OLD_IMAGES</p></li><li><p>KEYS_ONLY</p></li></ul></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Global Secondary Index

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Index Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Key Schema</strong></p></td><td><div><div><p>Array of <a href="#KeySchemaElement">Key Schema Element</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Projection</strong></p></td><td><div><div><p><a href="#Projection">Projection</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Provisioned Throughput</strong></p></td><td><div><div><p><a href="#ProvisionedThroughput">Provisioned Throughput</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Provisioned Throughput

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Read Capacity Units</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Write Capacity Units</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Local Secondary Index

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Index Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Key Schema</strong></p></td><td><div><div><p>Array of <a href="#KeySchemaElement">Key Schema Element</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Projection</strong></p></td><td><div><div><p><a href="#Projection">Projection</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Delete Item Result

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Attributes</strong></p></td><td><div><div><p>Object</p></div></div></td><td><div><div><p>Returned item attributes. This value is null when the operation doesn’t return attributes.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Consumed Capacity</strong></p></td><td><div><div><p><a href="#ConsumedCapacity">Consumed Capacity</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Item Collection Metrics</strong></p></td><td><div><div><p><a href="#ItemCollectionMetrics">Item Collection Metrics</a></p></div></div></td><td><div><div><p>Item collection metrics for the operation. This value is null when the operation doesn’t return metrics.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Item Collection Metrics

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Item Collection Key</strong></p></td><td><div><div><p>Object</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Size Estimate Range GB</strong></p></td><td><div><div><p>Array of Number</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Get Item Result

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Consumed Capacity</strong></p></td><td><div><div><p><a href="#ConsumedCapacity">Consumed Capacity</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Item</strong></p></td><td><div><div><p>Object</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### List Tables Result

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Last Evaluated Table Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Table Names</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Put Item Result

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Attributes</strong></p></td><td><div><div><p>Object</p></div></div></td><td><div><div><p>Returned item attributes. This value is null when the operation doesn’t return attributes.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Consumed Capacity</strong></p></td><td><div><div><p><a href="#ConsumedCapacity">Consumed Capacity</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Item Collection Metrics</strong></p></td><td><div><div><p><a href="#ItemCollectionMetrics">Item Collection Metrics</a></p></div></div></td><td><div><div><p>Item collection metrics for the operation. This value is null when the operation doesn’t return metrics.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Query Result

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Consumed Capacity</strong></p></td><td><div><div><p><a href="#ConsumedCapacity">Consumed Capacity</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Count</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Items</strong></p></td><td><div><div><p>Array of Object</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Last Evaluated Key</strong></p></td><td><div><div><p>Object</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Scanned Count</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Scan Result

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Consumed Capacity</strong></p></td><td><div><div><p><a href="#ConsumedCapacity">Consumed Capacity</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Count</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Items</strong></p></td><td><div><div><p>Array of Object</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Last Evaluated Key</strong></p></td><td><div><div><p>Object</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Scanned Count</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Update Item Result

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Attributes</strong></p></td><td><div><div><p>Object</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Consumed Capacity</strong></p></td><td><div><div><p><a href="#ConsumedCapacity">Consumed Capacity</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Item Collection Metrics</strong></p></td><td><div><div><p><a href="#ItemCollectionMetrics">Item Collection Metrics</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Global Secondary Index Update

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Create</strong></p></td><td><div><div><p><a href="#CreateGlobalSecondaryIndexAction">Create Global Secondary Index Action</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Delete</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Update</strong></p></td><td><div><div><p><a href="#UpdateGlobalSecondaryIndexAction">Update Global Secondary Index Action</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Create Global Secondary Index Action

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Index Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Key Schema</strong></p></td><td><div><div><p>Array of <a href="#KeySchemaElement">Key Schema Element</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Projection</strong></p></td><td><div><div><p><a href="#Projection">Projection</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Provisioned Throughput</strong></p></td><td><div><div><p><a href="#ProvisionedThroughput">Provisioned Throughput</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Update Global Secondary Index Action

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Index Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Provisioned Throughput</strong></p></td><td><div><div><p><a href="#ProvisionedThroughput">Provisioned Throughput</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Stream Description

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Creation Request Date Time</strong></p></td><td><div><div><p>DateTime</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Key Schema</strong></p></td><td><div><div><p>Array of <a href="#KeySchemaElement">Key Schema Element</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Last Evaluated Shard Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Shards</strong></p></td><td><div><div><p>Array of <a href="#Shard">Shard</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Stream Arn</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Stream Label</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Stream Status</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>ENABLING</p></li><li><p>ENABLED</p></li><li><p>DISABLING</p></li><li><p>DISABLED</p></li></ul></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Stream View Type</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NEW_IMAGE</p></li><li><p>OLD_IMAGE</p></li><li><p>NEW_AND_OLD_IMAGES</p></li><li><p>KEYS_ONLY</p></li></ul></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Table Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Shard

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Parent Shard Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Sequence Number Range</strong></p></td><td><div><div><p><a href="#SequenceNumberRange">Sequence Number Range</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Shard Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Sequence Number Range

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Ending Sequence Number</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Starting Sequence Number</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Record

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Aws Region</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Dynamodb</strong></p></td><td><div><div><p><a href="#StreamRecord">Stream Record</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Event ID</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Event Name</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>INSERT</p></li><li><p>MODIFY</p></li><li><p>REMOVE</p></li></ul></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Event Source</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Event Version</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>User Identity</strong></p></td><td><div><div><p><a href="#Identity">Identity</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Stream Record

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Approximate Creation Date Time</strong></p></td><td><div><div><p>DateTime</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Keys</strong></p></td><td><div><div><p>Object</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>New Image</strong></p></td><td><div><div><p>Object</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Old Image</strong></p></td><td><div><div><p>Object</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Sequence Number</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Size Bytes</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Stream View Type</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NEW_IMAGE</p></li><li><p>OLD_IMAGE</p></li><li><p>NEW_AND_OLD_IMAGES</p></li><li><p>KEYS_ONLY</p></li></ul></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Identity

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Principal Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Type</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Repeatable In Memory Iterable

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Initial Buffer Size</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The amount of instances that is initially be allowed to be kept in memory to consume the stream and provide random access to it. If the stream contains more data than can fit into this buffer, then the buffer expands according to the bufferSizeIncrement attribute, with an upper limit of maxInMemorySize. Default value is 100 instances.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Buffer Size Increment</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>This is by how much the buffer size expands if it exceeds its initial size. Setting a value of zero or lower means that the buffer should not expand, meaning that a STREAM_MAXIMUM_SIZE_EXCEEDED error is raised when the buffer gets full. Default value is 100 instances.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Max Buffer Size</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The maximum amount of memory to use. If more than that is used then a STREAM_MAXIMUM_SIZE_EXCEEDED error is raised. A value lower than or equal to zero means no limit.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Repeatable File Store Iterable

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Max In Memory Size</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The maximum amount of instances to keep in memory. If more than that is required, then it will start to buffer the content on disk.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Buffer Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>BYTE</p></li><li><p>KB</p></li><li><p>MB</p></li><li><p>GB</p></li></ul></div></div></td><td><div><div><p>The unit in which maxInMemorySize is expressed</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Stream

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Stream Arn</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Stream Label</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Table Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

## See Also

[Salesforce Help](https://help.salesforce.com)
