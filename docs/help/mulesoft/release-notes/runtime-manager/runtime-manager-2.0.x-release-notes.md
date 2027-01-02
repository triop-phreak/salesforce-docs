---
product: Release Notes
version: master
keywords: arm, runtime manager, release notes
---

# Runtime Manager 2.0.x Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## 2.0.0

Anypoint Runtime Manager version 2.0.0 includes new and granular troubleshooting functionality such
as **Insight** for hybrid users, **flow management** and more granular monitoring graphs so users
detect the source of their issues more quickly.

### Hardware and Software Requirements

No change.

### Compatibility

Agent plugins integration is compatible with the following runtime versions:

<table><colgroup><col> <col></colgroup><tbody><tr><td><div><div><p>Mule</p></div></div></td><td><div><div><p>3.6.x and above.</p></div></div></td></tr><tr><td><div><div><p>Availability</p></div></div></td><td><div><div><p>Cloud only.</p></div></div></td></tr><tr><td><div><div><p>API GateWay</p></div></div></td><td><div><div><p>2.x and above for API Analytics</p></div></div></td></tr><tr><td><div><div><p>Runtime Manager Agent</p></div></div></td><td><div><div><p><a href="../runtime-manager-agent/runtime-manager-agent-1.5.x-release-notes#1-5-0">1.5.0 and above</a> for Insight and <a href="../runtime-manager-agent/runtime-manager-agent-1.6.x-release-notes#1-6-0">1.6.0 and above</a> for <a href="../../runtime-manager/flow-management">Flow Management</a> and <a href="../../runtime-manager/insight">all metrics charts</a></p></div></div></td></tr></tbody></table>

### Features and Functionality

- **Insight for Hybrid Users**: [Insight](../../runtime-manager/insight) gives users the ability to
  troubleshoot their applications for performance and health related issues at a granular level,
  thus enabling users to determine the root cause of an issue quickly and efficiently. This is now
  available for all users.

- **Flow Management**: Users will have the ability to manage their problematic flows in runtime.
  They can now just disable a flow without disrupting the entire application.

- **Monitoring V2.0**: This release contains granular monitoring charts for metrics that are
  pertinent to On-Premises servers and are hence used by Hybrid users.  
  The new charts include:

  - Garbage Collection

  - Heap/Non-Heap

  - Load average

  - Thread count.

Additionally alerts have been set for Load Average and Thread count.

> [!NOTE] Flow management and monitoring V2.0 functionality is only available for integration
> applications deployed On-Premises, but management occurs through a cloud console.

### Deprecated Features or Functionality

None.

## See Also

- [Known Issues](https://help.salesforce.com/s/issues)
