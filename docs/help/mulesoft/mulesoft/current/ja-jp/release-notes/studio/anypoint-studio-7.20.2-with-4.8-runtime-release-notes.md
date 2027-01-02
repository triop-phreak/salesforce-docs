---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 1a88cc5aa03235b35c5e3369c58dc290a7e2b50ef063f47495171a7d778bdd32
title: Anypoint Studio 7.20.2 Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/studio/anypoint-studio-7.20.2-with-4.8-runtime-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/studio/anypoint-studio-7.20.2-with-4.8-runtime-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 2f1100c6365c7e904b3c12d1b5658846908dd7be0ec8fa6ed78f7b19b7807d7e
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# Anypoint Studio 7.20.2 Release Notes

Anypoint Studio is an Eclipse-based integration development environment for designing and testing Mule applications.

## [](#october-24-2026)October 24, 2026

## What’s New

- This release removes the emSign ECC Root CA - G3, emSign Root CA - C1, emSign ECC Root CA - C3, and AAA Certificate Services certificate authorities from the bundled JDK trust store.

### [](#components-bundled-with-this-release)Components Bundled with This Release

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Product</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Mule runtime engine</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>4.8.12</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>DataWeave</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>2.8.0</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>MUnit</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3.7.0</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>MUnit Studio Plugin</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>2.7.19</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Mule Maven Plugin</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>4.8.0</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Eclipse</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>4.31</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Maven</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3.9.6</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Adoptium Eclipse Temurin OpenJDK</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>JDK 8 (8u432-b06)</p>
</div>
<div class="paragraph">
<p>JDK 17 (17.0.13+11)</p>
</div></div></td>
</tr>
</tbody>
</table>

- This version of Studio requires Java 17.
- JDK 17 starts and runs Studio.
- JDK 17 is the default JRE for running Mule projects and the Mule runtime instance used for tooling.

<table><tbody><tr><td class="icon"><i class="fa icon-important" title="Important"></i></td><td class="content">Studio 7.16 and later bundle a newer version of Apache Maven and Mule Maven Plugin. These versions aren’t backward compatible with Apache Maven 3.8 or earlier, or Mule Maven Plugin 3.8.7 or earlier. <a href="https://docs.mulesoft.com/studio/configure-studio-to-use-your-own-maven" class="xref page">Use your own Maven</a> if you need an earlier version.</td></tr></tbody></table>

## Fixed Issues

<table class="tableblock frame-all grid-all" style="width: 70%;">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">This release removes the emSign ECC Root CA - G3, emSign Root CA - C1, emSign ECC Root CA - C3, and AAA Certificate Services certificate authorities from the bundled JDK trust store.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-24628799</p></td>
</tr>
</tbody>
</table>

## Compatibility

### [](#mule-runtime-engine-compatibility)Mule Runtime Engine Compatibility

Applications developed in Studio 7.20.2 are compatible with these Mule runtime engine versions:

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Mule Runtime Engine Version</th>
<th class="tableblock halign-left valign-top">Compatible</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Mule runtime engine 4.8.x</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Yes***</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Mule runtime engine 4.7.x</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Yes</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Mule runtime engine 4.6.x</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Yes</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Mule runtime engine 4.5.x</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Yes*</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Mule runtime engine 4.4.x</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Yes</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Mule runtime engine 4.3.x</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Yes**</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Mule runtime engine 4.2.x</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Yes*</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Mule runtime engine 4.1.x</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Yes*</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Mule runtime engine 3.9.x</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>No**</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Mule runtime engine 3.8.x</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>No*</p>
</div></div></td>
</tr>
</tbody>
</table>

\* This Mule runtime version reached [End of Life](https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/legal/Agreements/versioning-back-support-policy.pdf).  
\*\* This Mule runtime version has entered [Extended Support](https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/legal/Agreements/versioning-back-support-policy.pdf).  
\*\*\* Studio bundles this version of Mule runtime engine.

### [](#ui-compatibility-with-application-deployment-targets)UI Compatibility with Application Deployment Targets

Studio 7.20.2 offers a graphical interface to deploy Mule 4.x applications to these application deployment targets:

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application Deployment Target</th>
<th class="tableblock halign-left valign-top">Compatible</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>CloudHub</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Yes</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>On-premises Mule runtime engine instances</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Yes</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Runtime Fabric</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>No</p>
</div>
<div class="paragraph">
<p>You can deploy to Runtime Fabric by <a href="https://docs.mulesoft.com/studio/import-export-packages" class="xref page">exporting your application in Studio</a> and deploying it separately.</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#compatibility-with-anypoint-platform-installation-options)Compatibility with Anypoint Platform Installation Options

