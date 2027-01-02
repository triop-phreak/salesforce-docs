---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: b686ccbfd6bc379cffcdda59b1f387526877adc3ceabe7064cfa71ed11a68bf4
title: Amazon Kinesis Connector Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/connector/amazon-kinesis-connector-release-notes-mule-4.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/connector/amazon-kinesis-connector-release-notes-mule-4
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 0158ab093e310149d94814a0e6d0827506ebc5f0ccfa9870ff6533fbb982b2f3
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# Amazon Kinesis Connector Release Notes

Anypoint Connector for Amazon Kinesis Data Streams (Amazon Kinesis Data Streams Connector) provides access to standard Amazon Kinesis Data Stream operations using Anypoint Platform.

Guide: [Amazon Kinesis Connector User Guide](https://docs.mulesoft.com/amazon-kinesis-connector/latest/)

## [](#2-1-1)2.1.1

**December 7, 2026**

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Amazon-Kinesis-Client</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.4.3</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Amazon-Kinesis-Producer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.1.1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">AWS SDK for Java</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2.59.13</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">AWS STS</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2.59.13</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

<table class="tableblock frame-all grid-all" style="width: 70%;">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>These libraries are upgraded to address reported security vulnerabilities:</p>
</div>
<div class="ulist">
<ul>
<li>
<p>The AWS SDK version is upgraded to 2.59.13.</p>
</li>
<li>
<p>The AWS STS library is upgraded to version 2.59.13.</p>
</li>
<li>
<p>The <code>kinesis-producer</code> library is upgraded to version 1.1.1.</p>
</li>
<li>
<p>The <code>guava</code> library is upgraded to version 33.8.0-jre.</p>
</li>
<li>
<p>The <code>netty</code> library is upgraded to version 4.2.21.Final.</p>
</li>
<li>
<p>The <code>jackson</code> library is upgraded to version 2.23.0.</p>
</li>
<li>
<p>The <code>lz4-java</code> library is upgraded to version 1.15.0.</p>
</li>
<li>
<p>The <code>kotlin-stdlib</code> library is upgraded to version 2.4.21.</p>
</li>
<li>
<p>The <code>commons-lang3</code> library is upgraded to version 3.22.0.</p>
</li>
<li>
<p>The <code>wire-runtime</code> library is upgraded to version 7.2.2.</p>
</li>
<li>
<p>The org.json library is resolved as version 20260719 instead of 20250107 to address <code>CVE-2026-59171</code>.</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-24708338, W-24943546, W-3300013</p></td>
</tr>
</tbody>
</table>

## [](#2-1-0)2.1.0

**November 3, 2026**

### What’s New

- You can now use DataWeave expressions to configure connection fields at runtime, including the access key, secret key, region endpoint, connection and response timeouts, role ARN, external ID, role session tags, and proxy settings.

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Amazon-Kinesis-Client</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.4.3</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Amazon-Kinesis-Producer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.0.9</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">AWS SDK for Java</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2.55.12</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">AWS STS</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2.56.0</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

<table class="tableblock frame-all grid-all" style="width: 70%;">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>These libraries are upgraded to address reported security vulnerabilities:</p>
</div>
<div class="ulist">
<ul>
<li>
<p>The <code>jackson</code> library is upgraded to version 2.22.4.</p>
</li>
<li>
<p>The <code>wire-runtime</code> library is upgraded to version 7.1.2.</p>
</li>
<li>
<p>The <code>commons-collections4</code> library is pinned to version 4.6.0.</p>
</li>
<li>
<p>The <code>commons-codec</code> library is upgraded to version 1.23.0.</p>
</li>
<li>
<p>The AWS STS library is upgraded to version 2.56.0.</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-24602319, W-24708338, W-3300013</p></td>
</tr>
</tbody>
</table>

## [](#2-0-7)2.0.7

**October 15, 2026**

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Amazon-Kinesis-Client</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.4.3</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Amazon-Kinesis-Producer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.0.9</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">AWS SDK for Java</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v2.55.12</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>These libraries are upgraded to address reported security vulnerabilities:</p>
</div>
<div class="ulist">
<ul>
<li>
<p>The AWS SDK version is upgraded to 2.55.12.</p>
</li>
<li>
<p>The <code>kinesis-producer</code> library is upgraded to version 1.0.9.</p>
</li>
<li>
<p>The <code>netty</code> library is upgraded to version 4.2.19.Final.</p>
</li>
<li>
<p>The <code>guava</code> library is upgraded to version 33.7.2-jre.</p>
</li>
<li>
<p>The <code>commons-lang3</code> library is upgraded to version 3.21.0.</p>
</li>
<li>
<p>The <code>lz4-java</code> library is upgraded to version 1.12.0.</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24453006</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#2-0-6)2.0.6

**October 1, 2026**

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Amazon-Kinesis-Client</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.4.3</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Amazon-Kinesis-Producer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.0.7</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">AWS SDK for Java</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v2.55.6</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>These libraries are upgraded to address reported security vulnerabilities:</p>
</div>
<div class="ulist">
<ul>
<li>
<p>The AWS SDK version is upgraded to 2.55.6.</p>
</li>
<li>
<p>The <code>jackson</code> library is upgraded to version 2.22.3.</p>
</li>
<li>
<p>The <code>netty</code> library is upgraded to version 4.2.18.Final.</p>
</li>
<li>
<p>The <code>guava</code> library is upgraded to version 33.7.1-jre.</p>
</li>
<li>
<p>The <code>protobuf-java</code> library is upgraded to version 4.36.2.</p>
</li>
<li>
<p>The <code>commons-codec</code> library is upgraded to version 1.22.1.</p>
</li>
<li>
<p>The <code>lz4-java</code> library is upgraded to version 1.11.3.</p>
</li>
<li>
<p>The <code>avro</code> library is upgraded to version 1.12.2.</p>
</li>
<li>
<p>The <code>wire-runtime</code> library is upgraded to version 6.4.7 to address <code>CVE-2026-45799</code>.</p>
</li>
<li>
<p>The <code>kafka-clients</code> library version 3.6.1 is excluded.</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24116041, W-24259063, W-24311535, W-24311537, W-24311542, W-24311539, W-24259070, W-23988548</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#2-0-5)2.0.5

**September 4, 2026**

### What’s New

- This release includes general security fixes.

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Amazon-Kinesis-Client</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.4.3</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Amazon-Kinesis-Producer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.0.7</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">AWS SDK for Java</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v2.51.2</p></td>
</tr>
</tbody>
</table>

## [](#2-0-4)2.0.4

**August 11, 2026**

### What’s New

- This connector version requires Mule runtime 4.6.22 or later if you’re using Mule 4.6.x, or Mule runtime 4.9.9 or later if you’re using Mule 4.9.x. If you prefer not to upgrade your Mule runtime, use the connector version released immediately after this one.

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Amazon-Kinesis-Client</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.4.3</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Amazon-Kinesis-Producer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.0.7</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">AWS SDK for Java</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v2.51.2</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>These libraries are upgraded to address reported security vulnerabilities:</p>
</div>
<div class="ulist">
<ul>
<li>
<p>The AWS SDK version is upgraded to 2.51.2.</p>
</li>
<li>
<p>The Amazon Kinesis Client Library is upgraded to version 3.4.3.</p>
</li>
<li>
<p>The <code>jackson</code> library is upgraded to version 2.22.1.</p>
</li>
<li>
<p>The <code>netty</code> library is upgraded to version 4.2.17.Final.</p>
</li>
<li>
<p>The <code>guava</code> library is upgraded to version 33.6.0-jre.</p>
</li>
<li>
<p>The <code>protobuf-java</code> library is upgraded to version 4.35.1.</p>
</li>
<li>
<p>The <code>commons-io</code> library is upgraded to version 2.22.0.</p>
</li>
<li>
<p>The <code>commons-codec</code> library is upgraded to version 1.22.0.</p>
</li>
<li>
<p>The <code>kafka-clients</code> library is upgraded to version 4.3.1.</p>
</li>
<li>
<p>The <code>kotlin-stdlib</code> library is upgraded to version 2.4.10.</p>
</li>
<li>
<p>The <code>org.json</code> library is upgraded to version 20260719.</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23441645</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#2-0-3)2.0.3

**June 29, 2026**

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Amazon-Kinesis-Client</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.4.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Amazon-Kinesis-Producer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.0.7</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">AWS SDK for Java</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v2.42.1</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>These libraries are upgraded to address reported security vulnerabilities:</p>
</div>
<div class="ulist">
<ul>
<li>
<p>The <code>netty</code> library is upgraded to version 4.2.15.Final.</p>
</li>
<li>
<p>The <code>jackson</code> library is upgraded to version 2.21.4.</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22899565</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#2-0-2)2.0.2

**June 1, 2026**

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Amazon-Kinesis-Client</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.4.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Amazon-Kinesis-Producer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.0.7</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">AWS SDK for Java</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v2.42.1</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>This release includes general security fixes.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22339982</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#2-0-1)2.0.1

**March 10, 2026**

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Amazon-Kinesis-Client</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.4.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Amazon-Kinesis-Producer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.0.7</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">AWS SDK for Java</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v2.42.1</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>These libraries are upgraded to address reported security vulnerabilities:</p>
</div>
<div class="ulist">
<ul>
<li>
<p>The <code>avro</code> library is upgraded to version 1.12.1.</p>
</li>
<li>
<p>AWS SDK for Java is upgraded to version 2.42.1.</p>
</li>
<li>
<p>The <code>aws-sts</code> library is upgraded to version 2.42.1.</p>
</li>
<li>
<p>The <code>commons-codec</code> library is upgraded to version 1.21.0.</p>
</li>
<li>
<p>The <code>commons-io</code> library is upgraded to version 2.21.0.</p>
</li>
<li>
<p>The <code>commons-lang3</code> library is upgraded to version 3.20.0.</p>
</li>
<li>
<p>The <code>guava</code> library is upgraded to version 33.5.0-jre.</p>
</li>
<li>
<p>The <code>jackson-core</code> library is upgraded to version 2.21.1.</p>
</li>
<li>
<p>The <code>jackson-databind</code> library is upgraded to version 2.21.1.</p>
</li>
<li>
<p>The <code>jackson-dataformat-cbor</code> library is upgraded to version 2.21.1.</p>
</li>
<li>
<p>The <code>json</code> library is upgraded to version 20251224.</p>
</li>
<li>
<p>The <code>kafka-clients</code> library is upgraded to version 4.2.0.</p>
</li>
<li>
<p>The <code>kafka-streams</code> library is upgraded to version 4.2.0.</p>
</li>
<li>
<p>The <code>kinesis-client</code> library is upgraded to version 3.4.0.</p>
</li>
<li>
<p>The <code>kinesis-producer</code> library is upgraded to version 1.0.7.</p>
</li>
<li>
<p>The <code>kotlin-scripting-jvm</code> library is upgraded to version 2.2.21.</p>
</li>
<li>
<p>The <code>kotlin-stdlib</code> library is upgraded to version 2.2.21.</p>
</li>
<li>
<p>The <code>netty-codec</code> library is upgraded to version 4.2.10.Final.</p>
</li>
<li>
<p>The <code>netty-codec-http</code> library is upgraded to version 4.2.10.Final.</p>
</li>
<li>
<p>The <code>netty-codec-http2</code> library is upgraded to version 4.2.10.Final.</p>
</li>
<li>
<p>The <code>protobuf-java</code> library is upgraded to version 4.33.5.</p>
</li>
<li>
<p>The <code>snappy-java</code> library is upgraded to version 1.1.10.8.</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-20579488</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#2-0-0)2.0.0

**November 22, 2025**

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Amazon-Kinesis-Client</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.2.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Amazon-Kinesis-Producer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.0.6</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>These libraries are upgraded to address reported security vulnerabilities:</p>
</div>
<div class="ulist">
<ul>
<li>
<p>The <code>kinesis-client</code> library is upgraded to version 3.2.0.</p>
</li>
<li>
<p>The <code>kinesis-producer</code> library is upgraded to version 1.0.6.</p>
</li>
<li>
<p>The <code>aws-sts</code> library is upgraded to version 2.38.3.</p>
</li>
<li>
<p>The <code>aws-sdk</code> library is upgraded to version 2.38.3.</p>
</li>
<li>
<p>The <code>netty-codec-http</code> library is upgraded to version 4.2.7.Final.</p>
</li>
<li>
<p>The <code>netty-codec-http2</code> library is upgraded to version 4.2.7.Final.</p>
</li>
<li>
<p>The <code>netty-codec</code> library is upgraded to version 4.2.7.Final.</p>
</li>
<li>
<p>The <code>kafka-clients</code> library is upgraded to version 4.1.0.</p>
</li>
<li>
<p>The <code>protobuf-java</code> library is upgraded to version 4.33.0.</p>
</li>
<li>
<p>The <code>commons-lang3</code> library is upgraded to version 3.19.0.</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-18514002</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-0-24)1.0.24

