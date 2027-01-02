---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 16ea27dc86995c0c3b0eae2196539f0a3e944c01516cb6b169035112374f8a14
title: Anypoint Studio 7.29.0 Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/studio/anypoint-studio-7.29.0-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/studio/anypoint-studio-7.29.0-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 3583e050a6d7fafb63fb2284fdfa560c761e620a17b22af57d3a9f56043b71dd
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# Anypoint Studio 7.29.0 Release Notes

Anypoint Studio is an Eclipse-based integration development environment for designing and testing Mule applications.

## [](#october-20-2026)October 20, 2026

## What’s New

- Studio now supports Mule runtime engine 4.13.0, which includes new features and enhancements. For more information, see [Mule Runtime Engine 4.13.0 Release Notes](https://docs.mulesoft.com/jp/release-notes/mule-runtime/mule-4.13.0-release-notes).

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
<p>4.13.0</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>DataWeave</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>2.13.0</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>MUnit</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3.7.5</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>MUnit Studio Plugin</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>2.8.0</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Mule Maven Plugin</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>4.10.3</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Eclipse</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>4.40</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Maven</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3.9.15</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Adoptium Eclipse Temurin OpenJDK</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>JDK 17 (17.0.13+11), for Mule projects and the Mule runtime instance used for tooling</p>
</div></div></td>
</tr>
</tbody>
</table>

- JDK 25 starts and runs Studio.
- JDK 17 runs Mule projects and the Mule runtime instance that Studio uses for tooling. For Mule runtime 4.13, Java 17 is the supported Java version for running Mule applications.

<table><tbody><tr><td class="icon"><i class="fa icon-important" title="Important"></i></td><td class="content">Studio 7.16 and later bundle a newer version of Apache Maven and Mule Maven Plugin. It’s not backward compatible with Apache Maven 3.8 or earlier, or Mule Maven Plugin 3.8.7 or earlier. <a href="https://docs.mulesoft.com/studio/configure-studio-to-use-your-own-maven" class="xref page">Use your own Maven</a> if you need an earlier version.</td></tr></tbody></table>

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">A MuleSoft Government Cloud version of Anypoint Studio 7.29.0 is available from <a href="https://help.salesforce.com/s/mulesoft-product-downloads">MuleSoft Downloads</a> in the Salesforce Help Center. This version includes all the features and capabilities of Anypoint Studio 7.29.0, bundled with the Anypoint Runtime LTS version 4.9.0.</td></tr></tbody></table>

To access the Help Center, log in with your MuleSoft credentials. For more information, see [How to access MuleSoft Downloads](https://help.salesforce.com/s/articleView?id=005167229&type=1).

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Components that are commented out or disabled in Anypoint Code Builder now display correctly in the Studio canvas.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-22708679</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Connectors that use the <code>interpreted-connectivity</code> loader ID now load as expected without validation errors.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-23971851</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">On macOS, you can now highlight and select multiple lines in XML and YAML files as expected.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-20173653</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Studio now automatically resolves inconsistencies between the <code>minMuleVersion</code> and <code>javaSpecificationVersions</code> values in a project’s <code>mule-artifact.json</code> file.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-24192843</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Studio now downloads Exchange example and template assets as expected.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-24263756</p></td>
</tr>
</tbody>
</table>

## Compatibility

### [](#mule-runtime-engine-compatibility)Mule Runtime Engine Compatibility

Applications developed in Studio 7.29.0 are compatible with these Mule runtime engine versions:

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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Mule runtime engine 4.13.x</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Yes*</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Mule runtime engine 4.12.x</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Yes*</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Mule runtime engine 4.11.x</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Yes</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Mule runtime engine 4.10.x</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Yes</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Mule runtime engine 4.9.x (LTS)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Yes</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Mule runtime engine 4.6.x (LTS)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Yes</p>
</div></div></td>
</tr>
</tbody>
</table>

\* Studio bundles this version of Mule runtime engine.

### [](#ui-compatibility-with-application-deployment-targets)UI Compatibility with Application Deployment Targets

Studio 7.29.0 offers a graphical interface to deploy Mule 4.x applications to these application deployment targets:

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

Studio 7.29.0 integrates with components of these platforms:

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
<p>Studio 7.29.0 can connect to Anypoint Platform PCE 3.1.x, 3.2.x, and 4.1.0.</p>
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
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>India Cloud</strong></p></td>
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
    
    - macOS 12 through 26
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

You can create and organize projects in workspaces with Studio. When you first open Studio, it automatically generates a default workspace to store your projects. Your Mule application projects aren’t fully compatible with workspaces in a different version of Studio. For more information, see [Update Workspaces in Anypoint Studio](https://docs.mulesoft.com/studio/update-workspace).

## [](#see-also)See Also

- [Anypoint Studio](https://docs.mulesoft.com/studio/)
- [Salesforce Help](https://help.salesforce.com/s/)
- [MuleSoft Services](https://www.mulesoft.com/support-and-services)
- [Known Issues](https://help.salesforce.com/s/issues)