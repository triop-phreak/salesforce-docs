---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 246f47fc06e0aafb011f10f5723fffe84e34f404bec1f8cd18bee44523f857cf
title: Mule Maven Plugin 4.8.0 Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/mule-maven-plugin/mule-maven-plugin-4.8.0-release-notes.md
canonical_url: https://docs.mulesoft.com/release-notes/mule-maven-plugin/mule-maven-plugin-4.8.0-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: fb0caa7dbb8193cc24a39ed89c3b7a38799731914458435f14a70ec0df47d03e
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# Mule Maven Plugin 4.8.0 Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

The Mule Maven plugin enables you to integrate the packaging and deployment of your Mule
applications with your Maven lifecycle.

Mule Maven Plugin 4.8.0 implements all security updates and bug fixes from 4.7.0.

## March 12, 2026

## What’s New

- This release includes fixes for vulnerabilities.

- Mule Maven Plugin now supports configuring CloudHub 2.0 application endpoints by using `endpoint`.
  For configuration details, see
  [Deployment Settings](https://docs.mulesoft.com/mule-runtime/latest/deploy-to-cloudhub-2#deployment-settings).

## Hardware and Software Requirements

- Microsoft Windows 10

- Apple macOS X 10.15.0+

- Linux (tested on Ubuntu 22)

- Java 8, 11, 17, and 21

- Maven 3.9.0 to 3.9.12

> [!NOTE] Mule Maven plugin supports Java 8, 11, 17, and 21. The `minMuleVersion` specified in your
> Mule application must be compatible with the Java version used to run the plugin.

## Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.3 or later</p></td></tr><tr><td><p>Anypoint Studio</p></td><td><p>7.x</p></td></tr></tbody></table>

## Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Mule Maven Plugin now supports configuring application endpoints for CloudHub 2.0 deployments, including the <code>access</code> and <code>pathRewrite</code> attribute.</p></div></div></td><td><div><div><p>W-19431539</p></div></div></td></tr><tr><td><div><div><p>Mule Maven Plugin now uses the repository defined by the <code>maven.repo.local</code> property when validating the local repository, instead of defaulting to the <code>.m2/repository</code> directory.</p></div></div></td><td><div><div><p>W-20136936</p></div></div></td></tr></tbody></table>

## See Also

- [Salesforce Help](https://help.salesforce.com/s/)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)

- [Known Issues](https://help.salesforce.com/s/issues)

- [Mule Maven Plugin](https://docs.mulesoft.com/mule-runtime/latest/mmp-concept)