**November 13, 2024**

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Amazon-Kinesis-Client</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2.3.10</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Amazon-Kinesis-Producer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0.15.10</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <strong>Checkpoint On Complete</strong> field now works for the correct sequence number for more than one batch size.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-17127106</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-0-23)1.0.23

**July 16, 2024**

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Amazon-Kinesis-Client</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2.3.10</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Amazon-Kinesis-Producer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0.15.10</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <strong>Checkpoint On Complete</strong> attribute action now occurs for the correct sequence number.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14633078</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-0-22)1.0.22

**May 9, 2024**

# What’s New

- This connector is now compatible with Java 17.

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Amazon-Kinesis-Client</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2.3.10</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Amazon-Kinesis-Producer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0.15.10</p></td>
</tr>
</tbody>
</table>

## [](#1-0-21)1.0.21

**April 8, 2024**

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 or 11</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Amazon-Kinesis-Client</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2.3.10</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Amazon-Kinesis-Producer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0.15.10</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The following libraries are upgraded to address reported security vulnerabilities:</p>
</div>
<div class="ulist">
<ul>
<li>
<p>The software.amazon.awssdk:sts library is upgraded to version 2.17.295.</p>
</li>
<li>
<p>The com.amazonaws:amazon-kinesis-producer library is upgraded to version 0.15.10.</p>
</li>
<li>
<p>The io.netty:netty-codec-http2 library is upgraded to version 4.1.108.Final.</p>
</li>
<li>
<p>The org.apache.commons:commons-compress library is upgraded to version 1.25.0.</p>
</li>
<li>
<p>The com.google.protobuf:protobuf-java library is upgraded to version 4.26.1.</p>
</li>
<li>
<p>The com.fasterxml.jackson.dataformat:jackson-dataformat-cbor library is upgraded to version 2.18.0.</p>
</li>
<li>
<p>The org.json:json library is upgraded to version 20240303.</p>
</li>
<li>
<p>The org.xerial.snappy:snappy-java library is upgraded to version 1.1.10.5.</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-15224652</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-0-20)1.0.20

