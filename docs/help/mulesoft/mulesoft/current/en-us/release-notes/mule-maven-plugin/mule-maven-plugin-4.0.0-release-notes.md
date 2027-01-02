---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 9373ef2e4fded2f537b3e29cb3009287aa658b5e05d9db8a7390166caffc4e59
title: Mule Maven Plugin 4.0.0 Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/mule-maven-plugin/mule-maven-plugin-4.0.0-release-notes.md
canonical_url: https://docs.mulesoft.com/release-notes/mule-maven-plugin/mule-maven-plugin-4.0.0-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 9c495369f5e55238c835353b7c78ecd6ed93425c9fd9d5384d938b35b363458e
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# Mule Maven Plugin 4.0.0 Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

The Mule Maven plugin enables you to integrate the packaging and deployment of your Mule
applications with your Maven lifecycle.

Mule Maven Plugin 4.0.0 implements all security updates and bug fixes from 3.8.7.

## October 26, 2023

## What’s New

- Reported security vulnerabilities are now fixed.

- This release drops support to Maven 3.8 and adopts Maven 3.9. If you are using a Mule Maven plugin
  version 3.8.x or earlier, ensure you upgrade your projects to use the plugin’s latest version.

## Hardware and Software Requirements

- Microsoft Windows 10

- Apple Mac OS X 10.15.0+

- Linux (tested on Ubuntu 15)

- Java 8

- Maven 3.9.0 to 3.9.8

## Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.3 or later</p></td></tr><tr><td><p>Anypoint Studio</p></td><td><p>7.x</p></td></tr></tbody></table>

> [!NOTE] To use the new Mule runtime version schema introduced with Mule 4.5 to deploy apps, you
> must use Mule Maven plugin version 4.1.0 or later.

## Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Mule runtime production deployment no longer fails when using Maven 3.9.</p></div></div></td><td><div><div><p>W-12544597</p></div></div></td></tr></tbody></table>

## See Also

- [Salesforce Help](https://help.salesforce.com)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)

- [Mule Maven Plugin](https://docs.mulesoft.com/mule-runtime/latest/mmp-concept)

- [Known Issues](https://help.salesforce.com/s/issues)
