---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 344ba4896f895f2eb03747c9f950a82bb9f62ba7830cc29201b4cedb5e38bf6e
title: Amazon SNS 4.8 Connector Reference
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/amazon-sns-connector/latest/amazon-sns-connector-reference.md
canonical_url: https://docs.mulesoft.com/amazon-sns-connector/latest/amazon-sns-connector-reference
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 62d6849b346952452378608f6e332f565f350b67dbc8298aa8c927fabe27cd61
description: MuleSoft Documentation Site
products:
  - Amazon SNS Connector
release: "4.8"
latest: true
---
---
product: Amazon SNS Connector
version: 4.8
is-latest-version: true
---

# Amazon SNS 4.8 Connector Reference

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Release Notes:
[Amazon SNS Connector Release Notes](https://docs.mulesoft.com/release-notes/connector/amazon-sns-connector-release-notes-mule-4)

## Configurations

---

### Default Configuration

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name for this configuration. Connectors reference the configuration with this name.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Connection</strong></p></td><td><div><div><ul><li><p><a href="#config_basic">Basic</a></p></li><li><p><a href="#config_role">Role</a></p></li></ul></div></div></td><td><div><div><p>The connection types to provide to this configuration.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Globally Defined Default Topic ARN.</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Expiration Policy</strong></p></td><td><div><div><p><a href="#ExpirationPolicy">Expiration Policy</a></p></div></div></td><td><div><div><p>Configures the minimum amount of time that a dynamic configuration instance can remain idle before Mule considers it eligible for expiration. This does not mean that the instance expires at the exact moment that it becomes eligible. Mule purges the instances as appropriate.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Connection Types

##### Basic

###### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Session Token</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The session token provided by AWS Security Token Service (STS).</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Test Topic</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The topic used to test the connection.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Connection Timeout</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The amount of time to wait (in milliseconds) when initially establishing a connection before the connector gives up and times out. A value of 0 means infinity and is not recommended.</p></div></div></td><td><div><div><p>50000</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Max Connections</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Sets the maximum number of allowed open HTTP connections.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Socket Timeout</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The amount of time to wait (in milliseconds) for data to be transferred over an established, open connection before the connection times out. A value of 0 means infinity and is not recommended.</p></div></div></td><td><div><div><p>50000</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Access Key</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The access key provided by Amazon.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Secret Key</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The secret key provided by Amazon.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Try Default AWSCredentials Provider Chain</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Set this field to <code>true</code> to obtain credentials from the AWS environment. See <a href="https://docs.aws.amazon.com/sdk-for-java/latest/developer-guide/credentials.html">Supplying and Receiving AWS Credentials</a>.</p></div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Region Endpoint</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Set the topic region endpoint.</p></div></div></td><td><div><div><p>US_EAST_1</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Custom Service Endpoint</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Set a custom service endpoint. Useful when a non-standard service endpoint is required, such as a VPC endpoint. For local connections, set this field to <code>http://localhost:8000/</code>.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>TLS Configuration</strong></p></td><td><div><div><p><a href="#Tls">TLS</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection</strong></p></td><td><div><div><p><a href="#Reconnection">Reconnection</a></p></div></div></td><td><div><div><p>When the application is deployed, a connectivity test is performed on all connectors. If set to <code>true</code>, deployment fails if the test doesn’t pass after exhausting the associated reconnection strategy.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Host</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Specifies the proxy host, including the protocol. Must be in the format <code>http://&lt;host&gt;</code> or <code>https://&lt;host&gt;</code> (for example, <code>https://localhost</code>).</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Port</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Specifies the proxy port. This parameter is required if a proxy host is provided.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Username</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The optional proxy username.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Password</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The optional proxy password.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Domain</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The optional proxy domain.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Workstation</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The optional proxy workstation.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

##### Role

###### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Role ARN</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The Role ARN uniquely identifies role to assume to gain cross account access.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Custom STS Endpoint</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Set a custom STS endpoint. Useful when a non-standard service endpoint is required, such as a VPC endpoint. The custom STS endpoint might not work if <code>DefaultAWSCredentialsProviderChain</code> is used. Instead, use AWS environment variables such as <code>AWS_STS_REGIONAL_ENDPOINTS</code>, <code>AWS_REGION</code>, and <code>AWS_ENDPOINT_URL</code>.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>External ID</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>A unique identifier that might be required when you assume a role in another account. If the administrator of the account to which the role belongs provides an external ID, then provide that value in this field.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Test Topic ARN</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The topic used to test the connection.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Connection Timeout</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The amount of time to wait (in milliseconds) when initially establishing a connection before the connector gives up and times out. A value of 0 means infinity and is not recommended.</p></div></div></td><td><div><div><p>50000</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Max Connections</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Sets the maximum number of allowed open HTTP connections.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Socket Timeout</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The amount of time to wait (in milliseconds) for data to be transferred over an established, open connection before the connection times out. A value of 0 means infinity and is not recommended.</p></div></div></td><td><div><div><p>50000</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Access Key</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The access key provided by Amazon.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Secret Key</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The secret key provided by Amazon.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Try Default AWSCredentials Provider Chain</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Set this field to <code>true</code> to obtain credentials from the AWS environment. See: <a href="https://docs.aws.amazon.com/sdk-for-java/latest/developer-guide/credentials.html">Supplying and Receiving AWS Credentials</a>.</p></div></div></td><td><div><div><p>false</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Region Endpoint</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Set the topic region endpoint.</p></div></div></td><td><div><div><p>US_EAST_1</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Custom Service Endpoint</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Set a custom service endpoint. Useful when a non-standard service endpoint is required, such as a VPC endpoint. For local connections, set this field to <code>http://localhost:8000/</code>.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>TLS Configuration</strong></p></td><td><div><div><p><a href="#Tls">TLS</a></p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection</strong></p></td><td><div><div><p><a href="#Reconnection">Reconnection</a></p></div></div></td><td><div><div><p>When the application is deployed, a connectivity test is performed on all connectors. If set to <code>true</code>, deployment fails if the test doesn’t pass after exhausting the associated reconnection strategy.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Host</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Specifies the proxy host, including the protocol. Must be in the format <code>http://&lt;host&gt;</code> or <code>https://&lt;host&gt;</code> (for example, <code>https://localhost</code>).</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Port</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Specifies the proxy port. This parameter is required if a proxy host is provided.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Username</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The optional proxy username.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Password</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The optional proxy password.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Domain</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The optional proxy domain.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Workstation</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The optional proxy workstation.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

## Operations

- [Add Permission](#addPermission)

- [Confirm Subscription](#confirmSubscription)

- [Create Platform Application](#createPlatformApplication)

- [Create Platform Endpoint](#createPlatformEndpoint)

- [Create Topic](#createTopic)

- [Delete Endpoint](#deleteEndpoint)

- [Delete Platform Application](#deletePlatformApplication)

- [Delete Topic](#deleteTopic)

- [Get Endpoint Attributes](#getEndpointAttributes)

- [Get Platform Application Attributes](#getPlatformApplicationAttributes)

- [Get Subscription Attributes](#getSubscriptionAttributes)

- [Get Topic Attributes](#getTopicAttributes)

- [List Endpoints By Platform Application](#listEndpointsByPlatformApplication)

- [List Platform Applications](#listPlatformApplications)

- [List Subscriptions](#listSubscriptions)

- [List Subscriptions By Topic](#listSubscriptionsByTopic)

- [List Topics](#listTopics)

- [Publish](#publish)

- [Remove Permission](#removePermission)

- [Set Endpoint Attributes](#setEndpointAttributes)

- [Set Platform Application Attributes](#setPlatformApplicationAttributes)

- [Set Subscription Attributes](#setSubscriptionAttributes)

- [Set Topic Attributes](#setTopicAttributes)

- [Subscribe](#subscribe)

- [Unsubscribe](#unsubscribe)

### Add Permission

`<sns:add-permission>`

Adds a statement to a topic’s access control policy, granting access for the specified AWS accounts
to the specified actions. See the
[Amazon SNS API Reference](https://docs.aws.amazon.com/sns/latest/api/API_AddPermission.html).

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Topic Arn</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The ARN of the topic whose access control policy you wish to modify.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Label</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>A unique identifier for the new policy statement.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Account Ids</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div><div><p>The AWS account IDs of the users (principals) who will be given access to the specified actions. The users must have AWS accounts, but do not need to be signed up for this service.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Action Names</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div><div><p>The action you want to allow for the specified principals.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Default Configuration](#config)

#### Throws

- SNS:INVALID\_PARAMETER\_VALUE

- SNS:INVALID\_PARAMETER

- SNS:INTERNAL\_ERROR

- SNS:CONNECTIVITY

- SNS:THROTTLED

- SNS:TOPIC\_LIMIT\_EXCEEDED

- SNS:AUTHORIZATION\_ERROR

- SNS:UNDEFINED\_TOPIC

- SNS:NOT\_FOUND

- SNS:SUBSCRIPTION\_LIMIT\_EXCEEDED

- SNS:ENDPOINT\_DISABLED

- SNS:UNKNOWN

- SNS:RETRY\_EXHAUSTED

- SNS:PLATFORM\_APPLICATION\_DISABLED

### Confirm Subscription

`<sns:confirm-subscription>`

The confirmSubscription action verifies an endpoint owner’s intent to receive messages by validating
the token sent to the endpoint by an earlier Subscribe action. If the token is valid, the action
creates a new subscription and returns its Amazon Resource Name (ARN). This call requires an AWS
signature only when the AuthenticateOnUnsubscribe flag is set to `true`. See the
[Amazon SNS API Reference](https://docs.aws.amazon.com/sns/latest/api/API_ConfirmSubscription.html).

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Topic Arn</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The ARN of the topic for which you wish to confirm a subscription.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Token</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Short-lived token sent to an endpoint during the <code>Subscribe</code> action.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Authenticate On Unsubscribe</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Disallows unauthenticated unsubscribes of the subscription. If the value of this parameter is <code>true</code> and the request has an AWS signature, then only the topic owner and the subscription owner can unsubscribe the endpoint. The unsubscribe action requires AWS authentication.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#RequestIDAttribute">Request ID Attribute</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Default Configuration](#config)

#### Throws

- SNS:INVALID\_PARAMETER\_VALUE

- SNS:INVALID\_PARAMETER

- SNS:INTERNAL\_ERROR

- SNS:CONNECTIVITY

- SNS:THROTTLED

- SNS:TOPIC\_LIMIT\_EXCEEDED

- SNS:AUTHORIZATION\_ERROR

- SNS:UNDEFINED\_TOPIC

- SNS:NOT\_FOUND

- SNS:SUBSCRIPTION\_LIMIT\_EXCEEDED

- SNS:ENDPOINT\_DISABLED

- SNS:UNKNOWN

- SNS:RETRY\_EXHAUSTED

- SNS:PLATFORM\_APPLICATION\_DISABLED

### Create Platform Application

`<sns:create-platform-application>`

Creates a platform application object for one of the supported push notification services, such as
APNs (Apple Push Notification service) and GCM (Google Cloud Messaging), to which devices and mobile
apps may register. See the
[Amazon SNS API Reference](https://docs.aws.amazon.com/sns/latest/api/API_CreatePlatformApplication.html).

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Application names must be made up of only uppercase and lowercase ASCII letters, numbers, underscores, hyphens, and periods, and must be between 1 and 256 characters long.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Platform</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The following platforms are supported: ADM (Amazon Device Messaging), APNs (Apple Push Notification service), APNS_SANDBOX, and GCM (Google Cloud Messaging).</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Attributes</strong></p></td><td><div><div><p>Object</p></div></div></td><td><div><div><p>The list of attributes.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#RequestIDAttribute">Request ID Attribute</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Default Configuration](#config)

#### Throws

- SNS:INVALID\_PARAMETER\_VALUE

- SNS:INVALID\_PARAMETER

- SNS:INTERNAL\_ERROR

- SNS:CONNECTIVITY

- SNS:THROTTLED

- SNS:TOPIC\_LIMIT\_EXCEEDED

- SNS:AUTHORIZATION\_ERROR

- SNS:UNDEFINED\_TOPIC

- SNS:NOT\_FOUND

- SNS:SUBSCRIPTION\_LIMIT\_EXCEEDED

- SNS:ENDPOINT\_DISABLED

- SNS:UNKNOWN

- SNS:RETRY\_EXHAUSTED

- SNS:PLATFORM\_APPLICATION\_DISABLED

### Create Platform Endpoint

`<sns:create-platform-endpoint>`

Creates an endpoint for a device and mobile app on one of the supported push notification services.
CreatePlatformEndpoint requires the PlatformApplicationArn that is returned from
CreatePlatformApplication. See the
[Amazon SNS API Reference](https://docs.aws.amazon.com/sns/latest/api/API_CreatePlatformEndpoint.html).

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Platform Application Arn</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>PlatformApplicationArn returned from CreatePlatformApplication is used to create a an endpoint.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Token</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Unique identifier created by the notification service for an app on a device. The specific name for Token will vary, depending on which notification service is being used. For example, when using APNs (Apple Push Notification service) as the notification service, you need the device token. Alternatively, when using GCM (Google Cloud Messaging) or ADM (Amazon Device Messaging), the device token equivalent is called the registration ID.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Custom User Data</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Arbitrary user data to associate with the endpoint. Amazon SNS does not use this data. The data must be in UTF-8 format and less than 2KB.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Attributes</strong></p></td><td><div><div><p>Object</p></div></div></td><td><div><div><p>The list of attributes.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#RequestIDAttribute">Request ID Attribute</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Default Configuration](#config)

#### Throws

- SNS:INVALID\_PARAMETER\_VALUE

- SNS:INVALID\_PARAMETER

- SNS:INTERNAL\_ERROR

- SNS:CONNECTIVITY

- SNS:THROTTLED

- SNS:TOPIC\_LIMIT\_EXCEEDED

- SNS:AUTHORIZATION\_ERROR

- SNS:UNDEFINED\_TOPIC

- SNS:NOT\_FOUND

- SNS:SUBSCRIPTION\_LIMIT\_EXCEEDED

- SNS:ENDPOINT\_DISABLED

- SNS:UNKNOWN

- SNS:RETRY\_EXHAUSTED

- SNS:PLATFORM\_APPLICATION\_DISABLED

### Create Topic

`<sns:create-topic>`

The CreateTopic action creates a topic to which notifications can be published. Users can create at
most 100 topics. See the
[Amazon SNS API Reference](https://docs.aws.amazon.com/sns/latest/api/API_CreateTopic.html).

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Topic Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the topic. Maximum 256 characters. Can include alphanumeric characters, hyphens, and underscores. FIFO topic names must end with <code>.fifo</code>.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Content Based Deduplication</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Enables content-based deduplication for FIFO topics. If you create a FIFO topic and set this parameter to <code>false</code>, you must specify a value for the <strong>Message Deduplication Id</strong> parameter for the <strong>Publish</strong> operation. When you set this parameter to <code>true</code>, Amazon SNS uses a SHA-256 hash to generate the message deduplication ID using the body of the message (but not the attributes of the message).</p></div></div></td><td><div><div><p>true</p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#RequestIDAttribute">Request ID Attribute</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Default Configuration](#config)

#### Throws

- SNS:INVALID\_PARAMETER\_VALUE

- SNS:INVALID\_PARAMETER

- SNS:INTERNAL\_ERROR

- SNS:CONNECTIVITY

- SNS:THROTTLED

- SNS:TOPIC\_LIMIT\_EXCEEDED

- SNS:AUTHORIZATION\_ERROR

- SNS:UNDEFINED\_TOPIC

- SNS:NOT\_FOUND

- SNS:SUBSCRIPTION\_LIMIT\_EXCEEDED

- SNS:ENDPOINT\_DISABLED

- SNS:UNKNOWN

- SNS:RETRY\_EXHAUSTED

- SNS:PLATFORM\_APPLICATION\_DISABLED

### Delete Endpoint

`<sns:delete-endpoint>`

Deletes the endpoint for a device and mobile app from Amazon SNS. See the
[Amazon SNS API Reference](https://docs.aws.amazon.com/sns/latest/api/API_DeleteEndpoint.html).

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Endpoint Arn</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>EndpointArn of endpoint to delete.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Default Configuration](#config)

#### Throws

- SNS:INVALID\_PARAMETER\_VALUE

- SNS:INVALID\_PARAMETER

- SNS:INTERNAL\_ERROR

- SNS:CONNECTIVITY

- SNS:THROTTLED

- SNS:TOPIC\_LIMIT\_EXCEEDED

- SNS:AUTHORIZATION\_ERROR

- SNS:UNDEFINED\_TOPIC

- SNS:NOT\_FOUND

- SNS:SUBSCRIPTION\_LIMIT\_EXCEEDED

- SNS:ENDPOINT\_DISABLED

- SNS:UNKNOWN

- SNS:RETRY\_EXHAUSTED

- SNS:PLATFORM\_APPLICATION\_DISABLED

### Delete Platform Application

`<sns:delete-platform-application>`

Deletes a platform application object for one of the supported push notification services, such as
APNs (Apple Push Notification service) and GCM (Google Cloud Messaging). See the
[Amazon SNS API Reference](https://docs.aws.amazon.com/sns/latest/api/API_DeletePlatformApplication.html).

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Platform Application Arn</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>PlatformApplicationArn of platform application object to delete.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Default Configuration](#config)

#### Throws

- SNS:INVALID\_PARAMETER\_VALUE

- SNS:INVALID\_PARAMETER

- SNS:INTERNAL\_ERROR

- SNS:CONNECTIVITY

- SNS:THROTTLED

- SNS:TOPIC\_LIMIT\_EXCEEDED

- SNS:AUTHORIZATION\_ERROR

- SNS:UNDEFINED\_TOPIC

- SNS:NOT\_FOUND

- SNS:SUBSCRIPTION\_LIMIT\_EXCEEDED

- SNS:ENDPOINT\_DISABLED

- SNS:UNKNOWN

- SNS:RETRY\_EXHAUSTED

- SNS:PLATFORM\_APPLICATION\_DISABLED

### Delete Topic

`<sns:delete-topic>`

The DeleteTopic action deletes a topic and all its subscriptions. Deleting a topic might prevent
some messages previously sent to the topic from being delivered to subscribers. This action is
idempotent, so deleting a topic that does not exist does not result in an error. See the
[Amazon SNS API Reference](https://docs.aws.amazon.com/sns/latest/api/API_DeleteTopic.html).

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Topic Arn</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The ARN of the topic you want to delete.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### For Configurations

- [Default Configuration](#config)

#### Throws

- SNS:INVALID\_PARAMETER\_VALUE

- SNS:INVALID\_PARAMETER

- SNS:INTERNAL\_ERROR

- SNS:CONNECTIVITY

- SNS:THROTTLED

- SNS:TOPIC\_LIMIT\_EXCEEDED

- SNS:AUTHORIZATION\_ERROR

- SNS:UNDEFINED\_TOPIC

- SNS:NOT\_FOUND

- SNS:SUBSCRIPTION\_LIMIT\_EXCEEDED

- SNS:ENDPOINT\_DISABLED

- SNS:UNKNOWN

- SNS:RETRY\_EXHAUSTED

- SNS:PLATFORM\_APPLICATION\_DISABLED

### Get Endpoint Attributes

`<sns:get-endpoint-attributes>`

Retrieves the endpoint attributes for a device on one of the supported push notification services,
such as GCM (Google Cloud Messaging) and APNs (Apple Push Notification service). See the
[Amazon SNS API Reference](https://docs.aws.amazon.com/sns/latest/api/API_GetEndpointAttributes.html).

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Endpoint Arn</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>EndpointArn for GetEndpointAttributes input.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Object</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#RequestIDAttribute">Request ID Attribute</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Default Configuration](#config)

#### Throws

- SNS:INVALID\_PARAMETER\_VALUE

- SNS:INVALID\_PARAMETER

- SNS:INTERNAL\_ERROR

- SNS:CONNECTIVITY

- SNS:THROTTLED

- SNS:TOPIC\_LIMIT\_EXCEEDED

- SNS:AUTHORIZATION\_ERROR

- SNS:UNDEFINED\_TOPIC

- SNS:NOT\_FOUND

- SNS:SUBSCRIPTION\_LIMIT\_EXCEEDED

- SNS:ENDPOINT\_DISABLED

- SNS:UNKNOWN

- SNS:RETRY\_EXHAUSTED

- SNS:PLATFORM\_APPLICATION\_DISABLED

### Get Platform Application Attributes

`<sns:get-platform-application-attributes>`

Retrieves the attributes of the platform application object for the supported push notification
services, such as APNs (Apple Push Notification service)and GCM (Google Cloud Messaging). See the
[Amazon SNS API Reference](https://docs.aws.amazon.com/sns/latest/api/API_GetPlatformApplicationAttributes.html).

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Platform Application Arn</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>PlatformApplicationArn for GetPlatformApplicationAttributesInput.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Object</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#RequestIDAttribute">Request ID Attribute</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Default Configuration](#config)

#### Throws

- SNS:INVALID\_PARAMETER\_VALUE

- SNS:INVALID\_PARAMETER

- SNS:INTERNAL\_ERROR

- SNS:CONNECTIVITY

- SNS:THROTTLED

- SNS:TOPIC\_LIMIT\_EXCEEDED

- SNS:AUTHORIZATION\_ERROR

- SNS:UNDEFINED\_TOPIC

- SNS:NOT\_FOUND

- SNS:SUBSCRIPTION\_LIMIT\_EXCEEDED

- SNS:ENDPOINT\_DISABLED

- SNS:UNKNOWN

- SNS:RETRY\_EXHAUSTED

- SNS:PLATFORM\_APPLICATION\_DISABLED

### Get Subscription Attributes

`<sns:get-subscription-attributes>`

The GetSubscriptionAttributes action returns all of the properties of a subscription. See the
[Amazon SNS API Reference](https://docs.aws.amazon.com/sns/latest/api/API_GetSubscriptionAttributes.html).

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Subscription Arn</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The ARN of the subscription whose properties you want to get</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Object</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#RequestIDAttribute">Request ID Attribute</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Default Configuration](#config)

#### Throws

- SNS:INVALID\_PARAMETER\_VALUE

- SNS:INVALID\_PARAMETER

- SNS:INTERNAL\_ERROR

- SNS:CONNECTIVITY

- SNS:THROTTLED

- SNS:TOPIC\_LIMIT\_EXCEEDED

- SNS:AUTHORIZATION\_ERROR

- SNS:UNDEFINED\_TOPIC

- SNS:NOT\_FOUND

- SNS:SUBSCRIPTION\_LIMIT\_EXCEEDED

- SNS:ENDPOINT\_DISABLED

- SNS:UNKNOWN

- SNS:RETRY\_EXHAUSTED

- SNS:PLATFORM\_APPLICATION\_DISABLED

### Get Topic Attributes

`<sns:get-topic-attributes>`

The GetTopicAttributes action returns all of the properties of a topic. Topic properties returned
might differ based on the authorization of the user. See the
[Amazon SNS API Reference](https://docs.aws.amazon.com/sns/latest/api/API_GetTopicAttributes.html).

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Topic Arn</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The ARN of the topic whose properties you want to get.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Object</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#RequestIDAttribute">Request ID Attribute</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Default Configuration](#config)

#### Throws

- SNS:INVALID\_PARAMETER\_VALUE

- SNS:INVALID\_PARAMETER

- SNS:INTERNAL\_ERROR

- SNS:CONNECTIVITY

- SNS:THROTTLED

- SNS:TOPIC\_LIMIT\_EXCEEDED

- SNS:AUTHORIZATION\_ERROR

- SNS:UNDEFINED\_TOPIC

- SNS:NOT\_FOUND

- SNS:SUBSCRIPTION\_LIMIT\_EXCEEDED

- SNS:ENDPOINT\_DISABLED

- SNS:UNKNOWN

- SNS:RETRY\_EXHAUSTED

- SNS:PLATFORM\_APPLICATION\_DISABLED

### List Endpoints By Platform Application

`<sns:list-endpoints-by-platform-application>`

Lists the endpoints and endpoint attributes for devices in a supported push notification service,
such as GCM (Google Cloud Messaging) and APNs (Apple Push Notification service). See the
[Amazon SNS API Reference](https://docs.aws.amazon.com/sns/latest/api/API_ListEndpointsByPlatformApplication.html).

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Arn</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The ARN of the platform application.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Streaming Strategy</strong></p></td><td><div><div><ul><li><p><a href="#repeatable-in-memory-iterable">Repeatable In Memory Iterable</a></p></li><li><p><a href="#repeatable-file-store-iterable">Repeatable File Store Iterable</a></p></li><li><p>non-repeatable-iterable</p></li></ul></div></div></td><td><div><div><p>Configure to use repeatable streams.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Array of Message of [<a href="#Endpoint">Endpoint</a>] payload and [<a href="#RequestIDAttribute">Request ID Attribute</a>] attributes</p></td></tr></tbody></table>

### For Configurations

- [Default Configuration](#config)

#### Throws

- SNS:INVALID\_PARAMETER\_VALUE

- SNS:INVALID\_PARAMETER

- SNS:UNDEFINED\_TOPIC

- SNS:INTERNAL\_ERROR

- SNS:NOT\_FOUND

- SNS:THROTTLED

- SNS:SUBSCRIPTION\_LIMIT\_EXCEEDED

- SNS:TOPIC\_LIMIT\_EXCEEDED

- SNS:ENDPOINT\_DISABLED

- SNS:UNKNOWN

- SNS:PLATFORM\_APPLICATION\_DISABLED

- SNS:AUTHORIZATION\_ERROR

### List Platform Applications

`<sns:list-platform-applications>`

Lists the platform application objects for the supported push notification services, such as APNs
(Apple Push Notification service)and GCM (Google Cloud Messaging). See the
[Amazon SNS API Reference](https://docs.aws.amazon.com/sns/latest/api/API_ListPlatformApplications.html).

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Streaming Strategy</strong></p></td><td><div><div><ul><li><p><a href="#repeatable-in-memory-iterable">Repeatable In Memory Iterable</a></p></li><li><p><a href="#repeatable-file-store-iterable">Repeatable File Store Iterable</a></p></li><li><p>non-repeatable-iterable</p></li></ul></div></div></td><td><div><div><p>Configure to use repeatable streams.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Array of Message of [<a href="#PlatformApplication">Platform Application</a>] payload and [<a href="#RequestIDAttribute">Request ID Attribute</a>] attributes</p></td></tr></tbody></table>

### For Configurations

- [Default Configuration](#config)

#### Throws

- SNS:INVALID\_PARAMETER\_VALUE

- SNS:INVALID\_PARAMETER

- SNS:UNDEFINED\_TOPIC

- SNS:INTERNAL\_ERROR

- SNS:NOT\_FOUND

- SNS:THROTTLED

- SNS:SUBSCRIPTION\_LIMIT\_EXCEEDED

- SNS:TOPIC\_LIMIT\_EXCEEDED

- SNS:ENDPOINT\_DISABLED

- SNS:UNKNOWN

- SNS:PLATFORM\_APPLICATION\_DISABLED

- SNS:AUTHORIZATION\_ERROR

### List Subscriptions

`<sns:list-subscriptions>`

The ListSubscriptions action returns a list of the requester’s subscriptions. Each call returns a
limited list of subscriptions, up to 100. If there are more subscriptions, a NextToken is also
returned. Use the NextToken parameter in a new ListSubscriptions call to get further results. See
the
[Amazon SNS API Reference](https://docs.aws.amazon.com/sns/latest/api/API_ListSubscriptions.html).

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Streaming Strategy</strong></p></td><td><div><div><ul><li><p><a href="#repeatable-in-memory-iterable">Repeatable In Memory Iterable</a></p></li><li><p><a href="#repeatable-file-store-iterable">Repeatable File Store Iterable</a></p></li><li><p>non-repeatable-iterable</p></li></ul></div></div></td><td><div><div><p>Configure to use repeatable streams.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Array of Message of [<a href="#Subscription">Subscription</a>] payload and [<a href="#RequestIDAttribute">Request ID Attribute</a>] attributes</p></td></tr></tbody></table>

### For Configurations

- [Default Configuration](#config)

#### Throws

- SNS:INVALID\_PARAMETER\_VALUE

- SNS:INVALID\_PARAMETER

- SNS:UNDEFINED\_TOPIC

- SNS:INTERNAL\_ERROR

- SNS:NOT\_FOUND

- SNS:THROTTLED

- SNS:SUBSCRIPTION\_LIMIT\_EXCEEDED

- SNS:TOPIC\_LIMIT\_EXCEEDED

- SNS:ENDPOINT\_DISABLED

- SNS:UNKNOWN

- SNS:PLATFORM\_APPLICATION\_DISABLED

- SNS:AUTHORIZATION\_ERROR

### List Subscriptions By Topic

`<sns:list-subscriptions-by-topic>`

The SubscriptionsByTopic action returns a list of the subscriptions to a specific topic. Each call
returns a limited list of subscriptions, up to 100. If there are more subscriptions, a NextToken is
also returned. Use the NextToken parameter in a new SubscriptionsByTopic call to get further
results. See the
[Amazon SNS API Reference](https://docs.aws.amazon.com/sns/latest/api/API_ListSubscriptionsByTopic.html).

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Arn</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The ARN of the topic.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Streaming Strategy</strong></p></td><td><div><div><ul><li><p><a href="#repeatable-in-memory-iterable">Repeatable In Memory Iterable</a></p></li><li><p><a href="#repeatable-file-store-iterable">Repeatable File Store Iterable</a></p></li><li><p>non-repeatable-iterable</p></li></ul></div></div></td><td><div><div><p>Configure to use repeatable streams.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Array of Message of [<a href="#Subscription">Subscription</a>] payload and [<a href="#RequestIDAttribute">Request ID Attribute</a>] attributes</p></td></tr></tbody></table>

### For Configurations

- [Default Configuration](#config)

#### Throws

- SNS:INVALID\_PARAMETER\_VALUE

- SNS:INVALID\_PARAMETER

- SNS:UNDEFINED\_TOPIC

- SNS:INTERNAL\_ERROR

- SNS:NOT\_FOUND

- SNS:THROTTLED

- SNS:SUBSCRIPTION\_LIMIT\_EXCEEDED

- SNS:TOPIC\_LIMIT\_EXCEEDED

- SNS:ENDPOINT\_DISABLED

- SNS:UNKNOWN

- SNS:PLATFORM\_APPLICATION\_DISABLED

- SNS:AUTHORIZATION\_ERROR

### List Topics

`<sns:list-topics>`

The ListTopics action returns a list of the requester’s topics. Each call returns a limited list of
topics, up to 100. If there are more topics, a NextToken is also returned. Use the NextToken
parameter in a new ListTopics call to get further results. See the
[Amazon SNS API Reference](https://docs.aws.amazon.com/sns/latest/api/API_ListTopics.html).

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Streaming Strategy</strong></p></td><td><div><div><ul><li><p><a href="#repeatable-in-memory-iterable">Repeatable In Memory Iterable</a></p></li><li><p><a href="#repeatable-file-store-iterable">Repeatable File Store Iterable</a></p></li><li><p>non-repeatable-iterable</p></li></ul></div></div></td><td><div><div><p>Configure to use repeatable streams.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Array of Message of [String] payload and [<a href="#RequestIDAttribute">Request ID Attribute</a>] attributes</p></td></tr></tbody></table>

### For Configurations

- [Default Configuration](#config)

#### Throws

- SNS:INVALID\_PARAMETER\_VALUE

- SNS:INVALID\_PARAMETER

- SNS:UNDEFINED\_TOPIC

- SNS:INTERNAL\_ERROR

- SNS:NOT\_FOUND

- SNS:THROTTLED

- SNS:SUBSCRIPTION\_LIMIT\_EXCEEDED

- SNS:TOPIC\_LIMIT\_EXCEEDED

- SNS:ENDPOINT\_DISABLED

- SNS:UNKNOWN

- SNS:PLATFORM\_APPLICATION\_DISABLED

- SNS:AUTHORIZATION\_ERROR

### Publish

`<sns:publish>`

The Publish action sends a message to all of a topic’s subscribed endpoints. A returned messageId
indicates that the message was saved and Amazon SNS will attempt to deliver it to the topic’s
subscribers shortly. The format of the outgoing message to each subscribed endpoint depends on the
notification protocol selected. See the
[Amazon SNS API Reference](https://docs.aws.amazon.com/sns/latest/api/API_Publish.html).

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>FIFO Parameters</strong></p></td><td><div><div><p><a href="#FifoParameters">FIFO Parameters</a></p></div></div></td><td><div><div><p>Parameters related to the FIFO topic.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Message</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The message you want to send to the topic.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Subject</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Optional parameter to use as the "Subject" line when the message is delivered to email endpoints. This field will also be included, if present, in the standard JSON messages delivered to other endpoints.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Message Structure</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Set MessageStructure to <code>json</code> if you want to send a different message for each protocol.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Message Attributes</strong></p></td><td><div><div><p>Object</p></div></div></td><td><div><div><p>The Amazon SNS message attributes, as described in the <a href="https://docs.aws.amazon.com/sns/latest/dg/welcome.html">Amazon Simple Notification Service Developer Guide</a>.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Topic Arn</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Amazon Resource Name (ARN) of the topic you want to publish to. This field and the Target Arn field are mutually exclusive.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Arn</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Amazon Resource Name (ARN) of the platform endpoint you want to publish to. This field and the Topic Arn field are mutually exclusive.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#RequestIDAttribute">Request ID Attribute</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Default Configuration](#config)

#### Throws

- SNS:INVALID\_PARAMETER\_VALUE

- SNS:INVALID\_PARAMETER

- SNS:INTERNAL\_ERROR

- SNS:CONNECTIVITY

- SNS:THROTTLED

- SNS:TOPIC\_LIMIT\_EXCEEDED

- SNS:AUTHORIZATION\_ERROR

- SNS:UNDEFINED\_TOPIC

- SNS:NOT\_FOUND

- SNS:SUBSCRIPTION\_LIMIT\_EXCEEDED

- SNS:ENDPOINT\_DISABLED

- SNS:UNKNOWN

- SNS:RETRY\_EXHAUSTED

- SNS:PLATFORM\_APPLICATION\_DISABLED

### Remove Permission

`<sns:remove-permission>`

The RemovePermission action removes a statement from a topic’s access control policy. See the
[Amazon SNS API Reference](https://docs.aws.amazon.com/sns/latest/api/API_RemovePermission.html).

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Topic Arn</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The ARN of the topic whose access control policy you wish to modify.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Label</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The unique label of the statement you want to remove.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Default Configuration](#config)

#### Throws

- SNS:INVALID\_PARAMETER\_VALUE

- SNS:INVALID\_PARAMETER

- SNS:INTERNAL\_ERROR

- SNS:CONNECTIVITY

- SNS:THROTTLED

- SNS:TOPIC\_LIMIT\_EXCEEDED

- SNS:AUTHORIZATION\_ERROR

- SNS:UNDEFINED\_TOPIC

- SNS:NOT\_FOUND

- SNS:SUBSCRIPTION\_LIMIT\_EXCEEDED

- SNS:ENDPOINT\_DISABLED

- SNS:UNKNOWN

- SNS:RETRY\_EXHAUSTED

- SNS:PLATFORM\_APPLICATION\_DISABLED

### Set Endpoint Attributes

`<sns:set-endpoint-attributes>`

Sets the attributes for an endpoint for a device on one of the supported push notification services,
such as GCM (Google Cloud Messaging) and APNs (Apple Push Notification service). See the
[Amazon SNS API Reference](https://docs.aws.amazon.com/sns/latest/api/API_SetEndpointAttributes.html).

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Endpoint</strong></p></td><td><div><div><p><a href="#Endpoint">Endpoint</a></p></div></div></td><td><div><div><p>Container for the parameters to the SetEndpointAttributes operation.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Default Configuration](#config)

#### Throws

- SNS:INVALID\_PARAMETER\_VALUE

- SNS:INVALID\_PARAMETER

- SNS:INTERNAL\_ERROR

- SNS:CONNECTIVITY

- SNS:THROTTLED

- SNS:TOPIC\_LIMIT\_EXCEEDED

- SNS:AUTHORIZATION\_ERROR

- SNS:UNDEFINED\_TOPIC

- SNS:NOT\_FOUND

- SNS:SUBSCRIPTION\_LIMIT\_EXCEEDED

- SNS:ENDPOINT\_DISABLED

- SNS:UNKNOWN

- SNS:RETRY\_EXHAUSTED

- SNS:PLATFORM\_APPLICATION\_DISABLED

### Set Platform Application Attributes

`<sns:set-platform-application-attributes>`

Sets the attributes of the platform application object for the supported push notification services,
such as APNs (Apple Push Notification service) and GCM (Google Cloud Messaging). See the
[Amazon SNS API Reference](https://docs.aws.amazon.com/sns/latest/api/API_SetPlatformApplicationAttributes.html).

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Platform Application Attributes</strong></p></td><td><div><div><p><a href="#PlatformApplication">Platform Application</a></p></div></div></td><td><div><div><p>Container for the parameters to the SetPlatformApplicationAttributes operation.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Default Configuration](#config)

#### Throws

- SNS:INVALID\_PARAMETER\_VALUE

- SNS:INVALID\_PARAMETER

- SNS:INTERNAL\_ERROR

- SNS:CONNECTIVITY

- SNS:THROTTLED

- SNS:TOPIC\_LIMIT\_EXCEEDED

- SNS:AUTHORIZATION\_ERROR

- SNS:UNDEFINED\_TOPIC

- SNS:NOT\_FOUND

- SNS:SUBSCRIPTION\_LIMIT\_EXCEEDED

- SNS:ENDPOINT\_DISABLED

- SNS:UNKNOWN

- SNS:RETRY\_EXHAUSTED

- SNS:PLATFORM\_APPLICATION\_DISABLED

### Set Subscription Attributes

`<sns:set-subscription-attributes>`

The SubscriptionAttributes action allows a subscription owner to set an attribute of the topic to a
new value. See the
[Amazon SNS API Reference](https://docs.aws.amazon.com/sns/latest/api/API_SetSubscriptionAttributes.html).

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Subscription Arn</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The ARN of the subscription.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Attribute Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the attribute.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Attribute Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The value of the attribute.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Default Configuration](#config)

#### Throws

- SNS:INVALID\_PARAMETER\_VALUE

- SNS:INVALID\_PARAMETER

- SNS:INTERNAL\_ERROR

- SNS:CONNECTIVITY

- SNS:THROTTLED

- SNS:TOPIC\_LIMIT\_EXCEEDED

- SNS:AUTHORIZATION\_ERROR

- SNS:UNDEFINED\_TOPIC

- SNS:NOT\_FOUND

- SNS:SUBSCRIPTION\_LIMIT\_EXCEEDED

- SNS:ENDPOINT\_DISABLED

- SNS:UNKNOWN

- SNS:RETRY\_EXHAUSTED

- SNS:PLATFORM\_APPLICATION\_DISABLED

### Set Topic Attributes

`<sns:set-topic-attributes>`

The TopicAttributes action allows a topic owner to set an attribute of the topic to a new value. See
the
[Amazon SNS API Reference](https://docs.aws.amazon.com/sns/latest/api/API_SetTopicAttributes.html).

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Topic Arn</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The ARN of the topic.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Attribute Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the attribute.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Attribute Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The value of the attribute.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Default Configuration](#config)

#### Throws

- SNS:INVALID\_PARAMETER\_VALUE

- SNS:INVALID\_PARAMETER

- SNS:INTERNAL\_ERROR

- SNS:CONNECTIVITY

- SNS:THROTTLED

- SNS:TOPIC\_LIMIT\_EXCEEDED

- SNS:AUTHORIZATION\_ERROR

- SNS:UNDEFINED\_TOPIC

- SNS:NOT\_FOUND

- SNS:SUBSCRIPTION\_LIMIT\_EXCEEDED

- SNS:ENDPOINT\_DISABLED

- SNS:UNKNOWN

- SNS:RETRY\_EXHAUSTED

- SNS:PLATFORM\_APPLICATION\_DISABLED

### Subscribe

`<sns:subscribe>`

The Subscribe action prepares to subscribe an endpoint by sending the endpoint a confirmation
message. To actually create a subscription, the endpoint owner must call the confirmSubscription
action with the token from the confirmation message. Confirmation tokens are valid for three days.
See the [Amazon SNS API Reference](https://docs.aws.amazon.com/sns/latest/api/API_Subscribe.html).

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Topic Arn</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The ARN of the topic you want to subscribe to.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Protocol</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>HTTP</p></li><li><p>HTTPS</p></li><li><p>EMAIL</p></li><li><p>EMAIL_JSON</p></li><li><p>SMS</p></li><li><p>SQS</p></li><li><p>APPLICATION</p></li><li><p>LAMBDA</p></li></ul></div></div></td><td><div><div><p>The protocol you want to use. If it is a FIFO topic, then only Amazon SQS FIFO queues can be subscribers.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Endpoint</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The endpoint that you want to receive notifications. Endpoints vary by protocol:</p></div><div><ul><li><p>HTTP - The endpoint is an URL beginning with <code>http://</code>.</p></li><li><p>HTTPS - The endpoint is a URL beginning with <code>https://</code>.</p></li><li><p>EMAIL - The endpoint is an email address.</p></li><li><p>EMAIL_JSON - The endpoint is an email address.</p></li><li><p>SMS - The endpoint is a phone number of an SMS-enabled device.</p></li><li><p>SQS - The endpoint is the ARN of an Amazon SQS queue.</p></li><li><p>APPLICATION - The endpoint is the endpoint of a mobile app and device.</p></li><li><p>LAMBDA - The endpoint is the ARN of an AWS Lambda function.</p></li></ul></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr><tr><td><p>Attributes Type</p></td><td><div><div><p><a href="#RequestIDAttribute">Request ID Attribute</a></p></div></div></td></tr></tbody></table>

### For Configurations

- [Default Configuration](#config)

#### Throws

- SNS:INVALID\_PARAMETER\_VALUE

- SNS:INVALID\_PARAMETER

- SNS:INTERNAL\_ERROR

- SNS:CONNECTIVITY

- SNS:THROTTLED

- SNS:TOPIC\_LIMIT\_EXCEEDED

- SNS:AUTHORIZATION\_ERROR

- SNS:UNDEFINED\_TOPIC

- SNS:NOT\_FOUND

- SNS:SUBSCRIPTION\_LIMIT\_EXCEEDED

- SNS:ENDPOINT\_DISABLED

- SNS:UNKNOWN

- SNS:RETRY\_EXHAUSTED

- SNS:PLATFORM\_APPLICATION\_DISABLED

### Unsubscribe

`<sns:unsubscribe>`

The Unsubscribe action deletes a subscription. If the subscription requires authentication for
deletion, only the owner of the subscription or the topic owner can unsubscribe, and an AWS
signature is required. If the Unsubscribe call does not require authentication and the requester is
not the subscription owner, a final cancellation message is delivered to the endpoint, so that the
endpoint owner can easily resubscribe to the topic if the Unsubscribe request was unintended. See
the [Amazon SNS API Reference](https://docs.aws.amazon.com/sns/latest/api/API_Unsubscribe.html).

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Subscription Arn</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The ARN of the subscription to be deleted.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The name of a variable to store the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>A retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

### For Configurations

- [Default Configuration](#config)

#### Throws

- SNS:INVALID\_PARAMETER\_VALUE

- SNS:INVALID\_PARAMETER

- SNS:INTERNAL\_ERROR

- SNS:CONNECTIVITY

- SNS:THROTTLED

- SNS:TOPIC\_LIMIT\_EXCEEDED

- SNS:AUTHORIZATION\_ERROR

- SNS:UNDEFINED\_TOPIC

- SNS:NOT\_FOUND

- SNS:SUBSCRIPTION\_LIMIT\_EXCEEDED

- SNS:ENDPOINT\_DISABLED

- SNS:UNKNOWN

- SNS:RETRY\_EXHAUSTED

- SNS:PLATFORM\_APPLICATION\_DISABLED

## Types

### TLS

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Enabled Protocols</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>A comma-separated list of protocols enabled for this context.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Enabled Cipher Suites</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>A comma-separated list of cipher suites enabled for this context.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Trust Store</strong></p></td><td><div><div><p><a href="#TrustStore">Trust Store</a></p></div></div></td><td><div><div><p>For servers, a trust store contains certificates of the trusted clients. For clients, a trust store contains certificates of the trusted servers.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Key Store</strong></p></td><td><div><div><p><a href="#KeyStore">Key Store</a></p></div></div></td><td><div><div><p>For servers, a key store contains the private and public key of the server. For clients, a key store contains the private and public key of the client.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Revocation Check</strong></p></td><td><div><div><ul><li><p><a href="#standard-revocation-check">Standard Revocation Check</a></p></li><li><p><a href="#custom-ocsp-responder">Custom OCSP Responder</a></p></li><li><p><a href="#crl-file">CRL File</a></p></li></ul></div></div></td><td><div><div><p>Validates that a certificate was revoked.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Trust Store

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Path</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The location of the trust store. The path is resolved relative to the current classpath and file system, if possible.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Password</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The password used to protect the trust store.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Type</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The type of store used.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Algorithm</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The algorithm used by the trust store.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Insecure</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>If <code>true</code>, no certificate validations will be performed, rendering connections vulnerable to attacks. Use at your own risk.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Key Store

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Path</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The location of the key store. The path is resolved relative to the current classpath and file system, if possible.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Type</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The type of store used.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Alias</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>When the key store contains many private keys, this attribute indicates the alias of the key that should be used. If not defined, the first key in the file is used by default.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Key Password</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The password used to protect the private key.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Password</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The password used to protect the key store.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Algorithm</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The algorithm used by the key store.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Standard Revocation Check

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Only End Entities</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Only verify the last element of the certificate chain.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Prefer Crls</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Try CRL instead of OCSP first.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>No Fallback</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Do not use the secondary checking method (the one not selected before).</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Soft Fail</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Avoid verification failure when the revocation server can not be reached or is busy.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Custom OCSP Responder

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Url</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The URL of the OCSP responder.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Cert Alias</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Alias of the signing certificate for the OCSP response (must be in the trust store), if present.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### CRL File

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Path</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The path to the CRL file.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Reconnection

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Fails Deployment</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>When the application is deployed, a connectivity test is performed on all connectors. If set to <code>true</code>, deployment fails if the test doesn’t pass after exhausting the associated reconnection strategy.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#reconnect">Reconnect</a></p></li><li><p><a href="#reconnect-forever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>The reconnection strategy to use.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Reconnect

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Frequency</p></td><td><div><div><p>Number</p></div></div></td><td><p>How often in milliseconds to reconnect.</p></td><td></td><td></td></tr><tr><td><p>Count</p></td><td><div><div><p>Number</p></div></div></td><td><p>How many reconnection attempts to make..</p></td><td></td><td></td></tr><tr><td><p>blocking</p></td><td><p>Boolean</p></td><td><p>If false, the reconnection strategy runs in a separate, non-blocking thread.</p></td><td><p>true</p></td><td></td></tr></tbody></table>

### Reconnect Forever

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Frequency</p></td><td><div><div><p>Number</p></div></div></td><td><p>How often in milliseconds to reconnect.</p></td><td></td><td></td></tr><tr><td><p>blocking</p></td><td><p>Boolean</p></td><td><p>If false, the reconnection strategy runs in a separate, non-blocking thread.</p></td><td><p>unsubscribe</p></td><td></td></tr></tbody></table>

### Expiration Policy

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Max Idle Time</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>A scalar time value for the maximum amount of time a dynamic configuration instance should be allowed to be idle before it’s considered eligible for expiration.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Time Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>A time unit that qualifies the maxIdleTime attribute</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Request ID Attribute

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Request Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Endpoint

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Attributes</strong></p></td><td><div><div><p>Object</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Endpoint Arn</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Repeatable In Memory Iterable

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Initial Buffer Size</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The amount of instances that is initially be allowed to be kept in memory to consume the stream and provide random access to it. If the stream contains more data than can fit into this buffer, then the buffer expands according to the bufferSizeIncrement attribute, with an upper limit of maxInMemorySize. Default value is 100 instances.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Buffer Size Increment</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>This is by how much the buffer size expands if it exceeds its initial size. Setting a value of zero or lower means that the buffer should not expand, meaning that a STREAM_MAXIMUM_SIZE_EXCEEDED error is raised when the buffer gets full. Default value is 100 instances.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Max Buffer Size</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The maximum amount of memory to use. If more than that is used then a STREAM_MAXIMUM_SIZE_EXCEEDED error is raised. A value lower than or equal to zero means no limit.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Repeatable File Store Iterable

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Max In Memory Size</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The maximum amount of instances to keep in memory. If more than that is required, content on the disk is buffered.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Buffer Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>BYTE</p></li><li><p>KB</p></li><li><p>MB</p></li><li><p>GB</p></li></ul></div></div></td><td><div><div><p>The unit in which maxInMemorySize is expressed</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Platform Application

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Attributes</strong></p></td><td><div><div><p>Object</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Platform Application Arn</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Subscription

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Endpoint</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Owner</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Protocol</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Subscription Arn</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Topic Arn</strong></p></td><td><div><div><p>String</p></div></div></td><td><div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### FIFO Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Message Group Id</p></td><td><div><div><p>String</p></div></div></td><td><p>Token that specifies where a message belongs.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Message Deduplication Id</p></td><td><div><div><p>String</p></div></div></td><td><p>Token for deduplicating messages. This ID is mandatory when deduplication is not set in the topic level.</p></td><td></td><td></td></tr></tbody></table>

## See Also

- [Introduction to Anypoint Connectors](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)

- [Salesforce Help](https://help.salesforce.com)
