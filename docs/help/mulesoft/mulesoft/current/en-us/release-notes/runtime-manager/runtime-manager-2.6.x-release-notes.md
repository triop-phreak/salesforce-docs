---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 253e8cf93bfcd04f0d492e472d6e2b2d6149c1c04e1c5083ff8b8e54073c387c
title: Runtime Manager 2.6.x Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/runtime-manager/runtime-manager-2.6.x-release-notes.md
canonical_url: https://docs.mulesoft.com/release-notes/runtime-manager/runtime-manager-2.6.x-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: bebe6b22a3b4de398b30d07f7e97ae6b843a4b56d6916eeb7b564dbc414b1bf5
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

# Runtime Manager 2.6.x Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## 2.6.1

**November 18, 2017**

This release contains the following enhancements:

<table><colgroup><col> <col></colgroup><tbody><tr><td><div><div><p>Enhancement</p></div></div></td><td><div><div><p>Description</p></div></div></td></tr><tr><td><div><div><p>Deploy an application or example from Exchange</p></div></div></td><td><div><div><p>Runtime Manager enables you to deploy a Mule application or example directly from Anypoint Exchange to a server, server group, or cluster.</p></div></div></td></tr><tr><td><div><div><p>Mule 4 support</p></div></div></td><td><div><div><p>This release provides support for the Mule 4 Early Access release.</p></div></div></td></tr></tbody></table>

### Hardware and Software Requirements

To use Runtime Manager to specify a cluster IP and port in hybrid deployment scenarios, you must be
running Mule runtime, version 3.8.5 or greater.

### Compatibility

Mule Agent plugin integration is compatible with the following component versions:

<table><colgroup><col> <col></colgroup><tbody><tr><td><div><div><p>Availability</p></div></div></td><td><div><div><p>Cloud only</p></div></div></td></tr><tr><td><div><div><p>Mule Agent Plugin</p></div></div></td><td><div><div><p>Version 1.9.0 or later is required for all new features.</p></div></div></td></tr><tr><td><div><div><p>Mule</p></div></div></td><td><div><div><p>3.9.0 and later is required for the application properties feature.</p></div></div></td></tr><tr><td><div><div><p>API Gateway</p></div></div></td><td><div><div><p>2.x and above for API Analytics</p></div></div></td></tr></tbody></table>

### Fixed Issues

The following issues were fixed in this release:

- Fixed issue where Runtime Manager was unable to stop Mule4 applications.

- Fixed issue where Runtime Manager was unable to delete Mule 4 applications from serverGroups or
  Clusters

- Fixed issue where clusterization was working with the Mule 4 Runtime Manager Agent.

### Known Issues

- Schedule Management is not supported on Mule 4 EA.

- Autodiscovery of server properties is not supported on Mule 4 EA.

- Application Properties are not supported on Mule 4 EA.

### Deprecated Features or Functionality

No change.

### Migration

No change.

### Support

No change.

## 2.6.0

**October 21, 2017**

This release contains the following enhancements:

<table><colgroup><col> <col></colgroup><tbody><tr><td><div><div><p>Enhancement</p></div></div></td><td><div><div><p>Description</p></div></div></td></tr><tr><td><div><div><p>Autodiscovery of remote server properties</p></div></div></td><td><div><div><p>Enables Runtime Manager to display environment and system properties of remote servers and Mule runtimes. This feature is applicable to hybrid deployment scenarios only.</p></div></div></td></tr><tr><td><div><div><p>Application properties</p></div></div></td><td><div><div><p>Enables you to set application properties from Runtime Manager during application deployment. This feature is applicable to hybrid deployment scenarios only.</p></div></div></td></tr><tr><td><div><div><p>Schedule management</p></div></div></td><td><div><div><p>Adds support for polls to applications deployed in a hybrid deployment scenario. The feature is only supported on single-server environments. It is not supported on servers within server groups or clusters.</p></div></div></td></tr><tr><td><div><div><p>Disable Insights</p></div></div></td><td><div><div><p>Adds ability to control access to the Insights component for an organization or sub-organization. To prohibit this component, contact your customer success representative.</p></div></div></td></tr><tr><td><div><div><p>Increased application size</p></div></div></td><td><div><div><p>Adds support for asynchronous uploads of files and increased the supported application file size from 100MB to 200MB</p></div></div></td></tr></tbody></table>

### Hardware and Software Requirements

To use Runtime Manager to specify a cluster IP and port in hybrid deployment scenarios, you must be
running Mule runtime, version 3.8.5 or greater.

### Compatibility

Mule Agent plugin integration is compatible with the following component versions:

<table><colgroup><col> <col></colgroup><tbody><tr><td><div><div><p>Availability</p></div></div></td><td><div><div><p>Cloud only</p></div></div></td></tr><tr><td><div><div><p>Mule Agent Plugin</p></div></div></td><td><div><div><p>Version 1.9.0 or later is required for all new features.</p></div></div></td></tr><tr><td><div><div><p>Mule</p></div></div></td><td><div><div><p>3.9.0 and later is required for the application properties feature.</p></div></div></td></tr><tr><td><div><div><p>API Gateway</p></div></div></td><td><div><div><p>2.x and above for API Analytics</p></div></div></td></tr></tbody></table>

### Fixed Issues

None.

### Known Issues

None.

### Deprecated Features or Functionality

No change.

### Migration

No change.

### Support

No change.

## See Also

- [Known Issues](https://help.salesforce.com/s/issues)
