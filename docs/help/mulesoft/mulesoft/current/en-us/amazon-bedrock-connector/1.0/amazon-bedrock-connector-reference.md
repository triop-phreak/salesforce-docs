---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 73d234e27e0d2217811a8bb203452edcf33c2899a688ec1765ac8b79d43b3e00
title: Amazon Bedrock Connector 1.0 Reference
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/amazon-bedrock-connector/1.0/amazon-bedrock-connector-reference.md
canonical_url: https://docs.mulesoft.com/amazon-bedrock-connector/1.0/amazon-bedrock-connector-reference
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 941de963a30dc5eeb68105b8b6fd6967b04671a14a96f96ff635810a1f90fc53
description: MuleSoft Documentation Site
products:
  - Amazon Bedrock Connector
release: "1.0"
latest: false
---
---
product: Amazon Bedrock Connector
version: 1.0
---

# Amazon Bedrock Connector 1.0 Reference

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## Configurations

---

### Configuration

#### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Name</p></td><td><p>String</p></td><td><p>The name for this configuration. Connectors reference the configuration with this name.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Connection</p></td><td><div><div><ul><li><p><a href="#Config_Basic">Basic</a></p></li><li><p><a href="#Config_Role">Role</a></p></li></ul></div></div></td><td><p>The connection types to provide to this configuration.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Name</p></td><td><div><div><p>String</p></div></div></td><td><p>The identifier of this element used to reference it in other components.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Expiration Policy</p></td><td><div><div><p><a href="#ExpirationPolicy">Expiration Policy</a></p></div></div></td><td><p>Configures the minimum amount of time that a dynamic configuration instance can remain idle before Mule considers it eligible for expiration. This does not mean that the platform expires the instance at the exact moment that it becomes eligible. Mule purges the instances as appropriate.</p></td><td></td><td></td></tr></tbody></table>

#### Connection Types

##### Basic

###### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Session Token</p></td><td><div><div><p>String</p></div></div></td><td><p>The session token provided by Amazon STS.</p></td><td></td><td></td></tr><tr><td><p>Connection Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The amount of time to wait (in milliseconds) when initially establishing a connection before the connector gives up and times out. A value of 0 means infinity and is not recommended.</p></td><td><p>50</p></td><td></td></tr><tr><td><p>Connection Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit used in the connection timeout configurations.</p></td><td><p>SECONDS</p></td><td></td></tr><tr><td><p>Max Connections</p></td><td><div><div><p>Number</p></div></div></td><td><p>Sets the maximum number of allowed open HTTP connections.</p></td><td><p>50</p></td><td></td></tr><tr><td><p>Socket Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The amount of time to wait (in milliseconds) for data to be transferred over an established, open connection before the connection times out. A value of 0 means infinity and is not recommended.</p></td><td><p>50</p></td><td></td></tr><tr><td><p>Socket Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit used in the socket timeout configurations.</p></td><td><p>SECONDS</p></td><td></td></tr><tr><td><p>Access Key</p></td><td><div><div><p>String</p></div></div></td><td><p>The access key provided by Amazon.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Secret Key</p></td><td><div><div><p>String</p></div></div></td><td><p>The secret key provided by Amazon.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Region Endpoint</p></td><td><div><div><p>String</p></div></div></td><td><p>Sets the topic region endpoint.</p></td><td><p>us-east-1</p></td><td></td></tr><tr><td><p>Try Default AWSCredentials Provider Chain</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Set this field to true to obtain credentials from the AWS environment. See <a href="https://docs.aws.amazon.com/sdk-for-java/latest/developer-guide/credentials.html">Using credentials providers in the AWS SDK for Java 2.x</a>.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Custom Service Endpoint</p></td><td><div><div><p>String</p></div></div></td><td><p>Sets a custom service endpoint. Useful when a non-standard service endpoint is required, such as a VPC endpoint.</p></td><td></td><td></td></tr><tr><td><p>TLS Configuration</p></td><td><div><div><p><a href="#Tls">Tls</a></p></div></div></td><td><p>Defines a configuration for TLS, which can be used from both the client and server sides to secure communication for the Mule app.</p></td><td></td><td></td></tr><tr><td><p>Reconnection</p></td><td><div><div><p><a href="#Reconnection">Reconnection</a></p></div></div></td><td><p>When the application is deployed, a connectivity test is performed on all connectors. If set to true, deployment fails if the test doesn’t pass after exhausting the associated reconnection strategy.</p></td><td></td><td></td></tr><tr><td><p>Host</p></td><td><div><div><p>String</p></div></div></td><td><p>The optional proxy host.</p></td><td></td><td></td></tr><tr><td><p>Port</p></td><td><div><div><p>Number</p></div></div></td><td><p>The optional proxy port.</p></td><td></td><td></td></tr><tr><td><p>Username</p></td><td><div><div><p>String</p></div></div></td><td><p>The optional proxy username.</p></td><td></td><td></td></tr><tr><td><p>Password</p></td><td><div><div><p>String</p></div></div></td><td><p>The optional proxy password.</p></td><td></td><td></td></tr><tr><td><p>Domain</p></td><td><div><div><p>String</p></div></div></td><td><p>The optional proxy domain.</p></td><td></td><td></td></tr><tr><td><p>Workstation</p></td><td><div><div><p>String</p></div></div></td><td><p>The optional proxy workstation.</p></td><td></td><td></td></tr></tbody></table>

##### Role

###### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Role ARN</p></td><td><div><div><p>String</p></div></div></td><td><p>The Role ARN uniquely identifies the role to assume to gain cross-account access.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Custom STS Endpoint</p></td><td><div><div><p>String</p></div></div></td><td><p>Sets a custom STS endpoint. Useful when a non-standard service endpoint is required, such as a VPC endpoint.</p></td><td></td><td></td></tr><tr><td><p>External ID</p></td><td><div><div><p>String</p></div></div></td><td><p>A unique identifier that might be required when you assume a role in another account. If the administrator of the account to which the role belongs provides an external ID, then provide that value in this field.</p></td><td></td><td></td></tr><tr><td><p>Connection Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The amount of time to wait (in milliseconds) when initially establishing a connection before the connector gives up and times out. A value of 0 means infinity and is not recommended.</p></td><td><p>50</p></td><td></td></tr><tr><td><p>Connection Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit used in the connection timeout configurations.</p></td><td><p>SECONDS</p></td><td></td></tr><tr><td><p>Max Connections</p></td><td><div><div><p>Number</p></div></div></td><td><p>Sets the maximum number of allowed open HTTP connections.</p></td><td><p>50</p></td><td></td></tr><tr><td><p>Socket Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>The amount of time to wait (in milliseconds) for data to be transferred over an established, open connection before the connection times out. A value of 0 means infinity and is not recommended.</p></td><td><p>50</p></td><td></td></tr><tr><td><p>Socket Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>Time unit used in the socket timeout configurations.</p></td><td><p>SECONDS</p></td><td></td></tr><tr><td><p>Access Key</p></td><td><div><div><p>String</p></div></div></td><td><p>The access key provided by Amazon.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Secret Key</p></td><td><div><div><p>String</p></div></div></td><td><p>The secret key provided by Amazon.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Region Endpoint</p></td><td><div><div><p>String</p></div></div></td><td><p>Sets the topic region endpoint.</p></td><td><p>us-east-1</p></td><td></td></tr><tr><td><p>Try Default AWSCredentials Provider Chain</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Set this field to true to obtain credentials from the AWS environment. See <a href="https://docs.aws.amazon.com/sdk-for-java/latest/developer-guide/credentials.html">Using credentials providers in the AWS SDK for Java 2.x</a>.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Custom Service Endpoint</p></td><td><div><div><p>String</p></div></div></td><td><p>Sets a custom service endpoint. Useful when a non-standard service endpoint is required, such as a VPC endpoint.</p></td><td></td><td></td></tr><tr><td><p>TLS Configuration</p></td><td><div><div><p><a href="#Tls">Tls</a></p></div></div></td><td><p>Defines a configuration for TLS, which can be used from both the client and server sides to secure communication for the Mule app.</p></td><td></td><td></td></tr><tr><td><p>Reconnection</p></td><td><div><div><p><a href="#Reconnection">Reconnection</a></p></div></div></td><td><p>When the application is deployed, a connectivity test is performed on all connectors. If set to true, deployment fails if the test doesn’t pass after exhausting the associated reconnection strategy.</p></td><td></td><td></td></tr><tr><td><p>Host</p></td><td><div><div><p>String</p></div></div></td><td><p>The optional proxy host.</p></td><td></td><td></td></tr><tr><td><p>Port</p></td><td><div><div><p>Number</p></div></div></td><td><p>The optional proxy port.</p></td><td></td><td></td></tr><tr><td><p>Username</p></td><td><div><div><p>String</p></div></div></td><td><p>The optional proxy username.</p></td><td></td><td></td></tr><tr><td><p>Password</p></td><td><div><div><p>String</p></div></div></td><td><p>The optional proxy password.</p></td><td></td><td></td></tr><tr><td><p>Domain</p></td><td><div><div><p>String</p></div></div></td><td><p>The optional proxy domain.</p></td><td></td><td></td></tr><tr><td><p>Workstation</p></td><td><div><div><p>String</p></div></div></td><td><p>The optional proxy workstation.</p></td><td></td><td></td></tr></tbody></table>

## Supported Operations

