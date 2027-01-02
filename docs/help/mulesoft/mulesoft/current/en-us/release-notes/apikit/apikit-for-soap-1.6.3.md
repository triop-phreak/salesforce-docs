---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: d6fff9219671144d7f06f2e71daafbb06a3e8f638c8d793b5737a784587718ed
title: APIkit for SOAP 1.6.3 Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/apikit/apikit-for-soap-1.6.3.md
canonical_url: https://docs.mulesoft.com/release-notes/apikit/apikit-for-soap-1.6.3
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 84274e5845261b228a819de08788f45956cc3bfc8362ef2427a59a46de3f8a95
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# APIkit for SOAP 1.6.3 Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## July 31, 2025

## What’s New

- APIkit upgrades some dependencies to address reported security vulnerabilities.

## Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime</p></td><td><p>4.1.2 and later</p></td></tr><tr><td><p>Anypoint Studio</p></td><td><p>7.2.0 and later</p></td></tr><tr><td><p>SOAP</p></td><td><p>1.1 and 1.2</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

## Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>The runtime classpath issue in SOAPkit 1.6.2 is now resolved and no longer causes a <code>NoClassDefFoundError</code> during API calls in Mule apps that are compiled with JDK 8 and running on Mule 4.9.x with JDK 17.</p></td><td><p>W-18961619</p></td></tr><tr><td><p>Upgraded the <code>cxf-core</code> dependency to address reported security vulnerabilities.</p></td><td><p>W-18979187</p></td></tr></tbody></table>

## See Also

- [APIkit for SOAP](https://docs.mulesoft.com/apikit/latest/apikit-4-for-soap)

- [Salesforce Help](https://help.salesforce.com)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)

- [Known Issues](https://help.salesforce.com/s/issues)
