---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 288dd27a4946668a9bbce1e2d25db92aaf4595ab0deda140a6b4303d00ee56f7
title: Managing Mule Runtime Patch Updates for Apps on Runtime Fabric
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/runtime-fabric/latest/runtime-patch-updates.md
canonical_url: https://docs.mulesoft.com/runtime-fabric/latest/runtime-patch-updates
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d882732a672b00cbafe5a2df04575f10c898b9a787e91bb4ba1863f90e447cb1
description: MuleSoft Documentation Site
products:
  - Runtime Fabric
release: "3.0"
latest: true
---
---
product: Runtime Fabric
version: 3.0
is-latest-version: true
---

# Managing Mule Runtime Patch Updates for Apps on Runtime Fabric

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

The following provides important information about Mule runtime engine patch updates and the Mule
runtime engine release channels for Anypoint Runtime Fabric.

For a list of patch updates, refer to
[Mule runtime patch updates for Runtime Fabric](https://docs.mulesoft.com/release-notes/runtime-fabric/runtime-fabric-runtimes-release-notes).

## Version Rewrite

Version rewrite used to override the build tag specified in a deployment request if the build tag
was out of support or invalid. Starting October 3, 2023, version rewrite does not override any
specified tags for any version. However, if a Mule app is deployed through the API without a build
tag, the latest build is auto-selected.

## Monthly Date-Patch Updates

Once per month, MuleSoft releases a _date-patch update_, which includes backward-compatible bug
fixes to address any issues discovered in Mule runtime engine. The monthly date-patch update might
include security patches if the scheduled date is within the security SLA.

The format of the version number for these updates is:

_Major_._Minor_._Patch_ - _Date_

[Mule Runtime Version Naming Changes](#mule-runtime-version)

Here’s an example version number, including the patch date:

`4.3.0:20210101`

The monthly patches update applications only to the latest date-patch. They do not change the
runtime version.

### Mule Runtime Patch Updates for Runtime Fabric Schedule

Runtime Fabric runs each application and gateway deployment on a separate Mule runtime instance. By
managing the containerized Mule images used for these deployments, Runtime Fabric enables you to
upgrade your Mule runtime version for each deployment on the following schedule:

1.  On the first full week of the month, you have access to new date-patches of updated Mule runtime
    instances.

2.  During the next two weeks, you can redeploy your applications using the newer date-patch to
    validate its behavior. This is known as a _grace period_.

3.  Beginning on the third full week of the month, you must select the latest date-patch of your
    chosen Mule runtime version when deploying a new application, or when making a change to an
    existing application.

Starting with Mule runtime engine version 4.5, you can disable autoupgrades of your Mule apps on
redeployment by passing the tag required for version pinning.

During the grace period, you can select earlier date-patch versions until they are no longer
available through the Runtime Manager UI but still usable through the API. Note that this behavior
changes starting with Mule runtime engine version 4.5 with Edge and LTS channel releases. All build
tags are available in the Runtime Manager UI and API.

### Update a Single App to the Latest Runtime Patch Release

Before updating apps in the production environment, update them in the sandbox environment and run
required tests.

To update an app to the latest date patch:

1.  In the Runtime Manager navigation menu, click **Applications**.

2.  Under **Deployment Target**, from the **Runtime version** list, select the version tagged `new`:

    ![The new runtime version is selected](/mulesoft/current/en-us/runtime-fabric/latest/_images/rtf-runtime-select-version.png)

    Although the version number of the update might be the same as the installed version, a later
    date identifies the update:

    ![The latest runtime version indicated by the date](/mulesoft/current/en-us/runtime-fabric/latest/_images/rtf-runtime-select-latest-version.png)

3.  If you want to see details about the version, click the **Read release notes** link.

4.  Click **Apply Changes** to update the app.

    Runtime Fabric updates the app with the version you selected and displays a message indicating
    success or failure.

5.  Redeploy your application.

    Mule deployments on Runtime Fabric are not automatically patched. You must redeploy your
    applications to apply the latest date-patch updates.

## Edge and LTS Releases for Mule

Starting with Mule 4.5, MuleSoft introduces two new release channels, Edge and Long-Term Support
(LTS). Both release channels are available in all our deployment models: Anypoint Runtime Fabric,
CloudHub, CloudHub 2.0, and Hybrid Standalone.

Release cadence refers to new Mule runtime versions. Patch updates for supported versions continue
to follow the monthly patch update schedule.

Consider these factors to determine the approach that best suits your requirements ahead of the Mule
4.4 End of Standard Support.

<table><colgroup><col> <col> <col> <col></colgroup><thead><tr><th>Channel Type</th><th>Release Cadence</th><th>Differentiators</th><th>Support Coverage</th></tr></thead><tbody><tr><td><div><div><p>Edge</p></div></div></td><td><div><div><p>Up to three times per year</p></div></div></td><td><div><div><ul><li><p>Includes new features on a frequent release cadence with shorter maintenance coverage.</p></li><li><p>Versions aren’t FedRAMP approved.</p></li></ul></div></div></td><td><div><div><p>For versions 4.9 and later:</p></div><div><ul><li><p>Standard Support until one month after the next Edge version is released</p></li><li><p>3 months of Extended Support</p></li></ul></div><div><p>For version 4.8:</p></div><div><ul><li><p>5 months of Standard Support</p></li><li><p>3 months of Extended Support</p></li></ul></div><div><p>For versions 4.5 to 4.7:</p></div><div><ul><li><p>4 months of Standard Support</p></li><li><p>4 months of Extended Support</p></li></ul></div></div></td></tr><tr><td><div><div><p>LTS</p></div></div></td><td><div><div><p>Periodic (Scheduled for February)</p></div></div></td><td><div><div><ul><li><p>Includes new features introduced in prior Edge releases, along with new features introduced in the February Edge release. This release is maintained for an extended period over being the first to adopt new capabilities.</p></li></ul></div></div></td><td><div><div><p>For version 4.6 and later:</p></div><div><ul><li><p>A minimum of 18 months of Standard Support</p></li><li><p>A minimum of 6 months of Extended Support</p></li></ul></div></div></td></tr></tbody></table>

If an LTS version is released in February, both Edge and LTS share the same underlying version,
including the same minor Mule runtime version and new features.

To review the new support policy that aligns with the new release periods and types of releases, see
[MuleSoft Support Policy](https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/legal/Agreements/versioning-back-support-policy.pdf).

> [!NOTE] For information about the monthly patch update process, see
> [Update Patches to Mule](https://docs.mulesoft.com/release-notes/mule-runtime/patching-mule-versions).

## Edge Channel

Starting with Mule 4.5, MuleSoft releases Edge versions up to three times a year. Use the Edge
channel if you want to stay on top of the latest features and feel comfortable with a more frequent
release cycle and auto-app upgrade cycle. The Edge channel includes the latest features and
innovations available on the MuleSoft platform.

## LTS Channel

Starting with Mule 4.6, MuleSoft releases Long-Term Support (LTS) versions periodically, scheduled
for February. If you’re on Mule 4.4, you aren’t required to upgrade to Mule 4.6. However, because
Mule 4.5 was released in October 2023, Standard Support for Mule 4.4 ends in October 2024, followed
by the end of Extended Support in October 2025.

Use the LTS channel if you want to avoid maintaining new versions frequently. The LTS channel adopts
new capabilities after they have been introduced via Edge releases.

## Switch from an Edge Version to an LTS Version

You can switch from an Edge version to an LTS version and vice versa. However, when moving from Edge
to LTS, you must choose a later LTS version. For example, if you choose Mule 4.6 LTS and you want to
implement a specific new feature released on Mule 4.7 Edge, you can opt into that Edge release, then
merge into Mule 4.9 LTS once it is available. MuleSoft does not support apps that are switched from
Edge to an older LTS version. For example, switching an app from Mule 4.7 Edge to Mule 4.6 LTS might
result in losing some of the new features in the older LTS version.

## Mule Runtime Release Cadence Support

This table shows the Mule runtime release cadence support for each channel:

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Mule Version</th><th>Release Date</th><th>Java Version</th><th>End of Standard Support</th><th>End of Extended Support</th></tr></thead><tbody><tr><td><p>4.13 Edge</p></td><td><p>October 2026</p></td><td><p>17</p></td><td><p>March 2027</p></td><td><p>June 2027</p></td></tr><tr><td><p>4.12 Edge</p></td><td><p>June 2026</p></td><td><p>17</p></td><td><p>November 2026</p></td><td><p>February 2027</p></td></tr><tr><td><p>4.11 Edge</p></td><td><p>February 2026</p></td><td><p>17</p></td><td><p>July 2026</p></td><td><p>October 2026</p></td></tr><tr><td><p>4.10 Edge</p></td><td><p>October 2025</p></td><td><p>17</p></td><td><p>March 2026</p></td><td><p>June 2026</p></td></tr><tr><td><p>4.9 LTS</p></td><td><p>February 2025</p></td><td><p>17</p></td><td><p>August 2027</p></td><td><p>February 2028</p></td></tr><tr><td><p>4.9 Edge</p></td><td><p>February 2025</p></td><td><p>17</p></td><td><p>November 2025</p></td><td><p>February 2026</p></td></tr><tr><td><p>4.8 Edge</p></td><td><p>October 2024</p></td><td><p>8, 11, and 17</p></td><td><p>March 2025</p></td><td><p>June 2025</p></td></tr><tr><td><p>4.7 Edge</p></td><td><p>June 2024</p></td><td><p>8, 11, and 17</p></td><td><p>October 2024</p></td><td><p>February 2025</p></td></tr><tr><td><p>4.6 LTS</p></td><td><p>February 2024</p></td><td><p>8, 11, and 17</p></td><td><p>August 2026</p></td><td><p>February 2027</p></td></tr><tr><td><p>4.6 Edge</p></td><td><p>February 2024</p></td><td><p>8, 11, and 17</p></td><td><p>June 2024</p></td><td><p>October 2024</p></td></tr><tr><td><p>4.5 Edge</p></td><td><p>October 2023</p></td><td><p>8 and 11</p></td><td><p>February 2024</p></td><td><p>June 2024</p></td></tr></tbody></table>

> [!NOTE] MuleSoft provides an extended support window for version 4.6 LTS due to its compatibility
> with Java 8, 11, and 17.

## Deployment Models and Application Lifecycle Management

Application lifecycle management depends on the deployment model.

<table><colgroup><col> <col></colgroup><thead><tr><th>Action</th><th>Runtime Fabric</th></tr></thead><tbody><tr><td><p>Deploy net new apps</p></td><td><p>Deploy to any patch version of Mule runtime available under Standard or Extended Support. By default, the latest version of Mule runtime is selected.</p></td></tr><tr><td><p>Auto-upgrade</p></td><td><p>Applications aren’t auto-upgraded by MuleSoft without customer-initiated actions.</p></td></tr><tr><td><p>Self-upgrade</p></td><td><p>Always available</p></td></tr><tr><td><p>Rollback</p></td><td><p>Available to the previously used version</p></td></tr><tr><td><p>Restart apps</p></td><td><p>Always</p></td></tr><tr><td><p>Keep running applications</p></td><td><p>Always</p></td></tr><tr><td><p>End of Extended Support</p></td><td><p>Cannot deploy new apps</p></td></tr><tr><td><p>Retirement</p></td><td><p>When Mule apps reach End of Life, you can still restart or redeploy them using the same runtime version the apps are currently running on.</p></td></tr><tr><td><p>Supportability</p></td><td><p>Supported while Mule apps are within the assigned support period.</p></td></tr></tbody></table>

## Mule Runtime Version Naming Changes

The version naming convention depends on the deployment model you’re using. A version increments:

- MAJOR when a release includes features that introduce breaking changes and backward
  incompatibility.

- MINOR when a release includes all new features keeping backward compatibility with previous
  minors.

- PATCH when a release includes bug fixes and security updates that include upgrades to libraries
  with reported vulnerabilities. We build a new runtime and do a full validation test.

- BUILD when a release includes changes related to Image/AMI, including OS changes, OS security
  updates, and changes in products outside the runtime. It doesn’t include any runtime changes.

The Mule runtime versioning schema for the new release channels is:

_Major\[numeric\] . Minor\[numeric\] . Patch\[numeric\] : Build\[numeric\] Channel\[e for edge,
nothing for LTS\]_

Each February, MuleSoft releases both an Edge and an LTS release with the same _Major.Minor_
version. To distinguish the versions, they’re represented as:

- Edge: 4.6.0:1e

- LTS: 4.6.0:1

Runtime Fabric requires regular OS updates, hence the addition of the build enumeration in the full
runtime version schema.

Here are examples of the version numbers:

- Edge: 4.5.0:1e

- Edge: 4.6.0:1e

- LTS: 4.6.0:1

Mule runtime does not introduce a semVer increment if there is a month with no fixes.

Here is an example of the versioning schema using different patch and builds:

<table><colgroup><col> <col> <col> <col> <col> <col></colgroup><thead><tr><th></th><th></th><th></th><th></th><th>Hybrid Standalone</th><th>CloudHub - AMI / CloudHub 2.0 / Runtime Fabric - Docker image</th></tr></thead><tbody><tr><th><p>Case</p></th><th><p>Release Date</p></th><th><p>Description</p></th><th><p>Patch/Build</p></th><th><p>Mule Runtime</p></th><th><p>Runtime Manager/Maven/API Tag for New Deployment</p></th></tr><tr><td><p>1</p></td><td><p>Oct 3, 2023</p></td><td><p>First release of 4.5.0</p></td><td><p>0th patch and 1st build</p></td><td><p>4.5.0</p></td><td><p>4.5.0:1e</p></td></tr><tr><td><p>2</p></td><td><p>Nov 7, 2023</p></td><td><p>Second release of 4.5</p></td><td><p>1st patch and 1st build</p></td><td><p>4.5.1</p></td><td><p>4.5.1:1e</p></td></tr><tr><td><p>3</p></td><td><p>Nov 7, 2023</p></td><td><p>Another build on same day for CloudHub, CloudHub 2.0, and Runtime Fabric</p></td><td><p>1st patch and 2nd build</p></td><td><p>Not Available</p></td><td><p>4.5.1:2e</p></td></tr><tr><td><p>4</p></td><td><p>Nov 7, 2023</p></td><td><p>OS updates only for CloudHub, CloudHub 2.0, and Runtime Fabric</p></td><td><p>1st patch and 3rd build</p></td><td><p>Not Available</p></td><td><p>4.5.1:3e</p></td></tr><tr><td><p>5</p></td><td><p>Dec 5, 2023</p></td><td><p>Second patch version of 4.5</p></td><td><p>2nd patch and 1st build</p></td><td><p>4.5.2</p></td><td><p>4.5.2:1e</p></td></tr><tr><td><p>6</p></td><td><p>Jan 2, 2024</p></td><td><p>Hot fix for a Mule runtime regression</p></td><td><p>3rd patch &amp; 1st build</p></td><td><p>4.5.3</p></td><td><p>4.5.3:1e</p></td></tr><tr><td><p>7</p></td><td><p>Feb 6, 2024</p></td><td><p>Release of new minor</p></td><td><p>0th patch and 1st build</p></td><td><p>4.6.0</p></td><td><p>4.6.0:1e (Edge) / 4.6.0:1 (LTS)</p></td></tr></tbody></table>

The Mule runtime versioning schema uses these conventions:

- Patch number in schema

  - In the schema `4.5.X:2e`, the patch number is the X.

  - The patch number starts from `0`, introducing a new minor version.

  - The patch number increments when the release introduces new code changes, including hotfixes to
    regressions or other bug fixes.

- Build number in schema

  - In the schema `4.5.1:Ye`, the build number is Y.

  - The build number starts from `1`, introducing the first AMI or Docker image build of the patch.

  - The build number increments whenever the release introduces a new build of the AMI or Docker
    image for the same Mule runtime version. This increment does not indicate code changes to Mule
    runtime.

After you select the option **Use Edge Release Channel** in the Runtime Manager UI, the platform
shows all the build tags for Edge and LTS channels. The build tag is specific to Runtime Manager and
CloudHub 2.0 because the image can be built multiple times for a given Mule runtime version. The
Runtime Manager UI does not show build tags for Mule runtime engine versions < 4.5 but you can still
use any build through the API.

## See Also

- [Runtime Fabric Runtimes Release Notes](https://docs.mulesoft.com/release-notes/runtime-fabric/runtime-fabric-runtimes-release-notes)
