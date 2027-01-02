---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 97f6da6c3e13c6502ebeebd6d6fbd826882ccd8fdf7246e470f33d46bce3c74b
title: VM Connector Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/connector/connector-vm.md
canonical_url: https://docs.mulesoft.com/release-notes/connector/connector-vm
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 1471bc948eb9fe759bba8fd70b5fd18491245e7a53175233a4fb1d9d8c95c404
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# VM Connector Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Support Category:
[Select](https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/legal/Agreements/versioning-back-support-policy.pdf)

Anypoint Connector for VM enables communication between apps or within an app through asynchronous
queues. The asynchronous queues can be either transient or persistent.

This connector is pre-installed in Anypoint Studio 7 and later.

Guide: [VM Connector User Guide](https://docs.mulesoft.com/vm-connector/latest/)

## 2.0.5

**December 4, 2026**

### What’s New

- This release includes internal improvements for code quality and performance.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

## 2.0.4

**October 27, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>The <strong>Queue Name</strong> dropdown no longer shows <code>No data</code> at design time. It lists the queues defined in the VM configuration.</p></td><td><p>W-22058321</p></td></tr></tbody></table>

## 2.0.3

**September 4, 2026**

### What’s New

- This release includes general security fixes.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

## 2.0.2

**July 28, 2026**

### What’s New

- This connector version requires Mule runtime 4.6.22 or later if you’re using Mule 4.6.x, or Mule
  runtime 4.9.9 or later if you’re using Mule 4.9.x. If you prefer not to upgrade your Mule runtime,
  use the connector version released immediately after this one.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

## 2.0.1

**December 15, 2023**

### What’s New

- This connector is now compatible with Java 17.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

## 2.0.0

**July 18, 2018**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.0 and later</p></td></tr><tr><td><p>JDK</p></td><td><p>8</p></td></tr></tbody></table>

### Features

The main difference between this version and previous versions is how the `publish-consume`
operation manages errors:

- In previous versions, if the flow at the receiving end failed, the operation failed with a
  `VM:QUEUE_TIMEOUT` error.

- In this version, a `VM:PUBLISH_CONSUMER_FLOW_ERROR` is thrown instead, signaling the difference
  between a timeout and an actual failure.

It’s still possible for the `publish-consume` operation to fail with a timeout error if the
receiving flow doesn’t fail, but also doesn’t respond in time.

### Fixed Issues

- `validateNoListenerOnQueue` failed with a null pointer exception (NPE) when generating the error
  message. (MULE-15236)

- Listener did not send a response when an error occurred in the flow. (MULE-15217)

- `publish-consume` with transactions was broken. (MULE-15214)

## 1.1.1

**March 14, 2018**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1 and later</p></td></tr><tr><td><p>JDK</p></td><td><p>8</p></td></tr></tbody></table>

### Fixed Issues

- Added summary to parameters in `Queue Descriptors` and fixed metadata issues with attributes.
  (MULE-14701)

## 1.1.0

**January 27, 2018**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1 and later</p></td></tr><tr><td><p>JDK</p></td><td><p>8</p></td></tr></tbody></table>

### Features

This release includes the following features:

- Added support for message correlation.

- Added hinting of available queues in Listener.

### Fixed Issues

- VM Connector exported internal classes. (MULE-14444)

## 1.0.0

**November 18, 2017**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.0 and later</p></td></tr><tr><td><p>JDK</p></td><td><p>8</p></td></tr></tbody></table>

## See Also

- [Salesforce Help](https://help.salesforce.com)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)

- [Known Issues](https://help.salesforce.com/s/issues)
