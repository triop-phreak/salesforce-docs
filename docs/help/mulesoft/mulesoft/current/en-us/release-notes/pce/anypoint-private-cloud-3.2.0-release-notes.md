---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 24babe42888b132fbaddf09ad01d02a8a4fcf5b9bf6c92f8b26a0885954d8e3d
title: Anypoint Platform Private Cloud Edition 3.2.0 Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/pce/anypoint-private-cloud-3.2.0-release-notes.md
canonical_url: https://docs.mulesoft.com/release-notes/pce/anypoint-private-cloud-3.2.0-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: fa2edc6f930a905c400d87f91bcd16b35a5e567561709426426a9c4a75e462d8
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# Anypoint Platform Private Cloud Edition 3.2.0 Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

These release notes describe updates to Anypoint Platform Private Cloud Edition.

## January 17, 2023

## What’s New

This version of Anypoint Platform Private Cloud Edition (Anypoint Platform PCE) contains security
and vulnerability fixes, accessibility improvements, and the following features and enhancements:

- API Platform

  - Support for OAS 3.0.

- Access Management

  - Support for multiple external identity providers (IdPs).

See
[Features Shipped with Anypoint Platform PCE](https://docs.mulesoft.com/private-cloud/latest/#features-shipped-with-anypoint-platform-pce-version-3-2)
for details on component versions.

## Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Compatibility with</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>3.9.x, 4.1.x, 4.2.x, 4.3.0, 4.4.0</p></td></tr><tr><td><p>Anypoint Runtime Manager Agent</p></td><td><p>1.7 through 1.9.x, 2.1.x and later</p></td></tr><tr><td><p>Anypoint Studio</p></td><td><p>7.15 and later</p></td></tr><tr><td><p>Infrastructure</p></td><td><p>* VMWare * Bare metal * Amazon Web Services</p></td></tr></tbody></table>

## Known Issues

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Known Issue</th><th>Workaround</th><th>ID</th></tr></thead><tbody><tr><td><p>When you add dependencies to a project in Studio, Studio does not display available modules from Exchange.</p></td><td><p>To see available modules, search directly from Exchange.</p></td><td><p>AOP-3771</p></td></tr><tr><td><p>Organization names cannot start with <code>api</code>.</p></td><td><p>This is a known issue that affects API Manager functionality. Do not start organization names with <code>api</code>.</p></td><td><p>N/A</p></td></tr><tr><td><p>Design Center DB Migrations attempts to connect to an external source on an isolated environment.</p></td><td><p>N/A</p></td><td><p>W-12506348</p></td></tr><tr><td><p>Stolon is not upgraded when you upgrade a cluster from version 3.0.x to version 3.1.x and then to 3.2.x.</p></td><td><p>Before upgrading to 3.2.0, remove the <code>stolon-upgrade-pg11</code> secret and <code>configmap</code> files if they exist.</p></td><td><p>W-13578311</p></td></tr></tbody></table>

## Upgrade

Upgrades are supported from PCE 3.1.x.

## See Also

- [Salesforce Help](https://help.salesforce.com)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)

- [Troubleshoot NFS Errors](https://docs.mulesoft.com/private-cloud/3.2/troubleshoot-nfs)

- [Known Issues](https://help.salesforce.com/s/issues)
