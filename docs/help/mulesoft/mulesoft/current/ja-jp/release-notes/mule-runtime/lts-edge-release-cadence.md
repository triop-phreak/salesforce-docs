---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 19a3a3aa80f6e7fa73f0d704a0bd4bc5862c1c764bfe06351feb99a749c3888e
title: Edge and LTS Releases for Mule
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/mule-runtime/lts-edge-release-cadence.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/mule-runtime/lts-edge-release-cadence
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 6cf6d983f83fd5c8dae65e5a8cb39077d7bd4f4fc43c556b9ab88941172f881d
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# Edge and LTS Releases for Mule

Starting with Mule 4.5, MuleSoft introduces two new release channels, Edge and Long-Term Support (LTS). Both release channels are available in all our deployment models: Anypoint Runtime Fabric, CloudHub, CloudHub 2.0, and Hybrid Standalone.

Release cadence refers to new Mule runtime versions. Patch updates for supported versions continue to follow the monthly patch update schedule.

Consider these factors to determine the approach that best suits your requirements ahead of the Mule 4.4 End of Standard Support.

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 25%;">
<col style="width: 25%;">
<col style="width: 25%;">
<col style="width: 25%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Channel Type</th>
<th class="tableblock halign-left valign-top">Release Cadence</th>
<th class="tableblock halign-left valign-top">Differentiators</th>
<th class="tableblock halign-left valign-top">Support Coverage</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Edge</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Up to three times per year</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Includes new features on a frequent release cadence with shorter maintenance coverage.</p>
</li>
<li>
<p>Versions aren’t FedRAMP approved.</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>For versions 4.9 and later:</p>
</div>
<div class="ulist">
<ul>
<li>
<p>Standard Support until one month after the next Edge version is released</p>
</li>
<li>
<p>3 months of Extended Support</p>
</li>
</ul>
</div>
<div class="paragraph">
<p>For version 4.8:</p>
</div>
<div class="ulist">
<ul>
<li>
<p>5 months of Standard Support</p>
</li>
<li>
<p>3 months of Extended Support</p>
</li>
</ul>
</div>
<div class="paragraph">
<p>For versions 4.5 to 4.7:</p>
</div>
<div class="ulist">
<ul>
<li>
<p>4 months of Standard Support</p>
</li>
<li>
<p>4 months of Extended Support</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>LTS</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Periodic (Scheduled for February)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Includes new features introduced in prior Edge releases, along with new features introduced in the February Edge release. This release is maintained for an extended period over being the first to adopt new capabilities.</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>For version 4.6 and later:</p>
</div>
<div class="ulist">
<ul>
<li>
<p>A minimum of 18 months of Standard Support</p>
</li>
<li>
<p>A minimum of 6 months of Extended Support</p>
</li>
</ul>
</div></div></td>
</tr>
</tbody>
</table>

If an LTS version is released in February, both Edge and LTS share the same underlying version, including the same minor Mule runtime version and new features.

To review the new support policy that aligns with the new release periods and types of releases, see [MuleSoft Support Policy](https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/legal/Agreements/versioning-back-support-policy.pdf).

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">For information about the monthly patch update process, see <a href="https://docs.mulesoft.com/jp/release-notes/mule-runtime/patching-mule-versions" class="xref page">Update Patches to Mule</a>.</td></tr></tbody></table>

## [](#edge_channel)Edge Channel

Starting with Mule 4.5, MuleSoft releases Edge versions up to three times a year. Use the Edge channel if you want to stay on top of the latest features and feel comfortable with a more frequent release cycle and auto-app upgrade cycle. The Edge channel includes the latest features and innovations available on the MuleSoft platform.

## [](#lts_channel)LTS Channel

Starting with Mule 4.6, MuleSoft releases Long-Term Support (LTS) versions periodically, scheduled for February. If you’re on Mule 4.4, you aren’t required to upgrade to Mule 4.6. However, because Mule 4.5 was released in October 2023, Standard Support for Mule 4.4 ends in October 2024, followed by the end of Extended Support in October 2025. For CloudHub and CloudHub 2.0 customers, once Standard Support for Mule 4.4 ends, if you want to deploy new apps, you must do so on Mule 4.6 LTS or Mule 4.8 Edge. Use the LTS channel if you want to avoid maintaining new versions frequently. The LTS channel adopts new capabilities after they have been introduced via Edge releases.