Studio 7.20.2 integrates with components of these platforms:

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Anypoint Platform Installation</th>
<th class="tableblock halign-left valign-top">Compatible</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>US Cloud</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Yes</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>EU Cloud</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Yes</p>
</div>
<div class="paragraph">
<p>See <a href="https://docs.mulesoft.com/studio/hyperforce-configuration" class="xref page">Configure Anypoint Studio to Use a Specific Control Plane Region</a>.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>MuleSoft Government Cloud</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Yes</p>
</div>
<div class="paragraph">
<p>See <a href="https://docs.mulesoft.com/studio/govcloud-config" class="xref page">Access MuleSoft Government Cloud from Anypoint Studio</a>.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Anypoint Platform Private Cloud Edition (Anypoint Platform PCE)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Yes</p>
</div>
<div class="paragraph">
<p>Studio 7.20.2 can connect to Anypoint Platform PCE 3.1.x, 3.2.x, and 4.0.0.</p>
</div>
<div class="paragraph">
<p>See <a href="https://docs.mulesoft.com/studio/pce-configuration" class="xref page">Configure Private Cloud Edition in Anypoint Studio</a>.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Canada Cloud</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Yes</p>
</div>
<div class="paragraph">
<p>See <a href="https://docs.mulesoft.com/studio/hyperforce-configuration" class="xref page">Configure Anypoint Studio to Use a Specific Control Plane Region</a>.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Japan Cloud</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Yes</p>
</div>
<div class="paragraph">
<p>See <a href="https://docs.mulesoft.com/studio/hyperforce-configuration" class="xref page">Configure Anypoint Studio to Use a Specific Control Plane Region</a>.</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#hardware-requirements)Hardware Requirements

- 8GB of memory
    
    Studio needs a minimum of 4GB of free RAM on a developer workstation. As applications become more complex, consider adding more RAM.
- 2GHz CPU
- 10GB free hard drive space

### [](#software-requirements)Software Requirements

Studio is compatible with these operating systems and their standard configuration. Using Studio on configurations other than the supported operating systems can result in unexpected behaviors.

- Operating Systems
    
    - macOS 12 through 14
    - Windows 10, Windows 11 (64-bit)\*
    - RHEL 9\*
    - Ubuntu 18.04 or later LTS

\*Windows 11 and RHEL support is based on the Eclipse support matrix. For more information, see [Eclipse target environments](https://eclipse.dev/eclipse/development/plans/eclipse_project_plan_4_28.xml).

<table>
<tbody><tr>
<td class="icon">
<i class="fa icon-note" title="Note"></i>
</td>
<td class="content">
<div class="paragraph">
<p>Running real-time antivirus protection software on your operating system might have a negative impact on Anypoint Studio performance. Although this issue is prominent on Windows, it also occurs on Linux and macOS.</p>
</div>
<div class="paragraph">
<p>The steps to solve these performance issues vary depending on your antivirus software. A typical solution is to either allow or exclude the Anypoint Studio and Java executables, the Studio install and workspace filesystem locations, or some combination of both. See examples of solutions for <a href="https://thrive.trellix.com/s/article/KB58727?language=en_US&amp;page=content&amp;id=KB58727">Trellix Endpoint Security Threat Prevention</a>, <a href="https://support.microsoft.com/en-us/windows/virus-and-threat-protection-in-the-windows-security-app-1362f4cd-d71a-b52a-0b66-c2820032b65e">Windows Security</a>, and <a href="https://knowledge.broadcom.com/external/article?legacyId=TECH104326">Broadcom Endpoint Protection</a>.</p>
</div>
</td>
</tr>
</tbody></table>

## [](#workspace-upgrade-requirements)Workspace Upgrade Requirements

You can create and organize projects in workspaces with Studio. When you first open Studio, it automatically generates a default workspace to store your projects. Your Mule application projects aren’t fully compatible with workspaces in a different version of Studio.

Projects created with Studio 6.x aren’t compatible with Studio 7.x because they’re Mule 3.x projects.

See [Update Workspaces in Anypoint Studio](https://docs.mulesoft.com/studio/update-workspace) for more information.

## [](#see-also)See Also

- [Anypoint Studio](https://docs.mulesoft.com/studio/)
- [Salesforce Help](https://help.salesforce.com)
- [MuleSoft Services](https://www.mulesoft.com/support-and-services)
- [Anypoint Studio Troubleshooting](https://docs.mulesoft.com/studio/troubleshooting-studio)
- [Known Issues](https://help.salesforce.com/s/issues)