---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 81fded398fe422a76c7e757f23d45d592edd8ad244dbe7edb1da635436aef000
title: Anypoint Studio 7.20.2 Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/studio/anypoint-studio-7.20.2-with-4.8-runtime-release-notes.md
canonical_url: https://docs.mulesoft.com/release-notes/studio/anypoint-studio-7.20.2-with-4.8-runtime-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 39177467d5155c72db28d1e1d45c02f03ccb3b6cf804e5d5fba1ea4a49f90d5b
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# Anypoint Studio 7.20.2 Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Anypoint Studio is an Eclipse-based integration development environment for designing and testing
Mule applications.

## October 24, 2026

## What’s New

- This release removes the emSign ECC Root CA - G3, emSign Root CA - C1, emSign ECC Root CA - C3,
  and AAA Certificate Services certificate authorities from the bundled JDK trust store.

### Components Bundled with This Release

<table><colgroup><col> <col></colgroup><thead><tr><th>Product</th><th>Version</th></tr></thead><tbody><tr><td><p><strong>Mule runtime engine</strong></p></td><td><div><div><p>4.8.12</p></div></div></td></tr><tr><td><p><strong>DataWeave</strong></p></td><td><div><div><p>2.8.0</p></div></div></td></tr><tr><td><p><strong>MUnit</strong></p></td><td><div><div><p>3.7.0</p></div></div></td></tr><tr><td><p><strong>MUnit Studio Plugin</strong></p></td><td><div><div><p>2.7.19</p></div></div></td></tr><tr><td><p><strong>Mule Maven Plugin</strong></p></td><td><div><div><p>4.8.0</p></div></div></td></tr><tr><td><p><strong>Eclipse</strong></p></td><td><div><div><p>4.31</p></div></div></td></tr><tr><td><p><strong>Maven</strong></p></td><td><div><div><p>3.9.6</p></div></div></td></tr><tr><td><p><strong>Adoptium Eclipse Temurin OpenJDK</strong></p></td><td><div><div><p>JDK 8 (8u432-b06)</p></div><div><p>JDK 17 (17.0.13+11)</p></div></div></td></tr></tbody></table>

- This version of Studio requires Java 17.

- JDK 17 starts and runs Studio.

- JDK 17 is the default JRE for running Mule projects and the Mule runtime instance used for
  tooling.

