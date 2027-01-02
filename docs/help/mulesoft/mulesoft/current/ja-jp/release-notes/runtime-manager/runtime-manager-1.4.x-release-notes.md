---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 96b3dabddcde3015a26a3f369b5f9ea6811407722284c0a5a066ed91efec75b8
title: Runtime Manager 1.4.x Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/runtime-manager/runtime-manager-1.4.x-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/runtime-manager/runtime-manager-1.4.x-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c1c918017ddf73eadbf9fef5e6ffeeeb2857bb0944ba5d0d4321eb9d945433ca
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# Runtime Manager 1.4.x Release Notes

## [](#1-4-1)1.4.1

Anypoint Runtime Manager version 1.4.1 is a minor release that officially GAs Unified Alerts for Cloud & Hybrid deployments. Runtime Managers (hybrid) users now have the alerts functionality and existing cloud users now have a global view of all their alerts.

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
<p>3.6.x and above.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Availability</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Cloud only.</p>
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
<p>1.2.0 and above. However it is recommended that you use the latest version of Agent. Click <a href="https://docs.mulesoft.com/jp/release-notes/runtime-manager-agent/runtime-manager-agent-1.4.x-release-notes" class="xref page">here</a> for the latest version of Agent.</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#features-and-functionality)Features and Functionality

- **Unified Alerts for Cloudhub + Anypoint Runtime Manager**: Unified event based alerts for CloudHub and Runtime Manager. It enables IT Operations users to have the ability to proactively monitor several incidents. Support for business groups enables admins to manage read & write access to alerts. See [Alerts](https://docs.mulesoft.com/jp/runtime-manager/alerts-on-runtime-manager).
- **Support for static IP addresses**: Agent can now support specific static addresses. See [static IP addresses](https://docs.mulesoft.com/jp/runtime-manager/rtm-agent-allowlists#static-ip-addresses).

### [](#deprecated-features-or-functionality)Deprecated Features or Functionality

None.

### [](#resolved-issues)Resolved Issues

None.

### [](#migration-guidance)Migration Guidance

No migration required.

### [](#known-issues)Known Issues

- An application running on a cluster or group may not be able to send an alert when one or more of its nodes restarts. If an alert is triggered while a node is restarting, the alert will not be sent even if the node successfully comes back online.
- Application with the same names deployed on different servers do not have a clear distinction while setting up alerts.
- When a server group or cluster is deleted, any alerts associated with it **_need to be removed at the same time_**. If the Alerts aren’t deleted, they will NOT be triggered.

## [](#1-4-0)1.4.0

The Anypoint Runtime Manager, V1.4, release includes new functionality such as audit logging, performance enhancements, and bug fixes. It also includes an Early Access version of Alerts for Runtime Manager that is available for select beta users and available as a GA on April 23rd 2016.

Additionally, once logged in to the Anypoint Platform, CloudHub and Runtime Manager users will now be able to access the console via a link that says **Runtime Manager** instead of "CloudHub", on the nav bar.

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
<p>3.6.x and above.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Availability</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Cloud only.</p>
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
<p>1.2.0 and above. However it is recommended that you use the latest version of Agent. Click <a href="https://docs.mulesoft.com/jp/release-notes/runtime-manager-agent/runtime-manager-agent-1.4.x-release-notes" class="xref page">here</a> for the latest version of Agent.</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#features-and-functionality-2)Features and Functionality

- **Audit Logging for Runtime Manager Events:** User actions within the Anypoint Platform are now recorded and available for auditing. See [Audit Logging](https://docs.mulesoft.com/jp/access-management/audit-logging).
- **Name change on homepage:** Cloudhub and Runtime Manager customers will now access the console via a link that says “Runtime Manager” instead of "CloudHub" on the nav bar.
- **(Beta Users only) Unified Alerts for Cloudhub + Anypoint Runtime Manager:** Unified event based [alerts](https://docs.mulesoft.com/jp/runtime-manager/alerts-on-runtime-manager) for Cloudhub and Runtime Manager. It enables IT Operations users to have the ability to proactively monitor several incidents. Support for business groups enables admins to manage read & write access to alerts. The GA date for this feature is April 23rd 2016.

### [](#deprecated-features-or-functionality-2)Deprecated Features or Functionality

None.

### [](#resolved-issues-2)Resolved Issues

Includes usability, performance enhancements, and bug fixes. The main ones are listed below:

- SE-3401: ARM marks applications as undeployed (Communication Issue).
- CHHYBRID-1271: Deleting a cluster with a deployment throws an internal server error.
- CHHYBRID-1107: Redeployment of domains results in undeployment of applications associated with the domain.
- CHHYBRID-1293: Fixed behavior while deploying an application to a cluster with a failed Deployment

### [](#migration-guidance-2)Migration Guidance

No migration required.

## [](#see-also)See Also

- [Known Issues](https://help.salesforce.com/s/issues)