## [](#switch-from-an-edge-version-to-an-lts-version)Switch from an Edge Version to an LTS Version

You can switch from an Edge version to an LTS version and vice versa. However, when moving from Edge to LTS, you must choose a later LTS version. For example, if you choose Mule 4.6 LTS and you want to implement a specific new feature released on Mule 4.7 Edge, you can opt into that Edge release, then merge into Mule 4.9 LTS once it is available. MuleSoft does not support apps that are switched from Edge to an older LTS version. For example, switching an app from Mule 4.7 Edge to Mule 4.6 LTS might result in losing some of the new features in the older LTS version.

## [](#mule-runtime-release-cadence-support)Mule Runtime Release Cadence Support

This table shows the Mule runtime release cadence support for each channel:

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Mule Version</th>
<th class="tableblock halign-left valign-top">Release Date</th>
<th class="tableblock halign-left valign-top">Java Version</th>
<th class="tableblock halign-left valign-top">End of Standard Support</th>
<th class="tableblock halign-left valign-top">End of Extended Support</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.13 Edge</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">October 2026</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">17</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">March 2027</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">June 2027</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.12 Edge</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">June 2026</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">17</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">November 2026</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">February 2027</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.11 Edge</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">February 2026</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">17</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">July 2026</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">October 2026</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.10 Edge</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">October 2025</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">17</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">March 2026</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">June 2026</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.9 LTS</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">February 2025</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">17</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">August 2027</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">February 2028</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.9 Edge</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">February 2025</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">17</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">November 2025</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">February 2026</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.8 Edge</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">October 2024</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">March 2025</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">June 2025</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.7 Edge</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">June 2024</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">October 2024</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">February 2025</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.6 LTS</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">February 2024</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">August 2026</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">February 2027</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.6 Edge</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">February 2024</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8, 11, and 17</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">June 2024</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">October 2024</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.5 Edge</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">October 2023</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 and 11</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">February 2024</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">June 2024</p></td>
</tr>
</tbody>
</table>

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">MuleSoft provides an extended support window for version 4.6 LTS due to its compatibility with Java 8, 11, and 17.</td></tr></tbody></table>

## [](#deployment-models-and-application-lifecycle-management)Deployment Models and Application Lifecycle Management

