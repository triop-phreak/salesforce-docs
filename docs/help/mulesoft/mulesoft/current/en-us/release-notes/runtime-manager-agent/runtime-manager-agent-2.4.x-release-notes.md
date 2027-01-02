---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 6501551ebbd0481e5dc759dde7255537e32d8e717fd96fd0ae2099e81bc1e45e
title: Runtime Manager Agent 2.4.x Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/runtime-manager-agent/runtime-manager-agent-2.4.x-release-notes.md
canonical_url: https://docs.mulesoft.com/release-notes/runtime-manager-agent/runtime-manager-agent-2.4.x-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: dfed9f34db4143005c7b5125e4a3bb7b493eadd8f62a1a369d11ebcbfd021ff1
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

# Runtime Manager Agent 2.4.x Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## 2.4.37

**Jan 12 2023**

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>Runtime Manager Agent Notifications (via REST) now works as expected</p></td><td><p>W-11722041</p></td></tr><tr><td><p>Addressed multiple high-severity vulnerabilities in Runtime Manager Agent 2.4.36 associated with Woodstox 3pp</p></td><td><p>W-12176621</p></td></tr><tr><td><p>Addressed multiple high-severity vulnerabilities in Runtime Manager Agent 2.4.36 associated with snakeyaml</p></td><td><p>W-12355765</p></td></tr></tbody></table>

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><div><div><p>Mule runtime engine</p></div></div></td><td><div><div><p>This agent version is compatible only with Mule 4.1.x, Mule 4.2.x, Mule 4.3.x, and Mule 4.4.x.</p></div></div></td></tr><tr><td><div><div><p>Java</p></div></div></td><td><div><div><p>JRE/JDK 1.8.0, JDK 11</p></div></div></td></tr><tr><td><div><div><p>OS</p></div></div></td><td><div><div><p>MacOS 10.11.x, HP-UX 11i V3, AIX 7.2, Windows 2016 Server, Windows 10, Solaris 11.3, RHEL 7, and Ubuntu Server 16.04</p></div></div></td></tr><tr><td><div><div><p>Runtime Manager</p></div></div></td><td><div><div><p>v2.12.0+ and later</p></div></div></td></tr></tbody></table>

## 2.4.36

**Nov 15, 2022**

### What’s New

- You can now trace WebSocket messages by configuring the `mule.agent.configuration.trace_ws`
  property in your `wrapper.conf` file, or adding this property in the UI for your Mule. You need to
  restart your server for it to take this property.

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>There is now an option to trace WebSocket messages in Mule Agent</p></td><td><p>W-10632188</p></td></tr></tbody></table>

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><div><div><p>Mule runtime engine</p></div></div></td><td><div><div><p>This agent version is compatible only with Mule 4.1.x, Mule 4.2.x, Mule 4.3.x, and Mule 4.4.x.</p></div></div></td></tr><tr><td><div><div><p>Java</p></div></div></td><td><div><div><p>JRE/JDK 1.8.0, JDK 11</p></div></div></td></tr><tr><td><div><div><p>OS</p></div></div></td><td><div><div><p>MacOS 10.11.x, HP-UX 11i V3, AIX 7.2, Windows 2016 Server, Windows 10, Solaris 11.3, RHEL 7, and Ubuntu Server 16.04</p></div></div></td></tr><tr><td><div><div><p>Runtime Manager</p></div></div></td><td><div><div><p>v2.12.0+ and later</p></div></div></td></tr></tbody></table>

## 2.4.35

**Nov 4, 2022**

### What’s New

- Added a default implementation for the application jar signer validator with support for keystores
  with multiple aliases and expired certificate checks on the application validator service.

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>Runtime manager no longer overrides the <code>anypoint.platform.analytics_base_uri</code> property in your <code>wrapper.conf</code> file when your Mule agent is updated.</p></td><td><p>W-11989119</p></td></tr></tbody></table>

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><div><div><p>Mule runtime engine</p></div></div></td><td><div><div><p>This agent version is compatible only with Mule 4.1.x, Mule 4.2.x, Mule 4.3.x, and Mule 4.4.x.</p></div></div></td></tr><tr><td><div><div><p>Java</p></div></div></td><td><div><div><p>JRE/JDK 1.8.0, JDK 11</p></div></div></td></tr><tr><td><div><div><p>OS</p></div></div></td><td><div><div><p>MacOS 10.11.x, HP-UX 11i V3, AIX 7.2, Windows 2016 Server, Windows 10, Solaris 11.3, RHEL 7, and Ubuntu Server 16.04</p></div></div></td></tr><tr><td><div><div><p>Runtime Manager</p></div></div></td><td><div><div><p>v2.12.0+ and later</p></div></div></td></tr></tbody></table>

## 2.4.34

**Sep 16, 2022**

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>Upgraded the versions of several dependency libraries.</p></td><td><p>W-11732881</p></td></tr></tbody></table>

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><div><div><p>Mule runtime engine</p></div></div></td><td><div><div><p>This agent version is compatible only with Mule 4.1.x, Mule 4.2.x, Mule 4.3.x, and Mule 4.4.x.</p></div></div></td></tr><tr><td><div><div><p>Java</p></div></div></td><td><div><div><p>JRE/JDK 1.8.0, JDK 11</p></div></div></td></tr><tr><td><div><div><p>OS</p></div></div></td><td><div><div><p>MacOS 10.11.x, HP-UX 11i V3, AIX 7.2, Windows 2016 Server, Windows 10, Solaris 11.3, RHEL 7, and Ubuntu Server 16.04</p></div></div></td></tr><tr><td><div><div><p>Runtime Manager</p></div></div></td><td><div><div><p>v2.12.0+ and later</p></div></div></td></tr></tbody></table>

## 2.4.33

