---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 4db4fc16f9de8c754f846801ec017fe9a2cc63dcd92135ec0014c780fa9892bf
title: Mule Maven Plugin 4.2.0 Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/mule-maven-plugin/mule-maven-plugin-4.2.0-release-notes.md
canonical_url: https://docs.mulesoft.com/release-notes/mule-maven-plugin/mule-maven-plugin-4.2.0-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d0ae82c814b24a6d0b304b5f8f37608e1c8f3056de0268b73e287597b53da8a1
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# Mule Maven Plugin 4.2.0 Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

The Mule Maven plugin enables you to integrate the packaging and deployment of your Mule
applications with your Maven lifecycle.

Mule Maven Plugin 4.2.0 implements all security updates and bug fixes from 4.1.2.

## May 31, 2024

## Hardware and Software Requirements

- Microsoft Windows 10

- Apple Mac OS X 10.15.0+

- Linux (tested on Ubuntu 15)

- Java 8, 11, and 17

- Maven 3.9.0 to 3.9.8

## Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.3 or later</p></td></tr><tr><td><p>Anypoint Studio</p></td><td><p>7.x</p></td></tr></tbody></table>

## Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Mule Maven Plugin no longer fails when packaging <code>mule-plugin</code> with missing properties.</p></div></div></td><td><div><div><p>W-14998627</p></div></div></td></tr><tr><td><div><div><p>Log4j now works as expected in Mule Maven Plugin 4.</p></div></div></td><td><div><div><p>W-15252816</p></div></div></td></tr><tr><td><div><div><p>Redeploys to CloudHub 2.0 no longer remove the properties when there aren’t properties set in your POM file.</p></div></div></td><td><div><div><p>W-14550915</p></div></div></td></tr></tbody></table>

## See Also

- [Salesforce Help](https://help.salesforce.com)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)

- [Mule Maven Plugin](https://docs.mulesoft.com/mule-runtime/latest/mmp-concept)

- [Known Issues](https://help.salesforce.com/s/issues)