Application lifecycle management depends on the deployment model.

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 25%;">
<col style="width: 25%;">
<col style="width: 25%;">
<col style="width: 25%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Action</th>
<th class="tableblock halign-left valign-top">CloudHub and CloudHub 2.0</th>
<th class="tableblock halign-left valign-top">Runtime Fabric</th>
<th class="tableblock halign-left valign-top">Hybrid Standalone</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Deploy net new apps</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Deploy to the latest minor-patch version available under Standard Support of each channel.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Deploy to any patch version of Mule runtime available under Standard or Extended Support. By default, the latest version of Mule runtime is selected.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Deploy while versions are in support period.</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Auto-upgrade</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>MuleSoft applies two distinct types of automatic updates:</p>
</div>
<div class="ulist">
<ul>
<li>
<p>Auto-patching (within the same minor version): Every month, apps in both the Edge and LTS channels are automatically updated to the latest available patch of their current minor version, as long as the app’s TLS version is compatible with the new patch. For example, an app can be updated from Mule <code>4.9.19</code> to <code>4.9.20</code>. Monthly auto-patching doesn’t change the minor version. Patches are backward compatible and include bug fixes and security updates. Security updates can also be applied outside the regular schedule to address critical vulnerabilities. See the patching schedule for <a href="https://docs.mulesoft.com/jp/release-notes/cloudhub/cloudhub-runtimes-release-notes" class="xref page">CloudHub</a> and <a href="https://docs.mulesoft.com/jp/release-notes/cloudhub-2/cloudhub-2-runtimes-release-notes" class="xref page">CloudHub 2.0</a>.</p>
</li>
<li>
<p>Auto-upgrade (to a new minor version): When a minor version reaches End of Standard Support, apps are handled differently depending on the release channel:</p>
<div class="ulist">
<ul>
<li>
<p>Edge: Apps are automatically upgraded to the latest minor version in the Edge channel. The auto-upgrade occurs six weeks after the version reaches End of Standard Support, during that month’s patching schedule. Before the auto-upgrade, you have a self-upgrade window to move to the new minor version yourself.</p>
</li>
<li>
<p>LTS: Apps aren’t automatically upgraded to a new minor version when the version reaches End of Standard Support. To move to a later LTS minor version, upgrade your application manually. Apps that remain on a version through End of Extended Support are subject to the forced-upgrade behavior described in End of Extended Support.</p>
</li>
</ul>
</div>
</li>
</ul>
</div>
<div class="paragraph">
<p>Runtime version compatibility: Apps running Mule runtime 4.9 or earlier aren’t auto-upgraded to Mule runtime 4.10 or later. Mule 4.10 removes support for TLS 1.0 and 1.1, which can cause compatibility issues and break existing applications if upgraded automatically. Apps running earlier versions, such as Mule 4.6, can be auto-upgraded only as far as the Mule 4.9 release line and are moved to the latest available Mule 4.9 patch. To use Mule runtime 4.10 or later, upgrade your application manually.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Applications aren’t auto-upgraded by MuleSoft without customer-initiated actions.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">No auto-upgrade capabilities</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Self-upgrade</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>For apps in the Edge channel, you can manually upgrade during the fixed window after the runtime version reaches End of Standard Support. See patching schedule for <a href="https://docs.mulesoft.com/jp/release-notes/cloudhub/cloudhub-runtimes-release-notes" class="xref page">CloudHub</a> and <a href="https://docs.mulesoft.com/jp/release-notes/cloudhub-2/cloudhub-2-runtimes-release-notes" class="xref page">CloudHub 2.0</a>.</p>
</div>
<div class="ulist">
<ul>
<li>
<p>Edge: Six weeks</p>
</li>
<li>
<p>LTS: Manual upgrade only (no automatic minor upgrade schedule)</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Always available</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Using the <a href="https://docs.mulesoft.com/mule-runtime/latest/mule-upgrade-tool" class="xref page">Mule Upgrade Tool</a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Rollback</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Available to the previously used version</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Available to the previously used version</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Available to the previous used version using the <a href="https://docs.mulesoft.com/mule-runtime/latest/mule-upgrade-tool" class="xref page">Mule Upgrade Tool</a>.</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Restart apps</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Always</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Always</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Always while the version is within the support period</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Keep running applications</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Until End of Extended Support</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Always</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Always</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">End of Extended Support</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Shutdown running apps.<br>
Starting with Mule 4.7, CloudHub and CloudHub 2.0 applications in the Edge or LTS channels that are still running <a href="https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/legal/Agreements/versioning-back-support-policy.pdf">End of Life versions</a> will undergo a forced upgrade to the latest version during the monthly upgrade window (See upgrade window for <a href="https://docs.mulesoft.com/jp/release-notes/cloudhub/cloudhub-runtimes-release-notes" class="xref page">CloudHub</a> and <a href="https://docs.mulesoft.com/jp/release-notes/cloudhub-2/cloudhub-2-runtimes-release-notes" class="xref page">CloudHub 2.0</a>).</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Cannot deploy new apps</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Can deploy new apps</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Retirement</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule apps don’t reach End of Life because they’re always auto-upgraded.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">When Mule apps reach End of Life, you can still restart or redeploy them using the same runtime version the apps are currently running on.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">When Mule apps reach End of Life, MuleSoft reserves the right to close the connection of the Mule runtime server to Anypoint Platform.</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Supportability</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">All Mule apps are under Standard Support.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Supported while Mule apps are within the assigned support period.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Supported while Mule apps are within the assigned support period.</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Redeployment / Applying changes / Upgrades</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Supported until End of Extended Support.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Supported when a build tag is provided. If a build tag isn’t provided, the application defaults to the latest patch of the minor version being used. If a wrong, invalid, or unsupported build tag is provided, the deployment fails.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Supported under Hybrid Stansalone.</p></td>
</tr>
</tbody>
</table>

## [](#mule-runtime-version-naming-changes)Mule Runtime Version Naming Changes

The version naming convention depends on the deployment model you’re using. A version increments:

- MAJOR when a release includes features that introduce breaking changes and backward incompatibility.
- MINOR when a release includes all new features keeping backward compatibility with previous minors.
- PATCH when a release includes bug fixes and security updates that include upgrades to libraries with reported vulnerabilities. We build a new runtime and do a full validation test.
- BUILD when a release includes changes related to Image/AMI, including OS changes, OS security updates, and changes in products outside the runtime. It doesn’t include any runtime changes.