**Jul 29, 2022**

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>Requesting to renew the certificate in Windows now works correctly.</p></td><td><p>W-11130919</p></td></tr><tr><td><p>The agent now supports Java 11 with FIPS.</p></td><td><p>W-11268395</p></td></tr></tbody></table>

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><div><div><p>Mule runtime engine</p></div></div></td><td><div><div><p>This agent version is compatible only with Mule 4.1.x, Mule 4.2.x, Mule 4.3.x, and Mule 4.4.x.</p></div></div></td></tr><tr><td><div><div><p>Java</p></div></div></td><td><div><div><p>JRE/JDK 1.8.0, JDK 11</p></div></div></td></tr><tr><td><div><div><p>OS</p></div></div></td><td><div><div><p>MacOS 10.11.x, HP-UX 11i V3, AIX 7.2, Windows 2016 Server, Windows 10, Solaris 11.3, RHEL 7, and Ubuntu Server 16.04</p></div></div></td></tr><tr><td><div><div><p>Runtime Manager</p></div></div></td><td><div><div><p>v2.12.0+ and later</p></div></div></td></tr></tbody></table>

## 2.4.32

**Jul 21, 2022**

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>Upgraded the versions of several dependency libraries.</p></td><td><p>W-11471229</p></td></tr></tbody></table>

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><div><div><p>Mule runtime engine</p></div></div></td><td><div><div><p>This agent version is compatible only with Mule 4.1.x, Mule 4.2.x, Mule 4.3.x, and Mule 4.4.x.</p></div></div></td></tr><tr><td><div><div><p>Java</p></div></div></td><td><div><div><p>JRE/JDK 1.8.0</p></div></div></td></tr><tr><td><div><div><p>OS</p></div></div></td><td><div><div><p>MacOS 10.11.x, HP-UX 11i V3, AIX 7.2, Windows 2016 Server, Windows 10, Solaris 11.3, RHEL 7, and Ubuntu Server 16.04</p></div></div></td></tr><tr><td><div><div><p>Runtime Manager</p></div></div></td><td><div><div><p>v2.12.0+ and later</p></div></div></td></tr></tbody></table>

## 2.4.31

**Jun 27, 2022**

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>Upgraded the versions of several dependency libraries.</p></td><td><p>W-11267482</p></td></tr></tbody></table>

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><div><div><p>Mule runtime engine</p></div></div></td><td><div><div><p>This agent version is compatible only with Mule 4.1.x, Mule 4.2.x, Mule 4.3.x, and Mule 4.4.x.</p></div></div></td></tr><tr><td><div><div><p>Java</p></div></div></td><td><div><div><p>JRE/JDK 1.8.0</p></div></div></td></tr><tr><td><div><div><p>OS</p></div></div></td><td><div><div><p>MacOS 10.11.x, HP-UX 11i V3, AIX 7.2, Windows 2016 Server, Windows 10, Solaris 11.3, RHEL 7, and Ubuntu Server 16.04</p></div></div></td></tr><tr><td><div><div><p>Runtime Manager</p></div></div></td><td><div><div><p>v2.12.0+ and later</p></div></div></td></tr></tbody></table>

## 2.4.30

**Jun 9, 2022**

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>Upgraded the versions of several dependency libraries.</p></td><td><p>W-11267437</p></td></tr></tbody></table>

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><div><div><p>Mule runtime engine</p></div></div></td><td><div><div><p>This agent version is compatible only with Mule 4.1.x, Mule 4.2.x, Mule 4.3.x, and Mule 4.4.x.</p></div></div></td></tr><tr><td><div><div><p>Java</p></div></div></td><td><div><div><p>JRE/JDK 1.8.0</p></div></div></td></tr><tr><td><div><div><p>OS</p></div></div></td><td><div><div><p>MacOS 10.11.x, HP-UX 11i V3, AIX 7.2, Windows 2016 Server, Windows 10, Solaris 11.3, RHEL 7, and Ubuntu Server 16.04</p></div></div></td></tr><tr><td><div><div><p>Runtime Manager</p></div></div></td><td><div><div><p>v2.12.0+ and later</p></div></div></td></tr></tbody></table>

## 2.4.29

**Jun 1, 2022**

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>Schedulers no longer start automatically after an application restart, and they retain the same configuration they had before the application stopped.</p></td><td><p>W-11032600</p></td></tr><tr><td><p>Changing scheduler configurations no longer causes Fixed Frequency schedulers to restart.</p></td><td><p>W-11032600</p></td></tr></tbody></table>

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><div><div><p>Mule runtime engine</p></div></div></td><td><div><div><p>This agent version is compatible only with Mule 4.1.x, Mule 4.2.x, Mule 4.3.x, and Mule 4.4.x.</p></div></div></td></tr><tr><td><div><div><p>Java</p></div></div></td><td><div><div><p>JRE/JDK 1.8.0</p></div></div></td></tr><tr><td><div><div><p>OS</p></div></div></td><td><div><div><p>MacOS 10.11.x, HP-UX 11i V3, AIX 7.2, Windows 2016 Server, Windows 10, Solaris 11.3, RHEL 7, and Ubuntu Server 16.04</p></div></div></td></tr><tr><td><div><div><p>Runtime Manager</p></div></div></td><td><div><div><p>v2.12.0+ and later</p></div></div></td></tr></tbody></table>

## 2.4.28

**Apr 29, 2022**

### What’s New

