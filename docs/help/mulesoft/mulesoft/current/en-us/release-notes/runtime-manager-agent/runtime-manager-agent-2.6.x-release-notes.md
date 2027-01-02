---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 2e3c028c9ecc2a7bb922cfb4a9bc0dabfb61fcc57f7b950463f59a49763db249
title: Runtime Manager Agent 2.6.x Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/runtime-manager-agent/runtime-manager-agent-2.6.x-release-notes.md
canonical_url: https://docs.mulesoft.com/release-notes/runtime-manager-agent/runtime-manager-agent-2.6.x-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 624c432182ad1a7ba6110feac3e2d66a75f408e13f94722463875bf1640d53b3
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
keywords: mule, agent, release notes
---

# Runtime Manager Agent 2.6.x Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## 2.6.7

**October 23 2024**

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>Runtime Manager agent is now compatible with PCE4.</p></td><td><p>W-16471473</p></td></tr><tr><td><p>The TCP connections open to the control plane for PCE environments have now been optimized.</p></td><td><p>W-16978355</p></td></tr><tr><td><p>The org.bouncycastle:bcprov-jdk15to18 is upgraded to 1.78</p></td><td><p>W-16734469</p></td></tr></tbody></table>

### Compatibility

> [!IMPORTANT] Java 17 is compatible only with Mule 4.6.x and later.

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><div><div><p>Mule runtime engine</p></div></div></td><td><div><div><p>This agent version is compatible only with Mule 4.1.x, Mule 4.2.x, Mule 4.3.x, Mule 4.4.x, Mule 4.5.x, Mule 4.6.x, Mule 4.7.x.</p></div></div></td></tr><tr><td><div><div><p>Java</p></div></div></td><td><div><div><p>JRE/JDK 1.8.0, JDK 11, and JDK 17 (from 4.6.x and later).</p></div></div></td></tr><tr><td><div><div><p>OS</p></div></div></td><td><div><div><p>MacOS 10.11.x, HP-UX 11i V3, AIX 7.2, Windows 2016 Server, Windows 10, Solaris 11.3, RHEL 8, RHEL 9, and Ubuntu Server 20.04.</p></div></div></td></tr><tr><td><div><div><p>Runtime Manager</p></div></div></td><td><div><div><p>v2.12.0+ and later.</p></div></div></td></tr></tbody></table>

## 2.6.6

**October 3 2024**

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>Reverted changes made to the logic for calculation of Metrics messageCount and averageResponseTime made in the 2.6.5 Agent Release.</p></td><td><p>W-16883996</p></td></tr></tbody></table>

### Compatibility

> [!IMPORTANT] Java 17 is compatible only with Mule 4.6.x and later.

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><div><div><p>Mule runtime engine</p></div></div></td><td><div><div><p>This agent version is compatible only with Mule 4.1.x, Mule 4.2.x, Mule 4.3.x, Mule 4.4.x, Mule 4.5.x, Mule 4.6.x, Mule 4.7.x.</p></div></div></td></tr><tr><td><div><div><p>Java</p></div></div></td><td><div><div><p>JRE/JDK 1.8.0, JDK 11, and JDK 17 (from 4.6.x and later).</p></div></div></td></tr><tr><td><div><div><p>OS</p></div></div></td><td><div><div><p>MacOS 10.11.x, HP-UX 11i V3, AIX 7.2, Windows 2016 Server, Windows 10, Solaris 11.3, RHEL 8, and Ubuntu Server 20.04.</p></div></div></td></tr><tr><td><div><div><p>Runtime Manager</p></div></div></td><td><div><div><p>v2.12.0+ and later.</p></div></div></td></tr></tbody></table>

## 2.6.5

**Jul 24 2024**

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>Updated logic for calculation of Metrics - messageCount and averageResponseTime. Both Metrics are reported to Anypoint and ARM Monitoring.</p></td><td><p>W-15493004</p></td></tr><tr><td><p>Memory leaks no longer when metric publishing fails.</p></td><td><p>W-16244698</p></td></tr></tbody></table>