### [](#cloudhub-cloudhub-2-0-and-runtime-fabric)Cloudhub, Cloudhub 2.0, and Runtime Fabric

The Mule runtime versioning schema for the new release channels is:

_Major\[numeric\] . Minor\[numeric\] . Patch\[numeric\] : Build\[numeric\] Channel\[e for edge, nothing for LTS\]_

Each February, MuleSoft releases both an Edge and an LTS release with the same _Major.Minor_ version. To distinguish the versions, they’re represented as:

- Edge: 4.6.0:1e
- LTS: 4.6.0:1

Unlike the Hybrid Standalone customer profile, CloudHub, CloudHub 2.0, and Runtime Fabric require regular OS updates, hence the addition of the build enumeration in the full runtime version schema.

Here are examples of the version numbers:

- Edge: 4.5.0:1e
- Edge: 4.6.0:1e
- LTS: 4.6.0:1

### [](#hybrid-standalone)Hybrid Standalone

The Mule runtime versioning changes from date-based, for example, `4.4.0-20230317` to semVer as:

_Major.Minor.Patch_

Here are examples of the version numbers:

- 4.5.1
- 4.5.2
- 4.5.3

Mule runtime does not introduce a semVer increment if there is a month with no fixes.

Here is an example of the versioning schema using different patch and builds:

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 16.6666%;">
<col style="width: 16.6666%;">
<col style="width: 16.6666%;">
<col style="width: 16.6666%;">
<col style="width: 16.6666%;">
<col style="width: 16.667%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top"></th>
<th class="tableblock halign-left valign-top"></th>
<th class="tableblock halign-left valign-top"></th>
<th class="tableblock halign-left valign-top"></th>
<th class="tableblock halign-left valign-top">Hybrid Standalone</th>
<th class="tableblock halign-left valign-top">CloudHub - AMI / CloudHub 2.0 / Runtime Fabric - Docker image</th>
</tr>
</thead>
<tbody>
<tr>
<th class="tableblock halign-left valign-top"><p class="tableblock">Case</p></th>
<th class="tableblock halign-left valign-top"><p class="tableblock">Release Date</p></th>
<th class="tableblock halign-left valign-top"><p class="tableblock">Description</p></th>
<th class="tableblock halign-left valign-top"><p class="tableblock">Patch/Build</p></th>
<th class="tableblock halign-left valign-top"><p class="tableblock">Mule Runtime</p></th>
<th class="tableblock halign-left valign-top"><p class="tableblock">Runtime Manager/Maven/API Tag for New Deployment</p></th>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Oct 3, 2023</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">First release of 4.5.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0th patch and 1st build</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.5.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.5.0:1e</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Nov 7, 2023</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Second release of 4.5</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1st patch and 1st build</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.5.1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.5.1:1e</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">3</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Nov 7, 2023</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Another build on same day for CloudHub, CloudHub 2.0, and Runtime Fabric</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1st patch and 2nd build</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Not Available</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.5.1:2e</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Nov 7, 2023</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">OS updates only for CloudHub, CloudHub 2.0, and Runtime Fabric</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1st patch and 3rd build</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Not Available</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.5.1:3e</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">5</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Dec 5, 2023</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Second patch version of 4.5</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2nd patch and 1st build</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.5.2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.5.2:1e</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">6</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Jan 2, 2024</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Hot fix for a Mule runtime regression</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3rd patch &amp; 1st build</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.5.3</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.5.3:1e</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">7</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Feb 6, 2024</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Release of new minor</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0th patch and 1st build</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.6.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.6.0:1e (Edge) / 4.6.0:1 (LTS)</p></td>
</tr>
</tbody>
</table>

The Mule runtime versioning schema uses these conventions:

- Patch number in schema
    
    - In the schema `4.5.X:2e`, the patch number is the X.
    - The patch number starts from `0`, introducing a new minor version.
    - The patch number increments when the release introduces new code changes, including hotfixes to regressions or other bug fixes.
- Build number in schema
    
    - In the schema `4.5.1:Ye`, the build number is Y.
    - The build number starts from `1`, introducing the first AMI or Docker image build of the patch.
    - The build number increments whenever the release introduces a new build of the AMI or Docker image for the same Mule runtime version. This increment does not indicate code changes to Mule runtime.

## [](#see-also)See Also

- [Deployment Options](https://docs.mulesoft.com/jp/runtime-manager/deployment-strategies)
- [Known Issues](https://help.salesforce.com/s/issues)