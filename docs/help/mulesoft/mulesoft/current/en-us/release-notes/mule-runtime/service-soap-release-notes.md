---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 65a2f5c73e813fb20fbaf01fb6c5d80d15804c8ab5450bde1754e94d91b86390
title: Mule SOAP Service Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/mule-runtime/service-soap-release-notes.md
canonical_url: https://docs.mulesoft.com/release-notes/mule-runtime/service-soap-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 4997fdc4da657b69ca32f98f14e0509790bbc5fe55fedd82f47cee1e353d911d
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
keywords: soap, service, mule, wsdl, soa
---

# Mule SOAP Service Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## 1.3.2

Release date: June 15, 2021

- Updated Bouncy Castle to version 1.68.

- Updated Apache CXF to version 3.4.1.

- Updated Apache XML Security for Java (xmlsec) to version 2.2.1.

- Updated Eclipse Jetty to version 9.4.39.v20210325.

- Updated Spring Framework to version 5.3.6.

- Updated JAX-WS API to version 2.3.1.

- Updated Woodstox to version 6.2.5.

- Updated Jakarta SOAP Implementation to version 1.5.3.

## 1.3.1

Release date: May 17, 2021

- Updated Apache Ant to version 1.10.9.

## 1.3.0

Release date: April 16, 2020

- Updated Bouncy Castle to version 1.64.

- Updated Apache CXF to version 3.3.4.

- Updated Cryptacular to version 1.2.4.

## 1.2.1

Release date: October 30, 2019

- Updated Apache XML Security for Java (xmlsec) to version 2.1.4.

- Updated Bouncy Castle to version 1.61.

## 1.2.0

Release date: April 22, 2019

- Updated Apache CXF to version 3.3.1.

- Updated dom4j to version 2.1.1.

- Updated Apache Ant to version 1.10.5.

- Updated mule-wsdl-parser to version 1.1.6.

## 1.1.4

Release date: May 30, 2018

### New Features and Enhancements

No new features were added in this version.

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>Description</th></tr></thead><tbody><tr><td><div><div><p>MULE-15064</p></div></div></td><td><div><div><p>SOAP Service not adding Content-Disposition Header when using MTOM</p></div></div></td></tr><tr><td><div><div><p>MULE-15025</p></div></div></td><td><div><div><p>WSC doesn’t override HTTP headers when declaring custom transport headers</p></div></div></td></tr><tr><td><div><div><p>MULE-14978</p></div></div></td><td><div><div><p>WSDL Parser does not load schemas from WSDLs that contain multiple imports</p></div></div></td></tr><tr><td><div><div><p>MULE-8817</p></div></div></td><td><div><div><p>Upgrade Spring to 4.3.17</p></div></div></td></tr></tbody></table>

## 1.1.3

Release date: May 13, 2018

### New Features and Enhancements

No new features were added in this version.

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>SE-7971</th><th>Schema Collector fails reading schemas with encoding problem.</th></tr></thead></table>

## 1.1.2

Release date: Mar 12, 2018

### New Features and Enhancements

Removed Jetty 9.4.x that is prone to a timing channel in util/security/Password.java, which makes it
easier for remote attackers to obtain access by observing elapsed times before rejection of
incorrect passwords.

## 1.1.1

Release date: Mar 5, 2018

### New Features and Enhancements

No new features were added in this version.

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>MULE-14671</th><th>MuleApplicationClassloader is leaked when through SOAP</th></tr></thead></table>

## 1.1.0

Release date: Jan 22, 2018

GA version of the Soap Service.

This version includes support for consuming SOAP Web Services through HTTP.

- Custom HTTP transport (Connectivity is performed with the provided transport configuration).

- Multipart operations support

- MTOM Support

- SOAP with Attachments (BASE64 encoded attachments) Support

- WSS support (username, decrypt, encrypt, timestamp, signature).

- Support for custom HTTP headers.

- Extensible dispatching mechanism.

This version of the Service runs with the latest CXF version.

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>Description</th></tr></thead><tbody><tr><td><div><div><p>MULE-14388</p></div></div></td><td><div><div><p>Extensions Client must use the correct event when used in an operation</p></div></div></td></tr><tr><td><div><div><p>MULE-14382</p></div></div></td><td><div><div><p>Upgrade BouncyCastle to 1.59</p></div></div></td></tr><tr><td><div><div><p>MULE-14060</p></div></div></td><td><div><div><p>Upgrade CXF to 3.2.1</p></div></div></td></tr><tr><td><div><div><p>MULE-14008</p></div></div></td><td><div><div><p>Soap Service NPE if the config is not configured properly.</p></div></div></td></tr></tbody></table>

## 1.0.0

BETA version of the Soap Service.

This BETA version includes support for consuming SOAP Web Services through HTTP.

- Custom HTTP transport (Connectivity is performed with the provided transport configuration).

- Multipart operations support

- MTOM Support

- SOAP with Attachments (BASE64 encoded attachments) Support

- WSS support (username, decrypt, encrypt, timestamp, signature).

- Added Web Service Security (WSS) configuration options.

## See Also

- [Known Issues](https://help.salesforce.com/s/issues)
