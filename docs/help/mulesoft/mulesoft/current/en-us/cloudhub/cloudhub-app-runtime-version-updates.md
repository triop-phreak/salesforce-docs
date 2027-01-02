---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ac57783ba113624b3bc2ed085b6f0a4427a979e45ae320816984ec2c651b466b
title: CloudHub Runtime Continuous Updates
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/cloudhub/cloudhub-app-runtime-version-updates.md
canonical_url: https://docs.mulesoft.com/cloudhub/cloudhub-app-runtime-version-updates
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 5fca87349778ef78164e69bbf27dfa88baa878f213d1a11a7b1a63bdb05bc999
description: MuleSoft Documentation Site
products:
  - CloudHub
latest: true
---
---
product: CloudHub
---

# CloudHub Runtime Continuous Updates

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Because CloudHub is an integration platform as a service (iPaaS), it manages operating system and
Mule runtime engine patching, enabling you to focus on developing and updating your applications.

CloudHub applies security patches as needed to ensure that your application is secure and, once per
month, it updates Mule to maintain the stability of your application.

Patch updates use blue-green deployment, which ensures zero downtime.

CloudHub applies continuous updates to all three MuleSoft-managed deployment platforms:

- US cloud

- EU cloud

- MuleSoft Government Cloud

## Security Updates

MuleSoft regularly runs scans to identify security vulnerabilities in Mule runtime engine, JVM, and
the underlying operating system, and then automatically applies security patches based on the
following SLA:

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Severity Level</th><th>Severity Definition</th><th>Patch Applied Within</th></tr></thead><tbody><tr><td><p>P0</p></td><td><p>Critical</p></td><td><p>7 days</p></td></tr><tr><td><p>P1</p></td><td><p>High</p></td><td><p>30 days</p></td></tr></tbody></table>

## Monthly Date-Patch Updates

Once per month, MuleSoft releases a _date-patch update_, which includes backward-compatible bug
fixes to address any issues discovered in Mule runtime engine. The monthly date-patch update might
include security patches if the scheduled date is within the security SLA.

The format of the version number for these updates is:

_Major_._Minor_._Patch_ - _Date_

Here’s an example version number, including the patch date:

`4.2.2 - 05-04-2020`

The monthly patches update applications only to the latest date patch for the patch version. They do
not change the patch version number.

Starting with Mule 4.5, MuleSoft introduces two new release channels, Edge and Long-term Support
(LTS). The Mule runtime versioning schema for the new release channels is:

_Major\[numeric\] . Minor\[numeric\] . Patch\[numeric\] : Build\[numeric\] Channel\[e for edge,
nothing for LTS\]_

Some examples of these values are: `4.5.0:1e` for Edge, and `4.6.0:1` for LTS.

### Update Schedule

The schedule for date-patch updates is:

- In the first full week of the month, MuleSoft releases the date patch.