**November 28, 2023**

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 or 11</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Amazon-Kinesis-Client</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2.3.10</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Amazon-Kinesis-Producer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0.14.6</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Upgraded component io.netty : netty-codec-http2 from version 4.1.96.Final to 4.1.100.Final to address reported security vulnerabilities.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14462893</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Upgraded component org.xerial.snappy : snappy-java from version 1.1.10.1 to 1.1.10.4 to address reported security vulnerabilities.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14462870</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Upgraded component org.jetbrains.kotlin : kotlin-stdlib from version 1.3.50 to 1.6.0 to address reported security vulnerabilities.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14462891</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Upgraded component org.apache.avro: avro from version 1.10.2 to 1.11.3 to address reported security vulnerabilities.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14462890</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Upgraded component com.fasterxml.jackson.core : jackson-core to address reported security vulnerabilities.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14462884</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Upgraded json library from version 20230227 to 20231013 to address reported security vulnerabilities.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14462877</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-0-19)1.0.19

**Aug 25, 2023**

### What’s New

- Upgraded Guava version from 30.1.1-jre to 32.0.1-jre
- Upgraded Snappy-java version to 1.1.10.1
- Upgraded Netty version from 4.1.91.Final to 4.1.96.Final
- Upgraded Jackson Cbor version from 2.15.0 to 2.15.2

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 or 11</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Amazon-Kinesis-Client</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2.3.10</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Amazon-Kinesis-Producer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0.14.6</p></td>
</tr>
</tbody>
</table>

