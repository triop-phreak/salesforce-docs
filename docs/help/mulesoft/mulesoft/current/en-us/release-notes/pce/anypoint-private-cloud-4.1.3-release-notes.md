---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 8da39572d0d1e6e1dcc4bc7ee1fbe490d27956e5b8d7819320ad12372d1b9cb5
title: Anypoint Platform Private Cloud Edition 4.1.3 Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/pce/anypoint-private-cloud-4.1.3-release-notes.md
canonical_url: https://docs.mulesoft.com/release-notes/pce/anypoint-private-cloud-4.1.3-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: b50c48eb972d767b2259054c07ba9ee22609f23b84d33470ccbcc94e12e98dde
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# Anypoint Platform Private Cloud Edition 4.1.3 Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

These release notes describe updates to Anypoint Platform Private Cloud Edition (Anypoint Platform
PCE).

## November 24, 2025

### What’s New

- You can now deploy Anypoint Platform PCE 4.1.3 on the Red Hat Openshift platform with FIPS
  enabled.

- These Mule 4.9 connectors are also validated in the Anypoint Platform PCE 4.1.3 environment:

  - [A2A Connector](https://docs.mulesoft.com/a2a-connector/latest/)

  - [MCP Connector](https://docs.mulesoft.com/mcp-connector/latest/)

  - [MuleSoft AI Chain Connector](https://docs.mulesoft.com/mulesoft-ai-chain-connector/latest/)

  - [MuleSoft Inference Connector](https://docs.mulesoft.com/mulesoft-inference-connector/latest/)

## Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Compatibility with</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>4.6 with Java 8 ,11 and 17, 4.9 with Java 17</p></td></tr><tr><td><p>Anypoint Runtime Manager Agent</p></td><td><p>2.6.7</p></td></tr><tr><td><p>Anypoint Studio</p></td><td><p>7.19 and later</p></td></tr><tr><td><p>Kubernetes</p></td><td><p>1.33, 1.32.x, 1.31.x</p></td></tr></tbody></table>

## Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>API Manager now connects successfully to Access Management in FIPS-enabled OpenShift environments.</p></td><td><p>W-20062877</p></td></tr><tr><td><p>Access Management now successfully issues authentication tokens in FIPS-enabled OpenShift environments.</p></td><td><p>W-19995052</p></td></tr><tr><td><p>The platform-message-service pods now start successfully in FIPS-enabled OpenShift and RKE2 environments.</p></td><td><p>W-19976892</p></td></tr></tbody></table>

## Upgrade

Upgrades to Anypoint Platform PCE 4.1 are supported only from version 3.2.3 or later.

## See Also

- [Troubleshooting NFS Errors](https://docs.mulesoft.com/private-cloud/4.1/troubleshoot-nfs)

- [Known Issues](https://help.salesforce.com/s/issues)

- [Salesforce Help](https://help.salesforce.com)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)
