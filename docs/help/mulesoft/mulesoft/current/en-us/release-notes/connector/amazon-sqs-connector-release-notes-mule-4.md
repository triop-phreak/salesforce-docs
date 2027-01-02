---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 0f119ab48a94c8d96854975ff54a4f45ecd819525b334abae7bc487c0ed94b82
title: Amazon SQS Connector Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/connector/amazon-sqs-connector-release-notes-mule-4.md
canonical_url: https://docs.mulesoft.com/release-notes/connector/amazon-sqs-connector-release-notes-mule-4
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 87ead97aa69d5b0c0f00bc477824c6458d4e5cb4f42ce0e82f4e64e67f4d4bad
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# Amazon SQS Connector Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Support Category:
[Select](https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/legal/Agreements/versioning-back-support-policy.pdf)

Anypoint Connector for Amazon SQS (SQS Connector) provides an easy way to interface with the Amazon
SQS API, allowing users to manage SQS queueing services without having to interact with the API
directly.

Starting with SQS Connector v.4.0.0, the connector is licensed commercially with Anypoint Platform
in the Select support category. Prior versions remain freely available to the community.

Guide: [Amazon SQS Connector](https://docs.mulesoft.com/amazon-sqs-connector/latest/)  
Reference: [Amazon SQS Connector Reference](https://docs.mulesoft.com/amazon-sqs-connector/latest/amazon-sqs-connector-reference)

## 5.12.14

**December 10, 2026**

### What’s New

- This release includes internal improvements for code quality and performance.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Amazon SQS REST API</p></td><td><p>v2</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>AWS SDK</p></td><td><p>2.59.15</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The AWS SDK is upgraded to version 2.59.15.</p></li><li><p>The <code>jackson</code> libraries are upgraded to version 2.23.0.</p></li><li><p>The <code>common-lang3</code> library is upgraded to version 3.22.0.</p></li><li><p>The <code>netty</code> library is upgraded to version 4.2.22.Final.</p></li></ul></div></div></td><td><div><div><p>W-25191773</p></div></div></td></tr></tbody></table>

## 5.12.13

**November 12, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Amazon SQS REST API</p></td><td><p>v2</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>AWS SDK</p></td><td><p>2.55.6</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The connector now connects to Amazon SQS in Mule 4.9.x environments when using the default AWS credentials provider chain with Web Identity credentials, including IAM roles for service accounts (IRSA) in Amazon Elastic Kubernetes Service (EKS). The connector uses the compatible Apache HttpClient 4 (HC4) implementation instead of Apache HttpClient 5 (HC5).</p></div></div></td><td><div><div><p>W-24455570</p></div></div></td></tr></tbody></table>

## 5.12.12

**September 30, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Amazon SQS REST API</p></td><td><p>v2</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>AWS SDK</p></td><td><p>2.55.6</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The AWS SDK version is upgraded to 2.55.6 to address reported security vulnerabilities.</p></div></div></td><td><div><div><p>W-24311855, W-24311853, W-24311856, W-24311857</p></div></div></td></tr></tbody></table>

## 5.12.11

**September 25, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Amazon SQS REST API</p></td><td><p>v2</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>AWS SDK</p></td><td><p>2.55.3</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The AWS SDK version is upgraded to 2.55.3.</p></li><li><p>The <code>io.netty</code> libraries are upgraded to version 4.2.18.Final.</p></li><li><p>The Jackson library is upgraded to version 2.22.3.</p></li></ul></div></div></td><td><div><div><p>W-24161073, W-24277469</p></div></div></td></tr></tbody></table>

## 5.12.10

**September 21, 2026**

### What’s New

- This release includes general security fixes.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Amazon SQS REST API</p></td><td><p>v2</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>AWS SDK</p></td><td><p>2.50.3</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The <strong>Receive messages</strong> source now resumes message consumption after a transient AWS outage, instead of remaining stopped with repeating <code>IllegalStateException: Connection pool shut down</code> errors until you restart the application.</p></div></div></td><td><div><div><p>W-22815847</p></div></div></td></tr></tbody></table>

## 5.12.9

**August 5, 2026**

### What’s New

- This connector version requires Mule runtime 4.6.22 or later if you’re using Mule 4.6.x, or Mule
  runtime 4.9.9 or later if you’re using Mule 4.9.x. If you prefer not to upgrade your Mule runtime,
  use the connector version released immediately after this one.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Amazon SQS REST API</p></td><td><p>v2</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>AWS SDK</p></td><td><p>2.50.3</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The AWS SDK for Java v2 library is upgraded to version 2.50.3.</p></li><li><p>The Amazon SQS Java Extended Client Library is upgraded to version 2.1.3.</p></li><li><p>The Jackson library is upgraded to version 2.22.1.</p></li><li><p>The Apache Commons Codec library is upgraded to version 1.22.1.</p></li></ul></div></div></td><td><div><div><p>W-23657991</p></div></div></td></tr></tbody></table>

## 5.12.8

**June 19, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Amazon SQS REST API</p></td><td><p>v2</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>AWS SDK</p></td><td><p>2.46.13</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The <strong>Receive messages</strong> source no longer dispatches messages after receiving a stop signal during graceful shutdown. This change prevents silent in-flight message loss when the source is stopped while actively processing messages.</p></div></div></td><td><div><div><p>W-22953753</p></div></div></td></tr><tr><td><div><div><p>The AWS SDK version is upgraded to 2.46.13.</p></div></div></td><td><div><div><p>W-22899717</p></div></div></td></tr></tbody></table>

## 5.12.7

**June 15, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Amazon SQS REST API</p></td><td><p>v2</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>AWS SDK</p></td><td><p>2.46.8</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The AWS SDK version is upgraded to 2.46.8.</p></li><li><p>The <code>commons-codec</code> library is upgraded to version 1.22.0.</p></li><li><p>The <code>commons-io</code> library is upgraded to version 2.22.0.</p></li><li><p>The <code>jackson-core</code> library is upgraded to version 2.22.0.</p></li><li><p>The <code>jackson-databind</code> library is upgraded to version 2.22.0.</p></li><li><p>The <code>netty-handler</code>, <code>netty-codec</code>, <code>netty-codec-http</code>, <code>netty-codec-http2</code>, <code>netty-transport</code>, <code>netty-common</code>, <code>netty-buffer</code>, <code>netty-resolver</code>, <code>netty-transport-classes-epoll</code>, and <code>netty-transport-native-unix-common</code> libraries are upgraded to version 4.1.135.Final.</p></li></ul></div></div></td><td><div><div><p>W-22807398</p></div></div></td></tr></tbody></table>

## 5.12.6

**May 25, 2026**

### What’s New

- The **Large Payload Support** object type now includes the new optional **S3 Key Prefix** field.
  You can set this field to propagate to the underlying extended SQS client and use it as a prefix
  for keys created in the configured S3 bucket. This allows you to isolate connector-managed
  payloads under a dedicated path within a shared bucket.

  For more information, refer to
  [Large Payload Support](https://docs.mulesoft.com/amazon-sqs-connector/latest/amazon-sqs-connector-reference#LargePayloadSupport).

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Amazon SQS REST API</p></td><td><p>v2</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>AWS SDK</p></td><td><p>2.42.19</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The <code>403 Forbidden</code> error no longer occurs when attempting to send data to specific S3 folder paths using AWS SDK v2.</p></div></div></td><td><div><div><p>W-22315198</p></div></div></td></tr></tbody></table>

## 5.12.5

**April 5, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Amazon SQS REST API</p></td><td><p>v2</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>AWS SDK</p></td><td><p>2.42.19</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The <strong>Receive messages</strong> source now performs initial validation of the queue URL. If the validation fails, the source stops running. To enable queue URL validation, ensure that the IAM role includes an additional policy granting the <code>sqs:GetQueueAttributes</code> permission.</p></div></div></td><td><div><div><p>W-21227083</p></div></div></td></tr><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The AWS SDK version is upgraded to 2.42.19.</p></li><li><p>The <code>commons-codec</code> library is upgraded to version 1.21.0.</p></li><li><p>The <code>jackson-core</code> library is upgraded to version 2.21.2.</p></li><li><p>The <code>jackson-databind</code> library is upgraded to version 2.21.2.</p></li><li><p>The <code>jackson-dataformat-cbor</code> library is upgraded to version 2.21.2.</p></li><li><p>The <code>netty-codec-http</code> library is upgraded to version 4.1.132.Final.</p></li><li><p>The <code>netty-codec-http2</code> library is upgraded to version 4.1.132.Final.</p></li><li><p>The <code>netty-handler</code> library is upgraded to version 4.2.10.Final.</p></li></ul></div></div></td><td><div><div><p>W-21227083</p></div></div></td></tr></tbody></table>

## 5.12.4

**January 6, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Amazon SQS REST API</p></td><td><p>v2</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>AWS SDK</p></td><td><p>2.40.16</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The AWS SDK version is upgraded to 2.40.16.</p></li><li><p>The <code>amazon-sqs-java-extended-client-lib</code> library is upgraded to version 2.1.2.</p></li></ul></div></div></td><td><div><div><p>W-19578816</p></div></div></td></tr></tbody></table>

## 5.12.3

**December 4, 2025**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Amazon SQS REST API</p></td><td><p>v2</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>AWS SDK</p></td><td><p>2.35.3</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The <strong>Receive messages</strong> source now correctly consumes and processes messages present in the queue immediately after starting up.</p></div></div></td><td><div><div><p>W-20237992</p></div></div></td></tr></tbody></table>

## 5.12.2

**November 8, 2025**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Amazon SQS REST API</p></td><td><p>v2</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>AWS SDK</p></td><td><p>2.35.3</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>In the <strong>Receive messages</strong> source, the <strong>Start delay time unit</strong> field is renamed to <strong>Time unit</strong>, and its default value is changed from <code>SECONDS</code> to <code>MILLISECONDS</code>.</p></div></div></td><td><div><div><p>W-20132431</p></div></div></td></tr><tr><td><div><div><p>These libraries are upgraded to address reported security vulnerabilities:</p></div><div><ul><li><p>The AWS SDK version is upgraded to 2.35.3.</p></li><li><p>The <code>netty-codec</code> library is upgraded to version 4.1.126.Final.</p></li><li><p>The <code>netty-codec-http</code> library is upgraded to version 4.1.126.Final.</p></li><li><p>The <code>netty-codec-http2</code> library is upgraded to version 4.1.126.Final.</p></li><li><p>The <code>jackson-core</code> library is upgraded to version 2.16.0.</p></li><li><p>The <code>netty-handler</code> library is upgraded to version 4.2.0.Final.</p></li></ul></div></div></td><td><div><div><p>W-20133902</p></div></div></td></tr></tbody></table>

## 5.12.1

**August 24, 2025**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Amazon SQS REST API</p></td><td><p>v2</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>AWS SDK</p></td><td><p>2.31.16</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>Amazon SQS Connector now includes new validation for the queue name in the <strong>Receive messages</strong> source.</p></td><td><p>W-19165767</p></td></tr></tbody></table>

## 5.12.0

**August 5, 2025**

### What’s New

- Amazon SQS Connector now supports passing an external ID in Role-based authentication.

- In the **Receive messages** source, the **Time unit** field is renamed to **Start delay time
  unit**, and its default value is changed from `MILLISECONDS` to `SECONDS`.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Amazon SQS REST API</p></td><td><p>v2</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>AWS SDK</p></td><td><p>2.31.16</p></td></tr></tbody></table>

## 5.11.15

**April 13, 2025**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Amazon SQS REST API</p></td><td><p>v2</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>AWS SDK</p></td><td><p>2.31.16</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>The AWS SDK is now upgraded to version 2.31.16.</p></td><td><p>W-18242119</p></td></tr><tr><td><p>The <code>netty-common</code> library is upgraded to version 4.1.118.Final to address reported security vulnerabilities.</p></td><td><p>W-17494482</p></td></tr></tbody></table>

## 5.11.14

**June 13, 2024**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Amazon SQS REST API</p></td><td><p>v2</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>Removed the <code>MB</code> and <code>GB</code> as options from the <code>Message Size Threshold Unit</code> field.</p></td><td><p>W-13709687</p></td></tr></tbody></table>

## 5.11.13

**January 17, 2024**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Amazon SQS REST API</p></td><td><p>v2</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>The netty-handler component is upgraded from version 4.1.94.Final to 5.0.0.Alpha1.</p></td><td><p>W-14462866</p></td></tr><tr><td><p>The DOS security vulnerability in the Netty Codec Http2 no longer occurs.</p></td><td><p>W-14462881</p></td></tr><tr><td><p>The Improper Certificate Validation security vulnerability in the Netty Handler component no longer occurs.</p></td><td><p>W-14462916</p></td></tr><tr><td><p>The software.amazon.awssdk module is upgraded from version 2.20.94 to 2.23.3.</p></td><td><p>W-14462881, W-14462866, W-14462916</p></td></tr></tbody></table>

## 5.11.12

**January 15, 2024**

### What’s New

- This connector is now compatible with Java 17.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Amazon SQS REST API</p></td><td><p>v2</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

## 5.11.11

**September 29, 2023**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>Amazon SQS REST API</p></td><td><p>v2</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>The Jackson library is upgraded from version 2.15.0 to 2.15.2.</p></td><td><p>W-13844865</p></td></tr><tr><td><p>The <code>com.fasterxml.jackson.core</code> component is upgraded from version 2.14.2 to 2.15.2.</p></td><td><p>W-13844865</p></td></tr><tr><td><p>The Improper Certificate Validation security vulnerability in the Netty Handler 4.1.94.Final component is fixed.</p></td><td><p>W-13844851.</p></td></tr></tbody></table>

## 5.11.10

**July 12, 2023**

### What’s New

- The connector now uses the version 2.x of the Java SDK for AWS.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>AWS SDK for Java</p></td><td><p>2.20.94</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>The connector no longer performs operations on queues that are not in the regions for which the connector is configured.</p></td><td><p>W-12965299</p></td></tr></tbody></table>

## 5.11.9

**June 5, 2023**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>AWS SDK for Java</p></td><td><p>1.12.457</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>SQS Connector no longer lacks a proxy configuration when large payload support is enabled.</p></td><td><p>W-13314768</p></td></tr></tbody></table>

## 5.11.8

**April 28, 2023**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>AWS SDK for Java</p></td><td><p>1.12.457</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>Upgraded the following dependencies: jackson-databind and jackson-dataformat-cbor to 2.15.0, and AWS SDK to 1.12.457.</p></td><td><p>W-12669648</p></td></tr></tbody></table>

## 5.11.7

**October 25, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>AWS SDK for Java</p></td><td><p>1.12.261</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>The <code>com.fasterxml.jackson.core:jackson-databind:2.13.2.2</code> dependency is upgraded to <code>com.fasterxml.jackson.core:jackson-databind:2.13.4.2</code> to fix a security vulnerability.</p></td><td><p>W-11853419</p></td></tr></tbody></table>

## 5.11.6

**August 3, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>AWS SDK for Java</p></td><td><p>1.12.261</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>The <code>com.amazonaws:aws-java-sdk-s3</code> dependency is upgraded to <code>com.amazonaws:aws-sdk</code> (1.12.261) to fix a vulnerability.</p></td><td><p>W-11454663</p></td></tr></tbody></table>

## 5.11.5

**June 15, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>AWS SDK for Java</p></td><td><p>1.11.1019</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>The <strong>deduplicationId</strong> field now works for the <strong>Send Message Batch</strong> operation.</p></td><td><p>W-11261736</p></td></tr></tbody></table>

## 5.11.4

**April 28, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>AWS SDK for Java</p></td><td><p>1.11.1019</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>The <code>Test Connection</code> functionality now shows a <code>Test connection cannot be performed because the test queue arn parameter is not set</code> error when the value for the <strong>Test Queue ARN</strong> field is unspecified.</p></td><td><p>W-10893914</p></td></tr></tbody></table>

## 5.11.3

**April 5, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>AWS SDK for Java</p></td><td><p>1.11.1019</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>Fixed reported security vulnerabilities by upgrading the Jackson Databind library from <code>com.fasterxml.jackson.core:jackson-databind:2.13.1</code> to <code>com.fasterxml.jackson.core:jackson-databind:2.13.2.2</code>.</p></td><td><p>W-10920483</p></td></tr></tbody></table>

## 5.11.2

**January 11, 2022**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>AWS SDK for Java</p></td><td><p>1.11.1019</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>Updated the <code>com.fasterxml.jackson.core</code> library to 2.13.1 to address security vulnerabilities.</p></td><td><p>CONN-9805</p></td></tr></tbody></table>

## 5.11.1

**September 7, 2021**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>AWS SDK for Java</p></td><td><p>1.11.1019</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>The exception handler incorrectly wrapped errors to the <code>MULE:ANY</code> error type. Now, errors occur without any modification or wrapping.</p></td><td><p>CONN-8787</p></td></tr></tbody></table>

## 5.11

**June 3, 2021**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>AWS SDK for Java</p></td><td><p>1.11.1019</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

Amazon SQS Connector error types were not exported. (SE-19920)

## 5.10.1

**April 1, 2021**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>AWS SDK for Java</p></td><td><p>1.11.946</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Fixed Issues

Fixed the issues related to erratic reconnections that occurred after a message receiver failure.
(SE-19965)

## 5.10.0

**March 1, 2021**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>AWS SDK for Java</p></td><td><p>1.11.946</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Features

Added support for custom domain endpoints, such as S3, SQS, and STS, to provide Amazon Virtual
Private Cloud (VPC) feature utilization.

## 5.9.1

**February 11, 2021**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1 and later</p></td></tr><tr><td><p>AWS SDK for Java</p></td><td><p>1.11.946</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Features

Upgraded the Amazon SDK for Java dependency to version 1.11.946.

### Fixed Issues

Removed the vulnerabilities caused by the Jackson Dataformat: CBOR library. (CONN-7656)

## 5.9.0

**January 14, 2021**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1 and later</p></td></tr><tr><td><p>AWS SDK for Java</p></td><td><p>1.11.816</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Features

- Added the Default Wait time and Wait time fields, which enable you to a set a polling wait time
  for the Read operation and Receive messages source. This change enables you to use long polling,
  which is now enabled by default.

- Added the Number of consuming threads field to the Receive messages source, which enables you to
  set the number of polling threads.

- The Receive messages source now behaves like a standard polling source with start delay and
  polling frequency parameters. (SE-18866)

### Fixed Issues

- None

## 5.8.1

**October 22, 2020**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1 and later</p></td></tr><tr><td><p>AWS SDK for Java</p></td><td><p>1.11.816</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Features

Upgraded Apache HttpClient to the latest version, 4.5.13.

### Fixed Issues

- None

## 5.8.0

**September 17, 2020**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>AWS SDK for Java</p></td><td><p>1.11.816</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8 and 11</p></td></tr></tbody></table>

### Features

The connector now supports sending and receiving messages with payloads up to 2GB using the Amazon
S3 service.

### Fixed Issues

- None

## 5.7.0

**August 7, 2020**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>AWS SDK for Java</p></td><td><p>1.11.816</p></td></tr><tr><td><p>Java</p></td><td><p>11</p></td></tr></tbody></table>

### Features

- The connector now supports the deduplicationId attribute when sending messages to the FIFO queue.

### Fixed Issues

- None

## 5.6.1

**July 28, 2020**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>AWS SDK for Java</p></td><td><p>1.11.816</p></td></tr></tbody></table>

### Fixed Issues

- If you did not specify a value for the\`Test Queue Arn\` field when using the `Test Connection`
  functionality, the test connection failed and an error displayed in the console when the
  associated operation was invoked". (CONN-6570)  
  Now, you still must specify a value for the `Test Queue Arn` field when you test the connection.
  However, if you don’t specify this value, the console displays a warning instead of an error when
  the associated operation is invoked, and the connection validation is not performed.

- Some of the operations did not take into account the default global queue URL in the
  configuration. This is now fixed, and you can use the default global queue URL for all the
  operations.

## 5.6.0

**July 8, 2020**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>AWS SDK for Java</p></td><td><p>1.11.816</p></td></tr></tbody></table>

### Features

- The connector now supports running on all cluster nodes by default. This behavior was present in
  version 5.4.3, but it was accidentally removed in version 5.5.0. For this reason, version 5.5.0 is
  deprecated. (SE-16536)  
  For information about how to run on the primary node only, see
  [Upgrade to Version 5.6](https://docs.mulesoft.com/amazon-sqs-connector/latest/amazon-sqs-connector-upgrade-migrate).

### Fixed Issues

- None.

## 5.5.0 (Deprecated)

**Janaury 28, 2020**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>AWS SDK for Java</p></td><td><p>1.11.649</p></td></tr></tbody></table>

### Features

- Added the Session Token field to support the use of Amazon AWS temporary credentials. (CONN-4525)

### Fixed Issues

- None.

## 5.4.3

**November 25, 2019**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>AWS SDK for Java</p></td><td><p>1.11.649</p></td></tr></tbody></table>

### Features

- None.

### Fixed Issues

- Metadata for the `Get queue attributes` operation returned plain text type. It now returns the
  application java type. (SE-13914)

## 5.4.2

**October 23, 2019**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>AWS SDK for Java</p></td><td><p>1.11.649</p></td></tr></tbody></table>

### Features

- Upgraded the Amazon SDK for Java dependency to version 1.11.649.

### Fixed Issues

- None.

## 5.4.1

**October 2, 2019**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>AWS SDK for Java</p></td><td><p>1.11.604</p></td></tr></tbody></table>

### Features

- None.

### Fixed Issues

- Changed the name of the `Receivemessages` operation to `Receive messages`. \[CONN-3394\]

## 5.4.0

**August 26, 2019**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>AWS SDK for Java</p></td><td><p>1.11.604</p></td></tr></tbody></table>

### Features

- Upgraded Amazon SDK dependencies to the latest version.

### Fixed Issues

- Error types included in the connector were not compatible with the error mapping format used by
  Mule. This caused a deployment failure. You can now use the connector’s error mapping.
  \[CONN-1247\]

- **Test Connection** did not work when the correct SQS queue ARN was entered. \[CONN-2947\]

## 5.3.2

**July 30, 2019**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.0 and later</p></td></tr><tr><td><p>AWS SDK for Java</p></td><td><p>1.11.515</p></td></tr></tbody></table>

### Features

- None.

### Fixed Issues

- The test connection issue has been fixed. (CONN-923)

## 5.3.1

**June 21, 2019**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.0 and later</p></td></tr><tr><td><p>AWS SDK for Java</p></td><td><p>1.11.515</p></td></tr></tbody></table>

### Features

- None.

### Fixed Issues

- Receive message source did not use the default global queue URL when the queue URL was not
  specified. Therefore, an error was thrown after the application deployed. \[SE-12178\]

## 5.3.0

**April 16, 2019**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.0 and later</p></td></tr><tr><td><p>AWS SDK for Java</p></td><td><p>1.11.515</p></td></tr></tbody></table>

### Features

- Added support for connecting to new AWS region endpoints.

### Fixed Issues

- None.

## 5.2.1

**February 22, 2019**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.0 and later</p></td></tr><tr><td><p>AWS SDK for Java</p></td><td><p>1.11.79</p></td></tr></tbody></table>

### Features

- None.

### Fixed Issues

- In earlier versions, when Amazon SQS threw an error, SQS listener stopped working. Now the
  reconnect process for the listener is triggered in such case.

## 5.2.0

**August 28, 2018**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.0 and later</p></td></tr><tr><td><p>AWS SDK for Java</p></td><td><p>1.11.79</p></td></tr></tbody></table>

### Features

- None.

### Fixed Issues

- The issue where this connector threw java.lang.UnsupportedOperationException for
  sqs:delete-message-batch has been fixed.

## 5.1.1

**May 3, 2018**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.0 and later</p></td></tr><tr><td><p>AWS SDK for Java</p></td><td><p>1.11.79</p></td></tr></tbody></table>

### Features

- None.

### Fixed Issues

Receive Message Source was failing to retrieve the Messages on the Queue rendering it useless. This
version fixes this by making it work using an asynchronous client.

## 5.1.0

**February 21, 2018**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.0 and later</p></td></tr><tr><td><p>AWS SDK for Java</p></td><td><p>1.11.79</p></td></tr></tbody></table>

### Features

- None.

### Fixed Issues

AWS connectors shared a common library for the supported region endpoints that caused an issue when
two different AWS connectors were used in a Mule app. This version fixes this issue.

## 5.0.0

**November 18, 2017**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.0.x and later</p></td></tr><tr><td><p>AWS SDK for Java</p></td><td><p>1.11.79</p></td></tr></tbody></table>

### Features

- Migrated to Mule 4.

### Fixed Issues

- None.

## See Also

- [Salesforce Help](https://help.salesforce.com)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)

- [Known Issues](https://help.salesforce.com/s/issues)
