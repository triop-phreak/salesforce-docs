---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a87dcd66f585275b6499a1afb61baa6c01f3361411f4f71aa84d04b33b39f6b7
title: Runtime Manager 1.3.x Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/runtime-manager/anypoint-runtime-manager-1.3.x-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/runtime-manager/anypoint-runtime-manager-1.3.x-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 1e3afc07c3eba663a63ba921967ed35bf453a9f964c46928d2e8c8c44950c95f
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# Runtime Manager 1.3.x Release Notes

## [](#1-3-1)1.3.1

Anypoint Runtime Manager version 1.3.1 is a minor release that includes performance enhancements, bug fixes, and native support for Splunk’s http event collector in our handler.

### [](#hardware-and-software-requirements)Hardware and Software Requirements

No change.

### [](#compatibility)Compatibility

Agent plugins integrations is compatible with the following runtime versions:

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Mule</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3.6.x and above</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Availability</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Cloud only</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>API GateWay</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>2.x and above for API Analytics</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Runtime Manager Agent</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>1.1.0 and above. However it is recommended that you use the latest version of Agent. Click <a href="https://docs.mulesoft.com/jp/release-notes/runtime-manager-agent/runtime-manager-agent-1.4.x-release-notes" class="xref page">here</a> for the latest version of Agent.</p>
</div></div></td>
</tr>
</tbody>
</table>

<table><tbody><tr><td class="icon"><i class="fa icon-tip" title="Tip"></i></td><td class="content">The Runtime Manager version that is bundled as part of the Anypoint Platform Private Cloud Edition is <a href="https://docs.mulesoft.com/jp/release-notes/runtime-manager/runtime-manager-1.2.x-release-notes#1-2-0" class="xref page">Version 1.2</a>.</td></tr></tbody></table>

### [](#features-and-functionality)Features and Functionality

- **Splunk handler enhancement**: Added support for Splunk’s TCP and HTTP Event Collector, so Splunk users can easily and securely send events from MuleSoft’s platform into Splunk.
- **JMX handler enhancements**.

### [](#deprecated-features-or-functionality)Deprecated Features or Functionality

None.

### [](#resolved-issues)Resolved Issues

Includes usability, performance enhancements, and bug fixes.

- CHHYBRID-591: Applications in “Failed” state can now be started
- CHHYBRID-963: User can no longer create Server Groups or Clusters if servers have different agent versions
- CHHYBRID-1107: Behavioral improvements while redeploying of domains in the Runtime Manager Agent
- CHHYBRID-1135: Server deletion enhancements.
- CHHYBRID-1176: Users with no permission to see the “Servers” page will now be re-directed.
- CHHYBRID-1180: Ability to upload large applications without affecting performance.
- CHHYBRID-1198: Memory optimization while deploying an app
- CHHYBRID-1209: Fixed ability to configure Plugins when Event Tracking Level is None.
- CHHYBRID-1218: Fixed error when a user wants to perform an action in the deployment
- CHHYBRID-1223: Fixed enabling the agent plugin for Runtime Manager Agent versions that are greater than 1.2.0
- CHHYBRID-1226: Clusters created in 1.2.0 cannot be deleted in 1.3.0
- CHHYBRID-1233: Correct positioning of Failed message when an application fails

### [](#migration-guidance)Migration Guidance

No migration required.

## [](#1-3-0)1.3.0

The Anypoint Runtime Manager, V1.3, release features usability enhancements on clustering support, backend improvements to enhance performance and functionality for the upcoming releases, and bug fixes. Including, but not limited to the mule connection manager.

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">This release is only available for the cloud version of the Runtime Manager, accesible online through the <a href="https://anypoint.mulesoft.com/login/">Anypoint Platform</a>. It’s not yet available for the On Premises version of the Runtime Manager.</td></tr></tbody></table>

### [](#hardware-and-software-requirements-2)Hardware and Software Requirements

No change.

### [](#compatibility-2)Compatibility

Agent plugins integrations is compatible with the following runtime versions:

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Mule</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3.6.x and above</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Availability</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Cloud only</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>API GateWay</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>2.x and above for API Analytics</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Runtime Manager Agent</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>1.1.0 and above. However it is recommended that you use the latest version of Agent. Click <a href="https://docs.mulesoft.com/jp/release-notes/runtime-manager-agent/runtime-manager-agent-1.4.x-release-notes" class="xref page">here</a> for the latest version of Agent.</p>
</div></div></td>
</tr>
</tbody>
</table>

<table><tbody><tr><td class="icon"><i class="fa icon-tip" title="Tip"></i></td><td class="content">The Runtime Manager version that is bundled as part of the Anypoint Platform Private Cloud Edition is <a href="https://docs.mulesoft.com/jp/release-notes/runtime-manager/runtime-manager-1.2.x-release-notes#1-2-0" class="xref page">Version 1.2.0</a>.</td></tr></tbody></table>

### [](#features-and-functionality-2)Features and Functionality

#### [](#usability-enhancements-for-clustering-this-release-includes-improvements-in-clustering-support-in-arm)Usability Enhancements for Clustering: this release includes improvements in clustering support in ARM

- Visibility among nodes: Users now have the ability to view any communication issues between nodes in a cluster.
- Main node: Identifies the main node in a cluster.
- The IP of the nodes are now visible.
- Cluster deployment changes: When a node is removed from a cluster the applications will be undeployed, avoiding unexpected behaviors.

#### [](#rdbms-support-beta)RDBMS support (Beta)

Agent modules for Mule Runtime event tracking and API Gateway analytics, available on request. Support for MySQL, MSSQL and Oracle.

### [](#deprecated-features-or-functionality-2)Deprecated Features or Functionality

None.

### [](#resolved-issues-2)Resolved Issues

- SE-2861: Cannot delete disconnected servers with applications
- CHHYBRID-962: User should not be able to create cluster and server groups if servers have different agent versions
- CHHYBRID-1104: Cluster nodes are restarted multiple times during creation
- CHHYBRID-1106: Configuration not synchronizing on server startup for groups and clusters
- CHHYBRID-1113: Duplicated server name in Application panel

### [](#migration-guidance-2)Migration Guidance

No migration required from older versions

### [](#support)Support

No change.

## [](#see-also)See Also

- [Known Issues](https://help.salesforce.com/s/issues)