> [!IMPORTANT] Studio 7.16 and later bundle a newer version of Apache Maven and Mule Maven Plugin.
> These versions aren’t backward compatible with Apache Maven 3.8 or earlier, or Mule Maven Plugin
> 3.8.7 or earlier. [Use your own Maven](https://docs.mulesoft.com/studio/configure-studio-to-use-your-own-maven) if you
> need an earlier version.

## Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>This release removes the emSign ECC Root CA - G3, emSign Root CA - C1, emSign ECC Root CA - C3, and AAA Certificate Services certificate authorities from the bundled JDK trust store.</p></td><td><p>W-24628799</p></td></tr></tbody></table>

## Compatibility

### Mule Runtime Engine Compatibility

Applications developed in Studio 7.20.2 are compatible with these Mule runtime engine versions:

<table><colgroup><col> <col></colgroup><thead><tr><th>Mule Runtime Engine Version</th><th>Compatible</th></tr></thead><tbody><tr><td><p><strong>Mule runtime engine 4.8.x</strong></p></td><td><div><div><p>Yes***</p></div></div></td></tr><tr><td><p><strong>Mule runtime engine 4.7.x</strong></p></td><td><div><div><p>Yes</p></div></div></td></tr><tr><td><p><strong>Mule runtime engine 4.6.x</strong></p></td><td><div><div><p>Yes</p></div></div></td></tr><tr><td><p><strong>Mule runtime engine 4.5.x</strong></p></td><td><div><div><p>Yes*</p></div></div></td></tr><tr><td><p><strong>Mule runtime engine 4.4.x</strong></p></td><td><div><div><p>Yes</p></div></div></td></tr><tr><td><p><strong>Mule runtime engine 4.3.x</strong></p></td><td><div><div><p>Yes**</p></div></div></td></tr><tr><td><p><strong>Mule runtime engine 4.2.x</strong></p></td><td><div><div><p>Yes*</p></div></div></td></tr><tr><td><p><strong>Mule runtime engine 4.1.x</strong></p></td><td><div><div><p>Yes*</p></div></div></td></tr><tr><td><p><strong>Mule runtime engine 3.9.x</strong></p></td><td><div><div><p>No**</p></div></div></td></tr><tr><td><p><strong>Mule runtime engine 3.8.x</strong></p></td><td><div><div><p>No*</p></div></div></td></tr></tbody></table>

\* This Mule runtime version reached
[End of Life](https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/legal/Agreements/versioning-back-support-policy.pdf).  
\*\*
This Mule runtime version has entered
[Extended Support](https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/legal/Agreements/versioning-back-support-policy.pdf).  
\*\*\*
Studio bundles this version of Mule runtime engine.

### UI Compatibility with Application Deployment Targets

Studio 7.20.2 offers a graphical interface to deploy Mule 4.x applications to these application
deployment targets:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application Deployment Target</th><th>Compatible</th></tr></thead><tbody><tr><td><p><strong>CloudHub</strong></p></td><td><div><div><p>Yes</p></div></div></td></tr><tr><td><p><strong>On-premises Mule runtime engine instances</strong></p></td><td><div><div><p>Yes</p></div></div></td></tr><tr><td><p><strong>Runtime Fabric</strong></p></td><td><div><div><p>No</p></div><div><p>You can deploy to Runtime Fabric by <a href="https://docs.mulesoft.com/studio/import-export-packages">exporting your application in Studio</a> and deploying it separately.</p></div></div></td></tr></tbody></table>

### Compatibility with Anypoint Platform Installation Options

Studio 7.20.2 integrates with components of these platforms:

<table><colgroup><col> <col></colgroup><thead><tr><th>Anypoint Platform Installation</th><th>Compatible</th></tr></thead><tbody><tr><td><p><strong>US Cloud</strong></p></td><td><div><div><p>Yes</p></div></div></td></tr><tr><td><p><strong>EU Cloud</strong></p></td><td><div><div><p>Yes</p></div><div><p>See <a href="https://docs.mulesoft.com/studio/hyperforce-configuration">Configure Anypoint Studio to Use a Specific Control Plane Region</a>.</p></div></div></td></tr><tr><td><p><strong>MuleSoft Government Cloud</strong></p></td><td><div><div><p>Yes</p></div><div><p>See <a href="https://docs.mulesoft.com/studio/govcloud-config">Access MuleSoft Government Cloud from Anypoint Studio</a>.</p></div></div></td></tr><tr><td><p><strong>Anypoint Platform Private Cloud Edition (Anypoint Platform PCE)</strong></p></td><td><div><div><p>Yes</p></div><div><p>Studio 7.20.2 can connect to Anypoint Platform PCE 3.1.x, 3.2.x, and 4.0.0.</p></div><div><p>See <a href="https://docs.mulesoft.com/studio/pce-configuration">Configure Private Cloud Edition in Anypoint Studio</a>.</p></div></div></td></tr><tr><td><p><strong>Canada Cloud</strong></p></td><td><div><div><p>Yes</p></div><div><p>See <a href="https://docs.mulesoft.com/studio/hyperforce-configuration">Configure Anypoint Studio to Use a Specific Control Plane Region</a>.</p></div></div></td></tr><tr><td><p><strong>Japan Cloud</strong></p></td><td><div><div><p>Yes</p></div><div><p>See <a href="https://docs.mulesoft.com/studio/hyperforce-configuration">Configure Anypoint Studio to Use a Specific Control Plane Region</a>.</p></div></div></td></tr></tbody></table>

### Hardware Requirements

- 8GB of memory

  Studio needs a minimum of 4GB of free RAM on a developer workstation. As applications become more
  complex, consider adding more RAM.

- 2GHz CPU

- 10GB free hard drive space

### Software Requirements

Studio is compatible with these operating systems and their standard configuration. Using Studio on
configurations other than the supported operating systems can result in unexpected behaviors.

- Operating Systems

  - macOS 12 through 14

  - Windows 10, Windows 11 (64-bit)\*

  - RHEL 9\*

  - Ubuntu 18.04 or later LTS

\*Windows 11 and RHEL support is based on the Eclipse support matrix. For more information, see
[Eclipse target environments](https://eclipse.dev/eclipse/development/plans/eclipse_project_plan_4_28.xml).

> [!NOTE] Running real-time antivirus protection software on your operating system might have a
> negative impact on Anypoint Studio performance. Although this issue is prominent on Windows, it
> also occurs on Linux and macOS.
>
> The steps to solve these performance issues vary depending on your antivirus software. A typical
> solution is to either allow or exclude the Anypoint Studio and Java executables, the Studio
> install and workspace filesystem locations, or some combination of both. See examples of solutions
> for
> [Trellix Endpoint Security Threat Prevention](https://thrive.trellix.com/s/article/KB58727?language=en_US&page=content&id=KB58727),
> [Windows Security](https://support.microsoft.com/en-us/windows/virus-and-threat-protection-in-the-windows-security-app-1362f4cd-d71a-b52a-0b66-c2820032b65e),
> and
> [Broadcom Endpoint Protection](https://knowledge.broadcom.com/external/article?legacyId=TECH104326).

## Workspace Upgrade Requirements

You can create and organize projects in workspaces with Studio. When you first open Studio, it
automatically generates a default workspace to store your projects. Your Mule application projects
aren’t fully compatible with workspaces in a different version of Studio.

Projects created with Studio 6.x aren’t compatible with Studio 7.x because they’re Mule 3.x
projects.

See [Update Workspaces in Anypoint Studio](https://docs.mulesoft.com/studio/update-workspace) for more information.

## See Also

- [Anypoint Studio](https://docs.mulesoft.com/studio/)

- [Salesforce Help](https://help.salesforce.com)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)

- [Anypoint Studio Troubleshooting](https://docs.mulesoft.com/studio/troubleshooting-studio)

- [Known Issues](https://help.salesforce.com/s/issues)
