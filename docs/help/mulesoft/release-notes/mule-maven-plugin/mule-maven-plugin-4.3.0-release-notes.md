---
product: Release Notes
version: master
---

# Mule Maven Plugin 4.3.0 Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

The Mule Maven plugin enables you to integrate the packaging and deployment of your Mule
applications with your Maven lifecycle.

Mule Maven Plugin 4.3.0 implements all security updates and bug fixes from 4.2.1.

## September 26, 2024

## What’s New

Deployment to CloudHub 2.0 using Mule Maven plugin now enables the configuration of additional
parameters: `persistentObjectStore`, `tracingEnabled`, and `autoscaling` (replaces `replicas`). See
[Deploy Applications to CloudHub 2.0 Using the Mule Maven Plugin](../../mule-runtime/latest/deploy-to-cloudhub-2).

## Hardware and Software Requirements

- Microsoft Windows 10

- Apple Mac OS X 10.15.0+

- Linux (tested on Ubuntu 22)

- Java 8, 11, and 17

- Maven 3.9.0 to 3.9.8

## Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.3 or later</p></td></tr><tr><td><p>Anypoint Studio</p></td><td><p>7.x</p></td></tr></tbody></table>

## Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The command <code>mule:deploy</code> now takes maven PROXY settings into account. This function is available in Mule Maven plugin 4.</p></div></div></td><td><div><div><p>W-16046872</p></div></div></td></tr></tbody></table>

## See Also

- [Salesforce Help](https://help.salesforce.com)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)

- [Mule Maven Plugin](../../mule-runtime/latest/mmp-concept)

- [Known Issues](https://help.salesforce.com/s/issues)