- Added a new optional validation step to the deployment process. This enables you to write your own
  application validators to stop a deployment if the given conditions are not satisfied. See
  [feature documentation](https://docs.mulesoft.com/runtime-manager/rtm-agent-app-validator) for details.

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>Upgraded third-party libraries.</p></td><td><p>SE-24290</p></td></tr></tbody></table>

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><div><div><p>Mule runtime engine</p></div></div></td><td><div><div><p>This agent version is compatible only with Mule 4.1.x, Mule 4.2.x, Mule 4.3.x, and Mule 4.4.x.</p></div></div></td></tr><tr><td><div><div><p>Java</p></div></div></td><td><div><div><p>JRE/JDK 1.8.0</p></div></div></td></tr><tr><td><div><div><p>OS</p></div></div></td><td><div><div><p>MacOS 10.11.x, HP-UX 11i V3, AIX 7.2, Windows 2016 Server, Windows 10, Solaris 11.3, RHEL 7, and Ubuntu Server 16.04</p></div></div></td></tr><tr><td><div><div><p>Runtime Manager</p></div></div></td><td><div><div><p>v2.12.0+ and later</p></div></div></td></tr></tbody></table>

## 2.4.27

**Feb 03, 2022**

### What’s New

- Enabled the Bouncy Castle security provider by adding the property `mule.security.provider` with
  the value **BC** to the runtime `wrapper.conf`, for example,
  `wrapper.java.additional.<n>=-Dmule.security.provider=BC`.

  If you encountered cryptography issues since Mule Agent 2.4.18, you can now use this flag to
  update the agent version and activate Bouncy Castle as a default security provider.

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><div><div><p>Mule runtime engine</p></div></div></td><td><div><div><p>This agent version is compatible only with Mule 4.1.x, Mule 4.2.x, Mule 4.3.x, and Mule 4.4.x.</p></div></div></td></tr><tr><td><div><div><p>Java</p></div></div></td><td><div><div><p>JRE/JDK 1.8.0</p></div></div></td></tr><tr><td><div><div><p>OS</p></div></div></td><td><div><div><p>MacOS 10.11.x, HP-UX 11i V3, AIX 7.2, Windows 2016 Server, Windows 10, Solaris 11.3, RHEL 7, Ubuntu Server 16.04</p></div></div></td></tr><tr><td><div><div><p>Runtime Manager</p></div></div></td><td><div><div><p>v2.12.0+ and later</p></div></div></td></tr></tbody></table>

## 2.4.26

**Dec 21, 2021**

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><div><div><p>Mule runtime engine</p></div></div></td><td><div><div><p>This agent version is compatible only with Mule 4.1.x, Mule 4.2.x, and Mule 4.3.x.</p></div></div></td></tr><tr><td><div><div><p>Java</p></div></div></td><td><div><div><p>JRE/JDK 1.8.0</p></div></div></td></tr><tr><td><div><div><p>OS</p></div></div></td><td><div><div><p>MacOS 10.11.x, HP-UX 11i V3, AIX 7.2, Windows 2016 Server, Windows 10, Solaris 11.3, RHEL 7, Ubuntu Server 16.04</p></div></div></td></tr><tr><td><div><div><p>Runtime Manager</p></div></div></td><td><div><div><p>V2.12.0+</p></div></div></td></tr></tbody></table>

## 2.4.25

**Dec 15, 2021**

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><div><div><p>Mule runtime engine</p></div></div></td><td><div><div><p>This agent version is compatible only with Mule 4.1.x, Mule 4.2.x, and Mule 4.3.x.</p></div></div></td></tr><tr><td><div><div><p>Java</p></div></div></td><td><div><div><p>JRE/JDK 1.8.0</p></div></div></td></tr><tr><td><div><div><p>OS</p></div></div></td><td><div><div><p>MacOS 10.11.x, HP-UX 11i V3, AIX 7.2, Windows 2016 Server, Windows 10, Solaris 11.3, RHEL 7, Ubuntu Server 16.04</p></div></div></td></tr><tr><td><div><div><p>Runtime Manager</p></div></div></td><td><div><div><p>V2.12.0+</p></div></div></td></tr></tbody></table>

## 2.4.24

**Dec 14, 2021**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><div><div><p>Mule runtime engine</p></div></div></td><td><div><div><p>This agent version is compatible only with Mule 4.1.x, Mule 4.2.x, and Mule 4.3.x.</p></div></div></td></tr><tr><td><div><div><p>Java</p></div></div></td><td><div><div><p>JRE/JDK 1.8.0</p></div></div></td></tr><tr><td><div><div><p>OS</p></div></div></td><td><div><div><p>MacOS 10.11.x, HP-UX 11i V3, AIX 7.2, Windows 2016 Server, Windows 10, Solaris 11.3, RHEL 7, Ubuntu Server 16.04</p></div></div></td></tr><tr><td><div><div><p>Runtime Manager</p></div></div></td><td><div><div><p>V2.12.0+</p></div></div></td></tr></tbody></table>

## 2.4.23

**Nov 10, 2021**

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>Fixed an issue that occurred when deploying an application with scheduler configurations.</p></td><td><p>SE-22911</p></td></tr></tbody></table>

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>Mule 4.1.x, Mule 4.2.x, and Mule 4.3.x.</p></td></tr><tr><td><p>Java</p></td><td><p>JRE/JDK 1.8.0</p></td></tr><tr><td><p>OS</p></td><td><p>MacOS 10.11.x, HP-UX 11i V3, AIX 7.2, Windows 2016 Server, Windows 10, Solaris 11.3, RHEL 7, Ubuntu Server 16.04</p></td></tr><tr><td><p>Runtime Manager</p></td><td><p>V2.12.0+</p></td></tr></tbody></table>

## 2.4.22

**Sep 17, 2021**

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>Upgraded third-party libraries.</p></td><td><p>SE-21687</p></td></tr></tbody></table>

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime engine</p></td><td><p>Mule 4.1.x, Mule 4.2.x, and Mule 4.3.x.</p></td></tr><tr><td><p>Java</p></td><td><p>JRE/JDK 1.8.0</p></td></tr><tr><td><p>OS</p></td><td><p>MacOS 10.11.x, HP-UX 11i V3, AIX 7.2, Windows 2016 Server, Windows 10, Solaris 11.3, RHEL 7, Ubuntu Server 16.04</p></td></tr><tr><td><p>Runtime Manager</p></td><td><p>V2.12.0+</p></td></tr></tbody></table>

## 2.4.21

_Aug 09, 2021_

These are the new features and enhancements, known limitations, issues, and fixes in Anypoint
Runtime Manager agent version 2.4.21.

### Fixed Issues

This release includes the following fixes:

- This version contains no updates due to an issue in the release process.

### Compatibility Notes

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><div><div><p>Mule runtime engine</p></div></div></td><td><div><div><p>This agent version is compatible only with Mule 4.1.x, Mule 4.2.x, and Mule 4.3.x.</p></div></div></td></tr><tr><td><div><div><p>Java</p></div></div></td><td><div><div><p>JRE/JDK 1.8.0</p></div></div></td></tr><tr><td><div><div><p>OS</p></div></div></td><td><div><div><p>MacOS 10.11.x, HP-UX 11i V3, AIX 7.2, Windows 2016 Server, Windows 10, Solaris 11.3, RHEL 7, Ubuntu Server 16.04</p></div></div></td></tr><tr><td><div><div><p>Runtime Manager</p></div></div></td><td><div><div><p>V2.12.0+</p></div></div></td></tr></tbody></table>

## 2.4.20

_June 29, 2021_

These are the new features and enhancements, known limitations, issues, and fixes in Anypoint
Runtime Manager agent version 2.4.20.

### Fixed Issues

This release includes the following fixes:

- Custom logging configurations are no longer lost when redeploying an application with a new JAR
  file.

- Renew Certificate action via API REST not functioning due to Bouncy Castle dependency conflict.

- Add validation on configurations while deploying applications on Mule Server. For example, for
  `mule.agent.application.properties.service`, you can only configure `applicationName` and
  `properties`.

### Compatibility Notes

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><div><div><p>Mule runtime engine</p></div></div></td><td><div><div><p>This agent version is compatible only with Mule 4.1.x, Mule 4.2.x, and Mule 4.3.x.</p></div></div></td></tr><tr><td><div><div><p>Java</p></div></div></td><td><div><div><p>JRE/JDK 1.8.0</p></div></div></td></tr><tr><td><div><div><p>OS</p></div></div></td><td><div><div><p>MacOS 10.11.x, HP-UX 11i V3, AIX 7.2, Windows 2016 Server, Windows 10, Solaris 11.3, RHEL 7, Ubuntu Server 16.04</p></div></div></td></tr><tr><td><div><div><p>Runtime Manager</p></div></div></td><td><div><div><p>V2.12.0+</p></div></div></td></tr></tbody></table>

## 2.4.19

_June 8, 2021_

These are the new features and enhancements, known limitations, issues, and fixes in Anypoint
Runtime Manager agent version 2.4.19.

### Fixed Issues

This release includes the following fixes:

- The `mule-agent.yml has an invalid format` error no longer occurs when concurrent agent
  configuration requests are made.

### Compatibility Notes

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><div><div><p>Mule runtime engine</p></div></div></td><td><div><div><p>This agent version is compatible only with Mule 4.1.x, Mule 4.2.x, and Mule 4.3.x.</p></div></div></td></tr><tr><td><div><div><p>Java</p></div></div></td><td><div><div><p>JRE/JDK 1.8.0</p></div></div></td></tr><tr><td><div><div><p>OS</p></div></div></td><td><div><div><p>MacOS 10.11.x, HP-UX 11i V3, AIX 7.2, Windows 2016 Server, Windows 10, Solaris 11.3, RHEL 7, Ubuntu Server 16.04</p></div></div></td></tr><tr><td><div><div><p>Runtime Manager</p></div></div></td><td><div><div><p>V2.12.0+</p></div></div></td></tr></tbody></table>

## 2.4.18

_April 9, 2021_

These are the new features and enhancements, known limitations, issues, and fixes in Anypoint
Runtime Manager agent version 2.4.18.

### New Features and Enhancements

This release includes the following features:

- Implemented FIPS compliance for CloudHub.

- Upgraded the versions of several dependency libraries.

### Fixed Issues

This release includes the following fixes:

- Fixed an `InvalidAlgorithmParameterException` that occurred because a PGP algorithm parameter was
  not supported.

- Fixed an issue in which restarting a stopped application resulted in a `Starting` status in the
  application UI.

### Compatibility Notes

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><div><div><p>Mule runtime engine</p></div></div></td><td><div><div><p>This agent version is compatible only with Mule 4.1.x, Mule 4.2.x, and Mule 4.3.x.</p></div></div></td></tr><tr><td><div><div><p>Java</p></div></div></td><td><div><div><p>JRE/JDK 1.8.0</p></div></div></td></tr><tr><td><div><div><p>OS</p></div></div></td><td><div><div><p>MacOS 10.11.x, HP-UX 11i V3, AIX 7.2, Windows 2016 Server, Windows 10, Solaris 11.3, RHEL 7, Ubuntu Server 16.04</p></div></div></td></tr><tr><td><div><div><p>Runtime Manager</p></div></div></td><td><div><div><p>V2.12.0+</p></div></div></td></tr></tbody></table>

## 2.4.17

_March 12, 2021_

These are the new features and enhancements, known limitations, issues, and fixes in Anypoint
Runtime Manager agent version 2.4.17.

### New Features and Enhancements

This release includes the following features:

- Enabled the keystore password encryption in the `mule-agent.yml` file.

### Fixed Issues

This release includes the following fixes:

- Upgraded the versions of several dependency libraries.

### Compatibility Notes

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><div><div><p>Mule runtime engine</p></div></div></td><td><div><div><p>This agent version is compatible only with Mule 4.1.x, Mule 4.2.x, and Mule 4.3.x.</p></div></div></td></tr><tr><td><div><div><p>Java</p></div></div></td><td><div><div><p>JRE/JDK 1.8.0</p></div></div></td></tr><tr><td><div><div><p>OS</p></div></div></td><td><div><div><p>MacOS 10.11.x, HP-UX 11i V3, AIX 7.2, Windows 2016 Server, Windows 10, Solaris 11.3, RHEL 7, Ubuntu Server 16.04</p></div></div></td></tr><tr><td><div><div><p>Runtime Manager</p></div></div></td><td><div><div><p>V2.12.0+</p></div></div></td></tr></tbody></table>

## 2.4.16

_February 18, 2021_

These are the new features and enhancements, known limitations, issues, and fixes in Anypoint
Runtime Manager agent version 2.4.16.

### New Features and Enhancements

This release includes the following features:

- Added reliability and resiliency enhancements.

### Compatibility Notes

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><div><div><p>Mule runtime engine</p></div></div></td><td><div><div><p>This agent version is compatible only with Mule 4.1.x, Mule 4.2.x, and Mule 4.3.x.</p></div></div></td></tr><tr><td><div><div><p>Java</p></div></div></td><td><div><div><p>JRE/JDK 1.8.0</p></div></div></td></tr><tr><td><div><div><p>OS</p></div></div></td><td><div><div><p>MacOS 10.11.x, HP-UX 11i V3, AIX 7.2, Windows 2016 Server, Windows 10, Solaris 11.3, RHEL 7, Ubuntu Server 16.04</p></div></div></td></tr><tr><td><div><div><p>Runtime Manager</p></div></div></td><td><div><div><p>V2.12.0+</p></div></div></td></tr></tbody></table>

## 2.4.15

_February 12, 2021_

These are the new features and enhancements, known limitations, issues, and fixes in Anypoint
Runtime Manager agent version 2.4.15.

### New Features and Enhancements

This release includes the following features:

- Support for FIPS 140-2 on Anypoint Platform PCE.

### Fixed Issues

This release includes the following fixes:

- Fixed a null pointer exception that occurred when sending analytics data to an external database.

- Fixed an issue that made application deployments unmanaged when restarting domains.

- Fixed a class cast exception that occurred when redeploying an application after changing the
  scheduler type.

- Fixed a file system exception error that occurred while processing the Mule agent configuration
  file for update.

### Compatibility Notes

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><div><div><p>Mule runtime engine</p></div></div></td><td><div><div><p>This agent version is compatible only with Mule 4.1.x, Mule 4.2.x, and Mule 4.3.x.</p></div></div></td></tr><tr><td><div><div><p>Java</p></div></div></td><td><div><div><p>JRE/JDK 1.8.0</p></div></div></td></tr><tr><td><div><div><p>OS</p></div></div></td><td><div><div><p>MacOS 10.11.x, HP-UX 11i V3, AIX 7.2, Windows 2016 Server, Windows 10, Solaris 11.3, RHEL 7, Ubuntu Server 16.04</p></div></div></td></tr><tr><td><div><div><p>Runtime Manager</p></div></div></td><td><div><div><p>V2.12.0+</p></div></div></td></tr></tbody></table>

## 2.4.14

_December 17, 2020_

These are the new features and enhancements, known limitations, issues, and fixes in Anypoint
Runtime Manager agent version 2.4.14.

### Fixed Issues

This release includes the following fixes:

- Fixed an issue in which the application properties failed to load when an application was started.

### Compatibility Notes

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><div><div><p>Mule runtime engine</p></div></div></td><td><div><div><p>This agent version is compatible only with Mule 4.1.x, Mule 4.2.x, and Mule 4.3.x.</p></div></div></td></tr><tr><td><div><div><p>Java</p></div></div></td><td><div><div><p>JRE/JDK 1.8.0</p></div></div></td></tr><tr><td><div><div><p>OS</p></div></div></td><td><div><div><p>MacOS 10.11.x, HP-UX 11i V3, AIX 7.2, Windows 2016 Server, Windows 10, Solaris 11.3, RHEL 7, Ubuntu Server 16.04</p></div></div></td></tr><tr><td><div><div><p>Runtime Manager</p></div></div></td><td><div><div><p>V2.12.0+</p></div></div></td></tr></tbody></table>

## 2.4.13

_December 11, 2020_

These are the new features and enhancements, known limitations, issues, and fixes in Anypoint
Runtime Manager agent version 2.4.13.

### Fixed Issues

This release includes the following fixes:

- Fixed an issue in which the column `policy_violation_policy_name` was not populated when analytic
  data was sent to an external database.

### Compatibility Notes

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><div><div><p>Mule runtime engine</p></div></div></td><td><div><div><p>This agent version is compatible only with Mule 4.1.x, Mule 4.2.x, and Mule 4.3.x.</p></div></div></td></tr><tr><td><div><div><p>Java</p></div></div></td><td><div><div><p>JRE/JDK 1.8.0</p></div></div></td></tr><tr><td><div><div><p>OS</p></div></div></td><td><div><div><p>MacOS 10.11.x, HP-UX 11i V3, AIX 7.2, Windows 2016 Server, Windows 10, Solaris 11.3, RHEL 7, Ubuntu Server 16.04</p></div></div></td></tr><tr><td><div><div><p>Runtime Manager</p></div></div></td><td><div><div><p>V2.12.0+</p></div></div></td></tr></tbody></table>

## 2.4.12

_December 1, 2020_

These are the new features and enhancements, known limitations, issues, and fixes in Anypoint
Runtime Manager agent version 2.4.12.

### New Features and Enhancements

This release includes no new features or enhancements.

### Changes in This Release

This release includes no changed features.

### Fixed Issues

This release includes the following fixes:

- Fixed an issue in which analytic data was not sent to external database due an SQL syntax error.

### Known Limitations and Workarounds

There are no known limitations or workarounds in this release.

### Upgrade Requirements

There are no upgrade requirements for this release.

### Compatibility Notes

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><div><div><p>Mule runtime engine</p></div></div></td><td><div><div><p>This agent version is compatible only with Mule 4.1.x, Mule 4.2.x, and Mule 4.3.x.</p></div></div></td></tr><tr><td><div><div><p>Java</p></div></div></td><td><div><div><p>JRE/JDK 1.8.0</p></div></div></td></tr><tr><td><div><div><p>OS</p></div></div></td><td><div><div><p>MacOS 10.11.x, HP-UX 11i V3, AIX 7.2, Windows 2016 Server, Windows 10, Solaris 11.3, RHEL 7, Ubuntu Server 16.04</p></div></div></td></tr><tr><td><div><div><p>Runtime Manager</p></div></div></td><td><div><div><p>V2.12.0+</p></div></div></td></tr></tbody></table>

## 2.4.11

_November 18, 2020_

These are the new features and enhancements, known limitations, issues, and fixes in Anypoint
Runtime Manager agent version 2.4.11.

### New Features and Enhancements

This release includes no new features or enhancements.

### Changes in This Release

This release includes no changed features.

### Fixed Issues

This release includes the following fixes:

- Fixed an issue in which, after restarting the runtime, the properties of the application did not
  load correctly.

- Fixed an issue in which deploying an application with secure properties failed on Oracle JDK
  distributions.

- Fixed an issue in which the web socket reserved a large amount of memory to buffer connections.

- Fixed an issue in which analytic data was not sent to external database.

- Fixed an issue in which sometimes the agent configuration file was corrupted by invalid
  characters.

### Known Limitations and Workarounds

There are no known limitations or workarounds in this release.

### Upgrade Requirements

There are no upgrade requirements for this release.

### Compatibility Notes

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><div><div><p>Mule runtime engine</p></div></div></td><td><div><div><p>This agent version is compatible only with Mule 4.1.x, Mule 4.2.x, and Mule 4.3.x.</p></div></div></td></tr><tr><td><div><div><p>Java</p></div></div></td><td><div><div><p>JRE/JDK 1.8.0</p></div></div></td></tr><tr><td><div><div><p>OS</p></div></div></td><td><div><div><p>MacOS 10.11.x, HP-UX 11i V3, AIX 7.2, Windows 2016 Server, Windows 10, Solaris 11.3, RHEL 7, Ubuntu Server 16.04</p></div></div></td></tr><tr><td><div><div><p>Runtime Manager</p></div></div></td><td><div><div><p>V2.12.0+</p></div></div></td></tr></tbody></table>

## 2.4.10

_October 7, 2020_

These are the new features and enhancements, known limitations, issues, and fixes in Anypoint
Runtime Manager agent version 2.4.10.

### New Features and Enhancements

This release includes no new features or enhancements.

### Changes in This Release

This release includes no changed features.

### Fixed Issues

This release includes the following fixes:

- Fixed an issue in which starting a flow did not start its scheduler.

- Fixed a null pointer exception that occurred when deploying an application with logging
  configuration.

- Fixed a null pointer exception that occurred when deploying an application with missing
  application properties.

- Fixed an issue in which starting an application resulted in a `Stopping` status in the flows.

- Fixed an issue in which internal agent log messages appeared in the application logs.

- Fixed an issue in which sometimes the agent configuration file was cleared.

- Upgraded the versions of several dependency libraries.

### Known Limitations and Workarounds

There are no known limitations or workarounds in this release.

### Upgrade Requirements

There are no upgrade requirements for this release.

### Compatibility Notes

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><div><div><p>Mule runtime engine</p></div></div></td><td><div><div><p>This agent version is compatible only with Mule 4.1.x, Mule 4.2.x, and Mule 4.3.x.</p></div></div></td></tr><tr><td><div><div><p>Java</p></div></div></td><td><div><div><p>JRE/JDK 1.8.0</p></div></div></td></tr><tr><td><div><div><p>OS</p></div></div></td><td><div><div><p>MacOS 10.11.x, HP-UX 11i V3, AIX 7.2, Windows 2016 Server, Windows 10, Solaris 11.3, RHEL 7, Ubuntu Server 16.04</p></div></div></td></tr><tr><td><div><div><p>Runtime Manager</p></div></div></td><td><div><div><p>V2.12.0+</p></div></div></td></tr></tbody></table>

## 2.4.9

_August 27, 2020_

These are the new features and enhancements, known limitations, issues, and fixes in Anypoint
Runtime Manager agent version 2.4.9.

### New Features and Enhancements

- Support for FIPS 140-2

- Support for the Mulesoft Government Cloud environment

### Changes in This Release

This release includes no changed features.

### Fixed Issues

This release includes no fixed issues.

### Known Limitations and Workarounds

There are no known limitations or workarounds in this release.

### Upgrade Requirements

There are no upgrade requirements for this release.

### Compatibility Notes

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><div><div><p>Mule runtime engine</p></div></div></td><td><div><div><p>This agent version is compatible only with Mule 4.1.x, Mule 4.2.x, and Mule 4.3.x.</p></div></div></td></tr><tr><td><div><div><p>Java</p></div></div></td><td><div><div><p>JRE/JDK 1.8.0</p></div></div></td></tr><tr><td><div><div><p>OS</p></div></div></td><td><div><div><p>MacOS 10.11.x, HP-UX 11i V3, AIX 7.2, Windows 2016 Server, Windows 10, Solaris 11.3, RHEL 7, Ubuntu Server 16.04</p></div></div></td></tr><tr><td><div><div><p>Runtime Manager</p></div></div></td><td><div><div><p>V2.12.0+</p></div></div></td></tr></tbody></table>

## 2.4.8

_July 31, 2020_

These are the new features and enhancements, known limitations, issues, and fixes in Anypoint
Runtime Manager agent version 2.4.8.

### New Features and Enhancements

This release contains no new features or enhancements.

### Changes in This Release

This release includes no changed features.

### Fixed Issues

This release contains the following fixed issue:

- Upgraded several dependency components.

### Known Limitations and Workarounds

There are no known limitations or workarounds in this release.

### Upgrade Requirements

There are no upgrade requirements for this release.

### Compatibility Notes

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><div><div><p>Mule runtime engine</p></div></div></td><td><div><div><p>This agent version is compatible only with Mule 4.1.x, Mule 4.2.x, and Mule 4.3.x.</p></div></div></td></tr><tr><td><div><div><p>Java</p></div></div></td><td><div><div><p>JRE/JDK 1.8.0</p></div></div></td></tr><tr><td><div><div><p>OS</p></div></div></td><td><div><div><p>MacOS 10.11.x, HP-UX 11i V3, AIX 7.2, Windows 2016 Server, Windows 10, Solaris 11.3, RHEL 7, Ubuntu Server 16.04</p></div></div></td></tr><tr><td><div><div><p>Runtime Manager</p></div></div></td><td><div><div><p>V2.12.0+</p></div></div></td></tr></tbody></table>

## 2.4.7

_July 20, 2020_

These are the new features and enhancements, known limitations, issues, and fixes in Anypoint
Runtime Manager agent version 2.4.7.

### New Features and Enhancements

The agent now supports the file protocol for application properties. If an application property is a
URI with a file protocol, the agent reads the file content as the property value. This feature is
disabled by default. To enable it, set the following property in `mule-agent.yaml`:

services.mule.agent.application.properties.service.fileProtocolConfiguration.enabled: true

For more information, see
[ARM Mule Agent Plugin API](https://anypoint.mulesoft.com/exchange/portals/anypoint-platform/f1e97bc6-315a-4490-82a7-23abe036327a.anypoint-platform/mule-agent-plugin-api/).

### Changes in This Release

This release includes no changed features.

### Fixed Issues

This release contains the following fixed issues:

- Fixed an issue in which starting a Mule application after flows become unmanaged caused an error
  message.

- Fixed an issue in which restarting a logging service caused an error message.

- Fixed an issue in which stopping a flow and redeploying the Mule application showed the flow as
  `stopping` instead of `stopped`.

- The DataWeave preview feature now supports binary content for payload content.

### Known Limitations and Workarounds

There are no known limitations or workarounds in this release.

### Upgrade Requirements

There are no upgrade requirements for this release.

### Compatibility Notes

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><div><div><p>Mule runtime engine</p></div></div></td><td><div><div><p>This agent version is compatible only with Mule 4.1.x, Mule 4.2.x, and Mule 4.3.x.</p></div></div></td></tr><tr><td><div><div><p>Java</p></div></div></td><td><div><div><p>JRE/JDK 1.8.0</p></div></div></td></tr><tr><td><div><div><p>OS</p></div></div></td><td><div><div><p>MacOS 10.11.x, HP-UX 11i V3, AIX 7.2, Windows 2016 Server, Windows 10, Solaris 11.3, RHEL 7, Ubuntu Server 16.04</p></div></div></td></tr><tr><td><div><div><p>Runtime Manager</p></div></div></td><td><div><div><p>V2.12.0+</p></div></div></td></tr></tbody></table>

## 2.4.6

_April 7, 2020_

These are the new features and enhancements, known limitations, issues, and fixes in Anypoint
Runtime Manager agent version 2.4.6.

### New Features and Enhancements

This release contains no new features or enhancements.

### Changes in This Release

Reordered the index of the additional Java properties in the `wrapper.conf` file with the following
suffixes:

- `stripquotes`

- `java_version.min`

- `java_version.max`

### Fixed Issues

This release contains the following fixes:

- Fixed an issue in which starting a Mule application after flows become unmanaged caused an error
  message.

- Upgraded the versions of several dependency libraries.

### Known Limitations and Workarounds

There are no known limitations or workarounds in this release.

### Upgrade Requirements

There are no upgrade requirements for this release.

### Compatibility Notes

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><div><div><p>Mule Runtime Engine</p></div></div></td><td><div><div><p>This agent version is compatible only with Mule 4.1.x, Mule 4.2.x, and Mule 4.3.x.</p></div></div></td></tr><tr><td><div><div><p>Java</p></div></div></td><td><div><div><p>JRE/JDK 1.8.0</p></div></div></td></tr><tr><td><div><div><p>OS</p></div></div></td><td><div><div><p>MacOS 10.11.x, HP-UX 11i V3, AIX 7.2, Windows 2016 Server, Windows 10, Solaris 11.3, RHEL 7, Ubuntu Server 16.04</p></div></div></td></tr><tr><td><div><div><p>Runtime Manager</p></div></div></td><td><div><div><p>V2.12.0+</p></div></div></td></tr></tbody></table>

## 2.4.5

_January 24, 2020_

These are the new features and enhancements, known limitations, issues, and fixes in Anypoint
Runtime Manager agent version 2.4.5.

### New Features and Enhancements

This release contains no new features or enhancements.

### Changes in This Release

- Added new modules provided by MuleSoft to the default Runtime Manager agent version 2.x ZIP
  distribution:

  - Zabbix, Graphite, and CloudWatch metrics publishers

  - DB and HTTP API Analytics trackers

### Fixed Issues

This release contains the following fixes:

- JMX Publisher no longer stops publishing metrics after an undeploying an app.

- Starting and stopping applications or flows now sends logs to the correct files.

### Known Limitations and Workarounds

There are no known limitations or workarounds in this release.

### Upgrade Requirements

There are no upgrade requirements for this release.

### Compatibility Notes

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><div><div><p>Mule Runtime Engine</p></div></div></td><td><div><div><p>This agent version is compatible only with Mule 4.1.x, Mule 4.2.x, and Mule 4.3.x.</p></div></div></td></tr><tr><td><div><div><p>Java</p></div></div></td><td><div><div><p>JRE/JDK 1.8.0</p></div></div></td></tr><tr><td><div><div><p>OS</p></div></div></td><td><div><div><p>MacOS 10.11.x, HP-UX 11i V3, AIX 7.2, Windows 2016 Server, Windows 10, Solaris 11.3, RHEL 7, Ubuntu Server 16.04</p></div></div></td></tr><tr><td><div><div><p>Runtime Manager</p></div></div></td><td><div><div><p>V2.12.0+</p></div></div></td></tr></tbody></table>

## 2.4.4

_December 19, 2019_

These are the new features and enhancements, known limitations, issues, and fixes in Anypoint
Runtime Manager agent, version 2.4.4.

### New Features and Enhancements

This release contains no new features or enhancements.

### Changes in This Release

- HTTP callbacks now include a new authentication header emitted via the WebSockets channel.

- Two extra fields were added to the Mule agent REST transport endpoint.

### Fixed Issues

This release contains the following fixes:

- Upgraded the versions of several dependency libraries.

### Known Limitations and Workarounds

There are no known limitations or workarounds in this release.

### Upgrade Requirements

There are no upgrade requirements for this release.

### Compatibility Notes

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><div><div><p>Mule Runtime Engine</p></div></div></td><td><div><div><p>This agent version is compatible only with Mule 4.1.x, Mule 4.2.x, and Mule 4.3.x.</p></div></div></td></tr><tr><td><div><div><p>Java</p></div></div></td><td><div><div><p>JRE/JDK 1.8.0</p></div></div></td></tr><tr><td><div><div><p>OS</p></div></div></td><td><div><div><p>MacOS 10.11.x, HP-UX 11i V3, AIX 7.2, Windows 2016 Server, Windows 10, Solaris 11.3, RHEL 7, Ubuntu Server 16.04</p></div></div></td></tr><tr><td><div><div><p>Runtime Manager</p></div></div></td><td><div><div><p>V2.12.0+</p></div></div></td></tr></tbody></table>

## 2.4.3

_September 26, 2019_

These are the new features and enhancements, known limitations, issues, and fixes in Anypoint
Runtime Manager agent, version 2.4.3.

### New Features and Enhancements

This release contains no new features or enhancements.

### Fixed Issues

This release contains the following fixed issues:

- Fixed connection issues when using an encrypted proxy password stored in mule-agent.yml.

  For information, see
  [Include an Encrypted Password in the mule-agent.yml File](https://docs.mulesoft.com/runtime-manager/rtm-agent-proxy-config#encrypt_password).

- Fixed an issue in which a persistent Object Store that was created with its connector was deleted
  when redeploying and restarting an app through Runtime Manager. (MULE-17300, MULE-17417)

  > [!IMPORTANT] To take advantage of this fix, you must also upgrade your Mule runtime engine to
  > version 4.3.0. See [Mule Runtime 4.3.0 Release Notes](https://docs.mulesoft.com/release-notes/mule-runtime/mule-4.3.0-release-notes).

### Known Limitations and Workarounds

There are no known limitations or workarounds in this release.

### Upgrade Requirements

There are no upgrade requirements for this release.

### Compatibility Notes

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><div><div><p>Mule Runtime Engine</p></div></div></td><td><div><div><p>This agent version is compatible only with Mule 4.1.x, Mule 4.2.x, and Mule 4.3.x.</p></div></div></td></tr><tr><td><div><div><p>Java</p></div></div></td><td><div><div><p>JRE/JDK 1.8.0</p></div></div></td></tr><tr><td><div><div><p>OS</p></div></div></td><td><div><div><p>MacOS 10.11.x, HP-UX 11i V3, AIX 7.2, Windows 2016 Server, Windows 10, Solaris 11.3, RHEL 7, Ubuntu Server 16.04</p></div></div></td></tr><tr><td><div><div><p>Runtime Manager</p></div></div></td><td><div><div><p>V2.12.0+</p></div></div></td></tr></tbody></table>

## 2.4.2

_September 3, 2019_

These are the new features and enhancements, known limitations, issues, and fixes in Anypoint
Runtime Manager agent, version 2.4.2.

### New Features and Enhancements

This release contains no new features or enhancements.

### Changes in This Release

This release contains no changes to existing functionality.

### Fixed Issues

This release contains the following fixed issues:

- Agent logs display null version for Agent 2.x during startup.

- Deployment failure root cause message is truncated when sent to Runtime Manager.

### Known Limitations and Workarounds

There are no known limitations or workarounds in this release.

### Upgrade Requirements

There are no upgrade requirements for this release.

### Compatibility Notes

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><div><div><p>Mule Runtime Engine</p></div></div></td><td><div><div><p>This agent version is compatible only with Mule 4.1.x and Mule 4.2.x.</p></div></div></td></tr><tr><td><div><div><p>Java</p></div></div></td><td><div><div><p>JRE/JDK 1.8.0</p></div></div></td></tr><tr><td><div><div><p>OS</p></div></div></td><td><div><div><p>MacOS 10.11.x, HP-UX 11i V3, AIX 7.2, Windows 2016 Server, Windows 10, Solaris 11.3, RHEL 7, Ubuntu Server 16.04</p></div></div></td></tr><tr><td><div><div><p>Runtime Manager</p></div></div></td><td><div><div><p>V2.12.0+</p></div></div></td></tr></tbody></table>

## 2.4.1

_July 26, 2019_

These are the new features and enhancements, known limitations, issues, and fixes in Anypoint
Runtime Manager agent, version 2.4.1.

### New Features and Enhancements

This release contains no new features or enhancements.

### Changes in This Release

This release contains no changes to existing functionality.

### Fixed Issues

This release contains the following fixed issue:

- NoClassDefFoundError exception when trying to upgrade the agent version 2.3.0 through a proxy.

### Known Limitations and Workarounds

There are no known limitations or workarounds in this release.

### Upgrade Requirements

There are no upgrade requirements for this release.

### Compatibility Notes

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><div><div><p>Mule Runtime Engine</p></div></div></td><td><div><div><p>This agent version is compatible only with Mule 4.1.x and Mule 4.2.x.</p></div></div></td></tr><tr><td><div><div><p>Java</p></div></div></td><td><div><div><p>JRE/JDK 1.8.0</p></div></div></td></tr><tr><td><div><div><p>OS</p></div></div></td><td><div><div><p>MacOS 10.11.x, HP-UX 11i V3, AIX 7.2, Windows 2016 Server, Windows 10, Solaris 11.3, RHEL 7, Ubuntu Server 16.04</p></div></div></td></tr><tr><td><div><div><p>Runtime Manager</p></div></div></td><td><div><div><p>V2.12.0+</p></div></div></td></tr></tbody></table>

## 2.4.0

_July 22, 2019_

These are the new features and enhancements, known limitations, issues, and fixes in Anypoint
Runtime Manager agent, version 2.4.0.

### New Features and Enhancements

This release contains the following new features or enhancements:

- Atomic schedulers modifications: A new HTTP endpoint in the Mule Runtime Manager agent API will
  modify schedulers' settings atomically so that other schedulers deployed to the same Mule runtime
  engine are not triggered. Prior to this update, modifications to schedulers forced the synchronous
  trigger of the schedulers of all applications running in the same Mule runtime engine.

### Changes in This Release

This release contains no changes to existing functionality.

### Fixed Issues

This release contains the following fixed issue:

- Deploying an application that takes longer than one minute to start causes the runtime to
  disconnect from Anypoint Runtime Manager.

- Upgraded the versions of several dependency libraries.

### Known Limitations and Workarounds

There are no known limitations or workarounds in this release.

### Upgrade Requirements

There are no upgrade requirements for this release.

### Compatibility Notes

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><div><div><p>Mule Runtime</p></div></div></td><td><div><div><p>This agent version is compatible only with Mule 4.1.x and Mule 4.2.x.</p></div></div></td></tr><tr><td><div><div><p>Java</p></div></div></td><td><div><div><p>JRE/JDK 1.8.0</p></div></div></td></tr><tr><td><div><div><p>OS</p></div></div></td><td><div><div><p>MacOS 10.11.x, HP-UX 11i V3, AIX 7.2, Windows 2016 Server, Windows 10, Solaris 11.3, RHEL 7, Ubuntu Server 16.04</p></div></div></td></tr><tr><td><div><div><p>Runtime Manager</p></div></div></td><td><div><div><p>V2.12.0+</p></div></div></td></tr></tbody></table>

## See Also

- [Known Issues](https://help.salesforce.com/s/issues)