### Compatibility

> [!IMPORTANT] Java 17 is compatible only with Mule 4.6.x and later.

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><div><div><p>Mule runtime engine</p></div></div></td><td><div><div><p>This agent version is compatible only with Mule 4.1.x, Mule 4.2.x, Mule 4.3.x, Mule 4.4.x, Mule 4.5.x, Mule 4.6.x, Mule 4.7.x.</p></div></div></td></tr><tr><td><div><div><p>Java</p></div></div></td><td><div><div><p>JRE/JDK 1.8.0, JDK 11, and JDK 17 (from 4.6.x and later).</p></div></div></td></tr><tr><td><div><div><p>OS</p></div></div></td><td><div><div><p>MacOS 10.11.x, HP-UX 11i V3, AIX 7.2, Windows 2016 Server, Windows 10, Solaris 11.3, RHEL 8, and Ubuntu Server 20.04.</p></div></div></td></tr><tr><td><div><div><p>Runtime Manager</p></div></div></td><td><div><div><p>v2.12.0+ and later.</p></div></div></td></tr></tbody></table>

## 2.6.4

**Jul 9 2024**

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>The versions of several dependency libraries are now updated.</p></td><td><p>W-15488385</p></td></tr></tbody></table>

### Compatibility

> [!IMPORTANT] Java 17 is compatible only with Mule 4.6.x and later.

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><div><div><p>Mule runtime engine</p></div></div></td><td><div><div><p>This agent version is compatible only with Mule 4.1.x, Mule 4.2.x, Mule 4.3.x, Mule 4.4.x, Mule 4.5.x, Mule 4.6.x, Mule 4.7.x.</p></div></div></td></tr><tr><td><div><div><p>Java</p></div></div></td><td><div><div><p>JRE/JDK 1.8.0, JDK 11, and JDK 17 (from 4.6.x and later).</p></div></div></td></tr><tr><td><div><div><p>OS</p></div></div></td><td><div><div><p>MacOS 10.11.x, HP-UX 11i V3, AIX 7.2, Windows 2016 Server, Windows 10, Solaris 11.3, RHEL 8, and Ubuntu Server 20.04.</p></div></div></td></tr><tr><td><div><div><p>Runtime Manager</p></div></div></td><td><div><div><p>v2.12.0+ and later.</p></div></div></td></tr></tbody></table>

## 2.6.3

**May 23 2024**

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>The renovation of certificates no longer fails when using an intermediary proxy.</p></td><td><p>W-14981489</p></td></tr><tr><td><p>Runtime Manager agent is now compatible with Hyperforce.</p></td><td><p>W-15492714</p></td></tr><tr><td><p>Added Logging improvements.</p></td><td><p>W-15734481</p></td></tr></tbody></table>

### Compatibility

> [!IMPORTANT] Java 17 is compatible only with Mule 4.6.x and later.

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><div><div><p>Mule runtime engine</p></div></div></td><td><div><div><p>This agent version is compatible only with Mule 4.1.x, Mule 4.2.x, Mule 4.3.x, Mule 4.4.x, Mule 4.5.x, Mule 4.6.x, Mule 4.7.x.</p></div></div></td></tr><tr><td><div><div><p>Java</p></div></div></td><td><div><div><p>JRE/JDK 1.8.0, JDK 11, and JDK 17 (from 4.6.x and later).</p></div></div></td></tr><tr><td><div><div><p>OS</p></div></div></td><td><div><div><p>MacOS 10.11.x, HP-UX 11i V3, AIX 7.2, Windows 2016 Server, Windows 10, Solaris 11.3, RHEL 8, and Ubuntu Server 20.04.</p></div></div></td></tr><tr><td><div><div><p>Runtime Manager</p></div></div></td><td><div><div><p>v2.12.0+ and later.</p></div></div></td></tr></tbody></table>

## 2.6.2

