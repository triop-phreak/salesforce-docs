---
product: Release Notes
version: master
---

# Mule Maven Plugin 4.10.5 Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Use the Mule Maven plugin to integrate the packaging and deployment of your Mule applications with
your Maven lifecycle.

Mule Maven Plugin 4.10.5 implements all security updates and bug fixes from 4.10.4.

## December 15, 2026

## Hardware and Software Requirements

- Microsoft Windows 10

- Apple macOS X 10.15.0+

- Linux (tested on Ubuntu 22)

- Java 8, 11, 17, and 21

- Maven 3.9.0 to 3.10.0

> [!NOTE] Mule Maven plugin supports Java 8, 11, 17, and 21. The `minMuleVersion` specified in your
> Mule application must be compatible with the Java version used to run the plugin.

## Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.3 or later</p></td></tr><tr><td><p>Anypoint Studio</p></td><td><p>7.x</p></td></tr></tbody></table>

## Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>Mule Maven plugin no longer sets the first domain of the target as the <code>publicUrl</code> when <code>generateDefaultPublicUrl</code> is set to <code>false</code> in Runtime Fabric and CloudHub 2.0 deployments. Previously, when <code>http/inbound/publicUrl</code> wasn’t configured, the plugin always set the first domain of the target as the <code>publicUrl</code>, even when <code>generateDefaultPublicUrl</code> was set to <code>false</code>.</p></td><td><p>W-25087194</p></td></tr></tbody></table>

## See Also

- [Salesforce Help](https://help.salesforce.com)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)

- [Known Issues](https://help.salesforce.com/s/issues)

- [Mule Maven Plugin](../../mule-runtime/latest/mmp-concept)
