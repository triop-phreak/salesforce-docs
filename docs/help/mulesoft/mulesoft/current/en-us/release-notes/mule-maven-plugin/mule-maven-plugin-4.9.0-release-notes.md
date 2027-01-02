---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 58c54c1dfadf81cba005b9f367d9b99d2b6ea71639e4a77a503a8fc0d735b4c7
title: Mule Maven Plugin 4.9.0 Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/mule-maven-plugin/mule-maven-plugin-4.9.0-release-notes.md
canonical_url: https://docs.mulesoft.com/release-notes/mule-maven-plugin/mule-maven-plugin-4.9.0-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 7c071dfa75dab20839175fba2dab78d85087d4864b366599e25e12b96ced3dba
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# Mule Maven Plugin 4.9.0 Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

The Mule Maven plugin enables you to integrate the packaging and deployment of your Mule
applications with your Maven lifecycle.

Mule Maven Plugin 4.9.0 implements all security updates and bug fixes from 4.8.0.

## April 16, 2026

## What’s New

- This release includes fixes for vulnerabilities.

- You can now specify deployment properties using the `propertiesFile` parameter instead of defining
  them inline. This option is supported for deployments to
  [CloudHub](https://docs.mulesoft.com/mule-runtime/latest/deploy-to-cloudhub#cloudhub-deploy-reference),
  [CloudHub 2.0](https://docs.mulesoft.com/mule-runtime/latest/deploy-to-cloudhub-2#cloudhub2-deploy-reference),
  [Anypoint Runtime Fabric](https://docs.mulesoft.com/mule-runtime/latest/deploy-to-rtf#rtf-deploy-reference), and
  [On-Premises](https://docs.mulesoft.com/mule-runtime/latest/deploy-on-premises#arm-deploy-reference).

## Hardware and Software Requirements

- Microsoft Windows 10

- Apple macOS X 10.15.0+

- Linux (tested on Ubuntu 22)

- Java 8, 11, 17, and 21

- Maven 3.9.0 to 3.9.14

> [!NOTE] Mule Maven plugin supports Java 8, 11, 17, and 21. The `minMuleVersion` specified in your
> Mule application must be compatible with the Java version used to run the plugin.

## Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.3 or later</p></td></tr><tr><td><p>Anypoint Studio</p></td><td><p>7.x</p></td></tr></tbody></table>

## Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Maven package execution now works correctly when defining <code>classLoaderModelLoaderDescriptor</code> in <code>mule-artifact</code>.</p></div></div></td><td><div><div><p>W-20051623</p></div></div></td></tr></tbody></table>

## See Also

- [Salesforce Help](https://help.salesforce.com/s/)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)

- [Known Issues](https://help.salesforce.com/s/issues)

- [Mule Maven Plugin](https://docs.mulesoft.com/mule-runtime/latest/mmp-concept)