## [](#1-0-18)1.0.18

**May 16, 2023**

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 or 11</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Amazon-Kinesis-Client</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2.3.10</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Amazon-Kinesis-Producer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0.14.6</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Upgraded the Jackson Core library from com.fasterxml.jackson.core:jackson-core:2.13.1 to com.fasterxml.jackson.core:jackson-core:2.15.0.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12665868</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-0-17)1.0.17

**April 18, 2023**

### What’s New

- The org.json library is upgraded to version 20230227.
- The io.netty library is upgraded to version 4.1.91.Final.
- The org.apache.kafka library is upgraded to version 3.4.0.

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 or 11</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Amazon-Kinesis-Client</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2.3.10</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Amazon-Kinesis-Producer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0.14.6</p></td>
</tr>
</tbody>
</table>

## [](#1-0-16)1.0.16

**December 13, 2022**

### What’s New

- The com.google.protobuf library is upgraded to version 3.21.9.

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 or 11</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Amazon-Kinesis-Client</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2.3.10</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Amazon-Kinesis-Producer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0.14.6</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

<table class="tableblock frame-all grid-all" style="width: 70%;">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The com.google.protobuf library is upgraded to version 3.21.9 to address reported security vulnerabilities.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12067085</p></td>
</tr>
</tbody>
</table>

