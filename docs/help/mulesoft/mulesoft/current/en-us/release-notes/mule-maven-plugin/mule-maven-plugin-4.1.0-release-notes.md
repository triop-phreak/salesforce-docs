---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: fb95d4de148e36a8b4809a17f62a997bf5f429ee7c22aa0a548415dc651262e4
title: Mule Maven Plugin 4.1.0 Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/mule-maven-plugin/mule-maven-plugin-4.1.0-release-notes.md
canonical_url: https://docs.mulesoft.com/release-notes/mule-maven-plugin/mule-maven-plugin-4.1.0-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c4852bc866492583ed46d5c3845dab601bb137c6a02276dece1b63958ca26438
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# Mule Maven Plugin 4.1.0 Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

The Mule Maven plugin enables you to integrate the packaging and deployment of your Mule
applications with your Maven lifecycle.

Mule Maven Plugin 4.1.0 implements all security updates and bug fixes from 4.0.0.

## February 6, 2024

## What’s New

- Mule Maven plugin now supports Mule runtime version schema and all associated tags. This
  incorporation doesn’t break existing CI/CD pipelines.

- Reported security vulnerabilities are now fixed.

## Hardware and Software Requirements

- Microsoft Windows 10

- Apple Mac OS X 10.15.0+

- Linux (tested on Ubuntu 15)

- Java 8, 11, and 17

- Maven 3.9.0 to 3.9.8

## Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.3 or later</p></td></tr><tr><td><p>Anypoint Studio</p></td><td><p>7.x</p></td></tr></tbody></table>

## Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p><code>disableCloudhubLogs</code> now uses a default value, overriding the value configured if the parameter isn’t present in the POM file.</p></div></div></td><td><div><div><p>W-14653854</p></div></div></td></tr><tr><td><div><div><p>The error "Could not find imported resource" no longer occurs during the build.</p></div></div></td><td><div><div><p>W-14673992</p></div></div></td></tr><tr><td><div><div><p><code>NullPointerException</code> in XSD parsing no longer occurs when a schema defines <code>minVersion</code>/<code>maxVersion</code>.</p></div></div></td><td><div><div><p>W-14748090</p></div></div></td></tr><tr><td><div><div><p><code>NullPointerException</code> no longer occurs when deploying to CloudHub 2.0.</p></div></div></td><td><div><div><p>W-14853621</p></div></div></td></tr><tr><td><div><div><p>The plugin now allows you to configure the Java version and release channel in your CloudHub deployment.</p></div></div></td><td><div><div><p>W-14137736</p></div></div></td></tr><tr><td><div><div><p>Duplicate validations of the Mule version in Mule Maven plugin no longer occur. Validations are now done by the internal API, allowing you to configure the Java and channel versions when deploying.</p></div></div></td><td><div><div><p>W-14137714</p></div></div></td></tr></tbody></table>

## See Also

- [Salesforce Help](https://help.salesforce.com)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)

- [Mule Maven Plugin](https://docs.mulesoft.com/mule-runtime/latest/mmp-concept)

- [Known Issues](https://help.salesforce.com/s/issues)
