---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: b34b99909d2d2e9ba7ab584525adc2d1dae152f8cbf028f9c1c6ac4f18c909b3
title: Mule Maven Plugin 4.2.1 Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/mule-maven-plugin/mule-maven-plugin-4.2.1-release-notes.md
canonical_url: https://docs.mulesoft.com/release-notes/mule-maven-plugin/mule-maven-plugin-4.2.1-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 6b66c860edbf90a629c52a592fa99daa9f8578c62d945f8aeb6610a1990a777e
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# Mule Maven Plugin 4.2.1 Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

The Mule Maven plugin enables you to integrate the packaging and deployment of your Mule
applications with your Maven lifecycle.

Mule Maven Plugin 4.2.1 implements all security updates and bug fixes from 4.2.0.

## August 22, 2024

## Hardware and Software Requirements

- Microsoft Windows 10

- Apple Mac OS X 10.15.0+

- Linux (tested on Ubuntu 15)

- Java 8, 11, and 17

- Maven 3.9.0 to 3.9.8

## Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.3 or later</p></td></tr><tr><td><p>Anypoint Studio</p></td><td><p>7.x</p></td></tr></tbody></table>

## Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The plugin command <code>maven mule:deploy</code> now respects the Maven proxy settings defined in <code>settings.xml</code>.</p></div></div></td><td><div><div><p>W-16046872</p></div></div></td></tr><tr><td><div><div><p>Deployment to CloudHub 2.0 using Mule Maven plugin now correctly takes the application name into account.</p></div></div></td><td><div><div><p>W-16218223</p></div></div></td></tr></tbody></table>

## See Also

- [Salesforce Help](https://help.salesforce.com)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)

- [Mule Maven Plugin](https://docs.mulesoft.com/mule-runtime/latest/mmp-concept)

- [Known Issues](https://help.salesforce.com/s/issues)