## [](#1-0-15)1.0.15

**October 27, 2022**

### What’s New

- The Jackson Databind library is updated to `com.fasterxml.jackson.core:jackson-databind:2.13.4.2`.
- The `componentcom.google.protobuf : protobuf-java : 3.19.3` library is updated to `componentcom.google.protobuf : protobuf-java : 3.19.6`.

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 or 11</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Amazon-Kinesis-Client</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2.3.10</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Amazon-Kinesis-Producer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0.14.6</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

<table class="tableblock frame-all grid-all" style="width: 70%;">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Query parameters are no longer duplicated in the URL.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11851515</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The Jackson Databind library is upgraded from <code>com.fasterxml.jackson.core:jackson-databind:2.13.2.2</code> to <code>com.fasterxml.jackson.core:jackson-databind:2.13.4.2</code> to fix reported security vulnerabilities.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11853413</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The <code>componentcom.google.protobuf : protobuf-java : 3.19.3</code> library is upgraded to <code>componentcom.google.protobuf : protobuf-java : 3.19.6</code> to fix reported security vulnerabilities.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11872197</p></td>
</tr>
</tbody>
</table>

## [](#1-0-14)1.0.14

**September 27, 2022**

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 or 11</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Amazon-Kinesis-Client</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2.3.10</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Amazon-Kinesis-Producer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0.14.6</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

<table class="tableblock frame-all grid-all" style="width: 70%;">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The org.apache.kafka library is upgraded to version 2.8.2 to address reported security vulnerabilities.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11802570</p></td>
</tr>
</tbody>
</table>

## [](#1-0-13)1.0.13

**June 2, 2022**

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 or 11</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Amazon-Kinesis-Client</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2.3.10</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Amazon-Kinesis-Producer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0.14.6</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

<table class="tableblock frame-all grid-all" style="width: 70%;">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Fixed reported security vulnerabilities by upgrading the Netty Common library from <code>io.netty:netty-common:4.1.71.Final</code> to <code>io.netty:netty-common:4.1.77.Final</code>.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11124602</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Fixed reported security vulnerabilities by upgrading the JSON library from <code>org.json:json:20160810</code> to <code>org.json:json:20180130</code>.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11202572</p></td>
</tr>
</tbody>
</table>

## [](#1-0-12)1.0.12

**May 4, 2022**

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 or 11</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Amazon-Kinesis-Client</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2.3.10</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Amazon-Kinesis-Producer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0.14.6</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

<table class="tableblock frame-all grid-all" style="width: 70%;">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The connector now automatically refreshes the role session when the role session expires.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10995998</p></td>
</tr>
</tbody>
</table>

## [](#1-0-11)1.0.11

**April 7, 2022**

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 or 11</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Amazon-Kinesis-Client</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2.3.10</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Amazon-Kinesis-Producer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0.14.6</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

<table class="tableblock frame-all grid-all" style="width: 70%;">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Fixed reported security vulnerabilities by upgrading the Jackson Databind library from <code>com.fasterxml.jackson.core:jackson-databind:2.13.1</code> to <code>com.fasterxml.jackson.core:jackson-databind:2.13.2.2</code>.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10920490</p></td>
</tr>
</tbody>
</table>

## [](#1-0-10)1.0.10

**January 31, 2022**

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 or 11</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Amazon-Kinesis-Client</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2.3.10</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Amazon-Kinesis-Producer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0.14.6</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

<table class="tableblock frame-all grid-all" style="width: 70%;">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Upgraded the <code>protobuf-java</code> library.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CONN-9911</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Upgraded the <code>jackson-databind</code> library.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CONN-9819</p></td>
</tr>
</tbody>
</table>

## [](#1-0-9)1.0.9

**December 20, 2021**

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 or 11</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Amazon-Kinesis-Client</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2.3.4</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Amazon-Kinesis-Producer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0.14.6</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

<table class="tableblock frame-all grid-all" style="width: 70%;">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Upgraded the <code>io.netty.codec</code> library.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CONN-9551</p></td>
</tr>
</tbody>
</table>

## [](#1-0-8)1.0.8