**Apr 16 2024**

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>The versions of several dependency libraries are now updated.</p></td><td><p>W-15301315, W-14998190</p></td></tr></tbody></table>

### Compatibility

> [!IMPORTANT] Java 17 is compatible with Mule 4.6.x and later.

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><div><div><p>Mule runtime engine</p></div></div></td><td><div><div><p>This agent version is compatible with Mule 4.1.x, Mule 4.2.x, Mule 4.3.x, Mule 4.4.x, Mule 4.5.x, Mule 4.6.x, Mule 4.7.x.</p></div></div></td></tr><tr><td><div><div><p>Java</p></div></div></td><td><div><div><p>JRE/JDK 1.8.0, JDK 11, and JDK 17 (Mule 4.6.x and later).</p></div></div></td></tr><tr><td><div><div><p>OS</p></div></div></td><td><div><div><p>MacOS 10.11.x, HP-UX 11i V3, AIX 7.2, Windows 2016 Server, Windows 10, Solaris 11.3, RHEL 8, and Ubuntu Server 20.04.</p></div></div></td></tr><tr><td><div><div><p>Runtime Manager</p></div></div></td><td><div><div><p>v2.12.0+ and later.</p></div></div></td></tr></tbody></table>

## 2.6.1

**Mar 13 2024**

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>The versions of several dependency libraries are now updated.</p></td><td><p>W-15052605</p></td></tr><tr><td><p>Partial scheduler configuration updates are now allowed in Runtime Manager agent.</p></td><td><p>W-15130072</p></td></tr></tbody></table>

### Compatibility

> [!IMPORTANT] Java 17 is compatible with Mule 4.6.x and later.

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><div><div><p>Mule runtime engine</p></div></div></td><td><div><div><p>This agent version is compatible with Mule 4.1.x, Mule 4.2.x, Mule 4.3.x, Mule 4.4.x, Mule 4.5.x, Mule 4.6.x, Mule 4.7.x.</p></div></div></td></tr><tr><td><div><div><p>Java</p></div></div></td><td><div><div><p>JRE/JDK 1.8.0, JDK 11, and JDK 17 (Mule 4.6.x and later).</p></div></div></td></tr><tr><td><div><div><p>OS</p></div></div></td><td><div><div><p>MacOS 10.11.x, HP-UX 11i V3, AIX 7.2, Windows 2016 Server, Windows 10, Solaris 11.3, RHEL 8, and Ubuntu Server 20.04.</p></div></div></td></tr><tr><td><div><div><p>Runtime Manager</p></div></div></td><td><div><div><p>v2.12.0+ and later.</p></div></div></td></tr></tbody></table>

## 2.6.0

**Feb 06 2024**

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>Runtime Manager Agent now supports Java17.</p></td><td><p>W-13462591, W-14894215</p></td></tr></tbody></table>

### Compatibility

> [!IMPORTANT] Java 17 is compatible with Mule 4.6.x and later.

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><div><div><p>Mule runtime engine</p></div></div></td><td><div><div><p>This agent version is compatible with Mule 4.1.x, Mule 4.2.x, Mule 4.3.x, Mule 4.4.x, Mule 4.5.x, Mule 4.6.x, Mule 4.7.x.</p></div></div></td></tr><tr><td><div><div><p>Java</p></div></div></td><td><div><div><p>JRE/JDK 1.8.0, JDK 11, and JDK 17 (Mule 4.6.x and later).</p></div></div></td></tr><tr><td><div><div><p>OS</p></div></div></td><td><div><div><p>MacOS 10.11.x, HP-UX 11i V3, AIX 7.2, Windows 2016 Server, Windows 10, Solaris 11.3, RHEL 8, and Ubuntu Server 20.04.</p></div></div></td></tr><tr><td><div><div><p>Runtime Manager</p></div></div></td><td><div><div><p>v2.12.0+ and later.</p></div></div></td></tr></tbody></table>

## See Also

- [Known Issues](https://help.salesforce.com/s/issues)
