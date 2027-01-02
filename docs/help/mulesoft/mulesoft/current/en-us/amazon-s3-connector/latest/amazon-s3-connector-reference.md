---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ba422473f63464612eafad0348c4745a8a46aba5a30762c49007413ef842ad14
title: Amazon S3 Connector 8.0 Reference
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/amazon-s3-connector/latest/amazon-s3-connector-reference.md
canonical_url: https://docs.mulesoft.com/amazon-s3-connector/latest/amazon-s3-connector-reference
source_site: docs.mulesoft.com
content_type: documentation
content_hash: ebf1012bd7e5002003d73c95cbf8139e2ee656c05c706a130b07af41601ad89e
description: MuleSoft Documentation Site
products:
  - Amazon S3 Connector
release: "8.0"
latest: true
---
---
product: Amazon S3 Connector
version: 8.0
is-latest-version: true
---

# Amazon S3 Connector 8.0 Reference

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Anypoint Connector for Amazon S3 (Amazon S3 Connector) provides connectivity to the Amazon S3 API,
enabling you to interface with Amazon S3 to store objects, download and use data with other AWS
services, and build applications that require internet storage.

## Configuration

Default Configuration for Amazon S3 Connector.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name for this configuration. Connectors reference the configuration with this name.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Connection</strong></p></td><td><div><div><p><a href="#Config_Connection">Connection</a></p></div></div></td><td><div><div><p>Connection types for this configuration.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID used to reference this configuration.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Expiration Policy</strong></p></td><td><div><div><p><a href="#ExpirationPolicy">Expiration Policy</a></p></div></div></td><td><div><div><p>Configures the minimum amount of time that a dynamic configuration instance can remain idle before Mule considers it eligible for expiration.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Connection (S3) Connection Type

Uses the S3 connection type, which covers both the Basic and Role connections.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Access Key</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Access key provided by Amazon. Omit the <strong>Access Key</strong> field when <strong>Try Default AWSCredentials Provider Chain</strong> is <code>true</code>.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Secret Key</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Secret key provided by Amazon. Omit the <strong>Secret Key</strong> field when <strong>Try Default AWSCredentials Provider Chain</strong> is <code>true</code>.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Region Endpoint</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Topic region endpoint.</p></div></div></td><td><div><div><p><code>us-east-1</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Connection Timeout</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>How long the connector waits before timing out when establishing a connection to the remote service. A value of <code>0</code> means infinity and is not recommended.</p></div></div></td><td><div><div><p><code>50</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Connection Timeout Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>Time unit for the <strong>Connection Timeout</strong> field.</p></div></div></td><td><div><div><p><code>SECONDS</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Response Timeout</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>How long Mule waits for a response to complete before the request times out.</p></div></div></td><td><div><div><p><code>30</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Response Timeout Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>Time unit for the <strong>Response Timeout</strong> field.</p></div></div></td><td><div><div><p><code>SECONDS</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Role</strong></p></td><td><div><div><p><a href="#Role">Role</a></p></div></div></td><td><div><div><p>Role configuration.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Try Default AWSCredentials Provider Chain</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>If <code>true</code>, obtains credentials from the AWS environment. Omit the <strong>Access Key</strong> and <strong>Secret Key</strong> fields when using this option. This authentication method is supported for CloudHub 2.0 deployments and environments with an associated AWS IAM identity or trust relationship, such as a Kubernetes deployment that uses AWS IAM Roles for Service Accounts (IRSA). This authentication method isn’t supported for CloudHub 1.0 deployments or for on-premises and local environments that don’t provide an associated AWS IAM identity or trust relationship. The AWS SDK manages token renewal because the connector doesn’t manage the credentials. For more information, see <a href="https://docs.aws.amazon.com/sdk-for-java/latest/developer-guide/credentials.html">Using credentials providers in the AWS SDK for Java 2.x</a>.</p></div></div></td><td><div><div><p><code>false</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Max Connections</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Defines the maximum number of outbound connections that are kept open at the same time. Unlimited by default.</p></div></div></td><td><div><div><p><code>-1</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Custom Service Endpoint</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Sets a custom service endpoint. Useful when a non-standard service endpoint is required, such as a VPC endpoint. For local connections, set this field to <code>http://localhost:8000/</code>.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Custom SQS Endpoint</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Sets a custom SQS endpoint. Useful when a non-standard SQS endpoint (used by sources) is required, such as a VPC endpoint.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Proxy Configuration</strong></p></td><td><div><div><p><a href="#ProxyConfiguration">Proxy</a></p></div></div></td><td><div><div><p>Proxy connection settings for outbound connections. This setting applies to the sources and checkpoint operation. It does not affect the put record operation.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>TLS Configuration</strong></p></td><td><div><div><p><a href="#Tls">TLS</a></p></div></div></td><td><div><div><p>Configures TLS. If using the HTTPS protocol, you must configure TLS.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection</strong></p></td><td><div><div><p><a href="#Reconnection">Reconnection</a></p></div></div></td><td><div><div><p>Configures a reconnection strategy to use when a connector operation fails to connect to an external server.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

## Sources