**October 4, 2021**

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 or 11</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Amazon-Kinesis-Client</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2.3.4</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Amazon-Kinesis-Producer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0.14.6</p></td>
</tr>
</tbody>
</table>

### Fixed Issues

<table class="tableblock frame-all grid-all" style="width: 70%;">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Removed the vulnerabilities caused by the Kafka library.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CONN-8944</p></td>
</tr>
</tbody>
</table>

## [](#1-0-7)1.0.7

**July 19, 2021**

### [](#compatibility-28)Compatibility

Amazon Kinesis Data Streams Connector 1.0.7 is compatible with:

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 or 11</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Amazon-Kinesis-Client</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2.3.4</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Amazon-Kinesis-Producer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0.14.6</p></td>
</tr>
</tbody>
</table>

### [](#fixed-issues-24)Fixed Issues

- Stopped using a vulnerable dependency. (CONN-8583)

## [](#1-0-6)1.0.6

**July 13, 2021**

### [](#compatibility-29)Compatibility

Amazon Kinesis Data Streams Connector 1.0.6 is compatible with:

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 or 11</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Amazon-Kinesis-Client</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2.3.4</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Amazon-Kinesis-Producer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0.14.6</p></td>
</tr>
</tbody>
</table>

### [](#fixed-issues-25)Fixed Issues

- Stopped using a vulnerable dependency. (CONN-8525)

## [](#1-0-5)1.0.5

**April 15, 2021**

### [](#compatibility-30)Compatibility

Amazon Kinesis Data Streams Connector 1.0.5 is compatible with:

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 or 11</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Amazon-Kinesis-Client</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2.3.4</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Amazon-Kinesis-Producer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0.14.6</p></td>
</tr>
</tbody>
</table>

### [](#fixed-issues-26)Fixed Issues

- Updated the versions of the netty-codec dependencies.

## [](#1-0-4)1.0.4

**March 17, 2021**

### [](#compatibility-31)Compatibility

Amazon Kinesis Data Streams Connector 1.0.4 is compatible with:

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 or 11</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Amazon-Kinesis-Client</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2.3.4</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Amazon-Kinesis-Producer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0.14.6</p></td>
</tr>
</tbody>
</table>

### [](#fixed-issues-27)Fixed Issues

- Removed vulnerable transitive dependencies.

## [](#1-0-3)1.0.3

**March 2, 2021**

### [](#compatibility-32)Compatibility

Amazon Kinesis Data Streams Connector 1.0.3 is compatible with:

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 or 11</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Amazon-Kinesis-Client</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2.3.3</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Amazon-Kinesis-Producer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0.14.4</p></td>
</tr>
</tbody>
</table>

Amazon Kineses Data Streams Connector doesn’t support Windows because it uses the Kinesis Producer Library (KPL), which deprecated Windows support starting in version v0.14.0.

### [](#fixed-issues-28)Fixed Issues

- An expired role session wasn’t automatically renewed. (SE-19719)

## [](#1-0-2)1.0.2

**February 16, 2021**

### [](#compatibility-33)Compatibility

Amazon Kinesis Data Streams Connector 1.0.2 is compatible with:

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 or 11</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Amazon-Kinesis-Client</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2.3.3</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Amazon-Kinesis-Producer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0.14.4</p></td>
</tr>
</tbody>
</table>

### [](#fixed-issues-29)Fixed Issues

- Updated the versions of multiple dependencies. (CONN-7710, CONN-7713)

## [](#1-0-1)1.0.1

**February 11, 2021**

### [](#compatibility-34)Compatibility

Amazon Kinesis Data Streams Connector 1.0.1 is compatible with:

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 or 11</p></td>
</tr>
</tbody>
</table>

### [](#fixed-issues-30)Fixed Issues

- Removed the vulnerabilities caused by the Jackson Dataformat: CBOR library (CONN-7656).

## [](#1-0-0)1.0.0

**November 13, 2020**

### [](#compatibility-35)Compatibility

Amazon Kinesis Data Streams Connector 1.0.0 is compatible with:

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3.0 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OpenJDK</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 or 11</p></td>
</tr>
</tbody>
</table>

### [](#features)Features

New connector

### [](#known-issues)Known Issues

- None

## [](#see-also)See Also

- [Salesforce Help](https://help.salesforce.com)
- [MuleSoft Services](https://www.mulesoft.com/support-and-services)
- [Known Issues](https://help.salesforce.com/s/issues)