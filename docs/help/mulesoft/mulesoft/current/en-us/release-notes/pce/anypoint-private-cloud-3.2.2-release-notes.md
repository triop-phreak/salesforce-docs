---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: f376fac32928f788fe8eb929e4f54c3c9ce133159daee945e9dae35d6244faeb
title: Anypoint Platform Private Cloud Edition 3.2.2 Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/pce/anypoint-private-cloud-3.2.2-release-notes.md
canonical_url: https://docs.mulesoft.com/release-notes/pce/anypoint-private-cloud-3.2.2-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 1e807d69c40795e02bd3c69975a43c870191109093b3a646ff989a6ee8ea3d70
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# Anypoint Platform Private Cloud Edition 3.2.2 Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

These release notes describe updates to Anypoint Platform Private Cloud Edition.

## August 2, 2023

## What’s New

- This version of Anypoint Platform Private Cloud Edition (Anypoint Platform PCE) contains security
  and vulnerability fixes.

- This release adds support for RHEL 8.7 and 8.8.

- This release adds support to API Console Proxy and Trusted Domains. For guidance on how to add new
  trusted domains, see
  [Trusted Domains](https://docs.mulesoft.com/private-cloud/latest/config-add-proxy-allowlist#trusted-domains).

- This release adds a 30-minute account locking after 100 failed local user login attempts.

## Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Compatibility with</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>3.9.x, 4.1.x, 4.2.x, 4.3.0, 4.4.0</p></td></tr><tr><td><p>Anypoint Runtime Manager Agent</p></td><td><p>1.7 through 1.9.x, 2.1.x and later</p></td></tr><tr><td><p>Anypoint Studio</p></td><td><p>7.15 and later</p></td></tr><tr><td><p>Infrastructure</p></td><td><p>* VMWare</p><p>* Bare metal</p><p>* Amazon Web Services</p></td></tr></tbody></table>

## Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>Stolon is now upgraded when you upgrade a cluster from version 3.0.x to version 3.1.x and then to 3.2.x.</p></td><td><p>W-13578311</p></td></tr><tr><td><p>All new environments now display correctly, and no team permission errors occur after a new install.</p></td><td><p>W-12063059</p></td></tr></tbody></table>

## Known Issues

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Known Issue</th><th>Workaround</th><th>ID</th></tr></thead><tbody><tr><td><p>When you add dependencies to a project in Studio, Studio does not display available modules from Exchange.</p></td><td><p>To see available modules, search directly from Exchange.</p></td><td><p>AOP-3771</p></td></tr><tr><td><p>Organization names cannot start with <code>api</code>.</p></td><td><p>This is a known issue that affects API Manager functionality. Do not start organization names with <code>api</code>.</p></td><td><p>N/A</p></td></tr><tr><td><p>False cluster alerts for Gravity 9.0.3 and 9.0.4: etcdInsufficientMembers appear when you run the gravity status command</p></td><td><p>This is a known issue and safe to ignore. It is fixed in PCE 3.2.3 with Gravity &gt;=v9.0.5</p></td><td><p>W-14989671</p></td></tr></tbody></table>

## Upgrade

Upgrades are supported from PCE 3.1.x.

## See Also

- [Salesforce Help](https://help.salesforce.com)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)

- [Troubleshoot NFS Errors](https://docs.mulesoft.com/private-cloud/3.2/troubleshoot-nfs)

- [Known Issues](https://help.salesforce.com/s/issues)