> [!IMPORTANT] You must perform additional configuration to use the sources provided by Amazon S3
> Connector. Refer to the [prerequisites](https://docs.mulesoft.com/amazon-s3-connector/latest/amazon-s3-connector-config-topics#prereq) before
> configuring your sources.

- [On Deleted Object](#DeletedObjectListener)

- [On New Object](#NewObjectListener)

### On Deleted Object

`<s3:deleted-object-listener>`

> [!IMPORTANT] You must perform additional configuration to use the sources provided by Amazon S3
> Connector. Refer to the [prerequisites](https://docs.mulesoft.com/amazon-s3-connector/latest/amazon-s3-connector-config-topics#prereq) before
> configuring your sources.

Initiates a Mule flow when an object is deleted from an Amazon S3 bucket, and sends an SQS
notification about the deleted object.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Bucket Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the bucket to which the source listens for changes.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Folder</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the folder in the specified bucket.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Config Ref</strong></p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><div><div><p>Name of the configuration to use to execute this component.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Primary Node Only</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Determines whether to execute this source on only the primary node when running Mule instances in a cluster.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Scheduling Strategy</strong></p></td><td><div><div><p>scheduling-strategy</p></div></div></td><td><div><div><p>Configures the scheduler that triggers the polling.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Redelivery Policy</strong></p></td><td><div><div><p><a href="#RedeliveryPolicy">Redelivery Policy</a></p></div></div></td><td><div><div><p>Defines a policy for processing the redelivery of the same message.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Queue Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Amazon SQS queue name used to notify users when a new object is created or deleted in an S3 bucket.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Configuration Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Specifies the name of the notification configuration to use in the source. The notification configuration must exist and must be of Event Type 's3:ObjectCreated:*' with the <strong>On New Object</strong> source and of Event Type 's3:ObjectRemoved:*' with the <strong>On Deleted Object</strong> source. Configurations with events of the same type cannot have overlapping prefix or suffix configurations.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>Retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p><a href="#S3ObjectTriggerResponse">S3 Object Trigger Response</a></p></td></tr></tbody></table>

#### Associated Configurations

- [Configuration](#config)

### On New Object

`<s3:new-object-listener>`

> [!IMPORTANT] You must perform additional configuration to use the sources provided by Amazon S3
> Connector. Refer to the [prerequisites](https://docs.mulesoft.com/amazon-s3-connector/latest/amazon-s3-connector-config-topics#prereq) before
> configuring your sources.

Initiates a Mule flow when an object is created in an Amazon S3 bucket, and sends an SQS
notification about the new object.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Bucket Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the bucket to which the source listens for changes.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Folder</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the folder in the specified bucket.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Config Ref</strong></p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><div><div><p>Name of the configuration to use to execute this component.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Primary Node Only</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Determines whether to execute this source on only the primary node when running Mule instances in a cluster.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Scheduling Strategy</strong></p></td><td><div><div><p>scheduling-strategy</p></div></div></td><td><div><div><p>Configures the scheduler that triggers the polling.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Redelivery Policy</strong></p></td><td><div><div><p><a href="#RedeliveryPolicy">Redelivery Policy</a></p></div></div></td><td><div><div><p>Defines a policy for processing the redelivery of the same message.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Queue Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Amazon SQS queue name used to notify users when a new object is created or deleted in an S3 bucket.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Configuration Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Specifies the name of the notification configuration to use in the source. The notification configuration must exist and must be of Event Type 's3:ObjectCreated:*' with the <strong>On New Object</strong> source and of Event Type 's3:ObjectRemoved:*' with the <strong>On Deleted Object</strong> source. Configurations with events of the same type cannot have overlapping prefix or suffix configurations.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>Retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p><a href="#S3ObjectTriggerResponse">S3 Object Trigger Response</a></p></td></tr></tbody></table>

#### Associated Configurations

- [Configuration](#config)

## Operations

- [Abort Multipart Upload](#AbortMultipartUpload)

- [Complete Multipart Upload](#CompleteMultipartUpload)

- [Copy Object](#CopyObject)

- [Create Bucket](#CreateBucket)

- [Create Multipart Upload](#CreateMultipartUpload)

- [Create Object Presigned Url](#CreateObjectPresignedUrl)

- [Delete Bucket](#DeleteBucket)

- [Delete Bucket Cors](#DeleteBucketCors)

- [Delete Bucket Lifecycle Configuration](#DeleteBucketLifecycleConfiguration)

- [Delete Bucket Policy](#DeleteBucketPolicy)

- [Delete Bucket Tagging](#DeleteBucketTagging)

- [Delete Bucket Website](#DeleteBucketWebsite)

- [Delete Object](#DeleteObject)

- [Delete Objects](#DeleteObjects)

- [Get Bucket Acl](#GetBucketAcl)

- [Get Bucket Cors](#GetBucketCors)

- [Get Bucket Lifecycle Configuration](#GetBucketLifecycleConfiguration)

- [Get Bucket Location](#GetBucketLocation)

- [Get Bucket Logging](#GetBucketLogging)

- [Get Bucket Notification Configuration](#GetBucketNotificationConfiguration)

- [Get Bucket Policy](#GetBucketPolicy)

- [Get Bucket Tagging](#GetBucketTagging)

- [Get Bucket Versioning](#GetBucketVersioning)

- [Get Bucket Website](#GetBucketWebsite)

- [Get Object](#GetObject)

- [Get Object ACL](#GetObjectAcl)

- [Get Object Attributes](#GetObjectAttributes)

- [Head Object](#HeadObject)

- [List Buckets](#ListBuckets)

- [List Multipart Uploads](#ListMultipartUploads)

- [List Object Versions](#ListObjectVersions)

- [List Objects](#ListObjects)

- [List Multipart Parts](#ListParts)

- [Put Bucket Acl](#PutBucketAcl)

- [Put Bucket Cors](#PutBucketCors)

- [Put Bucket Lifecycle Configuration](#PutBucketLifecycleConfiguration)

- [Put Bucket Logging](#PutBucketLoggingConfiguration)

- [Put Bucket Notification Configuration](#PutBucketNotificationConfiguration)

- [Put Bucket Policy](#PutBucketPolicy)

- [Put Bucket Tagging](#PutBucketTagging)

- [Put Bucket Versioning](#PutBucketVersioning)

- [Put Bucket Website](#PutBucketWebsite)

- [Put Object](#PutObject)

- [Put Object ACL](#PutObjectAcl)

- [Restore Object](#RestoreObject)

- [Select Object Content](#SelectObjectContent)

- [Upload Part](#UploadPart)

- [Upload Part Copy](#UploadPartCopy)

### Abort Multipart Upload

`<s3:abort-multipart-upload>`

Aborts a multipart upload. After a multipart upload is aborted, no additional parts can be uploaded
using that upload ID. The storage consumed by any previously uploaded parts will be freed. However,
if any part uploads are currently in progress, those part uploads might or might not succeed. As a
result, it might be necessary to abort a given multipart upload multiple times to completely free
all storage consumed by all parts.

To verify that all parts are removed to avoid getting charged for the part storage, call the
[ListParts](https://docs.aws.amazon.com/AmazonS3/latest/API/API_ListParts.html) action and ensure
that the parts list is empty. For information about permissions required to use the multipart
upload, refer to
[Multipart Upload and Permissions](https://docs.aws.amazon.com/AmazonS3/latest/userguide/mpuoverview.html).

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Bucket name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Bucket name containing the multipart upload.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Object key</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Object key for which the multipart upload is initiated.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Upload Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Upload ID that identifies the multipart upload.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Config Ref</strong></p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><div><div><p>Name of the configuration to use to execute this component.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>Retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Associated Configurations

- [Configuration](#config)

#### Throws

- S3:BAD\_REQUEST

- S3:CONNECTIVITY

- S3:FORBIDDEN

- S3:NO\_SUCH\_UPLOAD

- S3:REQUEST\_TIMEOUT

- S3:RETRY\_EXHAUSTED

- S3:S3\_ERROR

- S3:SERVER\_BUSY

- S3:SERVICE\_ERROR

### Complete Multipart Upload

`<s3:complete-multipart-upload>`

Completes a multipart upload by assembling previously uploaded parts.

You first initiate the multipart upload and then upload all parts using the **Upload Part**
operation. After successfully uploading all relevant parts of an upload, call this operation to
complete the upload.

Upon receiving this request, Amazon S3 concatenates all the parts in ascending order by part number
to create a new object. In the **Complete Multipart Upload** request, you must provide the parts
list and ensure that it’s complete.

This operation concatenates the parts that you provide in the list. For each part in the list, you
must provide the part number and ETag value, which is returned after that part is uploaded.

Processing of a **Complete Multipart Upload** request could take several minutes to complete. After
Amazon S3 begins processing the request, it sends an HTTP response header that specifies a `200 OK`
response. While processing is in progress, Amazon S3 periodically sends white space characters to
keep the connection from timing out. Because a request could fail after the initial `200 OK`
response has been sent, it is important that you check the response body to determine whether the
request succeeded.

Note that if **Complete Multipart Upload** fails, applications must be prepared to retry the failed
requests.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Bucket name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Bucket name in which the multipart upload is initiated.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Object key</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Object key for which the multipart upload is initiated.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Upload Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Upload ID that identifies the initiated multipart upload.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Completed Parts</strong></p></td><td><div><div><p>Array of <a href="#MultipartPart">Multipart Part</a></p></div></div></td><td><div><div><p>List of completed parts.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Config Ref</strong></p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><div><div><p>Name of the configuration to use to execute this component.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Matching ETag</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Matches the object if its entity tag (ETag) matches the specified tag.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Not matching ETag</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Matches the object if its entity tag (ETag) is different from the specified tag.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable that stores the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong> field.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>Retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p><a href="#CompleteMultipartUploadResponse">Complete Multipart Upload Response</a></p></td></tr></tbody></table>

#### Associated Configurations

- [Configuration](#config)

#### Throws

- S3:BAD\_REQUEST

- S3:CONNECTIVITY

- S3:FORBIDDEN

- S3:NO\_SUCH\_UPLOAD

- S3:REQUEST\_TIMEOUT

- S3:RETRY\_EXHAUSTED

- S3:S3\_ERROR

- S3:SERVER\_BUSY

- S3:SERVICE\_ERROR

### Copy Object

`<s3:copy-object>`

Creates a copy of an object that is already stored in Amazon S3.

You can store individual objects of up to 5 TB in Amazon S3. You create a copy of your object up to
5 GB in size in a single atomic action using this API. However, to copy an object greater than 5 GB,
you must use the multipart upload **Upload Part - Copy API**. For more information, refer to
[Copy Object Using the REST Multipart Upload API](https://docs.aws.amazon.com/AmazonS3/latest/userguide/CopyingObjectsMPUapi.html).

All copy requests must be authenticated. Additionally, you must have read access to the source
object and write access to the destination bucket. For more information, refer to
[REST Authentication](https://docs.aws.amazon.com/AmazonS3/latest/API/RESTAuthentication.html).

Both the region that you want to copy the object from and the region that you want to copy the
object to must be enabled for your account. A copy request might return an error when Amazon S3
receives the copy request or while Amazon S3 is copying the files. If the error occurs before the
copy action starts, you receive a standard Amazon S3 error. If the error occurs during the copy
operation, the error response is embedded in the `200 OK` response. This means that a `200 OK`
response can indicate either success or an error.

Design your application to parse the contents of the response and handle it appropriately. If the
copy is successful, you receive a response with information about the copied object. If the request
is an HTTP 1.1 request, the response is chunk encoded. Otherwise, it does not contain the
Content-Length, and you must read the entire body. The copy request charge is based on the storage
class and region that you specify for the destination object. For pricing information, refer to
[Amazon S3 pricing](https://aws.amazon.com/s3/pricing/).

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Source bucket name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the source bucket.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Source object key</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the source key.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Source version ID</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Version ID of the source object.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Destination bucket name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the destination bucket.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Destination object key</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Key of the destination object.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Destination ACL</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>PRIVATE</p></li><li><p>PUBLIC_READ</p></li><li><p>PUBLIC_READ_WRITE</p></li><li><p>AWS_EXEC_READ</p></li><li><p>AUTHENTICATED_READ</p></li><li><p>BUCKET_OWNER_READ</p></li><li><p>BUCKET_OWNER_FULL_CONTROL</p></li></ul></div></div></td><td><div><div><p>Access control list (ACL) settings of the copied object. The ACL is not preserved and is set to private for the user making the request. To override the default ACL setting, specify a new ACL when generating a copy request.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Destination storage class</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>STANDARD</p></li><li><p>REDUCED_REDUNDANCY</p></li><li><p>STANDARD_IA</p></li><li><p>ONEZONE_IA</p></li><li><p>INTELLIGENT_TIERING</p></li><li><p>GLACIER</p></li><li><p>DEEP_ARCHIVE</p></li><li><p>OUTPOSTS</p></li><li><p>GLACIER_IR</p></li></ul></div></div></td><td><div><div><p>Storage class of the new object.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Destination user metadata</strong></p></td><td><div><div><p>Object</p></div></div></td><td><div><div><p>When copying an object, you can preserve all metadata (default) or specify new metadata.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Modified since</strong></p></td><td><div><div><p>DateTime</p></div></div></td><td><div><div><p>Copies the object only if the object is modified after the specified date.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Unmodified since</strong></p></td><td><div><div><p>DateTime</p></div></div></td><td><div><div><p>Copies the object only if the object is not modified after the specified date.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Server Side Encryption</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Server-side encryption.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Sse Customer Key</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Represents a customer-provided key to use with Amazon S3 server-side encryption.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Sse Kms Key Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>AWS Key Management System key ID used for Server Side Encryption of the Amazon S3 object. You must specify the <strong>Server Side Encryption</strong> field when you set the <strong>Sse Kms Key Id</strong> field.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Sse Customer Key MD5</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Specifies the base64-encoded 128-bit MD5 digest of the encryption key according to RFC 1321. Amazon S3 uses this header for a message integrity check to ensure that the encryption key is transmitted without error.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Sse Customer Algorithm</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Specifies the algorithm to use to when encrypting the object. Valid values are AES256.</p></div></div></td><td><div><div><p><code>aws:kms</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>ContentType</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Standard MIME type describing the format of the object data.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Config Ref</strong></p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><div><div><p>Name of the configuration to use to execute this component.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable that stores the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong> field.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>Retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p><a href="#CopyObjectResponse">Copy Object Response</a></p></td></tr></tbody></table>

#### Associated Configurations

- [Configuration](#config)

#### Throws

- S3:BAD\_REQUEST

- S3:CONNECTIVITY

- S3:FORBIDDEN

- S3:INVALID\_OBJECT\_STATE

- S3:NO\_SUCH\_BUCKET

- S3:NO\_SUCH\_KEY

- S3:REQUEST\_TIMEOUT

- S3:RETRY\_EXHAUSTED

- S3:S3\_ERROR

- S3:SERVER\_BUSY

- S3:SERVICE\_ERROR

### Create Bucket

`<s3:create-bucket>`

Creates a new S3 bucket. To create a bucket, you must register with Amazon S3 and have a valid AWS
access key ID to authenticate requests. Anonymous requests are never allowed to create buckets. By
creating the bucket, you become the bucket owner.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Bucket Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the bucket.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Location Constraint</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Specifies the region in which the bucket is created.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Acl</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>PRIVATE</p></li><li><p>PUBLIC_READ</p></li><li><p>PUBLIC_READ_WRITE</p></li><li><p>AUTHENTICATED_READ</p></li></ul></div></div></td><td><div><div><p>Access control list (ACL) settings of the created bucket.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Config Ref</strong></p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><div><div><p>Name of the configuration to use to execute this component.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable that stores the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong> field.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>Retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

#### Associated Configurations

- [Configuration](#config)

#### Throws

- S3:BAD\_REQUEST

- S3:BUCKET\_ALREADY\_EXISTS

- S3:BUCKET\_ALREADY\_OWNED\_BY\_YOU

- S3:CONNECTIVITY

- S3:FORBIDDEN

- S3:REQUEST\_TIMEOUT

- S3:RETRY\_EXHAUSTED

- S3:S3\_ERROR

- S3:SERVER\_BUSY

- S3:SERVICE\_ERROR

### Create Multipart Upload

`<s3:create-multipart-upload>`

Initiates a multipart upload and returns an upload ID. This upload ID is used to associate all of
the parts in the specific multipart upload. You specify this upload ID in each of your subsequent
upload part requests (refer to [Upload Part](#UploadPart)).

You also include this upload ID in the final request to either complete or abort the multipart
upload request. For more information about multipart uploads, refer to
[Multipart Upload Overview](https://docs.aws.amazon.com/AmazonS3/latest/userguide/mpuoverview.html).

If you configure a lifecycle rule to abort incomplete multipart uploads, the upload must complete
within the number of days specified in the bucket lifecycle configuration. Otherwise, the incomplete
multipart upload becomes eligible for an abort action and Amazon S3 aborts the multipart upload. For
more information, refer to
[Aborting Incomplete Multipart Uploads Using a Bucket Lifecycle Policy](https://docs.aws.amazon.com/AmazonS3/latest/userguide/mpuoverview.html).

For information about the permissions required to use the multipart upload API, refer to
[Uploading and Copying Objects Using Multipart Upload](https://docs.aws.amazon.com/AmazonS3/latest/userguide/mpuoverview.html).
After you initiate a multipart upload and upload one or more parts, to stop being charged for
storing the uploaded parts, you must either complete or abort the multipart upload. Amazon S3 frees
up the space used to store the parts and stops charging you for storing them only after you either
complete or abort a multipart upload.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Bucket name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the bucket in which to initiate the upload.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Object key</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Object key for which the multipart upload is initiated.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Object metadata</strong></p></td><td><div><div><p>Object</p></div></div></td><td><div><div><p>Object metadata.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Object ACL</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>PRIVATE</p></li><li><p>PUBLIC_READ</p></li><li><p>PUBLIC_READ_WRITE</p></li><li><p>AWS_EXEC_READ</p></li><li><p>AUTHENTICATED_READ</p></li><li><p>BUCKET_OWNER_READ</p></li><li><p>BUCKET_OWNER_FULL_CONTROL</p></li></ul></div></div></td><td><div><div><p>Canned ACL to apply to the object.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Config Ref</strong></p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><div><div><p>Name of the configuration to use to execute this component.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable that stores the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong> field.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>Retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p><a href="#CreateMultipartUploadResponse">Create Multipart Upload Response</a></p></td></tr></tbody></table>

#### Associated Configurations

- [Configuration](#config)

#### Throws

- S3:BAD\_REQUEST

- S3:CONNECTIVITY

- S3:FORBIDDEN

- S3:REQUEST\_TIMEOUT

- S3:RETRY\_EXHAUSTED

- S3:S3\_ERROR

- S3:SERVER\_BUSY

- S3:SERVICE\_ERROR

### Create Object Presigned Url

`<s3:create-object-presigned-url>`

Returns a presigned URL to access an Amazon S3 object. The presigned URL can be shared to other
users, which enables access to the resource without providing an account’s AWS security credentials.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Bucket Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the bucket in the request.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Key</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Key of the object in the request.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Part Number</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Required if <strong>Method</strong> is <code>UPLOAD_PART</code>. If the content size is equal to or less than 5 MB, then <strong>Part Number</strong> is <code>1</code>. If not, use a loop to increase the number (1, 2, 3, and so on).</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Upload Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Required if <strong>Method</strong> is <code>ABORT_MULTIPART_UPLOAD</code>, <code>COMPLETE_MULTIPART_UPLOAD</code>, or <code>UPLOAD_PART</code>.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Method</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>ABORT_MULTIPART_UPLOAD</p></li><li><p>COMPLETE_MULTIPART_UPLOAD</p></li><li><p>CREATE_MULTIPART_UPLOAD</p></li><li><p>GET_OBJECT</p></li><li><p>PUT_OBJECT</p></li><li><p>UPLOAD_PART</p></li></ul></div></div></td><td><div><div><p>Type of object operation to presign.</p></div></div></td><td><div><div><p><code>PUT_OBJECT</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Duration</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>How long the presigned URL is valid.</p></div></div></td><td><div><div><p><code>3600</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Duration Time Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>Time unit of the <strong>Duration</strong> field.</p></div></div></td><td><div><div><p><code>SECONDS</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Content MD5</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Base64 encoded 128-bit MD5 digest of the associated object (content - not including headers) according to RFC 1864.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Content Type</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Standard MIME type describing the format of the contents.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Sse Customer Algorithm</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Server-side encryption (SSE) algorithm used for the presigned URL. This field is not allowed for the HTTP GET method. If you set a value for this field and use the HTTP GET method, you will receive an error.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Config Ref</strong></p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><div><div><p>Name of the configuration to use to execute this component.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable that stores the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong> field.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>Retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

#### Associated Configurations

- [Configuration](#config)

#### Throws

- S3:CONNECTIVITY

- S3:RETRY\_EXHAUSTED

### Delete Bucket

`<s3:delete-bucket>`

Deletes the S3 bucket. All objects (including all object versions and delete markers) in the bucket
must be deleted before the bucket itself can be deleted.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Bucket Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the bucket.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Config Ref</strong></p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><div><div><p>Name of the configuration to use to execute this component.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>Retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Associated Configurations

- [Configuration](#config)

#### Throws

- S3:BAD\_REQUEST

- S3:CONNECTIVITY

- S3:FORBIDDEN

- S3:NO\_SUCH\_BUCKET

- S3:REQUEST\_TIMEOUT

- S3:RETRY\_EXHAUSTED

- S3:S3\_ERROR

- S3:SERVER\_BUSY

- S3:SERVICE\_ERROR

### Delete Bucket Cors

`<s3:delete-bucket-cors>`

Deletes the Cross-Origin Resource Sharing (CORS) configuration information set for the bucket. To
use this operation, you must have permission to perform the s3:PutBucketCORS action. The bucket
owner has this permission by default and can grant this permission to others.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Bucket</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the bucket.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Config Ref</strong></p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><div><div><p>Name of the configuration to use to execute this component.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>Retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Associated Configurations

- [Configuration](#config)

#### Throws

- S3:BAD\_REQUEST

- S3:CONNECTIVITY

- S3:FORBIDDEN

- S3:REQUEST\_TIMEOUT

- S3:RETRY\_EXHAUSTED

- S3:S3\_ERROR

- S3:SERVER\_BUSY

- S3:SERVICE\_ERROR

### Delete Bucket Lifecycle Configuration

`<s3:delete-bucket-lifecycle-configuration>`

Deletes the lifecycle configuration from the specified bucket. Amazon S3 removes all the lifecycle
configuration rules in the lifecycle subresource associated with the bucket. Your objects never
expire, and Amazon S3 no longer automatically deletes any objects on the basis of rules contained in
the deleted lifecycle configuration.

To use this operation, you must have permission to perform the s3:PutLifecycleConfiguration action.
By default, the bucket owner has this permission and the bucket owner can grant this permission to
others.

There is usually some time lag before lifecycle configuration deletion is fully propagated to all
the Amazon S3 systems.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Bucket</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the bucket.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Config Ref</strong></p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><div><div><p>Name of the configuration to use to execute this component.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>Retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Associated Configurations

- [Configuration](#config)

#### Throws

- S3:BAD\_REQUEST

- S3:CONNECTIVITY

- S3:FORBIDDEN

- S3:NO\_SUCH\_LIFECYCLE\_CONFIGURATION

- S3:REQUEST\_TIMEOUT

- S3:RETRY\_EXHAUSTED

- S3:S3\_ERROR

- S3:SERVER\_BUSY

- S3:SERVICE\_ERROR

### Delete Bucket Policy

`<s3:delete-bucket-policy>`

This implementation of the DELETE action uses the policy subresource to delete the policy of a
specified bucket. If you are using an identity other than the root user of the AWS account that owns
the bucket, the calling identity must have the DeleteBucketPolicy permissions on the specified
bucket and must belong to the bucket owner’s account to use this operation.

If you don’t have the DeleteBucketPolicy permissions, Amazon S3 returns a `403` Access Denied error.
If you have the correct permissions, but you’re not using an identity that belongs to the bucket
owner’s account, Amazon S3 returns a `405 Method Not Allowed` error.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Bucket</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the bucket.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Config Ref</strong></p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><div><div><p>Name of the configuration to use to execute this component.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>Retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Associated Configurations

- [Configuration](#config)

#### Throws

- S3:BAD\_REQUEST

- S3:CONNECTIVITY

- S3:FORBIDDEN

- S3:REQUEST\_TIMEOUT

- S3:RETRY\_EXHAUSTED

- S3:S3\_ERROR

- S3:SERVER\_BUSY

- S3:SERVICE\_ERROR

### Delete Bucket Tagging

`<s3:delete-bucket-tagging>`

Deletes the tags from the bucket. To use this operation, you must have permission to perform the
s3:PutBucketTagging action. By default, the bucket owner has this permission and can grant this
permission to others.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Bucket</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the bucket.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Config Ref</strong></p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><div><div><p>Name of the configuration to use to execute this component.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>Retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Associated Configurations

- [Configuration](#config)

#### Throws

- S3:BAD\_REQUEST

- S3:CONNECTIVITY

- S3:FORBIDDEN

- S3:REQUEST\_TIMEOUT

- S3:RETRY\_EXHAUSTED

- S3:S3\_ERROR

- S3:SERVER\_BUSY

- S3:SERVICE\_ERROR

### Delete Bucket Website

`<s3:delete-bucket-website>`

Removes the website configuration from a bucket.

Amazon S3 returns a `200 OK` response upon successfully deleting a website configuration from the
specified bucket. You receive a `200 OK` response if the website configuration you are trying to
delete does not exist on the bucket. Amazon S3 returns a 404 response if the bucket specified in the
request does not exist.

This DELETE action requires the S3:DeleteBucketWebsite permission. By default, only the bucket owner
can delete the website configuration attached to a bucket. However, bucket owners can grant other
users permission to delete the website configuration by writing a bucket policy granting them the
S3:DeleteBucketWebsite permission.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Bucket</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the bucket.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Config Ref</strong></p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><div><div><p>Name of the configuration to use to execute this component.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>Retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Associated Configurations

- [Configuration](#config)

#### Throws

- S3:BAD\_REQUEST

- S3:CONNECTIVITY

- S3:FORBIDDEN

- S3:REQUEST\_TIMEOUT

- S3:RETRY\_EXHAUSTED

- S3:S3\_ERROR

- S3:SERVER\_BUSY

- S3:SERVICE\_ERROR

### Delete Object

`<s3:delete-object>`

Removes the null version (if there is one) of an object and inserts a delete marker, which becomes
the latest version of the object. If there isn’t a null version, Amazon S3 does not remove any
objects but still responds that the command was successful.

To remove a specific version, you must be the bucket owner and you must use the version ID
subresource. Using this subresource permanently deletes the version.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Bucket name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Bucket name containing the object.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Object key</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Object key name to delete.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Object version Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Version ID used to reference a specific version of the object.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Config Ref</strong></p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><div><div><p>Name of the configuration to use to execute this component.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>Retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Associated Configurations

- [Configuration](#config)

#### Throws

- S3:BAD\_REQUEST

- S3:CONNECTIVITY

- S3:FORBIDDEN

- S3:NO\_SUCH\_BUCKET

- S3:REQUEST\_TIMEOUT

- S3:RETRY\_EXHAUSTED

- S3:S3\_ERROR

- S3:SERVER\_BUSY

- S3:SERVICE\_ERROR

### Delete Objects

`<s3:delete-objects>`

Enables you to delete multiple objects from a bucket using a single HTTP request. If you know the
object keys that you want to delete, then this operation provides a suitable alternative to sending
individual delete requests, reducing per-request overhead.

The request contains a list of up to 1000 keys that you want to delete. In the XML, you provide the
object key names, and optionally, version IDs if you want to delete a specific version of the object
from a versioning-enabled bucket. For each key, Amazon S3 performs a delete action and returns the
result of that delete, success, or failure, in the response. If the object specified in the request
is not found, Amazon S3 returns the result as deleted.

The action supports two modes for the response: verbose and quiet. By default, the action uses the
verbose mode, in which the response includes the result of deletion of each key in your request. In
quiet mode, the response includes only keys where the delete action encounters an error. For a
successful deletion, the action does not return any information about the delete in the response
body.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Bucket name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Bucket name containing the objects to delete.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Object identifiers</strong></p></td><td><div><div><p>Array of <a href="#ObjectIdentifier">Object Identifier</a></p></div></div></td><td><div><div><p>List of the object identifiers containing object keys and versions of the object to delete.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Config Ref</strong></p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><div><div><p>Name of the configuration to use to execute this component.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>Retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Associated Configurations

- [Configuration](#config)

#### Throws

- S3:BAD\_REQUEST

- S3:CONNECTIVITY

- S3:FORBIDDEN

- S3:NO\_SUCH\_BUCKET

- S3:REQUEST\_TIMEOUT

- S3:RETRY\_EXHAUSTED

- S3:S3\_ERROR

- S3:SERVER\_BUSY

- S3:SERVICE\_ERROR

### Get Bucket Acl

`<s3:get-bucket-acl>`

This implementation of the GET action uses the ACL subresource to return the ACL of a bucket. To use
GET to return the ACL of the bucket, you must have READ\_ACP access to the bucket. If the READ\_ACP
permission is granted to the anonymous user, you can return the ACL of the bucket without using an
authorization header.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Bucket</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the bucket.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Config Ref</strong></p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><div><div><p>Name of the configuration to use to execute this component.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable that stores the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong> field.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>Retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p><a href="#BucketAclResponse">Bucket Acl Response</a></p></td></tr></tbody></table>

#### Associated Configurations

- [Configuration](#config)

#### Throws

- S3:BAD\_REQUEST

- S3:CONNECTIVITY

- S3:FORBIDDEN

- S3:REQUEST\_TIMEOUT

- S3:RETRY\_EXHAUSTED

- S3:S3\_ERROR

- S3:SERVER\_BUSY

- S3:SERVICE\_ERROR

### Get Bucket Cors

`<s3:get-bucket-cors>`

Returns the CORS configuration information set for the bucket. To use this operation, you must have
permission to perform the s3:GetBucketCORS action. By default, the bucket owner has this permission
and can grant it to others.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Bucket</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the bucket.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Config Ref</strong></p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><div><div><p>Name of the configuration to use to execute this component.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable that stores the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong> field.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>Retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p><a href="#BucketCorsResponse">Bucket Cors Response</a></p></td></tr></tbody></table>

#### Associated Configurations

- [Configuration](#config)

#### Throws

- S3:BAD\_REQUEST

- S3:CONNECTIVITY

- S3:FORBIDDEN

- S3:REQUEST\_TIMEOUT

- S3:RETRY\_EXHAUSTED

- S3:S3\_ERROR

- S3:SERVER\_BUSY

- S3:SERVICE\_ERROR

### Get Bucket Lifecycle Configuration

`<s3:get-bucket-lifecycle-configuration>`

Returns the lifecycle configuration information set on the bucket. To use this operation, you must
have permission to perform the s3:GetLifecycleConfiguration action. The bucket owner has this
permission, by default. The bucket owner can grant this permission to others.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Bucket</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the bucket.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Config Ref</strong></p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><div><div><p>Name of the configuration to use to execute this component.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable that stores the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong> field.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>Retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p><a href="#LifecycleConfiguration">Lifecycle Configuration</a></p></td></tr></tbody></table>

#### Associated Configurations

- [Configuration](#config)

#### Throws

- S3:BAD\_REQUEST

- S3:CONNECTIVITY

- S3:FORBIDDEN

- S3:NO\_SUCH\_LIFECYCLE\_CONFIGURATION

- S3:REQUEST\_TIMEOUT

- S3:RETRY\_EXHAUSTED

- S3:S3\_ERROR

- S3:SERVER\_BUSY

- S3:SERVICE\_ERROR

### Get Bucket Location

`<s3:get-bucket-location>`

Returns the region the bucket resides in. You set the bucket’s region using the **Location
Constraint** request parameter in the **Create Bucket** operation. To use this implementation of the
operation, you must be the bucket owner.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Bucket</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the bucket.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Config Ref</strong></p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><div><div><p>Name of the configuration to use to execute this component.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable that stores the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong> field.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>Retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

#### Associated Configurations

- [Configuration](#config)

#### Throws

- S3:BAD\_REQUEST

- S3:CONNECTIVITY

- S3:FORBIDDEN

- S3:REQUEST\_TIMEOUT

- S3:RETRY\_EXHAUSTED

- S3:S3\_ERROR

- S3:SERVER\_BUSY

- S3:SERVICE\_ERROR

### Get Bucket Logging

`<s3:get-bucket-logging>`

Returns the logging status of a bucket and the permissions users have to view and modify that
status. To use GET, you must be the bucket owner.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Bucket</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the bucket.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Config Ref</strong></p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><div><div><p>Name of the configuration to use to execute this component.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable that stores the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong> field.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>Retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p><a href="#LoggingStatus">Logging Status</a></p></td></tr></tbody></table>

#### Associated Configurations

- [Configuration](#config)

#### Throws

- S3:BAD\_REQUEST

- S3:CONNECTIVITY

- S3:FORBIDDEN

- S3:REQUEST\_TIMEOUT

- S3:RETRY\_EXHAUSTED

- S3:S3\_ERROR

- S3:SERVER\_BUSY

- S3:SERVICE\_ERROR

### Get Bucket Notification Configuration

`<s3:get-bucket-notification-configuration>`

Returns the notification configuration of a bucket. If notifications are not enabled on the bucket,
the action returns an empty NotificationConfiguration element. By default, you must be the bucket
owner to read the notification configuration of a bucket. However, the bucket owner can use a bucket
policy to grant permission to other users to read this configuration with the
s3:GetBucketNotification permission.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Bucket</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the bucket.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Config Ref</strong></p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><div><div><p>Name of the configuration to use to execute this component.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable that stores the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong> field.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>Retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p><a href="#BucketNotificationResponse">Bucket Notification Response</a></p></td></tr></tbody></table>

#### Associated Configurations

- [Configuration](#config)

#### Throws

- S3:BAD\_REQUEST

- S3:CONNECTIVITY

- S3:FORBIDDEN

- S3:REQUEST\_TIMEOUT

- S3:RETRY\_EXHAUSTED

- S3:S3\_ERROR

- S3:SERVER\_BUSY

- S3:SERVICE\_ERROR

### Get Bucket Policy

`<s3:get-bucket-policy>`

Returns the policy of a specified bucket. If you are using an identity other than the root user of
the AWS account that owns the bucket, the calling identity must have the GetBucketPolicy permissions
on the specified bucket and belong to the bucket owner’s account to use this operation.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Bucket</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the bucket.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Config Ref</strong></p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><div><div><p>Name of the configuration to use to execute this component.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable that stores the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong> field.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>Retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p><a href="#BucketPolicyResponse">Bucket Policy Response</a></p></td></tr></tbody></table>

#### Associated Configurations

- [Configuration](#config)

#### Throws

- S3:BAD\_REQUEST

- S3:CONNECTIVITY

- S3:FORBIDDEN

- S3:REQUEST\_TIMEOUT

- S3:RETRY\_EXHAUSTED

- S3:S3\_ERROR

- S3:SERVER\_BUSY

- S3:SERVICE\_ERROR

### Get Bucket Tagging

`<s3:get-bucket-tagging>`

Returns the tag set associated with the bucket. To use this operation, you must have permission to
perform the s3:GetBucketTagging action. By default, the bucket owner has this permission and can
grant this permission to others.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Bucket</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the bucket.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Config Ref</strong></p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><div><div><p>Name of the configuration to use to execute this component.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable that stores the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong> field.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>Retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p><a href="#BucketTaggingResponse">Bucket Tagging Response</a></p></td></tr></tbody></table>

#### Associated Configurations

- [Configuration](#config)

#### Throws

- S3:BAD\_REQUEST

- S3:CONNECTIVITY

- S3:FORBIDDEN

- S3:NO\_SUCH\_TAG\_SET

- S3:REQUEST\_TIMEOUT

- S3:RETRY\_EXHAUSTED

- S3:S3\_ERROR

- S3:SERVER\_BUSY

- S3:SERVICE\_ERROR

### Get Bucket Versioning

`<s3:get-bucket-versioning>`

Returns the versioning state of a bucket. To retrieve the versioning state of a bucket, you must be
the bucket owner. This implementation also returns the MFA Delete status of the versioning state. If
the MFA Delete status is enabled, the bucket owner must use an authentication device to change the
versioning state of the bucket.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Bucket</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the bucket.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Config Ref</strong></p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><div><div><p>Name of the configuration to use to execute this component.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable that stores the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong> field.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>Retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p><a href="#BucketVersioningResponse">Bucket Versioning Response</a></p></td></tr></tbody></table>

#### Associated Configurations

- [Configuration](#config)

#### Throws

- S3:BAD\_REQUEST

- S3:CONNECTIVITY

- S3:FORBIDDEN

- S3:REQUEST\_TIMEOUT

- S3:RETRY\_EXHAUSTED

- S3:S3\_ERROR

- S3:SERVER\_BUSY

- S3:SERVICE\_ERROR

### Get Bucket Website

`<s3:get-bucket-website>`

Returns the website configuration for a bucket. To host a website on Amazon S3, you can configure a
bucket as a website by adding a website configuration. This GET action requires the
S3:GetBucketWebsite permission. By default, only the bucket owner can read the bucket website
configuration. However, bucket owners can allow other users to read the website configuration by
writing a bucket policy granting them the S3:GetBucketWebsite permission.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Bucket</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the bucket.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Config Ref</strong></p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><div><div><p>Name of the configuration to use to execute this component.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable that stores the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong> field.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>Retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p><a href="#BucketWebsiteResponse">Bucket Website Response</a></p></td></tr></tbody></table>

#### Associated Configurations

- [Configuration](#config)

#### Throws

- S3:BAD\_REQUEST

- S3:CONNECTIVITY

- S3:FORBIDDEN

- S3:REQUEST\_TIMEOUT

- S3:RETRY\_EXHAUSTED

- S3:S3\_ERROR

- S3:SERVER\_BUSY

- S3:SERVICE\_ERROR

### Get Object

`<s3:get-object>`

Retrieves objects from Amazon S3. To use GET, you must have READ access to the object. If you grant
READ access to the anonymous user, you can return the object without using an authorization header.
If the object you are retrieving is stored in the S3 Glacier or S3 Glacier Deep Archive storage
class, or S3 Intelligent-Tiering Archive or S3 Intelligent-Tiering Deep Archive tiers, before you
can retrieve the object you must first restore a copy using the **Restore Object** operation.
Otherwise, this action returns an InvalidObjectState error. For more information about restoring
archived objects, refer to
[Restoring Archived Objects](https://docs.aws.amazon.com/AmazonS3/latest/userguide/restoring-objects.html).

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Bucket name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Bucket name containing the object.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Object key</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Object key to get.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Part Number</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Part number of the object to read. This is a positive integer between <code>1</code> and <code>10,000</code>. Specifying this number effectively performs a ranged GET request for the part specified, which is useful for downloading only a part of an object.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Range</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Range of the bytes copied from the source object, from the first byte to the last byte.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Output Mime Type</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>MIME type of the payload that this operation outputs.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Output Encoding</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Encoding of the payload that this operation outputs.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Config Ref</strong></p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><div><div><p>Name of the configuration to use to execute this component.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Streaming Strategy</strong></p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><div><div><p>Configures how Mule processes streams. Repeatable streams are the default behavior.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable that stores the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong> field.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>Retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr><tr><td><p>Attributes Type</p></td><td><p><a href="#GetObjectOperationAttributes">Get Object Operation Attributes</a></p></td></tr></tbody></table>

#### Associated Configurations

- [Configuration](#config)

#### Throws

- S3:BAD\_REQUEST

- S3:CONNECTIVITY

- S3:FORBIDDEN

- S3:INVALID\_OBJECT\_STATE

- S3:NO\_SUCH\_BUCKET

- S3:NO\_SUCH\_KEY

- S3:REQUEST\_TIMEOUT

- S3:RETRY\_EXHAUSTED

- S3:S3\_ERROR

- S3:SERVER\_BUSY

- S3:SERVICE\_ERROR

### Get Object ACL

`<s3:get-object-acl>`

Returns the ACL of an object. To use this operation, you must have s3:GetObjectAcl permissions or
READ\_ACP access to the object. This action is not supported by Amazon S3 on Outposts.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Bucket name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Bucket name that contains the object for which to get the ACL information.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Object key</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Object key for which to get the ACL information.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Object version Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Version ID used to reference a specific version of the object.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Config Ref</strong></p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><div><div><p>Name of the configuration to use to execute this component.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable that stores the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong> field.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>Retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p><a href="#GetObjectAclResponse">Get Object Acl Response</a></p></td></tr></tbody></table>

#### Associated Configurations

- [Configuration](#config)

#### Throws

- S3:BAD\_REQUEST

- S3:CONNECTIVITY

- S3:FORBIDDEN

- S3:NO\_SUCH\_BUCKET

- S3:NO\_SUCH\_KEY

- S3:REQUEST\_TIMEOUT

- S3:RETRY\_EXHAUSTED

- S3:S3\_ERROR

- S3:SERVER\_BUSY

- S3:SERVICE\_ERROR

### Get Object Attributes

`<s3:get-object-attributes>`

Retrieves all the metadata from an object without returning the object itself. This operation is
useful if you’re interested only in an object’s metadata. To use this operation, you must have READ
access to the object.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Bucket name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Bucket name containing the object.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Object key</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Object key.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Object version Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Version ID used to reference a specific version of the object.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Object Attributes</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>E_TAG</p></li><li><p>CHECKSUM</p></li><li><p>OBJECT_PARTS</p></li><li><p>STORAGE_CLASS</p></li><li><p>OBJECT_SIZE</p></li></ul></div></div></td><td><div><div><p>Specifies the fields at the root level that you want returned to the response. Fields that you do not specify are not returned.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Max Parts</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Sets the maximum number of parts to return.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Part Number Marker</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Specifies the part after which listing begins. Only parts with higher part numbers are listed.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Config Ref</strong></p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><div><div><p>Name of the configuration to use to execute this component.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable that stores the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong> field.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>Retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p><a href="#GetObjectAttributesResponse">Get Object Attributes Response</a></p></td></tr></tbody></table>

#### Associated Configurations

- [Configuration](#config)

#### Throws

- S3:BAD\_REQUEST

- S3:CONNECTIVITY

- S3:FORBIDDEN

- S3:NO\_SUCH\_BUCKET

- S3:NO\_SUCH\_KEY

- S3:REQUEST\_TIMEOUT

- S3:RETRY\_EXHAUSTED

- S3:S3\_ERROR

- S3:SERVER\_BUSY

- S3:SERVICE\_ERROR

### Head Object

`<s3:head-object>`

The HEAD action retrieves metadata from an object without returning the object itself. This action
is useful if you are interested only in an object’s metadata. To use HEAD, you must have READ access
to the object. A HEAD request has the same options as a GET action on an object. The response is
identical to the GET response except that there is no response body.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Bucket name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the bucket containing the object.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Object key</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Object key.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Object version Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Version ID used to reference a specific version of the object.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Part Number</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Part number of the object that is read. This is a positive integer between <code>1</code> and <code>10,000</code>. Effectively performs a ranged HEAD request for the part specified. Useful for querying the size of the part and the number of parts in the object.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Config Ref</strong></p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><div><div><p>Name of the configuration to use to execute this component.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Matching ETag</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Matches the object if its entity tag (ETag) matches the specified tag.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Not matching ETag</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Matches the object if its entity tag (ETag) is different from the specified tag.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Modified since</strong></p></td><td><div><div><p>DateTime</p></div></div></td><td><div><div><p>Matches the object if it was modified since the specified time.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Unmodified since</strong></p></td><td><div><div><p>DateTime</p></div></div></td><td><div><div><p>Matches the object if it was not modified since the specified time.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable that stores the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong> field.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>Retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p><a href="#HeadObjectResponse">Head Object Response</a></p></td></tr></tbody></table>

#### Associated Configurations

- [Configuration](#config)

#### Throws

- S3:BAD\_REQUEST

- S3:CONNECTIVITY

- S3:FORBIDDEN

- S3:NO\_SUCH\_BUCKET

- S3:NO\_SUCH\_KEY

- S3:REQUEST\_TIMEOUT

- S3:RETRY\_EXHAUSTED

- S3:S3\_ERROR

- S3:SERVER\_BUSY

- S3:SERVICE\_ERROR

### List Buckets

`<s3:list-buckets>`

Returns a list of all buckets owned by the authenticated sender of the request. To use this
operation, you must have the s3:ListAllMyBuckets permission.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Config Ref</strong></p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><div><div><p>Name of the configuration to use to execute this component.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable that stores the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong> field.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>Retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p><a href="#ListBucketsResponse">List Buckets Response</a></p></td></tr></tbody></table>

#### Associated Configurations

- [Configuration](#config)

#### Throws

- S3:BAD\_REQUEST

- S3:CONNECTIVITY

- S3:FORBIDDEN

- S3:NO\_SUCH\_BUCKET

- S3:REQUEST\_TIMEOUT

- S3:RETRY\_EXHAUSTED

- S3:S3\_ERROR

- S3:SERVER\_BUSY

- S3:SERVICE\_ERROR

### List Multipart Uploads

`<s3:list-multipart-uploads>`

This operation lists in-progress multipart uploads. An in-progress multipart upload is a multipart
upload that is initiated using the **Initiate Multipart Upload** request, but that has not yet been
completed or aborted. In the response, the uploads are sorted by key. If your application has
initiated more than one multipart upload using the same object key, then uploads in the response are
first sorted by key. Additionally, uploads are sorted in ascending order within each key by the
upload initiation time. For information on permissions required to use the multipart upload API,
refer to
[Multipart Upload and Permissions](https://docs.aws.amazon.com/AmazonS3/latest/userguide/mpuoverview.html).

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Bucket name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the bucket in which the multipart upload is initiated.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Prefix</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Limits the response to keys that begin with the specified prefix.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Page size</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Sets the page size of the response.</p></div></div></td><td><div><div><p><code>1000</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Key marker</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Specifies the key to start with when listing parts in a bucket.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Upload Id marker</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Specifies the upload ID to start with when listing parts in a bucket.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Config Ref</strong></p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><div><div><p>Name of the configuration to use to execute this component.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Streaming Strategy</strong></p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryIterable">Repeatable In Memory Iterable</a></p></li><li><p><a href="#RepeatableFileStoreIterable">Repeatable File Store Iterable</a></p></li><li><p>non-repeatable-iterable</p></li></ul></div></div></td><td><div><div><p>Configures how Mule processes streams. Repeatable streams are the default behavior.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable that stores the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong> field.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>Retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Array of <a href="#MultipartUpload">Multipart Upload</a></p></td></tr></tbody></table>

#### Associated Configurations

- [Configuration](#config)

### List Object Versions

`<s3:list-object-versions>`

Returns metadata about all versions of the objects in a bucket. You can also use request parameters
as selection criteria to return metadata about a subset of all the object versions. To use this
operation, you must have READ access to the bucket.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Bucket name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Bucket name to list.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Delimiter</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Character you use to group keys.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Key Marker</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Specifies the key to start with when listing objects in a bucket.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Prefix</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Limits the response to keys that begin with the specified prefix.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Page Size</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Sets the page size of the response.</p></div></div></td><td><div><div><p><code>1000</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Version Id Marker</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Specifies the object version you want to start listing from.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Encoding Type</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>URL</p></li></ul></div></div></td><td><div><div><p>Encoding type used by Amazon S3 to encode object keys in the response.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Config Ref</strong></p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><div><div><p>Name of the configuration to use to execute this component.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Streaming Strategy</strong></p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryIterable">Repeatable In Memory Iterable</a></p></li><li><p><a href="#RepeatableFileStoreIterable">Repeatable File Store Iterable</a></p></li><li><p>non-repeatable-iterable</p></li></ul></div></div></td><td><div><div><p>Configures how Mule processes streams. Repeatable streams are the default behavior.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable that stores the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong> field.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>Retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Array of <a href="#ApiObjectVersion">Api Object Version</a></p></td></tr></tbody></table>

#### Associated Configurations

- [Configuration](#config)

### List Objects

`<s3:list-objects>`

Returns all objects in a bucket. You can use the request parameters as selection criteria to return
a subset of the objects in a bucket. A `200 OK` response can contain valid or invalid XML. Make sure
to design your application to parse the contents of the response and handle it appropriately.
Objects are returned sorted in ascending order of the respective key names in the list. To use this
operation, you must have READ access to the bucket. To use this operation in an AWS Identity and
Access Management (IAM) policy, you must have permissions to perform the s3:ListBucket action. The
bucket owner has this permission by default and can grant this permission to others.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Bucket name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Bucket name to list.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Delimiter</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Character you use to group keys.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Prefix</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Limits the response to keys that begin with the specified prefix.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Page Size</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Sets the page size of the response.</p></div></div></td><td><div><div><p><code>1000</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Encoding Type</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>URL</p></li></ul></div></div></td><td><div><div><p>Encoding type used by Amazon S3 to encode object keys in the response.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Config Ref</strong></p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><div><div><p>Name of the configuration to use to execute this component.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Streaming Strategy</strong></p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryIterable">Repeatable In Memory Iterable</a></p></li><li><p><a href="#RepeatableFileStoreIterable">Repeatable File Store Iterable</a></p></li><li><p>non-repeatable-iterable</p></li></ul></div></div></td><td><div><div><p>Configures how Mule processes streams. Repeatable streams are the default behavior.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable that stores the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong> field.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>Retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Array of <a href="#ApiS3Object">Api S3 Object</a></p></td></tr></tbody></table>

#### Associated Configurations

- [Configuration](#config)

#### Throws

- S3:BAD\_REQUEST

- S3:FORBIDDEN

- S3:NO\_SUCH\_BUCKET

- S3:REQUEST\_TIMEOUT

- S3:S3\_ERROR

- S3:SERVER\_BUSY

- S3:SERVICE\_ERROR

### List Multipart Parts

`<s3:list-parts>`

Lists the parts that are uploaded for a specific multipart upload. This operation must include the
upload ID, which you obtain by sending the initiate multipart upload request. Refer to
[CreateMultipartUpload](https://docs.aws.amazon.com/AmazonS3/latest/API/API_CreateMultipartUpload.html)
for more information.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Bucket name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the bucket in which the multipart upload is initiated.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Object key</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Object key for which the multipart upload is initiated.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Upload ID</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Upload ID identifying the multipart upload whose parts are listed.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Page Size</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Sets the page size of the response.</p></div></div></td><td><div><div><p><code>1000</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Part number marker</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Specifies the part after which listing should begin. Only parts with higher part numbers are listed.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Config Ref</strong></p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><div><div><p>Name of the configuration to use to execute this component.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Streaming Strategy</strong></p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryIterable">Repeatable In Memory Iterable</a></p></li><li><p><a href="#RepeatableFileStoreIterable">Repeatable File Store Iterable</a></p></li><li><p>non-repeatable-iterable</p></li></ul></div></div></td><td><div><div><p>Configures how Mule processes streams. Repeatable streams are the default behavior.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable that stores the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong> field.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>Retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Array of <a href="#ApiObjectPart">Api Object Part</a></p></td></tr></tbody></table>

#### Associated Configurations

- [Configuration](#config)

### Put Bucket Acl

`<s3:put-bucket-acl>`

Sets the permissions on an existing bucket using access control lists (ACLs). To set the ACL of a
bucket, you must have the WRITE\_ACP permission. You can set a bucket’s permissions in one of two
ways:

- Specify the ACL in the request body.

- Specify permissions using request headers.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Bucket</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the bucket.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Grants</strong></p></td><td><div><div><p>Array of <a href="#Grant">Grant</a></p></div></div></td><td><div><div><p>List of grants for this bucket.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Owner Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Canonical AWS ID of the owner.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Config Ref</strong></p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><div><div><p>Name of the configuration to use to execute this component.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>Retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Associated Configurations

- [Configuration](#config)

#### Throws

- S3:BAD\_REQUEST

- S3:CONNECTIVITY

- S3:FORBIDDEN

- S3:REQUEST\_TIMEOUT

- S3:RETRY\_EXHAUSTED

- S3:S3\_ERROR

- S3:SERVER\_BUSY

- S3:SERVICE\_ERROR

### Put Bucket Cors

`<s3:put-bucket-cors>`

Sets the CORS configuration for your bucket. If the configuration exists, Amazon S3 replaces it.

To use this operation, you need permission to perform the s3:PutBucketCORS action. By default, the
bucket owner has this permission and can grant it to others.

You set this configuration on a bucket so that the bucket can service cross-origin requests. For
example, you might want to enable a request whose origin is `http://www.example.com` to access your
Amazon S3 bucket at `my.example.bucket.com` by using the browser’s XMLHttpRequest capability.

To enable cross-origin resource sharing (CORS) on a bucket, you add the CORS subresource to the
bucket. The CORS subresource is an XML document in which you configure rules that identify origins
and the HTTP methods that can be executed on your bucket. The document is limited to 64 KB in size.
When Amazon S3 receives a cross-origin request (or a pre-flight OPTIONS request) against a bucket,
it evaluates the CORS configuration on the bucket and uses the first CORSRule rule that matches the
incoming browser request to enable a cross-origin request. For a rule to match, the following
conditions must be met:

- The request’s origin header must match the AllowedOrigin elements.

- The request method (for example, GET, PUT, HEAD, and so on) or the Access-Control-Request-Method
  header for a pre-flight OPTIONS request must be one of the AllowedMethod elements. Every header
  specified in the Access-Control-Request-Headers request header of a pre-flight request must match
  an AllowedHeader element.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Bucket</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the bucket.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Cors Rules</strong></p></td><td><div><div><p>Array of <a href="#CorsRule">Cors Rule</a></p></div></div></td><td><div><div><p>List of CORS rules.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Config Ref</strong></p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><div><div><p>Name of the configuration to use to execute this component.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>Retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Associated Configurations

- [Configuration](#config)

#### Throws

- S3:BAD\_REQUEST

- S3:CONNECTIVITY

- S3:FORBIDDEN

- S3:REQUEST\_TIMEOUT

- S3:RETRY\_EXHAUSTED

- S3:S3\_ERROR

- S3:SERVER\_BUSY

- S3:SERVICE\_ERROR

### Put Bucket Lifecycle Configuration

`<s3:put-bucket-lifecycle-configuration>`

Creates a new lifecycle configuration for the bucket or replaces an existing lifecycle
configuration. This operation overwrites an existing lifecycle configuration, so if you want to
retain any configuration details, include them in the new lifecycle configuration.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Bucket</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the bucket.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Lifecycle Rules</strong></p></td><td><div><div><p>Array of <a href="#LifecycleRule">Lifecycle Rule</a></p></div></div></td><td><div><div><p>List of lifecycle rules.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Config Ref</strong></p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><div><div><p>Name of the configuration to use to execute this component.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>Retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Associated Configurations

- [Configuration](#config)

#### Throws

- S3:BAD\_REQUEST

- S3:CONNECTIVITY

- S3:FORBIDDEN

- S3:NO\_SUCH\_LIFECYCLE\_CONFIGURATION

- S3:REQUEST\_TIMEOUT

- S3:RETRY\_EXHAUSTED

- S3:S3\_ERROR

- S3:SERVER\_BUSY

- S3:SERVICE\_ERROR

### Put Bucket Logging

`<s3:put-bucket-logging-configuration>`

Set the logging parameters for a bucket and to specify permissions for who can view and modify the
logging parameters. All logs are saved to buckets in the same AWS Region as the source bucket. To
set the logging status of a bucket, you must be the bucket owner. The bucket owner is automatically
granted FULL\_CONTROL to all logs. Use the Grantee request element to grant access to other people.
The Permissions request element specifies the kind of access the grantee has to the logs.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Bucket</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the bucket.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Bucket Logging Configuration</strong></p></td><td><div><div><p><a href="#LoggingStatus">Logging Status</a></p></div></div></td><td><div><div><p>Configuration of the logging behavior.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Config Ref</strong></p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><div><div><p>Name of the configuration to use to execute this component.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>Retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Associated Configurations

- [Configuration](#config)

#### Throws

- S3:BAD\_REQUEST

- S3:CONNECTIVITY

- S3:FORBIDDEN

- S3:REQUEST\_TIMEOUT

- S3:RETRY\_EXHAUSTED

- S3:S3\_ERROR

- S3:SERVER\_BUSY

- S3:SERVICE\_ERROR

### Put Bucket Notification Configuration

`<s3:put-bucket-notification-configuration>`

Enables notifications of specified events for a bucket. Using this API, you can replace an existing
notification configuration. The configuration is an XML file that defines the event types that you
want Amazon S3 to publish and the destination where you want Amazon S3 to publish an event
notification when it detects an event of the specified type. This operation replaces the existing
notification configuration with the configuration you include in the request. You can disable
notifications by defining an empty notificationConfiguration. By default, only the bucket owner can
configure notifications on a bucket. However, bucket owners can use a bucket policy to grant
permission to other users by setting this configuration with an s3:PutBucketNotification permission.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Bucket</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the bucket.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Notification Configuration</strong></p></td><td><div><div><p><a href="#NotificationConfiguration">Notification Configuration</a></p></div></div></td><td><div><div><p>Configuration of the notifications behavior.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Config Ref</strong></p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><div><div><p>Name of the configuration to use to execute this component.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>Retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Associated Configurations

- [Configuration](#config)

#### Throws

- S3:BAD\_REQUEST

- S3:CONNECTIVITY

- S3:FORBIDDEN

- S3:REQUEST\_TIMEOUT

- S3:RETRY\_EXHAUSTED

- S3:S3\_ERROR

- S3:SERVER\_BUSY

- S3:SERVICE\_ERROR

### Put Bucket Policy

`<s3:put-bucket-policy>`

Applies an Amazon S3 bucket policy to an Amazon S3 bucket. If you are using an identity other than
the root user of the AWS account that owns the bucket, the calling identity must have the
PutBucketPolicy permissions on the specified bucket and belong to the bucket owner’s account to use
this operation.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Bucket</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the bucket.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Policy</strong></p></td><td><div><div><p>Any</p></div></div></td><td><div><div><p>Policy configuration as a JSON.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Config Ref</strong></p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><div><div><p>Name of the configuration to use to execute this component.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>Retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Associated Configurations

- [Configuration](#config)

#### Throws

- S3:BAD\_REQUEST

- S3:CONNECTIVITY

- S3:FORBIDDEN

- S3:REQUEST\_TIMEOUT

- S3:RETRY\_EXHAUSTED

- S3:S3\_ERROR

- S3:SERVER\_BUSY

- S3:SERVICE\_ERROR

### Put Bucket Tagging

`<s3:put-bucket-tagging>`

Sets the tags for a bucket. Use tags to organize your AWS bill to reflect your own cost structure.
To do this, sign up to get your AWS account bill with tag key values included. Then, to see the cost
of combined resources, organize your billing information according to resources with the same tag
key values. For example, you can tag several resources with a specific application name, and then
organize your billing information to see the total cost of that application across several services.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Bucket</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the bucket.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Bucket Tags</strong></p></td><td><div><div><p>Object</p></div></div></td><td><div><div><p>Bucket tags.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Config Ref</strong></p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><div><div><p>Name of the configuration to use to execute this component.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>Retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Associated Configurations

- [Configuration](#config)

#### Throws

- S3:BAD\_REQUEST

- S3:CONNECTIVITY

- S3:FORBIDDEN

- S3:INTERNAL\_ERROR

- S3:MALFORMED\_XML

- S3:OPERATION\_ABORTED

- S3:REQUEST\_TIMEOUT

- S3:RETRY\_EXHAUSTED

- S3:S3\_ERROR

- S3:SERVER\_BUSY

- S3:SERVICE\_ERROR

### Put Bucket Versioning

`<s3:put-bucket-versioning>`

Sets the versioning state of an existing bucket.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Bucket</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the bucket.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Versioning Status</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>Enabled</p></li><li><p>Suspended</p></li></ul></div></div></td><td><div><div><p>Status of versioning for this bucket.</p></div><div><ul><li><p>Enabled</p><div><p>Enables versioning for the objects in the bucket. All objects added to the bucket receive a unique version ID.</p></div></li><li><p>Suspended</p><div><p>Disables versioning for the objects in the bucket. All objects added to the bucket receive a null version ID. If the versioning state has never been set on a bucket, it has no versioning state, so a GetBucketVersioning request does not return a versioning state value.</p></div></li></ul></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Config Ref</strong></p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><div><div><p>Name of the configuration to use to execute this component.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>Retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Associated Configurations

- [Configuration](#config)

#### Throws

- S3:BAD\_REQUEST

- S3:CONNECTIVITY

- S3:FORBIDDEN

- S3:REQUEST\_TIMEOUT

- S3:RETRY\_EXHAUSTED

- S3:S3\_ERROR

- S3:SERVER\_BUSY

- S3:SERVICE\_ERROR

### Put Bucket Website

`<s3:put-bucket-website>`

Sets the configuration of the website that is specified in the website subresource. To configure a
bucket as a website, you can add this subresource on the bucket with website configuration
information, such as the file name of the index document and any redirect rules.

This PUT action requires the S3:PutBucketWebsite permission. By default, only the bucket owner can
configure the website attached to a bucket; however, bucket owners can allow other users to set the
website configuration by writing a bucket policy that grants them the S3:PutBucketWebsite
permission.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Bucket</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the bucket.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Website Config</strong></p></td><td><div><div><p><a href="#WebsiteConfiguration">Website Configuration</a></p></div></div></td><td><div><div><p>Website serving configuration.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Config Ref</strong></p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><div><div><p>Name of the configuration to use to execute this component.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>Retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Associated Configurations

- [Configuration](#config)

#### Throws

- S3:BAD\_REQUEST

- S3:CONNECTIVITY

- S3:FORBIDDEN

- S3:REQUEST\_TIMEOUT

- S3:RETRY\_EXHAUSTED

- S3:S3\_ERROR

- S3:SERVER\_BUSY

- S3:SERVICE\_ERROR

### Put Object

`<s3:put-object>`

Adds an object to a bucket. You must have WRITE permissions on a bucket to add an object to it.
Amazon S3 never adds partial objects; if you receive a success response, Amazon S3 adds the entire
object to the bucket.

Amazon S3 is a distributed system. If it receives multiple write requests for the same object
simultaneously, it overwrites all but the last object written. Amazon S3 does not provide object
locking. If you need object locking, make sure to build it into your application layer or use
versioning instead. To ensure that data is not corrupted traversing the network, use the Content-MD5
parameter. When you use this parameter, Amazon S3 checks the object against the provided MD5 value
and, if they do not match, returns an error. Additionally, you can calculate the MD5 while putting
an object to Amazon S3 and compare the returned ETag to the calculated MD5 value.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Bucket name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Bucket name to which the PUT action was initiated</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Object key</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Object key for which the PUT action was initiated</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Content</strong></p></td><td><div><div><p>Any</p></div></div></td><td><div><div><p>Content of the object to upload.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Object ACL</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>PRIVATE</p></li><li><p>PUBLIC_READ</p></li><li><p>PUBLIC_READ_WRITE</p></li><li><p>AWS_EXEC_READ</p></li><li><p>AUTHENTICATED_READ</p></li><li><p>BUCKET_OWNER_READ</p></li><li><p>BUCKET_OWNER_FULL_CONTROL</p></li></ul></div></div></td><td><div><div><p>Canned ACL to apply to the object.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Config Ref</strong></p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><div><div><p>Name of the configuration to use to execute this component.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>User Metadata</strong></p></td><td><div><div><p>Object</p></div></div></td><td><div><div><p>Custom user metadata. Use only US-ASCII characters for user metadata.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Content Length</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Size of the body in bytes. This field is useful when the size of the body cannot be determined automatically.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Content Type</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Standard MIME type describing the format of the contents.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Content Language</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Language the content is in.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Content Encoding</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Specifies what content encodings are applied to the object and thus what decoding mechanisms to apply to obtain the media-type referenced by the <strong>Content Type</strong> header field.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Cache Control</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Specifies caching behavior along the request or reply chain.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Content MD5</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Base64 encoded 128-bit MD5 digest of the associated object (content - not including headers) according to RFC 1864.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Content Disposition</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Specifies presentational information for the object.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Expires</strong></p></td><td><div><div><p>DateTime</p></div></div></td><td><div><div><p>Date and time at which the object is no longer cacheable.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Storage Class</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>STANDARD</p></li><li><p>REDUCED_REDUNDANCY</p></li><li><p>STANDARD_IA</p></li><li><p>ONEZONE_IA</p></li><li><p>INTELLIGENT_TIERING</p></li><li><p>GLACIER</p></li><li><p>DEEP_ARCHIVE</p></li><li><p>OUTPOSTS</p></li><li><p>GLACIER_IR</p></li></ul></div></div></td><td><div><div><p>Amazon S3 Storage class in which the object is located.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Request Payer</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Confirms that the requester knows that they are charged for the request. Bucket owners do not need to specify this field in their requests. Valid value are the requesters.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Sse Customer Algorithm</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Specifies the algorithm to use to when encrypting the object. Valid values are AES256.</p></div></div></td><td><div><div><p><code>aws:kms</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Sse Kms Key Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>AWS Key Management System key ID used for Server Side Encryption of the Amazon S3 object. You must specify the <strong>Server Side Encryption</strong> field when you set the <strong>Sse Kms Key Id</strong> field.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Sse Customer Key</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Represents a customer-provided key to use with Amazon S3 server-side encryption.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Sse Kms Key Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>AWS Key Management System key ID to use for server-side encryption of the Amazon S3 object. The <strong>Server Side Encryption</strong> field must be specified when this field is used.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Sse Customer Key MD5</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Specifies the base64-encoded 128-bit MD5 digest of the encryption key according to RFC 1321. Amazon S3 uses this header for a message integrity check to ensure that the encryption key is transmitted without error.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Server Side Encryption</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Server side encryption algorithm used when storing this object in Amazon S3. This field sets the HTTP x-amz-server-side-encryption.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Matching ETag</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Matches the object if its entity tag (ETag) matches the specified tag.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Not matching ETag</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Matches the object if its entity tag (ETag) is different from the specified tag.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable that stores the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong> field.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>Retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p><a href="#PutObjectResponse">Put Object Response</a></p></td></tr></tbody></table>

#### Associated Configurations

- [Configuration](#config)

#### Throws

- S3:BAD\_REQUEST

- S3:CONNECTIVITY

- S3:FORBIDDEN

- S3:NO\_SUCH\_BUCKET

- S3:REQUEST\_TIMEOUT

- S3:RETRY\_EXHAUSTED

- S3:S3\_ERROR

- S3:SERVER\_BUSY

- S3:SERVICE\_ERROR

### Put Object ACL

`<s3:put-object-acl>`

Uses the ACL subresource to set the access control list (ACL) permissions for a new or an existing
object in an S3 bucket. You must have WRITE\_ACP permission to set the ACL of an object. You can set
access permissions using one of the following methods:

- Specify an **Object ACL** field. Amazon S3 supports a set of predefined ACLs, known as canned
  ACLs. Each canned ACL has a predefined set of grantees and permissions.

- Specify a list of grants using the **Grants** field. You specify explicit access permissions and
  grantees (AWS accounts or Amazon S3 groups) who receive the permission.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Bucket name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Bucket name that contains the object to which you want to attach the ACL.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Object key</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Object key for which the action is initiated.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Content MD5</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Base64 encoded 128-bit MD5 digest of the associated object (content - not including headers) according to RFC 1864.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Version Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Version ID used to reference a specific version of the object.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Object ACL</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>PRIVATE</p></li><li><p>PUBLIC_READ</p></li><li><p>PUBLIC_READ_WRITE</p></li><li><p>AWS_EXEC_READ</p></li><li><p>AUTHENTICATED_READ</p></li><li><p>BUCKET_OWNER_READ</p></li><li><p>BUCKET_OWNER_FULL_CONTROL</p></li></ul></div></div></td><td><div><div><p>Canned ACL to apply to the object.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Owner</strong></p></td><td><div><div><p><a href="#Owner">Owner</a></p></div></div></td><td><div><div><p>Account ID of the expected bucket owner.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Grants</strong></p></td><td><div><div><p>Array of <a href="#Grant">Grant</a></p></div></div></td><td><div><div><p>List of grants.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Config Ref</strong></p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><div><div><p>Name of the configuration to use to execute this component.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable that stores the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong> field.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>Retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>String</p></td></tr></tbody></table>

#### Associated Configurations

- [Configuration](#config)

#### Throws

- S3:BAD\_REQUEST

- S3:CONNECTIVITY

- S3:FORBIDDEN

- S3:NO\_SUCH\_BUCKET

- S3:NO\_SUCH\_KEY

- S3:REQUEST\_TIMEOUT

- S3:RETRY\_EXHAUSTED

- S3:S3\_ERROR

- S3:SERVER\_BUSY

- S3:SERVICE\_ERROR

### Restore Object

`<s3:restore-object>`

Restores an archived copy of an object back into Amazon S3. Objects that you archive to the S3
Glacier or S3 Glacier Deep Archive storage class, and S3 Intelligent-Tiering Archive or S3
Intelligent-Tiering Deep Archive tiers are not accessible in real time.

For objects in Archive Access or Deep Archive Access tiers, you must first initiate a restore
request, and then wait until the object is moved into the Frequent Access tier.

For objects in S3 Glacier or S3 Glacier Deep Archive storage classes, you must first initiate a
restore request, and then wait until a temporary copy of the object is available.

To access an archived object, you must restore the object for the duration (number of days) that you
specify.

To restore a specific object version, you can provide a version ID. If you don’t provide a version
ID, Amazon S3 restores the current version.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Bucket name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Bucket name containing the object to restore.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Object key</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Object key for which the action is initiated.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Version Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Version ID used to reference a specific version of the object.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Days</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Lifetime of the active copy in days. Do not use with restores that specify OutputLocation.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Glacier Job Tier</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>Standard</p></li><li><p>Bulk</p></li><li><p>Expedited</p></li></ul></div></div></td><td><div><div><p>Retrieval tier at which the restore is processed.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Config Ref</strong></p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><div><div><p>Name of the configuration to use to execute this component.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable that stores the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong> field.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>Retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p><a href="#RestoreObjectResponse">Restore Object Response</a></p></td></tr></tbody></table>

#### Associated Configurations

- [Configuration](#config)

#### Throws

- S3:BAD\_REQUEST

- S3:CONNECTIVITY

- S3:FORBIDDEN

- S3:GLACIER\_EXPEDITED\_RETRIEVAL\_NOT\_AVAILABLE

- S3:INVALID\_OBJECT\_STATE

- S3:NO\_SUCH\_BUCKET

- S3:NO\_SUCH\_KEY

- S3:OBJECT\_ALREADY\_IN\_ACTIVE\_TIER

- S3:REQUEST\_TIMEOUT

- S3:RESTORE\_ALREADY\_IN\_PROGRESS

- S3:RETRY\_EXHAUSTED

- S3:S3\_ERROR

- S3:SERVER\_BUSY

- S3:SERVICE\_ERROR

### Select Object Content

`<s3:select-object-content>`

Filters the contents of an Amazon S3 object based on a simple structured query language (SQL)
statement.

In the request, along with the SQL expression, you must also specify a data serialization format
(JSON, CSV, or Apache Parquet) of the object. Amazon S3 uses this format to parse object data into
records, and returns only records that match the specified SQL expression.

You must also specify the data serialization format for the response. You can use the Amazon S3
Select Object operation to query objects formatted as CSV, JSON, or Parquet files.

This operation supports the following compression types:

- GZIP and BZIP2 for CSV and JSON files

- Columnar compression for Parquet files using GZIP or Snappy

The Amazon S3 **Select Object** operation does not support whole-object compression for Parquet
files.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Bucket name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Bucket name containing the object content to select.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Object key</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Object key containing the content to select.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Expression</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Expression that is used to query the object.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Expression Type</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Type of the provided expression.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Input Serialization</strong></p></td><td><div><div><p><a href="#ApiInputSerialization">Api Input Serialization</a></p></div></div></td><td><div><div><p>Describes the format of the data in the object that is being queried.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Output Serialization</strong></p></td><td><div><div><p><a href="#ApiOutputSerialization">Api Output Serialization</a></p></div></div></td><td><div><div><p>Describes the format of the data that you want Amazon S3 to return in response.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Scan Range</strong></p></td><td><div><div><p><a href="#ApiScanRange">Api Scan Range</a></p></div></div></td><td><div><div><p>Specifies the byte range of the object to get the records from. A record is processed when its first byte is contained by the range.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Request Progress Enabled</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Specifies if periodic request progress information must be enabled.</p></div></div></td><td><div><div><p><code>false</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Sse Customer Algorithm</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Server-side encryption (SSE) algorithm used to encrypt the object. This field is required only when the object is created using a checksum algorithm.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Sse Customer Key</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Server-side encryption (SSE) customer managed key. This field is required only when the object is created using a checksum algorithm.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Sse Customer Key MD5</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>MD5 server-side encryption (SSE) customer managed key.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Output Mime Type</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>MIME type of the payload that this operation outputs.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Output Encoding</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Encoding of the payload that this operation outputs.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Config Ref</strong></p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><div><div><p>Name of the configuration to use to execute this component.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Streaming Strategy</strong></p></td><td><div><div><ul><li><p><a href="#RepeatableInMemoryStream">Repeatable In Memory Stream</a></p></li><li><p><a href="#RepeatableFileStoreStream">Repeatable File Store Stream</a></p></li><li><p>non-repeatable-stream</p></li></ul></div></div></td><td><div><div><p>Configures how Mule processes streams. Repeatable streams are the default behavior.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable that stores the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong> field.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>Retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p>Any</p></td></tr></tbody></table>

#### Associated Configurations

- [Configuration](#config)

#### Throws

- S3:BAD\_REQUEST

- S3:CONNECTIVITY

- S3:FORBIDDEN

- S3:NO\_SUCH\_BUCKET

- S3:NO\_SUCH\_KEY

- S3:REQUEST\_TIMEOUT

- S3:RETRY\_EXHAUSTED

- S3:S3\_ERROR

- S3:SERVER\_BUSY

- S3:SERVICE\_ERROR

### Upload Part

`<s3:upload-part>`

Uploads a part in a multipart upload.

In this operation, you provide part data in your request. However, you have an option to specify
your existing Amazon S3 object as a data source for the part you are uploading.

To upload a part from an existing object, use the [Upload Part Copy](#UploadPartCopy) operation. You
must initiate a multipart upload (refer to [Create Multipart Upload](#CreateMultipartUpload)) before
you can upload any part.

In response to your initiate request, Amazon S3 returns an upload ID and an unique identifier that
you must include in your upload part request. Part numbers can be any number from 1 to 10,000,
inclusive. A part number uniquely identifies a part and also defines its position within the object
created. If you upload a new part using the same part number that is used with a previous part, the
previously uploaded part is overwritten. Each part must be at least 5 MB in size, except the last
part. There is no size limit on the last part of your multipart upload.

To ensure that data is not corrupted when traversing the network, specify the Content-MD5 header in
the upload part request. Amazon S3 checks the part data against the provided MD5 value. If they do
not match, Amazon S3 returns an error.

> [!NOTE] After you initiate a multipart upload and upload one or more parts, you must either
> complete or abort the multipart upload to stop getting charged for storing the uploaded parts.
> After you complete or abort the multipart upload, Amazon S3 frees up the parts storage and stops
> charging you for it.

#### Common Cases for the Operation

- When you upload content of a large file in parts (for example, an FTP Connector **Read** operation
  or SFTP Connector **On New or Updated File** source of a Mule app), you must configure the **non
  repeatable stream** strategy in these operations. You must also specify the number of bytes to
  consume from the content in the **Upload part > Content length** field.

- When you upload the content of many small files, you can configure either the **repeatable
  stream** or **non repeatable stream** strategy in the FTP or SFTP Connector operations. In the
  **Upload part** operation, you can optionally specify the entire file size in the **Content
  length** field.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Bucket name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the bucket in which the multipart upload is initiated.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Object key</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Object key for which the multipart upload is initiated.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Upload Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Upload ID identifying the multipart upload whose part is uploaded.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Part Number</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Part number of part uploaded. This is a positive integer between 1 and 10,000.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Content</strong></p></td><td><div><div><p>Any</p></div></div></td><td><div><div><p>Object data.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Content MD5</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Base64 encoded 128-bit MD5 digest of the associated object (content - not including headers) according to RFC 1864.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Content Length</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Size of the body in bytes. This field is useful when the size of the body cannot be determined automatically.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Config Ref</strong></p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><div><div><p>Name of the configuration to use to execute this component.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable that stores the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong> field.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>Retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p><a href="#UploadPartResponse">Upload Part Response</a></p></td></tr></tbody></table>

#### Associated Configurations

- [Configuration](#config)

#### Throws

- S3:BAD\_REQUEST

- S3:CONNECTIVITY

- S3:FORBIDDEN

- S3:REQUEST\_TIMEOUT

- S3:RETRY\_EXHAUSTED

- S3:S3\_ERROR

- S3:SERVER\_BUSY

- S3:SERVICE\_ERROR

### Upload Part Copy

`<s3:upload-part-copy>`

Uploads a part by copying data from an existing object as data source. The minimum allowable part
size for a multipart upload is 5 MB. Instead of using an existing object as part data, you can use
the [Upload Part](#UploadPart) operation and provide data in your request. You must initiate a
multipart upload before you can upload a part. Amazon S3 returns a unique identifier, the upload ID,
that you must include in your upload part request.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Configuration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the configuration to use.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Source bucket name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the source bucket.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Source object key</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the source key.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Destination bucket name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Bucket name.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Destination object key</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Object key for which the multipart upload is initiated.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Upload Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Upload ID identifying the multipart upload whose part is copied.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Part number</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Part number of part copied. This is a positive integer between 1 and 10,000.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Bytes range</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Range of the bytes that are copied from the source object from the first byte to the last byte.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Config Ref</strong></p></td><td><div><div><p>ConfigurationProvider</p></div></div></td><td><div><div><p>Name of the configuration to use to execute this component.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Matching ETag</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Matches the object if its entity tag (ETag) matches the specified tag.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Not matching ETag</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Matches the object if its entity tag (ETag) is different from the specified tag.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Modified since</strong></p></td><td><div><div><p>DateTime</p></div></div></td><td><div><div><p>Matches the object if it was modified since the specified time.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Unmodified since</strong></p></td><td><div><div><p>DateTime</p></div></div></td><td><div><div><p>Matches the object if it was not modified since the specified time.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Variable</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name of the variable that stores the operation’s output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Target Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Expression that evaluates the operation’s output. The outcome of the expression is stored in the <strong>Target Variable</strong> field.</p></div></div></td><td><div><div><p><code>#[payload]</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>Retry strategy in case of connectivity errors.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

#### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Type</p></td><td><p><a href="#UploadPartCopyResponse">Upload Part Copy Response</a></p></td></tr></tbody></table>

#### Associated Configurations

- [Configuration](#config)

#### Throws

- S3:BAD\_REQUEST

- S3:CONNECTIVITY

- S3:FORBIDDEN

- S3:REQUEST\_TIMEOUT

- S3:RETRY\_EXHAUSTED

- S3:S3\_ERROR

- S3:SERVER\_BUSY

- S3:SERVICE\_ERROR

## Object Types

- [Api Checksum](#ApiChecksum)

- [Api Copy Object Result](#ApiCopyObjectResult)

- [Api Copy Part Result](#ApiCopyPartResult)

- [Api CSV Input](#ApiCsvInput)

- [Api CSV Output](#ApiCsvOutput)

- [Api Get Object Attributes Parts](#ApiGetObjectAttributesParts)

- [Api Initiator](#ApiInitiator)

- [Api Input Serialization](#ApiInputSerialization)

- [Api Object Part](#ApiObjectPart)

- [Api Object Version](#ApiObjectVersion)

- [Api Output Serialization](#ApiOutputSerialization)

- [Api S3 Object](#ApiS3Object)

- [Api Scan Range](#ApiScanRange)

- [Bucket Acl Response](#BucketAclResponse)

- [Bucket Cors Response](#BucketCorsResponse)

- [Bucket Notification Response](#BucketNotificationResponse)

- [Bucket Policy Response](#BucketPolicyResponse)

- [Bucket Response](#BucketResponse)

- [Bucket Tagging Response](#BucketTaggingResponse)

- [Bucket Versioning Response](#BucketVersioningResponse)

- [Bucket Website Response](#BucketWebsiteResponse)

- [Complete Multipart Upload Response](#CompleteMultipartUploadResponse)

- [Condition](#Condition)

- [Copy Object Response](#CopyObjectResponse)

- [Cors Rule](#CorsRule)

- [Create Multipart Upload Response](#CreateMultipartUploadResponse)

- [CRL File](#CrlFile)

- [Custom OCSP Responder](#CustomOcspResponder)

- [Expiration Policy](#ExpirationPolicy)

- [Filter Rule](#FilterRule)

- [Get Object Acl Response](#GetObjectAclResponse)

- [Get Object Attributes Response](#GetObjectAttributesResponse)

- [Get Object Operation Attributes](#GetObjectOperationAttributes)

- [Grant](#Grant)

- [Grantee](#Grantee)

- [Head Object Response](#HeadObjectResponse)

- [Keystore](#KeyStore)

- [Lambda Function Configuration](#LambdaFunctionConfiguration)

- [Lifecycle Configuration](#LifecycleConfiguration)

- [Lifecycle Rule](#LifecycleRule)

- [Lifecycle Rule Filter](#LifecycleRuleFilter)

- [List Buckets Response](#ListBucketsResponse)

- [Logging Status](#LoggingStatus)

- [Multipart Part](#MultipartPart)

- [Multipart Upload](#MultipartUpload)

- [Noncurrent Version Transition](#NoncurrentVersionTransition)

- [Notification Configuration](#NotificationConfiguration)

- [Notification Configuration Filter](#NotificationConfigurationFilter)

- [Object Identifier](#ObjectIdentifier)

- [Owner](#Owner)

- [Proxy](#ProxyConfiguration)

- [Put Object Response](#PutObjectResponse)

- [Queue Configuration](#QueueConfiguration)

- [Reconnect](#Reconnect)

- [Reconnect Forever](#ReconnectForever)

- [Reconnection](#Reconnection)

- [Redelivery Policy](#RedeliveryPolicy)

- [Redelivery Policy Message Identifier](#RedeliveryPolicyMessageIdentifier)

- [Redirect](#Redirect)

- [Redirect Rule](#RedirectRule)

- [Repeatable File Store Iterable](#RepeatableFileStoreIterable)

- [Repeatable File Store Stream](#RepeatableFileStoreStream)

- [Repeatable In Memory Iterable](#RepeatableInMemoryIterable)

- [Repeatable In Memory Stream](#RepeatableInMemoryStream)

- [Restore Object Response](#RestoreObjectResponse)

- [Role](#Role)

- [Routing Rule](#RoutingRule)

- [S3 Key Filter](#S3KeyFilter)

- [S3 Object Trigger Response](#S3ObjectTriggerResponse)

- [Standard Revocation Check](#StandardRevocationCheck)

- [Tag](#Tag)

- [TLS](#Tls)

- [Topic Configuration](#TopicConfiguration)

- [Transition](#Transition)

- [Truststore](#TrustStore)

- [Upload Part Copy Response](#UploadPartCopyResponse)

- [Upload Part Response](#UploadPartResponse)

- [Website Configuration](#WebsiteConfiguration)

### Api Checksum

Configures the API checksum type.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Checksum CRC32</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Checksum CRC32.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Checksum CRC32 C</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Checksum CRC32 C.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Checksum SHA1</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Checksum SHA1.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Checksum SHA256</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Checksum SHA256.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Api Copy Object Result

Configures the API copy object result type.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>E Tag</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ETag.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Checksum CRC32</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Checksum CRC32.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Checksum CRC32 C</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Checksum CRC32 C.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Checksum SHA1</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Checksum SHA1.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Checksum SHA256</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Checksum SHA256.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Last Modified</strong></p></td><td><div><div><p>DateTime</p></div></div></td><td><div><div><p>Last modified.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Api Copy Part Result

Configures the API copy part result type.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>E Tag</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ETag.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Checksum CRC32</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Checksum CRC32.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Checksum CRC32 C</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Checksum CRC32 C.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Checksum SHA1</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Checksum SHA1.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Checksum SHA256</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Checksum SHA256.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Last Modified</strong></p></td><td><div><div><p>DateTime</p></div></div></td><td><div><div><p>Last modified.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Api CSV Input

Configures the API CSV input type.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>File Header Info</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>USE</p></li><li><p>IGNORE</p></li><li><p>NONE</p></li></ul></div></div></td><td><div><div><p>File header information.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Comments</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Comments.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Quote Escape Character</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Quote escape character.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Record Delimiter</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Record delimiter.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Field Delimiter</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Field delimiter.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Quote Character</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Quote character.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Allow Quoted Record Delimiter</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Allow quoted record delimiter.</p></div></div></td><td><div><div><p><code>false</code></p></div></div></td><td><div></div></td></tr></tbody></table>

### Api CSV Output

Configures the API CSV output type.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Quote Fields</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>ALWAYS</p></li><li><p>ASNEEDED</p></li></ul></div></div></td><td><div><div><p>Quote fields.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Quote Escape Character</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Quote escape character.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Record Delimiter</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Record delimiter.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Field Delimiter</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Field delimiter.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Quote Character</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Quote character.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Api Get Object Attributes Parts

Configures the API get object attributes parts type.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Max Parts</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Maximum parts.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Next Part Number Marker</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Next part number marker.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Part Number Marker</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Part number marker.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Parts</strong></p></td><td><div><div><p>Array of <a href="#ApiObjectPart">Api Object Part</a></p></div></div></td><td><div><div><p>Parts.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Total Parts Count</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Total parts count.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Truncated</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Truncated.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Api Initiator

Configures the API initiator type.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Display Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Display name.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Api Input Serialization

Configures the API input serialization type.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Csv Input</strong></p></td><td><div><div><p><a href="#ApiCsvInput">Api CSV Input</a></p></div></div></td><td><div><div><p>CSV input.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Compression Type</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NONE</p></li><li><p>GZIP</p></li><li><p>BZIP2</p></li></ul></div></div></td><td><div><div><p>Compression type.</p></div></div></td><td><div><div><p><code>NONE</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Json</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>DOCUMENT</p></li><li><p>LINES</p></li></ul></div></div></td><td><div><div><p>JSON.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Parquet</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Parquet.</p></div></div></td><td><div><div><p><code>false</code></p></div></div></td><td><div></div></td></tr></tbody></table>

### Api Object Part

Configures the API object part type.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Checksum CRC32</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Checksum CRC32.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Checksum CRC32 C</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Checksum CRC32 C.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Checksum SHA1</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Checksum SHA1.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Checksum SHA256</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Checksum SHA256.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>E Tag</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ETag.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Last Modified</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Last modified.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Part Number</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Part number.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Size</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Size.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Api Object Version

Configures the API object version type.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>E Tag</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ETag.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Checksum Algorithm</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div><div><p>Checksum algorithm.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Key</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Key.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Last Modified</strong></p></td><td><div><div><p>DateTime</p></div></div></td><td><div><div><p>Last modified.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Latest</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Latest.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Owner</strong></p></td><td><div><div><p><a href="#Owner">Owner</a></p></div></div></td><td><div><div><p>Owner.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Size</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Size.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Storage Class</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Storage class.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Version Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Version ID.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Api Output Serialization

Configures the API output serialization type.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Csv Output</strong></p></td><td><div><div><p><a href="#ApiCsvOutput">Api CSV Output</a></p></div></div></td><td><div><div><p>CSV output.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>JSON Output Record Delimiter</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>JSON output record delimiter.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Api S3 Object

Configures the API S3 object type.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>E Tag</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ETag.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Checksum Algorithm</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div><div><p>Checksum algorithm.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Key</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Key.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Last Modified</strong></p></td><td><div><div><p>DateTime</p></div></div></td><td><div><div><p>Last modified.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Owner</strong></p></td><td><div><div><p><a href="#Owner">Owner</a></p></div></div></td><td><div><div><p>Owner.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Size</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Size.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Storage Class</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Storage class.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Api Scan Range

Configures the API scan range type.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Start</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Start.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>End</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>End.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Bucket Acl Response

Configures the bucket ACL response type.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Owner</strong></p></td><td><div><div><p><a href="#Owner">Owner</a></p></div></div></td><td><div><div><p>Owner.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Grants</strong></p></td><td><div><div><p>Array of <a href="#Grant">Grant</a></p></div></div></td><td><div><div><p>Grants.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr></tbody></table>

### Bucket Cors Response

Configures the bucket CORS reponse.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Cors Rules</strong></p></td><td><div><div><p>Array of <a href="#CorsRule">Cors Rule</a></p></div></div></td><td><div><div><p>CORS rules.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Bucket Notification Response

Configures the bucket notification response type.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Event Bridge</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Event bridge.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Lambda Function Configurations</strong></p></td><td><div><div><p>Array of <a href="#LambdaFunctionConfiguration">Lambda Function Configuration</a></p></div></div></td><td><div><div><p>Lambda function configurations.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Queue Configurations</strong></p></td><td><div><div><p>Array of <a href="#QueueConfiguration">Queue Configuration</a></p></div></div></td><td><div><div><p>Queue configurations.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Topic Configurations</strong></p></td><td><div><div><p>Array of <a href="#TopicConfiguration">Topic Configuration</a></p></div></div></td><td><div><div><p>Topic configurations.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Bucket Policy Response

Configures the bucket policy response type.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Policy</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Policy.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Bucket Response

Configures the bucket response type.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Name.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Creation Date</strong></p></td><td><div><div><p>DateTime</p></div></div></td><td><div><div><p>Creation date.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr></tbody></table>

### Bucket Tagging Response

Configures the bucket tagging response type.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Tags</strong></p></td><td><div><div><p>Array of <a href="#Tag">Tag</a></p></div></div></td><td><div><div><p>Tags.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Bucket Versioning Response

Configures the bucket versioning response type.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Mfa Delete</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>MFA delete.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Status</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>Enabled</p></li><li><p>Suspended</p></li></ul></div></div></td><td><div><div><p>Status.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Bucket Website Response

Configures the bucket website response type.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Error Document Key</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Specifies the key of the error document that Amazon S3 returns when a request results in an error.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Index Document Suffix</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Defines the suffix that Amazon S3 adds to requests for the bucket root or any subdirectories.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Redirect All Requests To</strong></p></td><td><div><div><p><a href="#RedirectRule">Redirect Rule</a></p></div></div></td><td><div><div><p>Specifies a rule to redirect all requests.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Routing Rules</strong></p></td><td><div><div><p>Array of <a href="#RoutingRule">Routing Rule</a></p></div></div></td><td><div><div><p>Defines an array of rules that specify redirects based on request criteria.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Complete Multipart Upload Response

Configures the complete multipart upload response type.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>E Tag</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ETag.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Bucket</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Bucket name.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Bucket Key Enabled</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Enables the bucket key.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Expiration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Expiration.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Key</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Key name.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Location</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Location.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Request Charged</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Request charged.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Server Side Encryption</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Server-side encryption.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Ssekms Key Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>AWS SSEKMS Key ID.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Version Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Version ID.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Condition

Configures the condition type.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Http Error Code Returned Equals</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>HTTP error code returned equals.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Key Prefix Equals</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Key prefix equals.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Copy Object Response

Configures the copy object response type.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Bucket Key Enabled</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Enables the bucket key.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Copy Object Result</strong></p></td><td><div><div><p><a href="#ApiCopyObjectResult">Api Copy Object Result</a></p></div></div></td><td><div><div><p>Copy the object result.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Copy Source Version Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Copy the source version ID.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Expiration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Expiration.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Request Charged</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Request charged.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Server Side Encryption</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Server-side encryption.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Sse Customer Algorithm</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>SSE customer algorithm.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Sse Customer Key MD5</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>SSE customer key MD5.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Ssekms Encryption Context</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>SSEKMS encryption context.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Ssekms Key Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>SSEKMS key ID.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Version Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Version ID.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Cors Rule

Configures the CORS rule type.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Allowed Headers</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div><div><p>Allowed headers.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Allowed Methods</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div><div><p>Allowed methods.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Allowed Origins</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div><div><p>Allowed origins.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Expose Headers</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div><div><p>Expose headers.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Max Age Seconds</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Maximum age of seconds.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Create Multipart Upload Response

Configures the create multipart upload response type.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Abort Date</strong></p></td><td><div><div><p>DateTime</p></div></div></td><td><div><div><p>Abort date.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Abort Rule Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Abort rule ID.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Bucket</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Bucket.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Bucket Key Enabled</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Enables bucket key.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Key</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Key.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Request Charged</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Request charged.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Server Side Encryption</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Server-side encryption.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Sse Customer Algorithm</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>SSE customer algorithm.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Sse Customer Key MD5</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>SSE customer key MD5.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Ssekms Encryption Context</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>SSEKMS encryption context.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Ssekms Key Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>SSEKMS key ID.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Upload Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Upload ID.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### CRL File

Specifies the location of the certification revocation list (CRL) file.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Path</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Path to the CRL file.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Custom OCSP Responder

Configures a custom OCSP responder for certification revocation checks.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Url</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>URL of the OCSP responder.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Cert Alias</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Alias of the signing certificate for the OCSP response. If specified, the alias must be in the truststore.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Expiration Policy

Configures an expiration policy strategy.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Max Idle Time</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Configures the maximum amount of time that a dynamic configuration instance can remain idle before Mule considers it eligible for expiration.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Time Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>Time unit for the <strong>Max Idle Time</strong> field.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Filter Rule

Configures the filter rule type.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Key Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Key name.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Value for this type.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr></tbody></table>

### Get Object Acl Response

Configures the get object ACL response type.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Grants</strong></p></td><td><div><div><p>Array of <a href="#Grant">Grant</a></p></div></div></td><td><div><div><p>Grants.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Owner</strong></p></td><td><div><div><p><a href="#Owner">Owner</a></p></div></div></td><td><div><div><p>Owner.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Request Charged</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Request charged.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Get Object Attributes Response

Configures the get object attributes response type.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>E Tag</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ETag.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Checksum</strong></p></td><td><div><div><p><a href="#ApiChecksum">Api Checksum</a></p></div></div></td><td><div><div><p>Checksum.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Delete Marker</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Delete marker.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Last Modified</strong></p></td><td><div><div><p>DateTime</p></div></div></td><td><div><div><p>Last modified.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Object Parts</strong></p></td><td><div><div><p><a href="#ApiGetObjectAttributesParts">Api Get Object Attributes Parts</a></p></div></div></td><td><div><div><p>Object parts.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Object Size</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Object size.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Request Charged</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Request charged.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Storage Class</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Storage class.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Version Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Version ID.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Get Object Operation Attributes

Configures the get object operation attributes response type.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>E Tag</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ETag.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Accept Ranges</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Accept ranges.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Bucket Key Enabled</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Enable bucket key.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Cache Control</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Cache control.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Checksum CRC32</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Checksum CRC32.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Checksum CRC32 C</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Checksum CRC32 C.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Checksum SHA1</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Checksum SHA1.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Checksum SHA256</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Checksum SHA256.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Content Disposition</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Content disposition.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Content Encoding</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Content encoding.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Content Language</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Content language.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Content Length</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Content length.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Content Range</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Content range.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Content Type</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Content type.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Delete Marker</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Delete marker.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Expiration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Expiration.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Expires</strong></p></td><td><div><div><p>DateTime</p></div></div></td><td><div><div><p>Expires.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Last Modified</strong></p></td><td><div><div><p>DateTime</p></div></div></td><td><div><div><p>Last modified.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Metadata</strong></p></td><td><div><div><p>Object</p></div></div></td><td><div><div><p>Metadata.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Missing Meta</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Missing meta.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Object Lock Legal Hold Status</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Object lock legal hold status.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Object Lock Mode</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Object lock mode.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Object Lock Retain Until Date</strong></p></td><td><div><div><p>DateTime</p></div></div></td><td><div><div><p>Object lock retain until date.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Parts Count</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Parts count.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Replication Status</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Replication status.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Request Charged</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Request charged.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Restore</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Restore.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Server Side Encryption</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Server-side encryption.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Sse Customer Algorithm</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>SSE customer algorithm.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Sse Customer Key MD5</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>SSE customer key MD5.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Ssekms Key Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>SSEKMS key ID.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Storage Class</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Storage class.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Tag Count</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Tag count.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Version Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Version ID.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Website Redirect Location</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Website redirect location.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Grant

Configures the grant type.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Grantee</strong></p></td><td><div><div><p><a href="#Grantee">Grantee</a></p></div></div></td><td><div><div><p>Grantee.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Permission</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Permission.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Grantee

Configures the grantee type.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Type</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>CANONICAL_USER</p></li><li><p>AMAZON_CUSTOMER_BY_EMAIL</p></li><li><p>GROUP</p></li></ul></div></div></td><td><div><div><p>Type.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Email Address</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Email address.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Uri</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>URI.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Head Object Response

Configures the head object response type.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>E Tag</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ETag.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Accept Ranges</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Accept ranges.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Archive Status</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Archive status.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Bucket Key Enabled</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Enable bucket key.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Cache Control</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Cache control.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Checksum CRC32</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Checksum CRC32.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Checksum CRC32 C</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Checksum CRC32 C.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Checksum SHA1</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Checksum SHA1.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Checksum SHA256</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Checksum SHA256.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Content Disposition</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Content disposition.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Content Encoding</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Content encoding.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Content Language</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Content language.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Content Length</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Content length.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Content Type</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Content type.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Delete Marker</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Delete marker.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Expiration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Expiration.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Expires</strong></p></td><td><div><div><p>DateTime</p></div></div></td><td><div><div><p>Expires.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Last Modified</strong></p></td><td><div><div><p>DateTime</p></div></div></td><td><div><div><p>Last modified.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Metadata</strong></p></td><td><div><div><p>Object</p></div></div></td><td><div><div><p>Metadata.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Missing Meta</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Missing meta.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Object Lock Legal Hold Status</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Object lock legal hold status.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Object Lock Mode</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Object lock mode.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Object Lock Retain Until Date</strong></p></td><td><div><div><p>DateTime</p></div></div></td><td><div><div><p>Object lock retain until date.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Parts Count</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Parts count.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Replication Status</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Replication status.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Request Charged</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Request charged.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Restore</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Restore.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Server Side Encryption</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Server-side encryption.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Sse Customer Algorithm</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>SSE customer algorithm.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Sse Customer Key MD5</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>SSE customer key MD5.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Ssekms Key Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>SSEKMS key ID.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Storage Class</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Storage class.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Version Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Version ID.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Website Redirect Location</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Website redirect location.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Keystore

Configures the keystore for the TLS protocol. The keystore you generate contains a private key and a
public certificate.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Path</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Path to the keystore. Mule resolves the path relative to the current classpath and file system.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Type</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Type of store.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Alias</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Alias of the key to use when the keystore contains multiple private keys. By default, Mule uses the first key in the file.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Key Password</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Password used to protect the private key.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Password</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Password used to protect the keystore.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Algorithm</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Encryption algorithm that the keystore uses.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Lambda Function Configuration

Configures the lambda function configuration type.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Cloud Function</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Cloud function.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Events</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Events.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Notification Filter</strong></p></td><td><div><div><p><a href="#NotificationConfigurationFilter">Notification Configuration Filter</a></p></div></div></td><td><div><div><p>Notification filter.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr></tbody></table>

### Lifecycle Configuration

Configures the lifecycle configuration type.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Rules</strong></p></td><td><div><div><p>Array of <a href="#LifecycleRule">Lifecycle Rule</a></p></div></div></td><td><div><div><p>Rules.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Lifecycle Rule

Configures the lifecycle rule type.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Lifecycle Filter</strong></p></td><td><div><div><p><a href="#LifecycleRuleFilter">Lifecycle Rule Filter</a></p></div></div></td><td><div><div><p>Lifecycle filter.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Status</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Status.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Expiration Days</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Expiration days.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Expiration Date</strong></p></td><td><div><div><p>DateTime</p></div></div></td><td><div><div><p>Expiration date.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Transitions</strong></p></td><td><div><div><p>Array of <a href="#Transition">Transition</a></p></div></div></td><td><div><div><p>Transitions.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Noncurrent Version Transitions</strong></p></td><td><div><div><p>Array of <a href="#NoncurrentVersionTransition">Noncurrent Version Transition</a></p></div></div></td><td><div><div><p>Noncurrent version transitions.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Days To Abort Incomplete Multipart Upload</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Days to abort incomplete multipart upload.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Noncurrent Version Expiration In Days</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Noncurrent version expiration in days.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Lifecycle Rule Filter

Configures the lifecycle rule filter type.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Prefix</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Prefix.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### List Buckets Response

Configures the list buckets response type.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Buckets</strong></p></td><td><div><div><p>Array of <a href="#BucketResponse">Bucket Response</a></p></div></div></td><td><div><div><p>Buckets.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Owner</strong></p></td><td><div><div><p><a href="#Owner">Owner</a></p></div></div></td><td><div><div><p>Owner.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Logging Status

Configures the logging status type.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Logging Enabled</strong></p></td><td><div><div><p>ApiLoggingEnabled</p></div></div></td><td><div><div><p>Logging enabled.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Multipart Part

Configures the multipart part type.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>E Tag</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ETag.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Part Number</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr></tbody></table>

### Multipart Upload

Configures the multipart upload type.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Upload Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Upload ID.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Key</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Key.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Initiated</strong></p></td><td><div><div><p>DateTime</p></div></div></td><td><div><div><p>Initiated.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Storage Class</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>STANDARD</p></li><li><p>REDUCED_REDUNDANCY</p></li><li><p>STANDARD_IA</p></li><li><p>ONEZONE_IA</p></li><li><p>INTELLIGENT_TIERING</p></li><li><p>GLACIER</p></li><li><p>DEEP_ARCHIVE</p></li><li><p>OUTPOSTS</p></li><li><p>GLACIER_IR</p></li></ul></div></div></td><td><div><div><p>Storage class.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Owner</strong></p></td><td><div><div><p><a href="#Owner">Owner</a></p></div></div></td><td><div><div><p>Owner.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Initiator</strong></p></td><td><div><div><p><a href="#ApiInitiator">Api Initiator</a></p></div></div></td><td><div><div><p>Initiator.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Noncurrent Version Transition

Configures the noncurrent version transition type.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Noncurrent Days</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Noncurrent days.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Storage Class</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>STANDARD</p></li><li><p>REDUCED_REDUNDANCY</p></li><li><p>STANDARD_IA</p></li><li><p>ONEZONE_IA</p></li><li><p>INTELLIGENT_TIERING</p></li><li><p>GLACIER</p></li><li><p>DEEP_ARCHIVE</p></li><li><p>OUTPOSTS</p></li><li><p>GLACIER_IR</p></li></ul></div></div></td><td><div><div><p>Storage class.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Newer Noncurrent Versions</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Newer noncurrent versions.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Notification Configuration

Configures the notification configuration type.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Topic Configurations</strong></p></td><td><div><div><p>Array of <a href="#TopicConfiguration">Topic Configuration</a></p></div></div></td><td><div><div><p>Topic configurations.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Lambda Function Configurations</strong></p></td><td><div><div><p>Array of <a href="#LambdaFunctionConfiguration">Lambda Function Configuration</a></p></div></div></td><td><div><div><p>Lambda function configurations.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Queue Configurations</strong></p></td><td><div><div><p>Array of <a href="#QueueConfiguration">Queue Configuration</a></p></div></div></td><td><div><div><p>Queue configurations.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Event Bridge</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Event bridge.</p></div></div></td><td><div><div><p><code>false</code></p></div></div></td><td><div></div></td></tr></tbody></table>

### Notification Configuration Filter

Configures the notification configuration filter type.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Key</strong></p></td><td><div><div><p><a href="#S3KeyFilter">S3 Key Filter</a></p></div></div></td><td><div><div><p>Key.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr></tbody></table>

### Object Identifier

Configures the object identifier type.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Key</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Key for this type.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Version Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Version ID.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Owner

Configures the owner of an Amazon S3 bucket.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID of the owner.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Proxy

Configures a proxy for outbound connections.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Host</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Hostname or IP address of the proxy server.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Port</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Port of the proxy server.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Username</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Username to authenticate against the proxy server.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Password</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Password to authenticate against the proxy server.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Non Proxy Hosts</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div><div><p>Non-proxy hosts.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Ntlm Domain</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>NTLM domain.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Put Object Response

Configures the put object response type.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>E Tag</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ETag.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Bucket Key Enabled</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Bucket key enabled.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Checksum CRC32</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Checksum CRC32.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Checksum CRC32 C</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Checksum CRC32 C.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Checksum SHA1</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Checksum SHA1.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Checksum SHA256</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Checksum SHA256.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Expiration</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Expiration.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Request Charged</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Request charged.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Server Side Encryption</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Server-side encryption.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Sse Customer Algorithm</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>SSE customer algorithm.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Sse Customer Key MD5</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>SSE customer key MD5.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Ssekms Encryption Context</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>SSEKMS encryption context.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Ssekms Key Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>SSEKMS key ID.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Version Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Version ID.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Queue Configuration

Configures the queue configuration type.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Queue Arn</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Queue ARN.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Events</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Events.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Notification Filter</strong></p></td><td><div><div><p><a href="#NotificationConfigurationFilter">Notification Configuration Filter</a></p></div></div></td><td><div><div><p>Notification filter.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr></tbody></table>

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

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Fails Deployment</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>When the application is deployed, a connectivity test is performed on all connectors. If set to true, deployment fails if the test doesn’t pass after exhausting the associated reconnection strategy.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Reconnection Strategy</strong></p></td><td><div><div><ul><li><p><a href="#Reconnect">Reconnect</a></p></li><li><p><a href="#ReconnectForever">Reconnect Forever</a></p></li></ul></div></div></td><td><div><div><p>Reconnection strategy to use.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Redelivery Policy

Configures the redelivery policy for executing requests that generate errors. You can add a
redelivery policy to any source in a flow.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Max Redelivery Count</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Maximum number of times that a redelivered request can be processed unsuccessfully before returning a REDELIVERY_EXHAUSTED error.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Message Digest Algorithm</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Secure hashing algorithm to use if the <strong>Use Secure Hash</strong> field is <code>true</code>. If the payload of the message is a Java object, Mule ignores this value and returns the value that the payload’s <code>hashCode()</code> returned.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Message Identifier</strong></p></td><td><div><div><p><a href="#RedeliveryPolicyMessageIdentifier">Redelivery Policy Message Identifier</a></p></div></div></td><td><div><div><p>One or more expressions that determine if a message was redelivered. This property can be set only if the <strong>Use Secure Hash</strong> field is <code>false</code>.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Object Store</strong></p></td><td><div><div><p>ObjectStore</p></div></div></td><td><div><div><p>Configures the object store that stores the redelivery counter for each message.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Redelivery Policy Message Identifier

Configures how to identify a redelivered message and how to find out when the message was
redelivered.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Use Secure Hash</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>If <code>true</code>, Mule uses a secure hash algorithm to identify a redelivered message.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Id Expression</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>One or more expressions that determine when a message was redelivered. You can set this property only if the <strong>Use Secure Hash</strong> field is <code>false</code>.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Redirect

Configures the redirect type.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Host Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Host name.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Http Redirect Code</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>HTTP redirect code.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Protocol</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>HTTP</p></li><li><p>HTTPS</p></li></ul></div></div></td><td><div><div><p>Protocol.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Replace Key Prefix With</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Replace key prefix.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Replace Key With</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Replace key.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Redirect Rule

Configures the redirect rule type.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Hostname</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Hostname.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Protocol</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>HTTP</p></li><li><p>HTTPS</p></li></ul></div></div></td><td><div><div><p>Protocol.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Repeatable File Store Iterable

Configures the repeatable file store iterable type.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>In Memory Objects</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Maximum amount of instances to keep in memory. If more than that is required, content on the disk is buffered.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Buffer Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>BYTE</p></li><li><p>KB</p></li><li><p>MB</p></li><li><p>GB</p></li></ul></div></div></td><td><div><div><p>Unit for the <strong>In Memory Objects</strong> field.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Repeatable File Store Stream

Configures the repeatable file-store streaming strategy by which Mule keeps a portion of the stream
content in memory. If the stream content is larger than the configured buffer size, Mule backs up
the buffer’s content to disk and then clears the memory.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>In Memory Size</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Maximum amount of memory that the stream can use for data. If the amount of memory exceeds this value, Mule buffers the content to disk. To optimize performance:</p></div><div><ul><li><p>Configure a larger buffer size to avoid the number of times Mule needs to write the buffer on disk. This increases performance, but it also limits the number of concurrent requests your application can process, because it requires additional memory.</p></li><li><p>Configure a smaller buffer size to decrease memory load at the expense of response time.</p></li></ul></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Buffer Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>BYTE</p></li><li><p>KB</p></li><li><p>MB</p></li><li><p>GB</p></li></ul></div></div></td><td><div><div><p>Unit for the <strong>In Memory Size</strong> field.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Repeatable In Memory Iterable

Configures the repeatable in memory iterable type.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Initial Buffer Size</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Amount of instances that is initially allowed to keep in memory to consume the stream and provide random access to it. If the stream contains more data than can fit into this buffer, then the buffer expands according to the <strong>Buffer Size Increment</strong> attribute, with an upper limit of <strong>Max In Memory Size</strong>.</p></div></div></td><td><div><div><p><code>100</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Buffer Size Increment</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>This is by how much the buffer size expands if it exceeds its initial size. Setting a value of <code>0</code> or lower means that the buffer should not expand, meaning that a <code>STREAM_MAXIMUM_SIZE_EXCEEDED</code> error is raised when the buffer gets full.</p></div></div></td><td><div><div><p><code>100</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Max Buffer Size</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Maximum size of the buffer. If the buffer size exceeds this value, Mule raises a <code>STREAM_MAXIMUM_SIZE_EXCEEDED</code> error. A value of less than or equal to <code>0</code> means no limit.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Repeatable In Memory Stream

Configures the in-memory streaming strategy by which the request fails if the data exceeds the MAX
buffer size. Always run performance tests to find the optimal buffer size for your specific use
case.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Initial Buffer Size</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Initial amount of memory to allocate to the data stream. If the streamed data exceeds this value, the buffer expands by <strong>Buffer Size Increment</strong>, with an upper limit of <strong>Max In Memory Size value</strong>.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Buffer Size Increment</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>This is by how much the buffer size expands if it exceeds its initial size. Setting a value of zero or lower means that the buffer should not expand, meaning that a STREAM_MAXIMUM_SIZE_EXCEEDED error is raised when the buffer gets full.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Max Buffer Size</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Maximum size of the buffer. If the buffer size exceeds this value, Mule raises a <code>STREAM_MAXIMUM_SIZE_EXCEEDED</code> error. A value of less than or equal to <code>0</code> means no limit.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Buffer Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>BYTE</p></li><li><p>KB</p></li><li><p>MB</p></li><li><p>GB</p></li></ul></div></div></td><td><div><div><p>Unit for the <strong>Initial Buffer Size</strong>, <strong>Buffer Size Increment</strong>, <strong>Max Buffer Size</strong>, and <strong>Buffer Unit</strong> fields.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Restore Object Response

Configures the restore object response type.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Request Charged</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Request charged.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Restore Output Path</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Restore output path.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Role

Configures the Role type.

> [!NOTE] The Role connection type is supported only for standalone, CloudHub 2.0, or Runtime Fabric
> deployments. The Role connection type is not supported for CloudHub deployments unless access key
> and secret key are provided.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Arn</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ARN.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>External Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>External ID.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Duration</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Duration.</p></div></div></td><td><div><div><p><code>3600</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Duration Time Unit</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><div><div><p>Time unit for the <strong>Duration</strong> field.</p></div></div></td><td><div><div><p><code>SECONDS</code></p></div></div></td><td><div></div></td></tr><tr><td><p><strong>Referred Policy Arns</strong></p></td><td><div><div><p>Array of String</p></div></div></td><td><div><div><p>Referred policy ARNs.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Tags</strong></p></td><td><div><div><p>Object</p></div></div></td><td><div><div><p>Tags.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Custom Sts Endpoint</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Custom STS endpoint. The custom STS endpoint might not work if <code>DefaultAWSCredentialsProviderChain</code> is used. Instead, use AWS environment variables such as <code>AWS_STS_REGIONAL_ENDPOINTS</code>, <code>AWS_REGION</code>, and <code>AWS_ENDPOINT_URL</code>.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Routing Rule

Configures the routing rule type.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Condition</strong></p></td><td><div><div><p><a href="#Condition">Condition</a></p></div></div></td><td><div><div><p>Condition.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Redirect</strong></p></td><td><div><div><p><a href="#Redirect">Redirect</a></p></div></div></td><td><div><div><p>Redirect.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr></tbody></table>

### S3 Key Filter

Configures the S3 key filter type.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Filter Rules</strong></p></td><td><div><div><p>Array of <a href="#FilterRule">Filter Rule</a></p></div></div></td><td><div><div><p>Filter rules.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr></tbody></table>

### S3 Object Trigger Response

Configures the S3 object trigger response type.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>E Tag</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ETag.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Bucket Name</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Bucket name.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Key</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Key.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Owner</strong></p></td><td><div><div><p><a href="#Owner">Owner</a></p></div></div></td><td><div><div><p>Owner.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Sequencer</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Sequencer.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Size</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Size.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Version Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Version ID.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Standard Revocation Check

Configures standard revocation checks for TLS certificates.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Only End Entities</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Which elements to verify in the certificate chain:</p></div><div><ul><li><p><code>true</code></p><div><p>Verify only the last element in the certificate chain.</p></div></li><li><p><code>false</code></p><div><p>Verify all elements in the certificate chain.</p></div></li></ul></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Prefer Crls</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>How to check certificate validity:</p></div><div><ul><li><p><code>true</code></p><div><p>Check the Certification Revocation List (CRL) for certificate validity.</p></div></li><li><p><code>false</code></p><div><p>Use the Online Certificate Status Protocol (OCSP) to check certificate validity.</p></div></li></ul></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>No Fallback</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Whether to use the secondary method to check certificate validity:</p></div><div><ul><li><p><code>true</code></p><div><p>Use the method that wasn’t specified in the <strong>Prefer Crls</strong> field (the secondary method) to check certificate validity.</p></div></li><li><p><code>false</code></p><div><p>Do not use the secondary method to check certificate validity.</p></div></li></ul></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Soft Fail</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>What to do if the revocation server can’t be reached or is busy:</p></div><div><ul><li><p><code>true</code></p><div><p>Avoid verification failure.</p></div></li><li><p><code>false</code></p><div><p>Allow the verification to fail.</p></div></li></ul></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Tag

Configures the tag type.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Key</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Key for this type.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Value</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Value for this type.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr></tbody></table>

### TLS

Configures TLS to provide secure communications for the Mule app.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Enabled Protocols</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Comma-separated list of protocols enabled for this context.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Enabled Cipher Suites</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Comma-separated list of cipher suites enabled for this context.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Trust Store</strong></p></td><td><div><div><p><a href="#TrustStore">Truststore</a></p></div></div></td><td><div><div><p>Configures the TLS truststore.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Key Store</strong></p></td><td><div><div><p><a href="#KeyStore">Keystore</a></p></div></div></td><td><div><div><p>Configures the TLS keystore.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Revocation Check</strong></p></td><td><div><div><ul><li><p><a href="#StandardRevocationCheck">Standard Revocation Check</a></p></li><li><p><a href="#CustomOcspResponder">Custom OCSP Responder</a></p></li><li><p><a href="#CrlFile">CRL File</a></p></li></ul></div></div></td><td><div><div><p>Configures a revocation checking mechanism.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Topic Configuration

Configures the topic configuration type.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Topic Arn</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Topic ARN.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Events</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Events.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Notification Filter</strong></p></td><td><div><div><p><a href="#NotificationConfigurationFilter">Notification Configuration Filter</a></p></div></div></td><td><div><div><p>Notification filter.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr><tr><td><p><strong>Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ID.</p></div></div></td><td><div></div></td><td><div><div><p>x</p></div></div></td></tr></tbody></table>

### Transition

Configures the transition type.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Date</strong></p></td><td><div><div><p>DateTime</p></div></div></td><td><div><div><p>Date.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Days</strong></p></td><td><div><div><p>Number</p></div></div></td><td><div><div><p>Days.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Storage Class</strong></p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>STANDARD</p></li><li><p>REDUCED_REDUNDANCY</p></li><li><p>STANDARD_IA</p></li><li><p>ONEZONE_IA</p></li><li><p>INTELLIGENT_TIERING</p></li><li><p>GLACIER</p></li><li><p>DEEP_ARCHIVE</p></li><li><p>OUTPOSTS</p></li><li><p>GLACIER_IR</p></li></ul></div></div></td><td><div><div><p>Storage class.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Truststore

Configures the truststore for TLS.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Path</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Path to the truststore. Mule resolves the path relative to the current classpath and file system.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Password</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Password used to protect the truststore.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Type</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Type of store.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Algorithm</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Encryption algorithm that the truststore uses.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Insecure</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>If <code>true</code>, Mule stops performing certificate validations. Setting this to <code>true</code> can make connections vulnerable to attacks.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Upload Part Copy Response

Configures the upload part copy response type.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Bucket Key Enabled</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Bucket key enabled.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Copy Part Result</strong></p></td><td><div><div><p><a href="#ApiCopyPartResult">Api Copy Part Result</a></p></div></div></td><td><div><div><p>Copy the part result.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Copy Source Version Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Copy the source version ID.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Request Charged</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Request charged.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Server Side Encryption</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Server-side encryption.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Sse Customer Algorithm</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>SSE customer algorithm.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Sse Customer Key MD5</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>SSE customer key MD5.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Ssekms Key Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>SSEKMS key ID.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Upload Part Response

Configures the upload part response type.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>E Tag</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>ETag.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Bucket Key Enabled</strong></p></td><td><div><div><p>Boolean</p></div></div></td><td><div><div><p>Bucket key enabled.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Request Charged</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Request charged.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Server Side Encryption</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Server-side encryption.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Sse Customer Algorithm</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>SSE customer algorithm.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Sse Customer Key MD5</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>SSE customer key MD5.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Ssekms Key Id</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>SSEKMS key ID.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

### Website Configuration

Configures the website configuration type.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p><strong>Error Document Key</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Error document key.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Index Document Suffix</strong></p></td><td><div><div><p>String</p></div></div></td><td><div><div><p>Index document suffix.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Redirect Rule</strong></p></td><td><div><div><p><a href="#RedirectRule">Redirect Rule</a></p></div></div></td><td><div><div><p>Redirect rule.</p></div></div></td><td><div></div></td><td><div></div></td></tr><tr><td><p><strong>Routing Rules</strong></p></td><td><div><div><p>Array of <a href="#RoutingRule">Routing Rule</a></p></div></div></td><td><div><div><p>Routing rules.</p></div></div></td><td><div></div></td><td><div></div></td></tr></tbody></table>

## See Also

- [Introduction to Anypoint Connectors](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)

- [Salesforce Help](https://help.salesforce.com)