- [AGENT Chat](#AgentChat)

- [AGENT Chat Streaming (SSE)](#AgentChatStreamingSse)

- [AGENT Define Prompt Template](#AgentDefinePromptTemplate)

- [AGENT Get By Id](#AgentGetById)

- [AGENT List](#AgentList)

- [CHAT Answer Prompt](#ChatAnswerPrompt)

- [CHAT Answer Prompt Streaming](#ChatAnswerPromptStreaming)

- [EMBEDDING Adhoc Query](#EmbeddingAdhocQuery)

- [EMBEDDING Generate From Text](#EmbeddingGenerateFromText)

- [FOUNDATIONAL Model Details](#FoundationalModelDetails)

- [FOUNDATIONAL Models List](#FoundationalModelsList)

- [IMAGE Generate](#ImageGenerate)

- [SENTIMENT Analyze](#SentimentAnalyze)

## Operations

## AGENT Chat

`<ms-bedrock:agent-chat>`

Sends a chat message to a Bedrock agent and receives a response. The agent can use knowledge bases
and action groups to provide intelligent responses.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Agent Id</p></td><td><div><div><p>String</p></div></div></td><td><p>The unique identifier of the agent to chat with.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Agent Alias Id</p></td><td><div><div><p>String</p></div></div></td><td><p>The alias ID of the agent version to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Prompt</p></td><td><div><div><p>String</p></div></div></td><td><p>The user’s message or prompt to send to the agent.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Enable Trace</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether to enable trace logging for debugging agent reasoning.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Latency Optimized</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether to optimize for lower latency at the cost of some functionality.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Output Mime Type</p></td><td><div><div><p>String</p></div></div></td><td><p>The MIME type of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Output Encoding</p></td><td><div><div><p>String</p></div></div></td><td><p>The encoding of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Session Id</p></td><td><div><div><p>String</p></div></div></td><td><p>The unique identifier of the session to maintain conversation context.</p></td><td></td><td></td></tr><tr><td><p>Exclude Previous Thinking Steps</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether to exclude previous thinking steps from the conversation history.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Previous Conversation Turns To Include</p></td><td><div><div><p>Number</p></div></div></td><td><p>The number of previous conversation turns to include for context.</p></td><td></td><td></td></tr><tr><td><p>Knowledge Base Id</p></td><td><div><div><p>String</p></div></div></td><td><p>The unique identifier of the knowledge base to query.</p></td><td></td><td></td></tr><tr><td><p>Number Of Results</p></td><td><div><div><p>Number</p></div></div></td><td><p>The number of results to return from the query.</p></td><td></td><td></td></tr><tr><td><p>Override Search Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>HYBRID</p></li><li><p>SEMANTIC</p></li></ul></div></div></td><td><p>The search type to use for retrieval.</p></td><td></td><td></td></tr><tr><td><p>Retrieval Metadata Filter Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AND_ALL</p></li><li><p>OR_ALL</p></li></ul></div></div></td><td><p>The filter type to apply to retrieval metadata.</p></td><td></td><td></td></tr><tr><td><p>Metadata Filters</p></td><td><div><div><p>Object</p></div></div></td><td><p>The metadata filters to apply to the retrieval query.</p></td><td></td><td></td></tr><tr><td><p>Knowledge Bases</p></td><td><div><div><p>Array of <a href="#KnowledgeBaseConfig">Knowledge Base Config</a></p></div></div></td><td><p>The knowledge base configurations to use for retrieval.</p></td><td></td><td></td></tr><tr><td><p>Request Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Request timeout (overrides connector-level timeout if provided).</p></td><td></td><td></td></tr><tr><td><p>Request Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li></ul></div></div></td><td><p>Unit of time for the request timeout.</p></td><td></td><td></td></tr><tr><td><p>Enable Retry</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Enable retry for streaming operations on timeout failures.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Max Retries</p></td><td><div><div><p>Number</p></div></div></td><td><p>Maximum number of retry attempts (0 = no retries).</p></td><td><p>3</p></td><td></td></tr><tr><td><p>Retry Backoff Ms</p></td><td><div><div><p>Number</p></div></div></td><td><p>Base backoff delay in milliseconds for exponential backoff.</p></td><td><p>1000</p></td><td></td></tr><tr><td><p>Request Id</p></td><td><div><div><p>String</p></div></div></td><td><p>Request ID mapped from REQUEST-ID header to include in session-start event.</p></td><td></td><td></td></tr><tr><td><p>Correlation Id</p></td><td><div><div><p>String</p></div></div></td><td><p>Correlation ID mapped from CORRELATION-ID header to include in session-start event.</p></td><td></td><td></td></tr><tr><td><p>User Id</p></td><td><div><div><p>String</p></div></div></td><td><p>User ID mapped from USER-ID header to include in session-start event.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Error Mappings</p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><p>Set of error mappings.</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr></tbody></table>

### For Configurations

- [Configuration](#Config)

### Throws

- MS-BEDROCK:ACCESS\_DENIED

- MS-BEDROCK:AWS\_SDK\_ERROR

- MS-BEDROCK:BEDROCK\_ERROR

- MS-BEDROCK:CLIENT\_ERROR

- MS-BEDROCK:CONNECTIVITY

- MS-BEDROCK:RESOURCE\_NOT\_FOUND

- MS-BEDROCK:RETRY\_EXHAUSTED

- MS-BEDROCK:SERVICE\_ERROR

- MS-BEDROCK:THROTTLING\_ERROR

- MS-BEDROCK:VALIDATION\_ERROR

## AGENT Chat Streaming (SSE)

`<ms-bedrock:agent-chat-streaming-sse>`

Sends a chat message to a Bedrock agent and receives a streaming response using Server-Sent Events
(SSE). Returns responses in real-time as the agent generates them.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Agent Id</p></td><td><div><div><p>String</p></div></div></td><td><p>The unique identifier of the agent to chat with.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Agent Alias Id</p></td><td><div><div><p>String</p></div></div></td><td><p>The alias ID of the agent version to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Prompt</p></td><td><div><div><p>String</p></div></div></td><td><p>The user’s message or prompt to send to the agent.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Enable Trace</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether to enable trace logging for debugging agent reasoning.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Latency Optimized</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether to optimize for lower latency at the cost of some functionality.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Output Mime Type</p></td><td><div><div><p>String</p></div></div></td><td><p>The MIME type of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Output Encoding</p></td><td><div><div><p>String</p></div></div></td><td><p>The encoding of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Session Id</p></td><td><div><div><p>String</p></div></div></td><td><p>The unique identifier of the session to maintain conversation context.</p></td><td></td><td></td></tr><tr><td><p>Exclude Previous Thinking Steps</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether to exclude previous thinking steps from the conversation history.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Previous Conversation Turns To Include</p></td><td><div><div><p>Number</p></div></div></td><td><p>The number of previous conversation turns to include for context.</p></td><td></td><td></td></tr><tr><td><p>Knowledge Base Id</p></td><td><div><div><p>String</p></div></div></td><td><p>The unique identifier of the knowledge base to query.</p></td><td></td><td></td></tr><tr><td><p>Number Of Results</p></td><td><div><div><p>Number</p></div></div></td><td><p>The number of results to return from the query.</p></td><td></td><td></td></tr><tr><td><p>Override Search Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>HYBRID</p></li><li><p>SEMANTIC</p></li></ul></div></div></td><td><p>The search type to use for retrieval.</p></td><td></td><td></td></tr><tr><td><p>Retrieval Metadata Filter Type</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AND_ALL</p></li><li><p>OR_ALL</p></li></ul></div></div></td><td><p>The filter type to apply to retrieval metadata.</p></td><td></td><td></td></tr><tr><td><p>Metadata Filters</p></td><td><div><div><p>Object</p></div></div></td><td><p>The metadata filters to apply to the retrieval query.</p></td><td></td><td></td></tr><tr><td><p>Knowledge Bases</p></td><td><div><div><p>Array of <a href="#KnowledgeBaseConfig">Knowledge Base Config</a></p></div></div></td><td><p>The knowledge base configurations to use for retrieval.</p></td><td></td><td></td></tr><tr><td><p>Request Timeout</p></td><td><div><div><p>Number</p></div></div></td><td><p>Request timeout (overrides connector-level timeout if provided).</p></td><td></td><td></td></tr><tr><td><p>Request Timeout Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li></ul></div></div></td><td><p>Unit of time for the request timeout.</p></td><td></td><td></td></tr><tr><td><p>Enable Retry</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Enable retry for streaming operations on timeout failures.</p></td><td><p>false</p></td><td></td></tr><tr><td><p>Max Retries</p></td><td><div><div><p>Number</p></div></div></td><td><p>Maximum number of retry attempts (0 = no retries).</p></td><td><p>3</p></td><td></td></tr><tr><td><p>Retry Backoff Ms</p></td><td><div><div><p>Number</p></div></div></td><td><p>Base backoff delay in milliseconds for exponential backoff.</p></td><td><p>1000</p></td><td></td></tr><tr><td><p>Request Id</p></td><td><div><div><p>String</p></div></div></td><td><p>Request ID mapped from REQUEST-ID header to include in session-start event.</p></td><td></td><td></td></tr><tr><td><p>Correlation Id</p></td><td><div><div><p>String</p></div></div></td><td><p>Correlation ID mapped from CORRELATION-ID header to include in session-start event.</p></td><td></td><td></td></tr><tr><td><p>User Id</p></td><td><div><div><p>String</p></div></div></td><td><p>User ID mapped from USER-ID header to include in session-start event.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Error Mappings</p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><p>Set of error mappings.</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr></tbody></table>

### For Configurations

- [Configuration](#Config)

### Throws

- MS-BEDROCK:ACCESS\_DENIED

- MS-BEDROCK:AWS\_SDK\_ERROR

- MS-BEDROCK:BEDROCK\_ERROR

- MS-BEDROCK:CLIENT\_ERROR

- MS-BEDROCK:CONNECTIVITY

- MS-BEDROCK:RESOURCE\_NOT\_FOUND

- MS-BEDROCK:RETRY\_EXHAUSTED

- MS-BEDROCK:SERVICE\_ERROR

- MS-BEDROCK:THROTTLING\_ERROR

- MS-BEDROCK:VALIDATION\_ERROR

## AGENT Define Prompt Template

`<ms-bedrock:agent-define-prompt-template>`

Defines a prompt template with instructions and dataset for use in agent operations.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Template</p></td><td><div><div><p>String</p></div></div></td><td><p>The prompt template string with placeholders for instructions and dataset.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Instructions</p></td><td><div><div><p>String</p></div></div></td><td><p>Instructions to be inserted into the template.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Dataset</p></td><td><div><div><p>String</p></div></div></td><td><p>Dataset to be inserted into the template.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Output Mime Type</p></td><td><div><div><p>String</p></div></div></td><td><p>The MIME type of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Output Encoding</p></td><td><div><div><p>String</p></div></div></td><td><p>The encoding of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Model Name</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of the foundation model to use.</p></td><td><p>amazon.nova-lite-v1:0</p></td><td></td></tr><tr><td><p>Region</p></td><td><div><div><p>String</p></div></div></td><td><p>The AWS region where the model is deployed.</p></td><td><p>us-east-1</p></td><td></td></tr><tr><td><p>Temperature</p></td><td><div><div><p>Number</p></div></div></td><td><p>A value between 0 and 1 that regulates the creativity of LLMs' responses. Use lower temperature if you want more deterministic responses, and use higher temperature if you want more creative or different responses for the same prompt from LLMs on Amazon Bedrock.</p></td><td><p>0.7</p></td><td></td></tr><tr><td><p>Top P</p></td><td><div><div><p>Number</p></div></div></td><td><p>The percentage of most-likely candidates that the model considers for the next token. It typically ranges between 0.9 and 0.95. Refer to the model provider documentation to confirm whether this parameter is supported and to verify the appropriate acceptable range.</p></td><td></td><td></td></tr><tr><td><p>Top K</p></td><td><div><div><p>Number</p></div></div></td><td><p>The number of most-likely candidates that the model considers for the next token. It typically ranges between 0.4 and 0.6. Refer to the model provider documentation to confirm whether this parameter is supported and to verify the appropriate acceptable range.</p></td><td></td><td></td></tr><tr><td><p>Max Token Count</p></td><td><div><div><p>Number</p></div></div></td><td><p>The maximum number of tokens to consume during output generation. For consistent and predictable responses, it is recommended to explicitly configure maxTokens based on the model’s supported limits and expected output size.</p></td><td></td><td></td></tr><tr><td><p>Guardrail Identifier</p></td><td><div><div><p>String</p></div></div></td><td><p>The unique identifier of the guardrail to apply.</p></td><td></td><td></td></tr><tr><td><p>Guardrail Version</p></td><td><div><div><p>String</p></div></div></td><td><p>The version of the guardrail to use.</p></td><td><p>1</p></td><td></td></tr><tr><td><p>Aws Account Id</p></td><td><div><div><p>String</p></div></div></td><td><p>The AWS account ID for cross-account access.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Error Mappings</p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><p>Set of error mappings.</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr></tbody></table>

### For Configurations

- [Configuration](#Config)

### Throws

- MS-BEDROCK:ACCESS\_DENIED

- MS-BEDROCK:AWS\_SDK\_ERROR

- MS-BEDROCK:BEDROCK\_ERROR

- MS-BEDROCK:CLIENT\_ERROR

- MS-BEDROCK:CONNECTIVITY

- MS-BEDROCK:RESOURCE\_NOT\_FOUND

- MS-BEDROCK:RETRY\_EXHAUSTED

- MS-BEDROCK:SERVICE\_ERROR

- MS-BEDROCK:THROTTLING\_ERROR

- MS-BEDROCK:VALIDATION\_ERROR

## AGENT Get By Id

`<ms-bedrock:agent-get-by-id>`

Retrieves details of a Bedrock agent by its unique identifier.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Agent Id</p></td><td><div><div><p>String</p></div></div></td><td><p>The unique identifier of the agent to retrieve.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Output Mime Type</p></td><td><div><div><p>String</p></div></div></td><td><p>The MIME type of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Output Encoding</p></td><td><div><div><p>String</p></div></div></td><td><p>The encoding of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Error Mappings</p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><p>Set of error mappings.</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr></tbody></table>

### For Configurations

- [Configuration](#Config)

### Throws

- MS-BEDROCK:ACCESS\_DENIED

- MS-BEDROCK:AWS\_SDK\_ERROR

- MS-BEDROCK:BEDROCK\_ERROR

- MS-BEDROCK:CLIENT\_ERROR

- MS-BEDROCK:CONNECTIVITY

- MS-BEDROCK:RESOURCE\_NOT\_FOUND

- MS-BEDROCK:RETRY\_EXHAUSTED

- MS-BEDROCK:SERVICE\_ERROR

- MS-BEDROCK:THROTTLING\_ERROR

- MS-BEDROCK:VALIDATION\_ERROR

## AGENT List

`<ms-bedrock:agent-list>`

Lists all Bedrock agents available in the AWS account.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Output Mime Type</p></td><td><div><div><p>String</p></div></div></td><td><p>The MIME type of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Output Encoding</p></td><td><div><div><p>String</p></div></div></td><td><p>The encoding of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Error Mappings</p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><p>Set of error mappings.</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr></tbody></table>

### For Configurations

- [Configuration](#Config)

### Throws

- MS-BEDROCK:ACCESS\_DENIED

- MS-BEDROCK:AWS\_SDK\_ERROR

- MS-BEDROCK:BEDROCK\_ERROR

- MS-BEDROCK:CLIENT\_ERROR

- MS-BEDROCK:CONNECTIVITY

- MS-BEDROCK:RESOURCE\_NOT\_FOUND

- MS-BEDROCK:RETRY\_EXHAUSTED

- MS-BEDROCK:SERVICE\_ERROR

- MS-BEDROCK:THROTTLING\_ERROR

- MS-BEDROCK:VALIDATION\_ERROR

## CHAT Answer Prompt

`<ms-bedrock:chat-answer-prompt>`

Generates a text response from a prompt using the specified Bedrock foundation model.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Prompt</p></td><td><div><div><p>String</p></div></div></td><td><p>The text prompt to send to the model.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Output Mime Type</p></td><td><div><div><p>String</p></div></div></td><td><p>The MIME type of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Output Encoding</p></td><td><div><div><p>String</p></div></div></td><td><p>The encoding of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Model Name</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of the foundation model to use.</p></td><td><p>amazon.nova-lite-v1:0</p></td><td></td></tr><tr><td><p>Region</p></td><td><div><div><p>String</p></div></div></td><td><p>The AWS region where the model is deployed.</p></td><td><p>us-east-1</p></td><td></td></tr><tr><td><p>Temperature</p></td><td><div><div><p>Number</p></div></div></td><td><p>A value between 0 and 1 that regulates the creativity of LLMs' responses. Use lower temperature if you want more deterministic responses, and use higher temperature if you want more creative or different responses for the same prompt from LLMs on Amazon Bedrock.</p></td><td><p>0.7</p></td><td></td></tr><tr><td><p>Top P</p></td><td><div><div><p>Number</p></div></div></td><td><p>The percentage of most-likely candidates that the model considers for the next token. It typically ranges between 0.9 and 0.95. Refer to the model provider documentation to confirm whether this parameter is supported and to verify the appropriate acceptable range.</p></td><td></td><td></td></tr><tr><td><p>Top K</p></td><td><div><div><p>Number</p></div></div></td><td><p>The number of most-likely candidates that the model considers for the next token. It typically ranges between 0.4 and 0.6. Refer to the model provider documentation to confirm whether this parameter is supported and to verify the appropriate acceptable range.</p></td><td></td><td></td></tr><tr><td><p>Max Token Count</p></td><td><div><div><p>Number</p></div></div></td><td><p>The maximum number of tokens to consume during output generation. For consistent and predictable responses, it is recommended to explicitly configure maxTokens based on the model’s supported limits and expected output size.</p></td><td></td><td></td></tr><tr><td><p>Guardrail Identifier</p></td><td><div><div><p>String</p></div></div></td><td><p>The unique identifier of the guardrail to apply.</p></td><td></td><td></td></tr><tr><td><p>Guardrail Version</p></td><td><div><div><p>String</p></div></div></td><td><p>The version of the guardrail to use.</p></td><td><p>1</p></td><td></td></tr><tr><td><p>Aws Account Id</p></td><td><div><div><p>String</p></div></div></td><td><p>The AWS account ID for cross-account access.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Error Mappings</p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><p>Set of error mappings.</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr></tbody></table>

### For Configurations

- [Configuration](#Config)

### Throws

- MS-BEDROCK:ACCESS\_DENIED

- MS-BEDROCK:AWS\_SDK\_ERROR

- MS-BEDROCK:BEDROCK\_ERROR

- MS-BEDROCK:CLIENT\_ERROR

- MS-BEDROCK:CONNECTIVITY

- MS-BEDROCK:RESOURCE\_NOT\_FOUND

- MS-BEDROCK:RETRY\_EXHAUSTED

- MS-BEDROCK:SERVICE\_ERROR

- MS-BEDROCK:THROTTLING\_ERROR

- MS-BEDROCK:VALIDATION\_ERROR

## CHAT Answer Prompt Streaming

`<ms-bedrock:chat-answer-prompt-streaming>`

Generates a streaming text response from a prompt using Server-Sent Events (SSE). Returns responses
in real-time as they are generated.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Prompt</p></td><td><div><div><p>String</p></div></div></td><td><p>The text prompt to send to the model.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Output Mime Type</p></td><td><div><div><p>String</p></div></div></td><td><p>The MIME type of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Output Encoding</p></td><td><div><div><p>String</p></div></div></td><td><p>The encoding of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Model Name</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of the foundation model to use.</p></td><td><p>amazon.nova-lite-v1:0</p></td><td></td></tr><tr><td><p>Region</p></td><td><div><div><p>String</p></div></div></td><td><p>The AWS region where the model is deployed.</p></td><td><p>us-east-1</p></td><td></td></tr><tr><td><p>Temperature</p></td><td><div><div><p>Number</p></div></div></td><td><p>A value between 0 and 1 that regulates the creativity of LLMs' responses. Use lower temperature if you want more deterministic responses, and use higher temperature if you want more creative or different responses for the same prompt from LLMs on Amazon Bedrock.</p></td><td><p>0.7</p></td><td></td></tr><tr><td><p>Top P</p></td><td><div><div><p>Number</p></div></div></td><td><p>The percentage of most-likely candidates that the model considers for the next token. It typically ranges between 0.9 and 0.95. Refer to the model provider documentation to confirm whether this parameter is supported and to verify the appropriate acceptable range.</p></td><td></td><td></td></tr><tr><td><p>Top K</p></td><td><div><div><p>Number</p></div></div></td><td><p>The number of most-likely candidates that the model considers for the next token. It typically ranges between 0.4 and 0.6. Refer to the model provider documentation to confirm whether this parameter is supported and to verify the appropriate acceptable range.</p></td><td></td><td></td></tr><tr><td><p>Max Token Count</p></td><td><div><div><p>Number</p></div></div></td><td><p>The maximum number of tokens to consume during output generation. For consistent and predictable responses, it is recommended to explicitly configure maxTokens based on the model’s supported limits and expected output size.</p></td><td></td><td></td></tr><tr><td><p>Guardrail Identifier</p></td><td><div><div><p>String</p></div></div></td><td><p>The unique identifier of the guardrail to apply.</p></td><td></td><td></td></tr><tr><td><p>Guardrail Version</p></td><td><div><div><p>String</p></div></div></td><td><p>The version of the guardrail to use.</p></td><td><p>1</p></td><td></td></tr><tr><td><p>Aws Account Id</p></td><td><div><div><p>String</p></div></div></td><td><p>The AWS account ID for cross-account access.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Error Mappings</p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><p>Set of error mappings.</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr></tbody></table>

### For Configurations

- [Configuration](#Config)

### Throws

- MS-BEDROCK:ACCESS\_DENIED

- MS-BEDROCK:AWS\_SDK\_ERROR

- MS-BEDROCK:BEDROCK\_ERROR

- MS-BEDROCK:CLIENT\_ERROR

- MS-BEDROCK:CONNECTIVITY

- MS-BEDROCK:RESOURCE\_NOT\_FOUND

- MS-BEDROCK:RETRY\_EXHAUSTED

- MS-BEDROCK:SERVICE\_ERROR

- MS-BEDROCK:THROTTLING\_ERROR

- MS-BEDROCK:VALIDATION\_ERROR

## EMBEDDING Adhoc Query

`<ms-bedrock:embedding-adhoc-query>`

Performs Retrieval Augmented Generation (RAG) by converting the query and documents into embeddings,
comparing them for similarity, and ranking the most relevant document chunks to ground the response
with respect to the query.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Prompt</p></td><td><div><div><p>String</p></div></div></td><td><p>The query text to search for in the document.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>File Path</p></td><td><div><div><p>String</p></div></div></td><td><p>File system path to the document file (PDF supported).</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Output Mime Type</p></td><td><div><div><p>String</p></div></div></td><td><p>The MIME type of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Output Encoding</p></td><td><div><div><p>String</p></div></div></td><td><p>The encoding of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Model Name</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of the embedding model to use.</p></td><td><p>amazon.titan-embed-text-v1</p></td><td></td></tr><tr><td><p>Dimension</p></td><td><div><div><p>Number</p></div></div></td><td><p>The dimensionality of the embedding vectors.</p></td><td><p>1024</p></td><td></td></tr><tr><td><p>Normalize</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether to normalize the embedding vectors.</p></td><td><p>true</p></td><td></td></tr><tr><td><p>Option Type</p></td><td><div><div><p>String</p></div></div></td><td><p>The type of embedding output to generate.</p></td><td><p>FULL</p></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Error Mappings</p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><p>Set of error mappings.</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr></tbody></table>

### For Configurations

- [Configuration](#Config)

### Throws

- MS-BEDROCK:ACCESS\_DENIED

- MS-BEDROCK:AWS\_SDK\_ERROR

- MS-BEDROCK:BEDROCK\_ERROR

- MS-BEDROCK:CLIENT\_ERROR

- MS-BEDROCK:CONNECTIVITY

- MS-BEDROCK:RESOURCE\_NOT\_FOUND

- MS-BEDROCK:RETRY\_EXHAUSTED

- MS-BEDROCK:SERVICE\_ERROR

- MS-BEDROCK:THROTTLING\_ERROR

- MS-BEDROCK:VALIDATION\_ERROR

## EMBEDDING Generate From Text

`<ms-bedrock:embedding-generate-from-text>`

Generates vector embeddings from text using Amazon Bedrock embedding models. Embeddings are
numerical representations of text that capture semantic meaning.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Prompt</p></td><td><div><div><p>String</p></div></div></td><td><p>The text to generate embeddings for.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Output Mime Type</p></td><td><div><div><p>String</p></div></div></td><td><p>The MIME type of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Output Encoding</p></td><td><div><div><p>String</p></div></div></td><td><p>The encoding of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Model Name</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of the embedding model to use.</p></td><td><p>amazon.titan-embed-text-v1</p></td><td></td></tr><tr><td><p>Dimension</p></td><td><div><div><p>Number</p></div></div></td><td><p>The dimensionality of the embedding vectors.</p></td><td><p>1024</p></td><td></td></tr><tr><td><p>Normalize</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Whether to normalize the embedding vectors.</p></td><td><p>true</p></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Error Mappings</p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><p>Set of error mappings.</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr></tbody></table>

### For Configurations

- [Configuration](#Config)

### Throws

- MS-BEDROCK:ACCESS\_DENIED

- MS-BEDROCK:AWS\_SDK\_ERROR

- MS-BEDROCK:BEDROCK\_ERROR

- MS-BEDROCK:CLIENT\_ERROR

- MS-BEDROCK:CONNECTIVITY

- MS-BEDROCK:RESOURCE\_NOT\_FOUND

- MS-BEDROCK:RETRY\_EXHAUSTED

- MS-BEDROCK:SERVICE\_ERROR

- MS-BEDROCK:THROTTLING\_ERROR

- MS-BEDROCK:VALIDATION\_ERROR

## FOUNDATIONAL Model Details

`<ms-bedrock:foundational-model-details>`

Retrieves detailed information about a specific foundation model available in Amazon Bedrock.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Output Mime Type</p></td><td><div><div><p>String</p></div></div></td><td><p>The MIME type of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Output Encoding</p></td><td><div><div><p>String</p></div></div></td><td><p>The encoding of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Model Name</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of the foundation model to use.</p></td><td><p>amazon.titan-text-express-v1</p></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Error Mappings</p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><p>Set of error mappings.</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr></tbody></table>

### For Configurations

- [Configuration](#Config)

### Throws

- MS-BEDROCK:ACCESS\_DENIED

- MS-BEDROCK:AWS\_SDK\_ERROR

- MS-BEDROCK:BEDROCK\_ERROR

- MS-BEDROCK:CLIENT\_ERROR

- MS-BEDROCK:CONNECTIVITY

- MS-BEDROCK:RESOURCE\_NOT\_FOUND

- MS-BEDROCK:RETRY\_EXHAUSTED

- MS-BEDROCK:SERVICE\_ERROR

- MS-BEDROCK:THROTTLING\_ERROR

- MS-BEDROCK:VALIDATION\_ERROR

## FOUNDATIONAL Models List

`<ms-bedrock:foundational-models-list>`

Lists all foundation models available in Amazon Bedrock for the specified region.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Output Mime Type</p></td><td><div><div><p>String</p></div></div></td><td><p>The MIME type of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Output Encoding</p></td><td><div><div><p>String</p></div></div></td><td><p>The encoding of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Error Mappings</p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><p>Set of error mappings.</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr></tbody></table>

### For Configurations

- [Configuration](#Config)

### Throws

- MS-BEDROCK:ACCESS\_DENIED

- MS-BEDROCK:AWS\_SDK\_ERROR

- MS-BEDROCK:BEDROCK\_ERROR

- MS-BEDROCK:CLIENT\_ERROR

- MS-BEDROCK:CONNECTIVITY

- MS-BEDROCK:RESOURCE\_NOT\_FOUND

- MS-BEDROCK:RETRY\_EXHAUSTED

- MS-BEDROCK:SERVICE\_ERROR

- MS-BEDROCK:THROTTLING\_ERROR

- MS-BEDROCK:VALIDATION\_ERROR

## IMAGE Generate

`<ms-bedrock:image-generate>`

Generates an image from a text prompt using Amazon Bedrock image generation models (e.g., Stable
Diffusion, Amazon Titan Image).

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Text To Image</p></td><td><div><div><p>String</p></div></div></td><td><p>The text prompt describing the image to generate.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Avoid In Image</p></td><td><div><div><p>String</p></div></div></td><td><p>Text describing what should be avoided in the generated image (negative prompt).</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Full Path Output</p></td><td><div><div><p>String</p></div></div></td><td><p>The full file path where the generated image is saved.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Output Mime Type</p></td><td><div><div><p>String</p></div></div></td><td><p>The MIME type of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Output Encoding</p></td><td><div><div><p>String</p></div></div></td><td><p>The encoding of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Model Name</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of the image generation model to use.</p></td><td><p>amazon.titan-image-generator-v1:0</p></td><td></td></tr><tr><td><p>Num Of Images</p></td><td><div><div><p>Number</p></div></div></td><td><p>The number of images to generate.</p></td><td><p>1</p></td><td></td></tr><tr><td><p>Height</p></td><td><div><div><p>Number</p></div></div></td><td><p>The height of the generated image in pixels.</p></td><td><p>512</p></td><td></td></tr><tr><td><p>Width</p></td><td><div><div><p>Number</p></div></div></td><td><p>The width of the generated image in pixels.</p></td><td><p>512</p></td><td></td></tr><tr><td><p>Cfg Scale</p></td><td><div><div><p>Number</p></div></div></td><td><p>The classifier-free guidance scale. Higher values increase adherence to the prompt.</p></td><td><p>8.0</p></td><td></td></tr><tr><td><p>Seed</p></td><td><div><div><p>Number</p></div></div></td><td><p>The random seed for reproducible image generation.</p></td><td><p>0</p></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Error Mappings</p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><p>Set of error mappings.</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr></tbody></table>

### For Configurations

- [Configuration](#Config)

### Throws

- MS-BEDROCK:ACCESS\_DENIED

- MS-BEDROCK:AWS\_SDK\_ERROR

- MS-BEDROCK:BEDROCK\_ERROR

- MS-BEDROCK:CLIENT\_ERROR

- MS-BEDROCK:CONNECTIVITY

- MS-BEDROCK:RESOURCE\_NOT\_FOUND

- MS-BEDROCK:RETRY\_EXHAUSTED

- MS-BEDROCK:SERVICE\_ERROR

- MS-BEDROCK:THROTTLING\_ERROR

- MS-BEDROCK:VALIDATION\_ERROR

## SENTIMENT Analyze

`<ms-bedrock:sentiment-analyze>`

Analyzes the sentiment of the input text using Amazon Bedrock sentiment analysis models. Determines
whether the text expresses positive, negative, or neutral sentiment.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>The name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Text To Analyze</p></td><td><div><div><p>String</p></div></div></td><td><p>The text to analyze for sentiment.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Output Mime Type</p></td><td><div><div><p>String</p></div></div></td><td><p>The MIME type of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Output Encoding</p></td><td><div><div><p>String</p></div></div></td><td><p>The encoding of the payload that this operation outputs.</p></td><td></td><td></td></tr><tr><td><p>Config Ref</p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><p>The name of the configuration to use to execute this component.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Streaming Strategy</p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><p>Configures how Mule processes streams. Repeatable streams are the default behavior.</p></td><td></td><td></td></tr><tr><td><p>Model Name</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of the foundation model to use.</p></td><td><p>amazon.nova-lite-v1:0</p></td><td></td></tr><tr><td><p>Region</p></td><td><div><div><p>String</p></div></div></td><td><p>The AWS region where the model is deployed.</p></td><td><p>us-east-1</p></td><td></td></tr><tr><td><p>Temperature</p></td><td><div><div><p>Number</p></div></div></td><td><p>A value between 0 and 1 that regulates the creativity of LLMs' responses. Use lower temperature if you want more deterministic responses, and use higher temperature if you want more creative or different responses for the same prompt from LLMs on Amazon Bedrock.</p></td><td><p>0.7</p></td><td></td></tr><tr><td><p>Top P</p></td><td><div><div><p>Number</p></div></div></td><td><p>The percentage of most-likely candidates that the model considers for the next token. It typically ranges between 0.9 and 0.95. Refer to the model provider documentation to confirm whether this parameter is supported and to verify the appropriate acceptable range.</p></td><td></td><td></td></tr><tr><td><p>Top K</p></td><td><div><div><p>Number</p></div></div></td><td><p>The number of most-likely candidates that the model considers for the next token. It typically ranges between 0.4 and 0.6. Refer to the model provider documentation to confirm whether this parameter is supported and to verify the appropriate acceptable range.</p></td><td></td><td></td></tr><tr><td><p>Max Token Count</p></td><td><div><div><p>Number</p></div></div></td><td><p>The maximum number of tokens to consume during output generation. For consistent and predictable responses, it is recommended to explicitly configure maxTokens based on the model’s supported limits and expected output size.</p></td><td></td><td></td></tr><tr><td><p>Guardrail Identifier</p></td><td><div><div><p>String</p></div></div></td><td><p>The unique identifier of the guardrail to apply.</p></td><td></td><td></td></tr><tr><td><p>Guardrail Version</p></td><td><div><div><p>String</p></div></div></td><td><p>The version of the guardrail to use.</p></td><td><p>1</p></td><td></td></tr><tr><td><p>Aws Account Id</p></td><td><div><div><p>String</p></div></div></td><td><p>The AWS account ID for cross-account access.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>The name of the variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>An expression to evaluate against the operation’s output and store the expression outcome in the target variable.</p></td><td><p>#[payload]</p></td><td></td></tr><tr><td><p>Error Mappings</p></td><td><div><div><p>Array of <a href="#ErrorMapping">Error Mapping</a></p></div></div></td><td><p>Set of error mappings.</p></td><td></td><td></td></tr><tr><td><p>Reconnection Strategy</p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><p>A retry strategy in case of connectivity errors.</p></td><td></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr></tbody></table>

### For Configurations

- [Configuration](#Config)

### Throws

- MS-BEDROCK:ACCESS\_DENIED

- MS-BEDROCK:AWS\_SDK\_ERROR

- MS-BEDROCK:BEDROCK\_ERROR

- MS-BEDROCK:CLIENT\_ERROR

- MS-BEDROCK:CONNECTIVITY

- MS-BEDROCK:RESOURCE\_NOT\_FOUND

- MS-BEDROCK:RETRY\_EXHAUSTED

- MS-BEDROCK:SERVICE\_ERROR

- MS-BEDROCK:THROTTLING\_ERROR

- MS-BEDROCK:VALIDATION\_ERROR

## Types

### Tls

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Enabled Protocols</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>A comma-separated list of protocols enabled for this context.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Enabled Cipher Suites</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>A comma-separated list of cipher suites enabled for this context.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Trust Store</strong></p></td><td><div><div><p><a href="#TrustStore">Trust Store</a></p></div></div></td><td><div><div><p>The trust store configuration.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Key Store</strong></p></td><td><div><div><p><a href="#KeyStore">Key Store</a></p></div></div></td><td><div><div><p>The key store configuration.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Revocation Check</strong></p></td><td><div><div><ul><li><p><a href="#StandardRevocationCheck">Standard Revocation Check</a></p></li><li><p><a href="#CustomOcspResponder">Custom Ocsp Responder</a></p></li><li><p><a href="#CrlFile">Crl File</a></p></li></ul></div></div></td><td><div><div><p>The revocation check configuration.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Trust Store

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Path</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The location (which will be resolved relative to the current classpath and file system, if possible) of the trust store.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Password</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The password used to protect the trust store.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Type</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The type of store used.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Algorithm</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The algorithm used by the trust store.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Insecure</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>If true, no certificate validations will be performed, rendering connections vulnerable to attacks. Use at your own risk.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Key Store

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Path</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The location (which will be resolved relative to the current classpath and file system, if possible) of the key store.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Type</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The type of store used.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Alias</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>When the key store contains many private keys, this attribute indicates the alias of the key that should be used. If not defined, the first key in the file will be used by default.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Key Password</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The password used to protect the private key.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Password</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The password used to protect the key store.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Algorithm</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The algorithm used by the key store.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Standard Revocation Check

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Only End Entities</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Only verify the last element of the certificate chain.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Prefer Crls</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Try CRL instead of OCSP first.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>No Fallback</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Do not use the secondary checking method (the one not selected before).</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Soft Fail</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Avoid verification failure when the revocation server can not be reached or is busy.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Custom Ocsp Responder

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Url</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The URL of the OCSP responder.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Cert Alias</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Alias of the signing certificate for the OCSP response (must be in the trust store), if present.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Crl File

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Path</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The path to the CRL file.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Reconnection

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Fails Deployment</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>When the application is deployed, a connectivity test is performed on all connectors. If set to true, deployment fails if the test doesn’t pass after exhausting the associated reconnection strategy.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>The reconnection strategy to use.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Reconnect

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Frequency</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>How often in milliseconds to reconnect.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Blocking</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>If false, the reconnection strategy runs in a separate, non-blocking thread.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Count</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>How many reconnection attempts to make.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Reconnect Forever

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Frequency</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>How often in milliseconds to reconnect.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Blocking</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>If false, the reconnection strategy runs in a separate, non-blocking thread.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Expiration Policy

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Max Idle Time</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>A scalar time value for the maximum amount of time a dynamic configuration instance should be allowed to be idle before it’s considered eligible for expiration.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Time Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>Time unit for the <strong>Max Idle Time</strong> field.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Repeatable In Memory Stream

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Initial Buffer Size</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The amount of memory that will be allocated to consume the stream and provide random access to it. If the stream contains more data than can be fit into this buffer, then the buffer expands according to the bufferSizeIncrement attribute, with an upper limit of maxInMemorySize.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Buffer Size Increment</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>This is by how much the buffer size expands if it exceeds its initial size. Setting a value of zero or lower means that the buffer should not expand, meaning that a STREAM_MAXIMUM_SIZE_EXCEEDED error is raised when the buffer gets full.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Max Buffer Size</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The maximum amount of memory to use. If more than that is used then a STREAM_MAXIMUM_SIZE_EXCEEDED error is raised. A value lower than or equal to zero means no limit.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Buffer Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>BYTE</p></li><li><p>KB</p></li><li><p>MB</p></li><li><p>GB</p></li></ul></div></div></td><td><div><div><p>The unit in which all these attributes are expressed.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Repeatable File Store Stream

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>In Memory Size</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Defines the maximum memory that the stream should use to keep data in memory. If more than that is consumed content on the disk is buffered.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Buffer Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>BYTE</p></li><li><p>KB</p></li><li><p>MB</p></li><li><p>GB</p></li></ul></div></div></td><td><div><div><p>The unit in which <strong>In Memory Size</strong> is expressed.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Knowledge Base Config

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Knowledge Base Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The unique identifier of the knowledge base.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Number Of Results</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The number of results to return from the query.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Override Search Type</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>HYBRID</p></li><li><p>SEMANTIC</p></li></ul></div></div></td><td><div><div><p>The search type to use for retrieval.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Retrieval Metadata Filter Type</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>AND_ALL</p></li><li><p>OR_ALL</p></li></ul></div></div></td><td><div><div><p>The filter type to apply to retrieval metadata.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Metadata Filters</strong></p></td><td><div><div><p>Object</p></div></div></td><td><div><div><p>The metadata filters to apply to the retrieval query.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reranking Configuration</strong></p></td><td><div><div><p><a href="#RerankingConfiguration">Reranking Configuration</a></p></div></div></td><td><div><div><p>The reranking configuration for the knowledge base.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Reranking Configuration

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Reranking Type</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The type of reranking to use.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Model Arn</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The ARN of the model to use for reranking.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Number Of Reranked Results</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>The number of reranked results to return.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Selection Mode</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>SELECTIVE</p></li><li><p>ALL</p></li></ul></div></div></td><td><div><div><p>The selection mode for reranking.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Fields To Exclude</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div><div><p>The fields to exclude from reranking.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Fields To Include</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div><div><p>The fields to include in reranking.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Additional Model Request Fields</strong></p></td><td><div><div><p>Object</p></div></div></td><td><div><div><p>Additional fields to include in the model request.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Error Mapping

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Source</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>ANY</p></li><li><p>REDELIVERY_EXHAUSTED</p></li><li><p>TRANSFORMATION</p></li><li><p>EXPRESSION</p></li><li><p>SECURITY</p></li><li><p>CLIENT_SECURITY</p></li><li><p>SERVER_SECURITY</p></li><li><p>ROUTING</p></li><li><p>CONNECTIVITY</p></li><li><p>RETRY_EXHAUSTED</p></li><li><p>TIMEOUT</p></li></ul></div></div></td><td><div><div><p>The error type from the source.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>The target error type.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr></tbody></table>
