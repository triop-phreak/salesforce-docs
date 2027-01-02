---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 5b7bccb6b03a0e6165a2b5a843509785c4c350ddd8cfb9ec804005d58fe1b953
title: Amazon S3 Connector Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/connector/amazon-s3-connector-release-notes-mule-4.md
canonical_url: https://docs.mulesoft.com/release-notes/connector/amazon-s3-connector-release-notes-mule-4
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 20e310c4922b95dac50705b5c34ffdd83ce8da991d43fc7d8ebfbb74a6e21b4c
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# Amazon S3 Connector Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Support Category:
[Select](https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/legal/Agreements/versioning-back-support-policy.pdf)

Anypoint Connector for Amazon S3 (S3 Connector) provides connectivity to the Amazon S3 API, enabling
you to interface with Amazon S3 to store objects, download, use data with other AWS services, and to
build applications that call for cloud storage. Instant access to the Amazon S3 API enables seamless
integrations between Amazon S3 and other databases, CMS applications such as Drupal, and CRM
applications such as Salesforce.

Starting with v.4.0.0, the S3 Connector is licensed commercially with Anypoint Platform as with
other Select connectors. Prior versions remain freely available to the community.

Guide: [Amazon S3 Connector](https://docs.mulesoft.com/amazon-s3-connector/latest/)  
Reference: [Amazon S3 Connector Reference](https://docs.mulesoft.com/amazon-s3-connector/latest/amazon-s3-connector-reference)

For migration information, see
[Amazon S3 - Upgrade and Migrate](https://docs.mulesoft.com/amazon-s3-connector/latest/amazon-s3-connector-upgrade-migrate)

## 8.0.11

**November 24, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 or later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>AWS SDK</p></td><td><p>2.59.8</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The AWS SDK is upgraded to version 2.59.8.</p></li><li><p>The <code>com.fasterxml.jackson.core:jackson-databind</code> library is upgraded to version 2.23.0.</p></li></ul></div></div></td><td><div><div><p>W-24779927</p></div></div></td></tr></tbody></table>

## 8.0.10

**September 29, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 or later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>AWS SDK</p></td><td><p>2.55.6</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The AWS SDK version is upgraded to 2.55.6.</p></li><li><p>The <code>com.fasterxml.jackson.core:jackson-databind</code> library is upgraded to version 2.22.3.</p></li><li><p>The <code>io.netty</code> libraries are upgraded to version 4.2.18.Final.</p></li></ul></div></div></td><td><div><div><p>W-24259548, W-3300013</p></div></div></td></tr></tbody></table>

## 8.0.9

**September 25, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 or later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>AWS SDK</p></td><td><p>2.53.2</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The connector no longer leaks AWS resources when an Amazon S3 connection is invalidated, the application is redeployed, or the configuration is reloaded. On long-running deployments, and on IRSA or EKS Web Identity workloads, credential resolution no longer degrades until the Mule worker is restarted.</p></div></div></td><td><div><div><p>W-23993014</p></div></div></td></tr><tr><td><div><div><p>The <strong>Get Object</strong> operation no longer logs <code>Broken pipe</code> warnings or stalls the application when a flow reads only object attributes and does not consume the payload.</p></div></div></td><td><div><div><p>W-24187876</p></div></div></td></tr></tbody></table>

## 8.0.8

**September 4, 2026**

### What’s New

- This release includes general security fixes.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 or later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>AWS SDK</p></td><td><p>2.53.2</p></td></tr></tbody></table>

## 8.0.7

**August 20, 2026**

### What’s New

- This connector version requires Mule runtime 4.6.22 or later if you’re using Mule 4.6.x, or Mule
  runtime 4.9.9 or later if you’re using Mule 4.9.x. If you prefer not to upgrade your Mule runtime,
  use the connector version released immediately after this one.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 or later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>AWS SDK</p></td><td><p>2.53.2</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The AWS SDK version is upgraded to 2.53.2.</p></li><li><p>The <code>com.fasterxml.jackson.core:jackson-databind</code> library is upgraded to version 2.22.2.</p></li><li><p>The <code>io.netty</code> libraries are upgraded to version 4.2.17.Final.</p></li><li><p>The <code>commons-io:commons-io</code> library is upgraded to version 2.22.0.</p></li><li><p>The <code>org.projectlombok:lombok</code> library is upgraded to version 1.18.46.</p></li></ul></div></div></td><td><div><div><p>W-23441606</p></div></div></td></tr></tbody></table>

## 8.0.6

**August 7, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 or later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>AWS SDK</p></td><td><p>2.49.1</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p><code>S3:UNAUTHORIZED</code> errors and <code>NoClassDefFoundError: jdk/net/Sockets</code> exceptions no longer occur on CloudHub 2.0 with Java 17 when using role-based IAM authentication. Apache HttpClient 4 is now restored as the default synchronous HTTP client.</p></div></div></td><td><div><div><p>W-23468996</p></div></div></td></tr><tr><td><div><div><p>The <strong>Put Object</strong> operation no longer fails intermittently with an <code>S3:REQUEST_TIMEOUT</code> error when the request payload is a deferred DataWeave value.</p></div></div></td><td><div><div><p>W-23406817</p></div></div></td></tr><tr><td><div><div><p>These libraries are upgraded:</p></div><div><ul><li><p>The AWS SDK version is upgraded to 2.49.1.</p></li><li><p>The <code>commons-codec</code> library is upgraded to version 1.22.1.</p></li></ul></div></div></td><td><div><div><p>W-3300013</p></div></div></td></tr></tbody></table>

## 8.0.5

**July 21, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 or later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>AWS SDK</p></td><td><p>2.47.1</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The <strong>Select Object Content</strong> operation now correctly refreshes role-based credentials and retries the request upon STS session token expiry, and no longer fails with the <code>S3:BAD_REQUEST</code> error. The connector also no longer leaks temporary files and file descriptors on failed requests, which previously could cause resource exhaustion.</p></div></div></td><td><div><div><p>W-23168925</p></div></div></td></tr><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The AWS SDK version is upgraded to version 2.47.1.</p></li><li><p>The <code>jackson-databind</code> library is upgraded to version 2.22.1.</p></li><li><p>The <code>netty</code> library is upgraded to version 4.2.16-Final.</p></li></ul></div></div></td><td><div><div><p>W-23168925</p></div></div></td></tr></tbody></table>

## 8.0.4

**June 30, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 or later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>AWS SDK</p></td><td><p>2.46.17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The AWS SDK version is upgraded to version 2.46.17.</p></li><li><p>The <code>jackson-databind</code> library is upgraded to version 2.22.0.</p></li><li><p>The <code>model-mapper</code> library is upgraded to 3.2.6.</p></li><li><p>The <code>netty</code> library is upgraded to version 4.2.15-Final.</p></li></ul></div></div></td><td><div><div><p>W-22899430, W-22943408</p></div></div></td></tr></tbody></table>

## 8.0.3

**May 28, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 or later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>AWS SDK</p></td><td><p>2.41.10</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The <strong>Head Object</strong> operation now correctly refreshes role-based credentials upon session token expiry. Previously, because Amazon S3 returns a body-less HTTP 400 Bad Request response for HEAD operations, the connector failed to recognize the token expiry, causing subsequent <strong>Head Object</strong> operations to continuously fail until a different operation triggered a refresh.</p></div></div></td><td><div><div><p>W-20190508</p></div></div></td></tr><tr><td><div><div><p>The connector now provides diagnostic logs for the credential refresh path and asynchronous execution paths. These logs allow you to monitor latency and retry behavior during security token updates in production environments.</p></div></div></td><td><div><div><p>W-18826515</p></div></div></td></tr></tbody></table>

## 8.0.2

**March 8, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 or later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>AWS SDK</p></td><td><p>2.41.10</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The <strong>Get Object</strong> operation now prevents file descriptor leaks when Amazon S3 returns 404 (NoSuchKey) error responses. This fix ensures that resources are properly released during exception handling, preventing <code>java.io.IOException: Too many open files</code> errors under high request volumes.</p></div></div></td><td><div><div><p>W-21349199</p></div></div></td></tr></tbody></table>

## 8.0.1

**January 23, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 or later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>AWS SDK</p></td><td><p>2.41.10</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The tooltip for the <strong>User metadatas</strong> field in the <strong>Put Object</strong> operation is now updated to clarify that the input for this field in Expression mode supports only inline DataWeave scripts and doesn’t support structured or multiline DataWeave scripts, because they cause XML parsing errors during deployment.</p></div></div></td><td><div><div><p>W-20954680</p></div></div></td></tr><tr><td><div><div><p>The AWS SDK version is upgraded to 2.41.10.</p></div></div></td><td><div><div><p>W-20954680</p></div></div></td></tr></tbody></table>

## 8.0.0

**November 15, 2025**

### What’s New

- As per AWS updates, the **Display Name** field has been deprecated and is no longer supported in
  the **Owner** and **Grantee** object types. Review your flows for a dependency on **Display Name**
  in these object types and make updates if required.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 or later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>AWS SDK</p></td><td><p>2.35.3</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The AWS SDK version is upgraded to 2.35.3.</p></li><li><p>The <code>netty-common</code> library is upgraded to version 4.2.5-Final.</p></li></ul></div></div></td><td><div><div><p>W-20170183</p></div></div></td></tr></tbody></table>

## 7.2.0

**September 4, 2025**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 or later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>AWS SDK</p></td><td><p>2.31.16</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The <strong>List Multipart Parts</strong> operation response now includes the new <strong>E Tag</strong> and <strong>Last Modified</strong> fields, which return their respective values.</p></div></div></td><td><div><div><p>W-19455506</p></div></div></td></tr></tbody></table>

## 7.1.1

**August 15, 2025**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 or later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>AWS SDK</p></td><td><p>2.31.16</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>In the <strong>List Objects</strong> operation, the <strong>Owner</strong> field now returns the owner details instead of null.</p></div></div></td><td><div><div><p>W-17974123</p></div></div></td></tr></tbody></table>

## 7.1.0

**May 28, 2025**

### What’s New

- Added the **Matching ETag** and **Not matching ETag** parameters to the **Complete Multipart
  Upload** and **Put Object** operations, which support conditional writes.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 or later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>AWS SDK</p></td><td><p>2.31.16</p></td></tr></tbody></table>

## 7.0.6

**May 13, 2025**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 or later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>AWS SDK</p></td><td><p>2.31.16</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The <strong>Create Object Presigned Url</strong> operation now refreshes the token correctly before generating the presigned URL.</p></div></div></td><td><div><div><p>W-18232212</p></div></div></td></tr></tbody></table>

## 7.0.5

**April 22, 2025**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 or later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>AWS SDK</p></td><td><p>2.31.16</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The <strong>Put Object</strong> operation now uploads the full payload with streaming on.</p></div></div></td><td><div><div><p>W-18313462</p></div></div></td></tr></tbody></table>

## 7.0.4

**April 13, 2025**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 or later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>AWS SDK</p></td><td><p>2.31.16</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The AWS SDK is now upgraded to version 2.31.16.</p></div></div></td><td><div><div><p>W-18242119</p></div></div></td></tr></tbody></table>

## 7.0.3

**March 21, 2025**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 or later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>AWS SDK</p></td><td><p>2.28.28</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Attributes from the model objects are now accessible in DataWeave expressions when running on Java 17.</p></div></div></td><td><div><div><p>W-17964937</p></div></div></td></tr></tbody></table>

## 7.0.2

**March 11, 2025**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 or later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>AWS SDK</p></td><td><p>2.28.28</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The connector no longer throws a <code>Read end dead</code> error when downloading a large file or object.</p></div></div></td><td><div><div><p>W-17587788</p></div></div></td></tr></tbody></table>

## 7.0.1

**February 11, 2025**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 or later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>AWS SDK</p></td><td><p>2.28.28</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The <strong>Copy Object</strong> operation now contains the new <strong>Server Side Encryption</strong>, <strong>Sse Customer Key</strong>, <strong>Sse Kms Key Id</strong>, <strong>Sse Customer Key MD5</strong>, and <strong>Sse Customer Algorithm</strong> fields.</p></div></div></td><td><div><div><p>W-17036072</p></div></div></td></tr><tr><td><div><div><p>The f(x) function for the <strong>ARN</strong> and <strong>External ID</strong> fields in the Role configuration is now available.</p></div></div></td><td><div><div><p>W-17335242</p></div></div></td></tr><tr><td><div><div><p>Attributes from the response objects are now accessible in DataWeave expressions when running on Java 17.</p></div></div></td><td><div><div><p>W-17338643</p></div></div></td></tr></tbody></table>

## 7.0.0

**November 13, 2024**

### What’s New

- The AWS SDK is now upgraded to version 2.28.28.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.3.0 or later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>AWS SDK</p></td><td><p>2.28.28</p></td></tr></tbody></table>

## 6.3.16

**October 15, 2024**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.3.0 or later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>AWS SDK</p></td><td><p>2.18.31</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Amazon S3 Connector now works correctly after the Mule app sits idle for a period of time on a 0.1 vCore machine on CloudHub 2.0.</p></div></div></td><td><div><div><p>W-16921672</p></div></div></td></tr><tr><td><div><div><p>The Amazon S3 token refresh now works as expected and the requests are no longer stuck.</p></div></div></td><td><div><div><p>W-16612349</p></div></div></td></tr></tbody></table>

## 6.3.15

**September 30, 2024**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.3.0 or later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>AWS SDK</p></td><td><p>2.18.31</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The connector now has the correct default SQS queue naming.</p></div></div></td><td><div><div><p>W-14549491</p></div></div></td></tr><tr><td><div><div><p>The connector performance is now improved for low-core machines.</p></div></div></td><td><div><div><p>W-16048632</p></div></div></td></tr></tbody></table>

## 6.3.14

**August 22, 2024**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.3.0 or later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>AWS SDK</p></td><td><p>2.18.31</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>You can now create a Role-based connection with tags.</p></div></div></td><td><div><div><p>W-16468150</p></div></div></td></tr></tbody></table>

## 6.3.13

**August 13, 2024**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.3.0 or later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>AWS SDK</p></td><td><p>2.18.31</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>All operations that use buckets now throw the <code>NO_SUCH_BUCKET</code> error when specifying a bucket that doesn’t exist.</p></div></div></td><td><div><div><p>W-14025894, W-15309594</p></div></div></td></tr></tbody></table>

## 6.3.12

**July 8, 2024**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.3.0 or later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>AWS SDK</p></td><td><p>2.18.31</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The <strong>Get Object</strong> operation response is now serialized.</p></div></div></td><td><div><div><p>W-15106813</p></div></div></td></tr></tbody></table>

## 6.3.11

**July 4, 2024**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.3.0 or later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>AWS SDK</p></td><td><p>2.18.31</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The <code>ContentEncoding</code> is now properly injected into the <code>PUT</code> object.</p></div></div></td><td><div><div><p>W-16109941</p></div></div></td></tr><tr><td><div><div><p>The <code>Copy Object</code> operation no longer faces metadata update issues.</p></div></div></td><td><div><div><p>W-15933607</p></div></div></td></tr></tbody></table>

## 6.3.10

**June 13, 2024**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.3.0 or later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>AWS SDK</p></td><td><p>2.18.31</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The connector now uses a custom AWS async thread pool to scale up and down dynamically based on the load.</p></div></div></td><td><div><div><p>W-15310212</p></div></div></td></tr></tbody></table>

## 6.3.9

**June 11, 2024**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.3.0 or later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>AWS SDK</p></td><td><p>2.18.31</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The connector now supports <code>Content-MD5</code> and <code>Content-Type</code> headers for creating presigned URLs.</p></div></div></td><td><div><div><p>W-15549086</p></div></div></td></tr><tr><td><div><div><p>The connector now supports configuring maximum connections for S3 connection.</p></div></div></td><td><div><div><p>W-15859450</p></div></div></td></tr><tr><td><div><div><p>The token refresh now works correctly.</p></div></div></td><td><div><div><p>W-15689287</p></div></div></td></tr></tbody></table>

## 6.3.8

**January 31, 2024**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.3.0 or later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>AWS SDK</p></td><td><p>2.18.31</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Old Netty dependencies are excluded to address the CVE-2023-44487(7.5) and CVE-2022-41881(7.5) reported security vulnerabilities.</p></div></div></td><td><div><div><p>W-14756310</p></div></div></td></tr></tbody></table>

## 6.3.7

**January 17, 2024**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.3.0 or later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>AWS SDK</p></td><td><p>2.18.31</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The connector now handles the exception <code>The provided token is malformed or otherwise invalid</code> and attempts to reconnect to the service.</p></div></div></td><td><div><div><p>W-14414108</p></div></div></td></tr></tbody></table>

## 6.3.6

**January 10, 2024**

### What’s New

- This connector is now compatible with Java 17.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.3.0 or later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>AWS SDK</p></td><td><p>2.18.31</p></td></tr></tbody></table>

## 6.3.5

**January 4, 2024**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.3.0 or later</p></td></tr><tr><td><p>AWS SDK for Java</p></td><td><p>2.18.31</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr><tr><td><p>AWS SDK</p></td><td><p>2.18.31</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The Netty dependencies are upgraded to version 4.1.100.Final to address reported security vulnerabilities.</p></div></div></td><td><div><div><p>W-14625053</p></div></div></td></tr></tbody></table>

## 6.3.4

**November 28, 2023**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.3.0 or later</p></td></tr><tr><td><p>AWS SDK for Java</p></td><td><p>2.18.31</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The <strong>Get Object</strong> operation now returns response attributes.</p></div></div></td><td><div><div><p>W-14006215</p></div></div></td></tr><tr><td><div><div><p>Internal dependencies are upgraded.</p></div></div></td><td><div><div><p>W-14547619</p></div></div></td></tr></tbody></table>

## 6.3.3

**November 6, 2023**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.3.0 or later</p></td></tr><tr><td><p>AWS SDK for Java</p></td><td><p>2.18.31</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The connector now handles the invalid token exception correctly.</p></div></div></td><td><div><div><p>W-14414108</p></div></div></td></tr></tbody></table>

## 6.3.2

**September 20, 2023**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.3.0 or later</p></td></tr><tr><td><p>AWS SDK for Java</p></td><td><p>2.18.31</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The <strong>Put Object</strong> operation now uploads empty files or content with zero bytes.</p></div></div></td><td><div><div><p>W-13942501</p></div></div></td></tr><tr><td><div><div><p>The connector now handles the invalid token exception correctly.</p></div></div></td><td><div><div><p>W-14033096</p></div></div></td></tr></tbody></table>

## 6.3.1

**August 29, 2023**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.3.0 or later</p></td></tr><tr><td><p>AWS SDK for Java</p></td><td><p>2.18.31</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The <strong>Select Object Content</strong> operation now works correctly when the <strong>JSON</strong> field is empty.</p></div></div></td><td><div><div><p>W-12108071</p></div></div></td></tr></tbody></table>

## 6.3.0

**June 23, 2023**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.3.0 or later</p></td></tr><tr><td><p>AWS SDK for Java</p></td><td><p>2.18.31</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The <strong>Put Object</strong> operation now contains the new <strong>Server Side Encryption</strong> and <strong>Sse Kms Key Id</strong> fields.</p></div></div></td><td><div><div><p>W-13514438</p></div></div></td></tr></tbody></table>

## 6.2.1

**June 22, 2023**

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.3.0 or later</p></td></tr><tr><td><p>AWS SDK for Java</p></td><td><p>2.18.31</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The <strong>Upload part</strong> operation now uploads a part in a multipart upload correctly.</p></div></div></td><td><div><div><p>W-13533222</p></div></div></td></tr></tbody></table>

## 6.2.0

**June 1, 2023**

### What’s New

- You can now use the new **Try Default AWSCredentials Provider Chain** field to obtain credentials
  from the AWS environment.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.3.0 or later</p></td></tr><tr><td><p>AWS SDK for Java</p></td><td><p>2.17.148</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

## 6.1.4

**May 24, 2023**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.3.0 or later</p></td></tr><tr><td><p>AWS SDK for Java</p></td><td><p>2.17.148</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Upgraded the Jackson Core library from com.fasterxml.jackson.core:jackson-core:2.14.1 to com.fasterxml.jackson.core:jackson-core:2.15.0.</p></div></div></td><td><div><div><p>W-12665857</p></div></div></td></tr><tr><td><div><div><p>Upgraded the Netty Codec library from io.netty:netty-codec:4.1.72.Final to io.netty:netty-codec:4.1.92.Final.</p></div></div></td><td><div><div><p>W-12665444</p></div></div></td></tr></tbody></table>

## 6.1.3

**April 18, 2023**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.3.0 or later</p></td></tr><tr><td><p>AWS SDK for Java</p></td><td><p>2.17.148</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Amazon S3 Connector no longer fails with Checksum error when downloading large files with low bandwidth.</p></div></div></td><td><div><div><p>W-12630308</p></div></div></td></tr></tbody></table>

## 6.1.2

**April 14, 2023**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.3.0 or later</p></td></tr><tr><td><p>AWS SDK for Java</p></td><td><p>2.17.148</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Amazon S3 Connector no longer creates a build-up of threads.</p></div></div></td><td><div><div><p>W-12637960</p></div></div></td></tr></tbody></table>

## 6.1.1

**February 22, 2023**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.3.0 or later</p></td></tr><tr><td><p>AWS SDK for Java</p></td><td><p>2.17.148</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Amazon S3 Connector incorrectly threw the <code>MULE_UNKNOWN</code> error type. Now, the connector throws the <code>REQUEST_TIMEOUT</code> error type.</p></div></div></td><td><div><div><p>W-12521306</p></div></div></td></tr></tbody></table>

## 6.1.0

**January 31, 2023**

### What’s New

- The **Create Object Presigned Url** operation is once again available.

- The **Content MD5** field is once again available for the **Put Object**, **Put Object ACL**, and
  **Upload Part** operations.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.3.0 or later</p></td></tr><tr><td><p>AWS SDK for Java</p></td><td><p>2.17.148</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

## 6.0.3

**November 22, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.3.0 or later</p></td></tr><tr><td><p>AWS SDK for Java</p></td><td><p>2.17.148</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Streaming capabilities for the <strong>Get Object</strong> and <strong>Put Object</strong> operations are now improved to avoid memory leaks with large files.</p></div></div></td><td><div><div><p>W-11900293</p></div></div></td></tr></tbody></table>

## 6.0.2

**October 26, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.3.0 or later</p></td></tr><tr><td><p>AWS SDK for Java</p></td><td><p>2.17.148</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The <strong>On New Object</strong> and <strong>On Deleted Object</strong> sources now initialize as expected.</p></div></div></td><td><div><div><p>W-11697870</p></div></div></td></tr><tr><td><div><div><p>The connector no longer duplicates query parameters in HTTP requests to AWS.</p></div></div></td><td><div><div><p>W-11754732</p></div></div></td></tr><tr><td><div><div><p>The <code>com.fasterxml.jackson.core:jackson-databind:2.13.2.2</code> is updated to <code>com.fasterxml.jackson.core:jackson-databind:2.13.4.2</code> to address reported security vulnerabilities.</p></div></div></td><td><div><div><p>W-11853408</p></div></div></td></tr></tbody></table>

## 6.0.1

**August 10, 2022**

### What’s New

- The netty-io:netty-handler dependency is now excluded to address a security vulnerability.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.3.0 or later</p></td></tr><tr><td><p>AWS SDK for Java</p></td><td><p>2.17.148</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The netty-io:netty-handler dependency is now excluded to address a security vulnerability.</p></div></div></td><td><div><div><p>W-11515673</p></div></div></td></tr></tbody></table>

## 6.0.0

**August 1, 2022**

### What’s New

- This connector is now migrated to AWS SDK for Java 2.x. For more information, refer to
  [Upgrading and Migrating Amazon S3 Connector to Version 6.x](https://docs.mulesoft.com/amazon-s3-connector/latest/amazon-s3-connector-upgrade-migrate).

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.3.0 or later</p></td></tr><tr><td><p>AWS SDK for Java</p></td><td><p>2.17.148</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

## 5.8.4

**August 9, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>AWS SDK for Java</p></td><td><p>1.12.261</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The <strong>Custom STS Endpoint</strong> field is now accessible in the UI and in the XML.</p></div></div></td><td><div><div><p>W-11507468</p></div></div></td></tr></tbody></table>

## 5.8.3

**August 4, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>AWS SDK for Java</p></td><td><p>1.12.261</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### What’s New

- AWS SDK version is upgraded to `1.12.261` to address a reported security vulnerability.

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>AWS SDK version is upgraded to <code>1.12.261</code> to address a reported security vulnerability.</p></div></div></td><td><div><div><p>W-11454665</p></div></div></td></tr><tr><td><div><div><p>The <strong>Get Object</strong> operation now processes large files successfully.</p></div></div></td><td><div><div><p>W-11469263</p></div></div></td></tr><tr><td><div><div><p>AWS error types with spaces in the name no longer cause <code>MULE:UNKNOWN</code> errors because they are now parsed correctly.</p></div></div></td><td><div><div><p>W-11538480</p></div></div></td></tr></tbody></table>

## 5.8.2

**July 13, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>AWS SDK for Java</p></td><td><p>1.11.969</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The <strong>On New Object</strong> source now works as expected when specifying <strong>Bucket Name</strong> as <code>bucketname/foldername</code>.</p></div></div></td><td><div><div><p>W-11307008</p></div></div></td></tr></tbody></table>

## 5.8.1

**April 7, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>AWS SDK for Java</p></td><td><p>1.11.969</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Fixed reported security vulnerabilities by upgrading the Jackson Databind library from <code>com.fasterxml.jackson.core:jackson-databind:2.13.1</code> to <code>com.fasterxml.jackson.core:jackson-databind:2.13.2.2</code>.</p></div></div></td><td><div><div><p>W-10920484</p></div></div></td></tr></tbody></table>

## 5.8.0

**January 17, 2022**

### What’s New

- Added the **Notification Queue Name** and **Notification Configuration Name** parameters in the
  **On Deleted Object** and **On New Object** sources, which support custom notification
  configuration specified in the S3 console.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>AWS SDK for Java</p></td><td><p>1.11.969</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

## 5.7.4

**January 11, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>AWS SDK for Java</p></td><td><p>1.11.969</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Updated the <code>com.fasterxml.jackson.core</code> library to 2.13.1 to address security vulnerabilities.</p></div></div></td><td><div><div><p>CONN-9809</p></div></div></td></tr></tbody></table>

## 5.7.3

**November 15, 2021**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>AWS SDK for Java</p></td><td><p>1.11.969</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Upgraded the <code>com.google.code.gson</code> library due to a security vulnerability.</p></div></div></td><td><div><div><p>CONN-9251</p></div></div></td></tr></tbody></table>

## 5.7.2

**September 9, 2021**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1 and later</p></td></tr><tr><td><p>AWS SDK for Java</p></td><td><p>1.11.969</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>The exception handler incorrectly wrapped errors to the <code>MULE:ANY</code> error type. Now, errors occur without any modification or wrapping.</p></td><td><p>CONN-8787</p></td></tr></tbody></table>

## 5.7.1

**August 10, 2021**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1 and later</p></td></tr><tr><td><p>AWS SDK for Java</p></td><td><p>1.11.969</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

- Using a bucket name with the `/` character on the **On New Object** source threw an error.
  (SE-22096)

## 5.7.0

**March 30, 2021**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1 and later</p></td></tr><tr><td><p>AWS SDK for Java</p></td><td><p>1.11.969</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Features

- Added support for custom domain endpoints to provide Amazon Virtual Private Cloud (VPC) feature
  utilization.

- Upgraded the Amazon SDK for Java dependency to version 1.11.969.

### Fixed Issues

- None

### Known Issues

- None

## 5.6.6

**February 11, 2021**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1 and later</p></td></tr><tr><td><p>AWS SDK for Java</p></td><td><p>1.11.946</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Features

Upgraded the Amazon SDK for Java dependency to version 1.11.946.

### Fixed Issues

- Fixed the issue that caused excessive warnings in logs about duplicate dependencies during
  connector initialization in Anypoint Studio. (SE-19197)

- Removed the vulnerabilities caused by the Jackson Dataformat: CBOR library. (CONN-7656)

### Known Issues

- None

## 5.6.5

**Januray 27, 2021**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1 and later</p></td></tr><tr><td><p>AWS SDK for Java</p></td><td><p>1.11.816</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Features

- None

### Fixed Issues

- The `Resetting to invalid mark` error message was not descriptive. (SE-19202)

- The reconnection strategy did not work properly for some S3 operations.

- The List Objects operation failed with an `AuthorizationHeaderMalformed` error. (SE-19271)

### Known Issues

- None

## 5.6.4

**October 29, 2020**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1 and later</p></td></tr><tr><td><p>AWS SDK for Java</p></td><td><p>1.11.816</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Features

- None

### Fixed Issues

- When using the **Upload Part** operation, some of the uploads failed with the error
  `Resetting to invalid mark`. (SE-18217)

### Known Issues

- The provided fix for SE-18217 might not work with all types of repeatable and non-repeatable
  streams.

## 5.6.3

**October 22, 2020**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1 and later</p></td></tr><tr><td><p>AWS SDK for Java</p></td><td><p>1.11.816</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Features

- Multiple libraries have been updated to the latest versions.

### Fixed Issues

- None

## 5.6.2

**September 10, 2020**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>AWS SDK for Java</p></td><td><p>1.11.816</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Features

Upgraded the following dependencies to the latest version (SE-17545):

- Apache Commons IO library dependency to 2.7

### Fixed Issues

- Exception `java.lang.IllegalStateException: Connection pool shut down` didn’t trigger a
  reconnection. This exception now triggers a reconnection as configured. (SE-17545)

## 5.6.1

July 10, 2020

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>AWS SDK for Java</p></td><td><p>1.11.816</p></td></tr></tbody></table>

### Features

- Upgraded the Amazon SDK for Java dependency to version 1.11.816.

### Fixed Issues

- None.

## 5.6.0

February 20, 2020

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>AWS SDK for Java</p></td><td><p>1.11.649</p></td></tr></tbody></table>

### Features

- Added support for range headers. (CONN-4629)

- Added support for all Amazon Web Services (AWS) regions. (CONN-4631)

### Fixed Issues

- None

## 5.5.0

December 17, 2019

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>AWS SDK for Java</p></td><td><p>1.11.649</p></td></tr></tbody></table>

### Features

- Added the Session Token field to support the use of AWS temporary credentials. (SE-14206)

### Fixed Issues

- None

## 5.4.0

**October 30, 2019**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>AWS SDK for Java</p></td><td><p>1.11.649</p></td></tr></tbody></table>

### Features

- Implemented support for TLS configuration. (CONN-3628)

### Fixed Issues

- None

## 5.3.8

**October 24, 2019**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>AWS SDK for Java</p></td><td><p>1.11.649</p></td></tr></tbody></table>

### Features

- None

### Fixed Issues

- Upgraded AWS SDK in `aws-commons` for the S3 Connector to 1.11.649. (CONN-3773)

- S3 Connector proxy issue. (SE-13307)

- Proxy configuration not honored in the S3 Connector. (SE-13567)

## 5.3.7

**September 5, 2019**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>AWS SDK for Java</p></td><td><p>1.11.604</p></td></tr></tbody></table>

### Features

- None

### Fixed Issues

- Amazon S3 Connector did not refresh the token when using a role-based connection. (SE-12983)

## 5.3.6

**August 9, 2019**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.0 and later</p></td></tr><tr><td><p>AWS SDK for Java</p></td><td><p>1.11.604</p></td></tr></tbody></table>

### Features

- Upgraded the Amazon SDK for Java dependency to version 1.11.604.

### Fixed Issues

- None.

## 5.3.5

**July 31, 2019**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.0 and later</p></td></tr><tr><td><p>AWS SDK for Java</p></td><td><p>1.11.594</p></td></tr></tbody></table>

### Features

- None.

### Fixed Issues

- Error types included in the connector were not compatible with the error mapping format used by
  the Mule runtime engine. This caused a deployment failure. You can now use the connector’s error
  mapping. \[CONN-1247\]

## 5.3.4

**July 26, 2019**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.0 and later</p></td></tr><tr><td><p>AWS SDK for Java</p></td><td><p>1.11.594</p></td></tr></tbody></table>

### Features

- None.

### Fixed Issues

- Connector did not allow users to configure the URL for S3 compatible storage. Users can now use
  the new `S3 Compatible Storage URL` parameter to configure the URL for S3 compatible storage.
  \[SE-10846\]

## 5.3.3

**July 11, 2019**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.0 and later</p></td></tr><tr><td><p>AWS SDK for Java</p></td><td><p>1.11.515</p></td></tr></tbody></table>

### Features

- None.

### Fixed Issues

- Connector was not displaying tool tips for the parameters when configuring a connection.
  \[CONN-2685\]

## 5.3.2

**June 3, 2019**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.0 and later</p></td></tr><tr><td><p>AWS SDK for Java</p></td><td><p>1.11.515</p></td></tr></tbody></table>

### Features

- None.

### Fixed Issues

- Connector was unable to work with the lowercase region values or region values containing dashes.
  \[CONN-1942\]

## 5.3.1

**May 8, 2019**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.0 and later</p></td></tr><tr><td><p>AWS SDK for Java</p></td><td><p>1.11.515</p></td></tr></tbody></table>

### Features

- None.

### Fixed Issues

- Connection to S3 no longer requires `s3:ListAllMyBuckets` permission. \[SE-11434\]

## 5.3.0

**April 9, 2019**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.0 and later</p></td></tr><tr><td><p>AWS SDK for Java</p></td><td><p>1.11.515</p></td></tr></tbody></table>

### Features

- Added support for connecting to new AWS region endpoints.

- Connector now supports latest Amazon S3 storage classes: S3 Intelligent-Tiering, S3 Standard-IA,
  S3 One Zone-IA. (SE-11149)

### Fixed Issues

- None.

## 5.2.1

**February 25, 2019**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.0 and later</p></td></tr><tr><td><p>AWS SDK for Java</p></td><td><p>1.11.79</p></td></tr></tbody></table>

### Features

- None.

### Fixed Issues

- The connector was unable to properly stream large files to DataWeave. By adding the content length
  value as a message attribute, this issue was fixed.

- Test connection functionality did not work properly and is now fixed.

## 5.2.0

**August 16, 2018**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.0 and later</p></td></tr><tr><td><p>AWS SDK for Java</p></td><td><p>1.11.79</p></td></tr></tbody></table>

### Features

- **Triggers** - You can now start a flow with the Amazon S3 Connector every time an object of a
  specific type is created, updated, or deleted.

### Fixed Issues

- None.

## 5.1.1

**May 7, 2018**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.0 or later</p></td></tr><tr><td><p>AWS SDK for Java</p></td><td><p>1.11.79</p></td></tr></tbody></table>

### Features

- None.

### Fixed Issues

The connector identified on the create object operation the content length of 0/null as the content
having 0 as content length. It has now changed to have it as null.

## 5.1.0

**February 21, 2018**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.0 or later</p></td></tr><tr><td><p>AWS SDK for Java</p></td><td><p>1.11.79</p></td></tr></tbody></table>

### Features

- None.

### Fixed Issues

AWS connectors shared a common library for the supported region endpoints that caused an issue when
two different AWS connectors were used in a Mule app.

## See Also

- [Salesforce Help](https://help.salesforce.com)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)

- [Known Issues](https://help.salesforce.com/s/issues)