- In the third full week of the month, MuleSoft automatically applies the date patch that was
  released in the first week of the month.

  Applications in environments other than production are updated during the week. Production
  applications are updated on the weekend.

  > [!NOTE] All releases occur in GMT-3 time. All automatic updates occur in the local time zone of
  > the app’s deployment region. For example, CloudHub applies updates to apps deployed in the
  > Asia-Pacific (Sydney) region in the AEST time zone and to apps deployed in the US West region in
  > the PST time zone.

  When an automatic update occurs, the audit log for your app contains an entry by user
  `Anypoint Staff`, which shows the date and time an update occurred and whether it was successful.

  If the update is successful, no action is required. See
  [Zero-Downtime Restart Limitations](#zero-downtime-restart-limitations).

If your application does not support zero-downtime updates or requires a manual update, you can
apply the date patch released in the first full week of the month in week 1 or week 2. See
[Update the Runtime Version Manually](#update-the-runtime-version-manually).

To update multiple applications, use the CloudHub API. See
[Update Multiple Apps to the Latest Runtime Release](#update-multiple-apps-to-the-latest-runtime-release).

## Live Patching

CloudHub uses kernel live patching in the underlying VMs to apply the latest security and critical
bug patches to the OS. You do not have to restart the CloudHub application between the monthly
patching cycles.

> [!IMPORTANT] CloudHub applications must be running 90-day-old or newer releases to be
> live-patched.
>
> The CloudHub live patching process checks the application to ensure that it has enough memory and
> CPU available to live patch. If there is not enough capacity, it skips the patching and retries at
> a later time.

### Determine if an Application Has Been Live-patched

You can check your [application logs](https://docs.mulesoft.com/cloudhub/viewing-log-data#view-logs) to determine if an application has
been live patched.

![Application live patching log](/mulesoft/current/en-us/cloudhub/_images/live-patching-log.png)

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

For CloudHub and CloudHub 2.0 customers, once Standard Support for Mule 4.4 ends, if you want to
deploy new apps, you must do so on Mule 4.6 LTS or Mule 4.8 Edge.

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

The following table shows the Mule runtime release cadence support for CloudHub:

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Mule Version</th><th>Release Date</th><th>Java Version</th><th>End of Standard Support</th><th>End of Extended Support</th></tr></thead><tbody><tr><td><p>4.13 Edge</p></td><td><p>October 2026</p></td><td><p>17</p></td><td><p>March 2027</p></td><td><p>June 2027</p></td></tr><tr><td><p>4.12 Edge</p></td><td><p>June 2026</p></td><td><p>17</p></td><td><p>November 2026</p></td><td><p>February 2027</p></td></tr><tr><td><p>4.11 Edge</p></td><td><p>February 2026</p></td><td><p>17</p></td><td><p>July 2026</p></td><td><p>October 2026</p></td></tr><tr><td><p>4.10 Edge</p></td><td><p>October 2025</p></td><td><p>17</p></td><td><p>March 2026</p></td><td><p>June 2026</p></td></tr><tr><td><p>4.9 LTS</p></td><td><p>February 2025</p></td><td><p>17</p></td><td><p>August 2027</p></td><td><p>February 2028</p></td></tr><tr><td><p>4.9 Edge</p></td><td><p>February 2025</p></td><td><p>17</p></td><td><p>November 2025</p></td><td><p>February 2026</p></td></tr><tr><td><p>4.8 Edge</p></td><td><p>October 2024</p></td><td><p>8, 11, and 17</p></td><td><p>March 2025</p></td><td><p>June 2025</p></td></tr><tr><td><p>4.7 Edge</p></td><td><p>June 2024</p></td><td><p>8, 11, and 17</p></td><td><p>October 2024</p></td><td><p>February 2025</p></td></tr><tr><td><p>4.6 LTS</p></td><td><p>February 2024</p></td><td><p>8, 11, and 17</p></td><td><p>August 2026</p></td><td><p>February 2027</p></td></tr><tr><td><p>4.6 Edge</p></td><td><p>February 2024</p></td><td><p>8, 11, and 17</p></td><td><p>June 2024</p></td><td><p>October 2024</p></td></tr><tr><td><p>4.5 Edge</p></td><td><p>October 2023</p></td><td><p>8 and 11</p></td><td><p>February 2024</p></td><td><p>June 2024</p></td></tr></tbody></table>

> [!NOTE] MuleSoft provides an extended support window for version 4.6 LTS due to its compatibility
> with Java 8, 11, and 17.

> [!NOTE] If you are a CloudHub or a CloudHub 2.0 customer and you want to create or test Mule 4.6
> applications in Anypoint Studio, the Studio version required is the next upcoming release in
> March. Meanwhile, MuleSoft enables you to deploy new apps in Mule runtime 4.5e version via API,
> Mule Maven plugin, and Anypoint Platform CLI starting February 14 until April 19. Auto-upgrade
> from Mule 4.5 Edge to Mule 4.6 Edge for CloudHub and CloudHub 2.0 applications will be performed
> in April instead of February. See
> [Temporary changes to auto-upgrade and new app deployment for Mule 4.5 Edge](https://help.salesforce.com/s/articleView?id=001117251&type=1).

## Deployment Models and Application Lifecycle Management

Application lifecycle management depends on the deployment model.

<table><colgroup><col> <col></colgroup><thead><tr><th>Action</th><th>CloudHub</th></tr></thead><tbody><tr><td><p>Deploy net new apps</p></td><td><p>Deploy to the latest minor-patch version available under Standard Support of each channel.</p></td></tr><tr><td><p>Auto-upgrade</p></td><td><div><div><p>MuleSoft applies two distinct types of automatic updates:</p></div><div><ul><li><p>Auto-patching (within the same minor version): Every month, apps in both the Edge and LTS channels are automatically updated to the latest available patch of their current minor version, as long as the app’s TLS version is compatible with the new patch. For example, an app can be updated from Mule <code>4.9.19</code> to <code>4.9.20</code>. Monthly auto-patching doesn’t change the minor version. Patches are backward compatible and include bug fixes and security updates. Security updates can also be applied outside the regular schedule to address critical vulnerabilities. See the patching schedule for <a href="https://docs.mulesoft.com/release-notes/cloudhub/cloudhub-runtimes-release-notes">CloudHub</a> and <a href="https://docs.mulesoft.com/release-notes/cloudhub-2/cloudhub-2-runtimes-release-notes">CloudHub 2.0</a>.</p></li><li><p>Auto-upgrade (to a new minor version): When a minor version reaches End of Standard Support, apps are handled differently depending on the release channel:</p><div><ul><li><p>Edge: Apps are automatically upgraded to the latest minor version in the Edge channel. The auto-upgrade occurs six weeks after the version reaches End of Standard Support, during that month’s patching schedule. Before the auto-upgrade, you have a self-upgrade window to move to the new minor version yourself.</p></li><li><p>LTS: Apps aren’t automatically upgraded to a new minor version when the version reaches End of Standard Support. To move to a later LTS minor version, upgrade your application manually. Apps that remain on a version through End of Extended Support are subject to the forced-upgrade behavior described in End of Extended Support.</p></li></ul></div></li></ul></div><div><p>Runtime version compatibility: Apps running Mule runtime 4.9 or earlier aren’t auto-upgraded to Mule runtime 4.10 or later. Mule 4.10 removes support for TLS 1.0 and 1.1, which can cause compatibility issues and break existing applications if upgraded automatically. Apps running earlier versions, such as Mule 4.6, can be auto-upgraded only as far as the Mule 4.9 release line and are moved to the latest available Mule 4.9 patch. To use Mule runtime 4.10 or later, upgrade your application manually.</p></div></div></td></tr><tr><td><p>Self-upgrade</p></td><td><div><div><p>For apps in the Edge channel, you can manually upgrade during the fixed window after the runtime version reaches End of Standard Support. See patching schedule for <a href="https://docs.mulesoft.com/release-notes/cloudhub/cloudhub-runtimes-release-notes">CloudHub</a> and <a href="https://docs.mulesoft.com/release-notes/cloudhub-2/cloudhub-2-runtimes-release-notes">CloudHub 2.0</a>.</p></div><div><ul><li><p>Edge: Six weeks</p></li><li><p>LTS: Manual upgrade only (no automatic minor upgrade schedule)</p></li></ul></div></div></td></tr><tr><td><p>Rollback</p></td><td><p>Available to the previously used version</p></td></tr><tr><td><p>Restart apps</p></td><td><p>Always</p></td></tr><tr><td><p>Keep running applications</p></td><td><p>Until End of Extended Support</p></td></tr><tr><td><p>End of Extended Support</p></td><td><p>Shutdown running apps.<br>Starting with Mule 4.7, CloudHub and CloudHub 2.0 applications in the Edge or LTS channels that are still running <a href="https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/legal/Agreements/versioning-back-support-policy.pdf">End of Life versions</a> will undergo a forced upgrade to the latest version during the monthly upgrade window (See upgrade window for <a href="https://docs.mulesoft.com/release-notes/cloudhub/cloudhub-runtimes-release-notes">CloudHub</a> and <a href="https://docs.mulesoft.com/release-notes/cloudhub-2/cloudhub-2-runtimes-release-notes">CloudHub 2.0</a>).</p></td></tr><tr><td><p>Retirement</p></td><td><p>Mule apps don’t reach End of Life because they’re always auto-upgraded.</p></td></tr><tr><td><p>Supportability</p></td><td><p>All Mule apps are under Standard Support.</p></td></tr></tbody></table>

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

### CloudHub

The Mule runtime versioning schema for the new release channels is:

_Major\[numeric\] . Minor\[numeric\] . Patch\[numeric\] : Build\[numeric\] Channel\[e for edge,
nothing for LTS\]_

Each February, MuleSoft releases both an Edge and an LTS release with the same _Major.Minor_
version. To distinguish the versions, they’re represented as:

- Edge: 4.6.0:1e

- LTS: 4.6.0:1

CloudHub requires regular OS updates, hence the addition of the build enumeration in the full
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

## Update the Runtime Version Manually

The **Update Available** column indicates which apps require a runtime version update. You can
schedule the update to occur at your convenience.

Before updating apps in the production environment, update them in the sandbox environment and run
the required tests.

### Update a Single App to the Latest Runtime Release

To update an app to the latest date patch:

1.  In the Runtime Manager navigation menu, click **Applications**.

2.  Click the name of the application you want to update to display the details pane.

3.  Access the **Settings** page for the application.

4.  Click the **Runtime** tab.

    If the app requires an update, **Update available** appears in the **Runtime version** menu:

    ![Update available and the Runtime version menu on the application Settings page](/mulesoft/current/en-us/cloudhub/_images/cloudhub-app-update-available-setting.png)

5.  Select the latest version from the **Runtime version** drop-down menu.

6.  If you want to see details about the version, click the **Read release notes** link.

7.  Click the **Apply Changes** button to update the app.

CloudHub updates the app with the version you selected and displays a message indicating success or
failure.

If the app update is unsuccessful, the app remains in the **Update Available** tab. In this case,
the app continues to run correctly on the previous runtime version and no action is required.

If you select the Edge release channel, a banner appears indicating the date of the next automatic
update.

![Banner indicating the date of automatic update for Edge release channel.](/mulesoft/current/en-us/cloudhub/_images/cloudhub-app-edge-auto-update.png)

### Update Multiple Apps to the Latest Runtime Release

Although the Runtime Manager UI doesn’t support updating multiple apps to the latest runtime
version, you can use the CloudHub API to perform a bulk update. See
[How to Perform a Bulk CloudHub Application Update to the Latest Runtime Releases](https://help.salesforce.com/s/articleView?id=001116902&type=1).

> [!NOTE] Applications updated using the Bulk Update API are processed with a lower priority and may
> take slightly longer to update.

## Update Notification

When a new runtime version is available:

- The **Applications** page displays an **Update Available** column that indicates if there is an
  update available for the application:

  ![Applications page with banner and Update Available tab](/mulesoft/current/en-us/cloudhub/_images/cloudhub-app-update-req-page.png)

- **Update available** and the new available updates appear in the **Runtime version** tab of the
  **Settings** page for the application:

  ![Runtime update version and Update available in the Runtime version menu.](/mulesoft/current/en-us/cloudhub/_images/cloudhub-app-update-versions.png)

MuleSoft applies the updates automatically, based on the published schedules. If you want, you can
update them manually at your convenience.

## Zero-Downtime Restart Limitations

Zero-downtime restarts don’t work in the following cases:

- The CloudHub application is a durable subscriber.

  In this case, only one unique subscriber can be active at a time. For these applications, you must
  manually stop and start the application to apply the latest update.

- The CloudHub application connects to an external dependency that is unavailable, unresponsive, or
  requires warmup.

  In this case, CloudHub waits up to three minutes for the application to connect to any
  dependencies before assigning the application domain and related static IP addresses (if used) to
  the new version of the application.

If either case applies to your application, contact Support and your CSM account representative for
information about updating the application to be cloud-ready.

## Check Your Application Status After an Update

After a new update occurs, you can check your
[application status state](https://docs.mulesoft.com/runtime-manager/managing-deployed-applications#application_status_states)
in the **Status** column in Runtime Manager’s **Applications** tab.

You can also check your application logs to verify if your application was deployed correctly and
take any remediation actions in the event of some auto-minor update-related issue. For more
information, visit [View Logs](https://docs.mulesoft.com/cloudhub/viewing-log-data#view-logs).

To be notified by e-mail when an error occurs after an automated update, you can
[create an alert](https://docs.mulesoft.com/runtime-manager/alerts-on-runtime-manager#create-an-alert).

## Failed Automated Updates

With blue-green deployments, when an automated update fails to be deployed to a new worker, the
application continues to run the non-latest patch version on the currently running worker.

Possible failure reasons include but are not limited to:

- Removing one of the application properties from the Anypoint Runtime Manager UI after deployment.

- Incompatibility of a custom module with the latest patch version release.

> [!IMPORTANT] To avoid introducing security vulnerabilities, if your application doesn’t receive
> any patches for two consecutive months, the application is stopped and force-updated to the latest
> patch version. Applications that fail to start require your action to address patches.

## See Also

- [Edge and LTS Releases for Mule](https://docs.mulesoft.com/release-notes/mule-runtime/lts-edge-release-cadence).

- [CloudHub API Portal](https://anypoint.mulesoft.com/exchange/portals/anypoint-platform/f1e97bc6-315a-4490-82a7-23abe036327a.anypoint-platform/cloudhub-api/)

- [Zero-Downtime Updates](https://docs.mulesoft.com/cloudhub/cloudhub-architecture#zero-downtime-updates)

- [Regional Services](https://docs.mulesoft.com/cloudhub/cloudhub-networking-guide#regional-services)
