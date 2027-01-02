---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: f789982adef3954c6e3b43aab9f924eddea2057d77cb854fa3b4668bcd61d743
title: Runtime Manager 1.5.x Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/runtime-manager/runtime-manager-1.5.x-release-notes.md
canonical_url: https://docs.mulesoft.com/release-notes/runtime-manager/runtime-manager-1.5.x-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 715000c26fc2ccdc4b9073f1b61a849c948aa62ae7304680e580360b5b3d974a
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
keywords: arm, runtime manager, release notes
---

# Runtime Manager 1.5.x Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## 1.5.1

Anypoint Runtime Manager version 1.5.1 includes enhancements and bug fixes.

### Hardware and Software Requirements

No change.

### Compatibility

Agent plugins integrations is compatible with the following runtime versions:

<table><colgroup><col> <col></colgroup><tbody><tr><td><div><div><p>Mule</p></div></div></td><td><div><div><p>3.6.x and above.</p></div></div></td></tr><tr><td><div><div><p>Availability</p></div></div></td><td><div><div><p>Cloud only.</p></div></div></td></tr><tr><td><div><div><p>API GateWay</p></div></div></td><td><div><div><p>2.x and above for API Analytics</p></div></div></td></tr><tr><td><div><div><p>Runtime Manager Agent</p></div></div></td><td><div><div><p><a href="https://docs.mulesoft.com/release-notes/runtime-manager-agent/runtime-manager-agent-1.5.x-release-notes#1-5-1">1.5.1 and above for Insight and Dashboards</a></p></div></div></td></tr></tbody></table>

### Deprecated Features or Functionality

None.

### Resolved Issues

- Several Application/Server dashboards enhancements

- CHHYBRID-1954: New timepicker in the applications tab of SG/Cluster Dashboard

- CHHYBRID-1957: Increase applications and targets timeouts

- CHHYBRID-1956: Fix "Last updated" label style in latest Chrome version

- CHHYBRID-1968: Alerts now have links to the pertinent dashboards

- CHHYBRID-1961: Ability to filter per resource type in alert conditions

- CHHYBRID-1980: Warning in server group/Cluster page if the plugins are incompatible

### Migration Guidance

No migration required.

### Known Issues

Apps/servers report a false state of “Not Connected” state even though they are online. This is a
rare event that occurs in extremely short bursts and does not affect the performance or activity of
the system. It fixes itself without any intervention.

## 1.5.0

The Anypoint Runtime Manager, V1.5, release that includes new functionality such as monitoring
dashboards with alerts, troubleshooting tools (insight), enhancements and bug fixes.

### Hardware and Software Requirements

No change.

### Compatibility

Agent plugins integrations is compatible with the following runtime versions:

<table><colgroup><col> <col></colgroup><tbody><tr><td><div><div><p>Mule</p></div></div></td><td><div><div><p>3.6.x and above.</p></div></div></td></tr><tr><td><div><div><p>Availability</p></div></div></td><td><div><div><p>Cloud only.</p></div></div></td></tr><tr><td><div><div><p>API GateWay</p></div></div></td><td><div><div><p>2.x and above for API Analytics</p></div></div></td></tr><tr><td><div><div><p>Runtime Manager Agent</p></div></div></td><td><div><div><p><a href="https://docs.mulesoft.com/release-notes/runtime-manager-agent/runtime-manager-agent-1.5.x-release-notes#1-5-0">1.5.0 and above for Insight and Dashboards</a></p></div></div></td></tr></tbody></table>

### Features and Functionality

- **Monitoring Dashboards & Alerts**: Users who deploy their apps on servers now have the ability to
  monitor the performance and health of the integration applications, API proxies, servers, server
  groups, and clusters via [dashboards](https://docs.mulesoft.com/runtime-manager/monitoring-dashboards) or
  [alerts](https://docs.mulesoft.com/runtime-manager/alerts-on-runtime-manager), within the Anypoint Platform
  ([1.5.0 Runtime Manager Agent](https://docs.mulesoft.com/release-notes/runtime-manager-agent/runtime-manager-agent-1.5.x-release-notes#1-5-0)
  and above is required).

- **Insight for Hybrid**: [Insight](https://docs.mulesoft.com/runtime-manager/insight) gives users the ability to
  troubleshoot their applications for performance and health related issues at a granular level,
  thus enabling users to determine the root cause of an issue quickly and efficiently. Users who
  need this feature will need to request access, please contact your customer success representative
  ([1.5.0 Runtime Manager Agent](https://docs.mulesoft.com/release-notes/runtime-manager-agent/runtime-manager-agent-1.5.x-release-notes#1-5-0)
  and above is required).

- **MMC to ARM Migration Scripts**: MMC users can now migrate to Runtime Manager. The documentation
  & scripts to facilitate this process are available in the Download section of the Support Center.

### Deprecated Features or Functionality

None.

### Resolved Issues

- SE-3766: ARM alert emails do not render HTML code correctly.

- SE-3676: Start/Stop Application buttons via ARM without permissions returned an unspecific error
  message.

- SE-3786: Can’t remove servers or applications from ARM because of some inconsistencies.

- SE-3687: Servers informed DISCONNECTED status while RUNNING because of timeout issues.

- CHHYBRID-1428: When a server group or cluster is deleted, any alerts associated with it need to be
  removed at the same time. If the Alerts aren’t deleted, they will NOT be triggered.

- CHHYBRID-1737: Application with the same names deployed on different servers do not have a clear
  distinction while setting up alerts.

### Migration Guidance

No migration required.

### Known Issues

None

## See Also

- [Known Issues](https://help.salesforce.com/s/issues)
