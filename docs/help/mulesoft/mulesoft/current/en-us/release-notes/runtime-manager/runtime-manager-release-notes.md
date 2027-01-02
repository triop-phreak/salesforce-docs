---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: b1145de2948a2ba285021bfd4abe21868cc314fd339995f6e18c8ea37a4f26f6
title: Runtime Manager Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/runtime-manager/runtime-manager-release-notes.md
canonical_url: https://docs.mulesoft.com/release-notes/runtime-manager/runtime-manager-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 24b5942fe12b71ce6c98c3662d7ecdc3e5faa379aa9a6c80280a4cbca0928151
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

# Runtime Manager Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Runtime Manager is the interface to [Anypoint Platform](https://anypoint.mulesoft.com/login/) that
provides a unified view of your applications, servers, and APIs.

As of August 11, 2023, these release notes describe all weekly updates impacting the Runtime Manager
platform. Please, refer to the release notes for each product to check the specific release dates.

For previous Runtime Manager release notes, see
[Runtime Manager Release Notes Archive](https://docs.mulesoft.com/release-notes/runtime-manager/runtime-manager-release-notes-archive).

## Week of November 2, 2026

### What’s New

**Managed Omni Gateway**

- You can now export logs and distributed traces directly from Managed Omni Gateway to third-party
  observability services, such as New Relic, Splunk, or any OpenTelemetry-compliant tool. Managed
  Omni Gateway sends logs directly to your OpenTelemetry endpoint by using the OpenTelemetry
  Protocol (OTLP) over HTTP or gRPC.

  See
  [Configuring and Exporting Logs for Managed Omni Gateway](https://docs.mulesoft.com/gateway/latest/managed-export-logs)
  and
  [Configuring and Exporting Distributed Tracing for Managed Omni Gateway](https://docs.mulesoft.com/gateway/latest/managed-tracing-config).

## Week of October 5, 2026

### What’s New

- Mule runtime engine 4.13.0 is now available.

  For information about the release notes, see
  [Mule Runtime Engine 4.13.0 Release Notes](https://docs.mulesoft.com/release-notes/mule-runtime/mule-4.13.0-release-notes). For
  information about the new release cadence, see
  [Edge and LTS Releases for Mule](https://docs.mulesoft.com/release-notes/mule-runtime/lts-edge-release-cadence).

## Week of June 1, 2026

### What’s New

- Mule runtime engine 4.12.0 is now available.

  For information about the release notes, see
  [Mule Runtime Engine 4.12.0 Release Notes](https://docs.mulesoft.com/release-notes/mule-runtime/mule-4.12.0-release-notes). For
  information about the new release cadence, see
  [Edge and LTS Releases for Mule](https://docs.mulesoft.com/release-notes/mule-runtime/lts-edge-release-cadence).

## Week of February 2, 2026

### What’s New

- Mule runtime engine 4.11.0 is now available.

  For information about the release notes, see
  [Mule Runtime Engine 4.11.0 Release Notes](https://docs.mulesoft.com/release-notes/mule-runtime/mule-4.11.0-release-notes). For
  information about the new release cadence, see
  [Edge and LTS Releases for Mule](https://docs.mulesoft.com/release-notes/mule-runtime/lts-edge-release-cadence).

## Week of November 17, 2025

### What’s New

**CloudHub**

- CloudHub now includes reliability and resiliency enhancements to the UI.

## Week of October 27, 2025

### What’s New

**Runtime Manager UI**

- You can now use the MuleSoft diagnostics agent to collect diagnostics data from your CloudHub and
  CloudHub 2.0 applications and analyze them with Einstein.

  See
  [Troubleshooting Applications](https://docs.mulesoft.com/runtime-manager/troubleshooting#troubleshooting-applications).

**CloudHub 2.0**

- You can now use the MuleSoft diagnostics agent to collect diagnostics data from your CloudHub 2.0
  applications and analyze them with Einstein.

  See [Generating Apps Diagnostics and Analyzing with Einstein](https://docs.mulesoft.com/cloudhub-2/ch2-view-diag).

**CloudHub**

- You can now use the MuleSoft diagnostics agent to collect diagnostics data from your CloudHub
  applications and analyze them with Einstein.

  See [Generate Apps Diagnostics and Analyze with Einstein](https://docs.mulesoft.com/cloudhub/ch-diagnostics-agent).

## Week of September 29, 2025

### What’s New

- Mule runtime engine 4.10.0 is now available.

  For information about the new release cadence, see
  [Edge and LTS Releases for Mule](https://docs.mulesoft.com/release-notes/mule-runtime/lts-edge-release-cadence).

## Week of September 15, 2025

### What’s New

**Runtime Manager UI**

- You can now use the in-product app migration tool in Runtime Manager to migrate your CloudHub
  applications to CloudHub 2.0.

  For more information, see [Migrate Applications](https://docs.mulesoft.com/cloudhub-2/ch2-migration-apps).

- You can now configure path rewriting per endpoint in your application’s **Ingress** configuration.
  When used in conjunction with the app migration tool, you can carry over differing mapping rules
  for different endpoints within the application.

- You can now configure custom domains for internal endpoints that are only accessible from within
  your private network. Use the new **Access** field to specify internal or external access for your
  custom endpoints.

**CloudHub 2.0**

- You can now configure path rewriting per endpoint in your application’s **Ingress** configuration.
  When used in conjunction with the app migration tool, you can carry over differing mapping rules
  for different endpoints within the application.

- You can now configure custom domains for internal endpoints that are only accessible from within
  your private network. Use the new **Access** field to specify internal or external access for your
  custom endpoints.

## Week of June 9, 2025

**Runtime Manager UI**

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>SFTP connectors no longer display as manageable schedulers in Runtime Manager. This is only applicable to applications repackaged with Java 17 with the Mule Maven Plugin (MMP) version set to 4.5.1 in the application. Use either Anypoint Studio or Anypoint Code Builder to ensure that the <code>mule-artifact.json</code> file contains the field <code>javaSpecificationVersions: ["17"]</code>.</p></div></div></td><td><div><div><p>W-14782361</p></div></div></td></tr></tbody></table>

## Week of April 21, 2025

**CloudHub 2.0**

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>You can now revert applications from Mule runtime 4.9 to 4.4. For more information, see <a href="https://help.salesforce.com/s/issue?language=en_US&amp;id=a028c000010FchmAAC">Known Issues</a>.</p></div></div></td><td><div><div><p>W-17934919</p></div></div></td></tr><tr><td><div><div><p>You can now revert applications from Mule runtime 4.6 and above to 4.4. For more information, see <a href="https://help.salesforce.com/s/issue?language=en_US&amp;id=a028c000010FchmAAC">Known Issues</a>.</p></div></div></td><td><div><div><p>W-17934919</p></div></div></td></tr></tbody></table>

## Week of February 3, 2025

### What’s New

- Mule runtime engine 4.9.0 is now available.

  For information about the release notes, see
  [Mule Runtime Engine 4.9.0 Release Notes](https://docs.mulesoft.com/release-notes/mule-runtime/mule-4.9.0-release-notes). For
  information about the new release cadence, see
  [Edge and LTS Releases for Mule](https://docs.mulesoft.com/release-notes/mule-runtime/lts-edge-release-cadence).

**Runtime Manager UI**

### What’s New

- You can now use the in-product VPC upgrade tool in Runtime Manager to migrate your CloudHub
  dedicated Virtual Private Clouds (VPCs) to CloudHub 2.0 private spaces.

  For more information, see
  [Upgrade a VPC to a Private Space](https://docs.mulesoft.com/cloudhub-2/ch2-migration-infrastructure-vpc-upgrade).

## Week of October 14, 2024

### Fixed Issues

**CloudHub 2.0**

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Schedulers configured with variable properties now work as expected after editing any of their settings.</p></div></div></td><td><div><div><p>W-13974038</p></div></div></td></tr></tbody></table>

## Week of October 7, 2024

### What’s New

- Mule runtime engine 4.8.0 is now available.

  For information about the release notes, see
  [Mule Runtime Engine 4.8.0 Release Notes](https://docs.mulesoft.com/release-notes/mule-runtime/mule-4.8.0-release-notes). For
  information about the new release cadence, see
  [Edge and LTS Releases for Mule](https://docs.mulesoft.com/release-notes/mule-runtime/lts-edge-release-cadence).

## Week of September 30, 2024

### Fixed Issues

**CloudHub 2.0**

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Schedulers configured with variable properties now function as expected after enabling or disabling them.</p></div></div></td><td><div><div><p>W-15058904</p></div></div></td></tr></tbody></table>

**Runtime Fabric**

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Schedulers configured with variable properties now function as expected after enabling or disabling them.</p></div></div></td><td><div><div><p>W-15058904</p></div></div></td></tr></tbody></table>

See [CloudHub 2.0 Release Notes](https://docs.mulesoft.com/release-notes/cloudhub-2/cloudhub-2-release-notes#august-18-2023).

## Week of September 9, 2024

### Fixed Issues

**CloudHub 2.0**

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>CloudHub 2.0 scheduler settings are now retained when redeploying an app using the Mule Maven plugin.</p></div></div></td><td><div><div><p>W-14325188</p></div></div></td></tr></tbody></table>

See [CloudHub 2.0 Release Notes](https://docs.mulesoft.com/release-notes/cloudhub-2/cloudhub-2-release-notes#september-13-2024).

## Week of August 19, 2024

### What’s New

**CloudHub 2.0**

- The maximum number of replicas per application deployed to CloudHub 2.0 is now 16 for
  organizations having the Anypoint Integration Advanced package or a Platinum or Titanium
  subscription to Anypoint Platform.

**Runtime Fabric**

- The maximum number of replicas per application deployed to Runtime Fabric is now 16.

## Week of July 8, 2024

### What’s New

**Runtime Manager UI**

- The Runtime Manager UI now shows two different route tables in the Transit Gateways configuration
  section, one for specific routes added for the TGW attachment and another for all the VPC routes.

  For more information, see
  [Configure Transit Gateway Routing](https://docs.mulesoft.com/cloudhub/tgw-attach-arm#enable_outbound_traffic_from_vpc).

## Week of June 10, 2024

### What’s New

**CloudHub 2.0**

- You can now deploy
  [`SNAPSHOT` version assets](https://docs.mulesoft.com/exchange/to-publish-assets-maven#asset-lifecycle-state) to
  CloudHub 2.0 using the Mule Maven plugin without the need to increment your application’s version
  number manually.

  For more information, see
  [Exchange Snapshot Assets](https://docs.mulesoft.com/cloudhub-2/ch2-deploy-maven#exchange-snapshot-assets).

**Runtime Fabric**

- You can now deploy
  [`SNAPSHOT` version assets](https://docs.mulesoft.com/exchange/to-publish-assets-maven#asset-lifecycle-state) to
  Runtime Fabric using the Mule Maven plugin without the need to increment your application’s
  version number manually.

  For more information, see
  [Exchange Snapshot Assets](https://docs.mulesoft.com/runtime-fabric/latest/deploy-maven-4.x#exchange-snapshot-assets).

## Week of June 3, 2024

### What’s New

- Mule runtime engine 4.7.0 is now available. For information about the new release cadence, see
  [Edge and LTS Releases for Mule](https://docs.mulesoft.com/release-notes/mule-runtime/lts-edge-release-cadence).

## Week of March 4, 2024

### What’s New

**Runtime Manager UI**

- Customers using the new pricing and packaging model can now enable CPU-based horizontal
  autoscaling when deploying applications to CloudHub 2.0.

  For more information, see
  [Horizontal Autoscaling](https://docs.mulesoft.com/runtime-manager/deployment-strategies#horizontal-autoscaling).

**CloudHub 2.0**

- Customers using the new pricing and packaging model can now leverage CPU-based horizontal
  autoscaling on CloudHub 2.0.

  For more information, see
  [Configuring Horizontal Autoscaling (HPA) for CloudHub 2.0 Deployments](https://docs.mulesoft.com/cloudhub-2/ch2-configure-horizontal-autoscaling).

## Week of February 5, 2024

### What’s New

- Mule runtime engine 4.6.0 is now available.

  For information about the release notes, see
  [Mule Runtime Engine 4.6.0 Release Notes](https://docs.mulesoft.com/release-notes/mule-runtime/mule-4.6.0-release-notes). For
  information about the new release cadence, see
  [Edge and LTS Releases for Mule](https://docs.mulesoft.com/release-notes/mule-runtime/lts-edge-release-cadence).

- You can now select between Java 8 and Java 17 when deploying a Mule application.

## Week of October 2, 2023

### What’s New

**Runtime Manager UI**

- You can now use Mule 4.5 Edge release channel when deploying applications to CloudHub, CloudHub
  2.0, and Runtime Fabric.

- You can now see the Mule runtime version on the application list for CloudHub 2.0 and Runtime
  Fabric.

## Week of August 18, 2023

### Fixed Issues

**Runtime Manager UI**

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>You can now use protected properties to configure a custom log appender in CloudHub 2.0 targets. It requires update to the latest runtime 4.4 or 4.3 patch.</p></div></div></td><td><div><div><p>W-12756066</p></div></div></td></tr></tbody></table>

**CloudHub 2.0**

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>You can now use protected properties to configure a custom log appender. It requires update to the latest runtime 4.4 or 4.3 patch.</p></div></div></td><td><div><div><p>W-12756066</p></div></div></td></tr></tbody></table>

See [CloudHub 2.0 Release Notes](https://docs.mulesoft.com/release-notes/cloudhub-2/cloudhub-2-release-notes#august-18-2023).

## Week of August 11, 2023

### What’s New

**Runtime Manager UI**

- You can now deploy apps with sizes up to 350 MB to Runtime Fabric targets.

**Runtime Fabric**

- You can now deploy apps with sizes up to 350 MB to Runtime Fabric targets.

  See
  [Anypoint Runtime Fabric 2.4.0 Release Notes](https://docs.mulesoft.com/release-notes/runtime-fabric/runtime-fabric-release-notes-2.x.x#2-4-0).

> [!NOTE] The application size limit of 350 MB for uploading and deploying apps to CloudHub 2.0 was
> released on April 24, 2023. See
> [CloudHub 2.0 Release Notes](https://docs.mulesoft.com/release-notes/cloudhub-2/cloudhub-2-release-notes#april-24-2023).

## See Also

- [Troubleshooting](https://docs.mulesoft.com/runtime-manager/troubleshooting)

- [Known Issues](https://help.salesforce.com/s/issues)
