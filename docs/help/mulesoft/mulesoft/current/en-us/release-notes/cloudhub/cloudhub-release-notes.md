---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 9725328a70630466e9126cc71d6cd2de42e0d10f6b38f9f762dad9048d1e3249
title: CloudHub Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/cloudhub/cloudhub-release-notes.md
canonical_url: https://docs.mulesoft.com/release-notes/cloudhub/cloudhub-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 5b11eca2c1e703f74d19b4a1d93641fba1126c5bde1dab2c17eb651a6a803b7c
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# CloudHub Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

These release notes describe updates to CloudHub.

## 1.31.1

**April 20, 2026**

### What’s New

This release includes these changes:

- You can now run Mule Diagnostic Agent to collect diagnostics data from your applications and
  analyze it with Einstein through Runtime Manager. For details, refer to
  [Run the MuleSoft Diagnostics Agent](https://docs.mulesoft.com/cloudhub/ch-diagnostics-agent#run-the-mulesoft-diagnostics-agent).

## 1.130.0

**February 5, 2026**

### What’s New

This release includes these changes:

- CloudHub now includes reliability and resiliency enhancements.

## 1.129.0

**January 13, 2026**

### What’s New

This release includes these changes:

- CloudHub now includes reliability and resiliency enhancements.

## 1.128.0

**November 18, 2025**

### What’s New

This release includes these changes:

- CloudHub now includes reliability and resiliency enhancements.

## 1.127.0

**October 27, 2025**

### What’s New

This release includes these changes:

- You can now use the MuleSoft diagnostics agent to collect diagnostics data from your applications
  and analyze them with Einstein.

  See [Generate Apps Diagnostics and Analyze with Einstein](https://docs.mulesoft.com/cloudhub/ch-diagnostics-agent).

- Added reliability and resiliency enhancements.

## 1.126.0

**September 25, 2025**

### What’s New

This release includes the these changes:

- Added reliability and resiliency enhancements.

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>DLB workers now deploy evenly across different availability zones.</p></td><td><p>W-18343871</p></td></tr></tbody></table>

## 1.125.0

**July 10, 2025**

### What’s New

This release includes this change:

- Added reliability and resiliency enhancements.

## 1.124.0

**April 4, 2025**

### What’s New

This release includes the following changes:

- Added reliability and resiliency enhancements.

## 1.123.0

**January 28, 2025**

### What’s New

This release includes the following changes:

- Added reliability and resiliency enhancements.

## 1.122.0

**November 6, 2024**

### What’s New

This release includes the following changes:

- Added reliability and resiliency enhancements.

## 1.121.0

**October 1, 2024**

### What’s New

This release includes the following changes:

- Added reliability and resiliency enhancements.

## 1.120.0

**August 27, 2024**

### What’s New

This release includes the following changes:

- Added reliability and resiliency enhancements.

### Fixed Issues

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Issue Resolution</p></td><td><p>ID</p></td></tr><tr><td><p>HTTP Request Connector no longer ignores the <code>requestStreamingMode</code> value when using <code>followRedirects</code>.</p></td><td><p>W-10868877</p></td></tr></tbody></table>

## 1.119.1

**August 17, 2024**

### Fixed Issues

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Issue Resolution</p></td><td><p>ID</p></td></tr><tr><td><p>Starting August 17th, 2024, the CloudHub API now returns timestamp without square brackets when extracting logs.</p></td><td><p>W-13550201</p></td></tr></tbody></table>

## 1.119.0

**July 12, 2024**

### What’s New

This release includes the following changes:

- Added reliability and resiliency enhancements.

## 1.118.0

**June 13, 2024**

### What’s New

This release includes the following changes:

- Added reliability and resiliency enhancements.

### Fixed Issues

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Issue Resolution</p></td><td><p>ID</p></td></tr><tr><td><p>The <code>ConnectionPoolTimeoutException</code> error no longer occurs at deployment.</p></td><td><p>W-15062332</p></td></tr></tbody></table>

## 1.117.0

**April 4, 2024**

### What’s New

This release includes the following changes:

- Added reliability and resiliency enhancements.

## 1.116.0

**March 6, 2024**

### What’s New

This release includes the following changes:

- Added reliability and resiliency enhancements.

- Application logs now show the Java version during deployment.

### Fixed Issues

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Issue Resolution</p></td><td><p>ID</p></td></tr><tr><td><p>The Runtime Manager UI now shows CloudHub workers' heap memory size correctly.</p></td><td><p>W-12032181</p></td></tr><tr><td><p>The <code>releaseChannel</code> and <code>javaVersion</code> flags are now honored when passing the full runtime version name.</p></td><td><p>W-14983643</p></td></tr><tr><td><p>The latest build for each Mule version is no longer applied if not specified.</p></td><td><p>W-15084292</p></td></tr></tbody></table>

## 1.115.1

**February 6, 2024**

### What’s New

This release includes the following changes:

- CloudHub now supports Mule 4.6 and Java 17.

### Known Issues

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Known Issue</th><th>Workaround</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>When creating or updating applications using CloudHub API, the version field values <code>4.6-e-java8</code> and <code>4.6-e-java17</code> are not compatible with <code>releaseChannel</code> and <code>javaVersion</code>.</p></div></div></td><td><div><div><p>Don`t provide the <code>releaseChannel</code> and <code>javaVersion</code> values when using the versions <code>4.6-e-java8</code> and <code>4.6-e-java17</code>. The version itself is sufficient to determine the correct Mule runtime version for your application.</p></div></div></td><td><div><div><p>W-14983643</p></div></div></td></tr></tbody></table>

## 1.115.0

**January 17, 2024**

### What’s New

This release includes the following changes:

- Added all available static IPs in the `ipAddresses` array in the Dedicated Load Balancer response
  request.

## 1.114.0

**December 4, 2023**

### What’s New

This release includes the following changes:

- Added reliability and resiliency enhancements.

## 1.113.0

**October 31, 2023**

### What’s New

This release includes the following changes:

- Added reliability and resiliency enhancements.

## 1.112.0

**October 4, 2023**

### What’s New

This release includes the following changes:

- Added reliability and resiliency enhancements.

## 1.111.0

**September 18, 2023**

### What’s New

This release includes the following changes:

- Added reliability and resiliency enhancements.

## 1.110.0

**August 28, 2023**

### What’s New

This release includes the following changes:

- Added reliability and resiliency enhancements.

## 1.109.0

**August 2, 2023**

### What’s New

This release includes the following changes:

- Added reliability and resiliency enhancements.

## 1.108.0

**June 13, 2023**

### What’s New

This release includes the following changes:

- You can now use the `type` property in DLB GET requests to determine if the DLB is Sandbox or
  Production.

## 1.107.0

**May 8, 2023**

### What’s New

This release includes the following changes:

- DLB responses to GET requests now contain `masterOrgId` and `orgId`.

- You can now automatically pass in all Mule application properties as system properties.

- Added reliability and resiliency enhancements.

## 1.106.0

**January 17, 2023**

### What’s New

This release includes the following changes:

- The Dedicated Load Balancer API provides previous image information after restarts or updates.

- Beginning February 7, 2023, you can use queries to search application logs in Runtime Manager.

### Fixed Issues

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Issue Resolution</p></td><td><p>ID</p></td></tr><tr><td><p>You can no longer configure firewall rules for ports below 1024. This is strictly enforced. For more information, see <a href="https://docs.mulesoft.com/cloudhub/vpc-firewall-rules-concept#configurefirewall">VPC Firewall Rules</a>.</p></td><td><p>W-10569133</p></td></tr></tbody></table>

## 1.105.0

**November 15, 2022**

### What’s New

This release includes the following changes:

- Added reliability and resiliency enhancements.

## 1.104.1

**September 12, 2022**

### What’s New

This release includes the following changes:

- You can now migrate legacy VPNs to Anypoint VPNs.

  For more information, see [Legacy VPN Migration to Anypoint VPNs](https://docs.mulesoft.com/cloudhub/vpn-about).

### Fixed Issues

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Issue</p></td><td><p>ID</p></td></tr><tr><td><p>Notification processing time is improved to handle intermittent failures.</p></td><td><p>W-11311651</p></td></tr></tbody></table>

## 1.104.0

**September 5, 2022**

### What’s New

This release includes the following changes:

- Added reliability and resiliency enhancements.

## 1.103.6

**August 18, 2022**

### What’s New

This release includes the following changes:

- Added backend support for upcoming features.

- Added reliability and resiliency enhancements.

## 1.103.5

**July 14, 2022**

### What’s New

This release includes the following changes:

- You can now use VPN Initiator Mode on the **VPN Edit** page.

- **VPN Edit** page UX is improved.

## 1.103.4

**July 11, 2022**

### What’s New

This release includes the following changes:

- Added backend support for VPN Initiator Mode.

- Added reliability and resiliency enhancements.

### Fixed Issues

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Issue</p></td><td><p>ID</p></td></tr><tr><td><p>CloudHub no longer allows DLB names that start with <code>internal-</code>.</p></td><td><p>W-10647482</p></td></tr></tbody></table>

## 1.102.0

**April 28, 2022**

### What’s New

This release includes the following changes:

- Added backend support for upcoming features.

- Added reliability and resiliency enhancements.

## 1.101.0

**February 23, 2022**

### What’s New

This release includes the following changes:

- Added backend support for upcoming features.

- Added reliability and resiliency enhancements.

## 1.100

**December 9, 2021**

### What’s New

This release includes the following changes:

- Added reliability and resiliency enhancements.

- Added caching to `/cloudhub/api/organizations/{orgid}/vpcs` API GET calls to improve response
  time.

### Fixed Issues

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Issue</p></td><td><p>ID</p></td></tr><tr><td><p>Fixed a static IP validation issue.</p></td><td><p>SE-22679</p></td></tr></tbody></table>

## 1.99.0

**October 13, 2021**

### What’s New

This release includes the following changes:

- Added reliability and resiliency enhancements.

- Added backend support for upcoming features.

## 1.98.0

**September 13, 2021**

### What’s New

- CloudHub Anypoint VPCs can now attach to your AWS Transit Gateways.

  For information about transit gateway attachments, see
  [Transit Gateway Attachments](https://docs.mulesoft.com/cloudhub/tgw-about).

- In Access Management, the **VPN** Business Groups settings have been changed to **Network
  Connections**, since this entitlment can now be used for an Anypoint VPN connection or an
  attachment to your AWS Transit Gateway.

  For information about Business Groups, see
  [Business Groups](https://docs.mulesoft.com/access-management/business-groups).

## 1.97.0

**August 16, 2021**

### What’s New

This release includes the following changes:

- Added reliability and resiliency enhancements.

- Added backend support for upcoming features.

### Fixed Issues

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Issue</p></td><td><p>ID</p></td></tr><tr><td><p>Added the Mule release version to application start logs.</p></td><td><p>SE-17821</p></td></tr><tr><td><p>Fixed an issue related to changing the log level in application settings.</p></td><td><p>SE-20357</p></td></tr></tbody></table>

## 1.96.0

**July 26, 2021**

This release includes the following changes:

- Added reliability and resiliency enhancements.

## 1.95.0

**July 19, 2021**

This release includes the following changes:

- Added VPN Update performance and security enhancements.

- Added UI feature to upgrade Anypoint VPN.

## 1.94.0

**July 14, 2021**

### What’s New

- Schedules

  Adapted the minimum supported schedule frequency to match our SLA from `1` to `10` seconds.

  This change applies to all new schedules and when modifying existing schedules.

  See [Manage Schedules](https://docs.mulesoft.com/cloudhub/managing-schedules).

## 1.93.3

**June 30, 2021**

This release includes the following changes:

- Added backend support for upcoming enhancement to dedicated load balancers.

- Added reliability and resiliency enhancements.

## 1.93.2

**June 16, 2021**

This release includes the following changes:

- Added reliability and resiliency enhancements.

## 1.93.1

**June 3, 2021**

> [!NOTE] This release is available only on the US control plane.

This release includes the following change:

- Improved performance of the Anypoint VPC API to avoid possible timeouts in the Runtime Manager
  console. (SE-19665)

## 1.93.0

**April 28, 2021**

> [!NOTE] This release is available only on the EU control plane.

This release includes the following changes:

- Improved performance of the Anypoint VPC API to avoid possible timeouts in the Runtime Manager
  console. (SE-19665)

- Added backend support for upcoming enhancement to dedicated load balancers.

- Added reliability and resiliency enhancements.

## 1.92.2

**April 20, 2021**

This release includes the following changes:

- Added the ability to view and download Mule runtime engine logs from the **Logs** page.  
  See [Download Mule Logs](https://docs.mulesoft.com/cloudhub/viewing-log-data#download-mule-logs).

## 1.92.1

**March 23, 2021**

This release includes the following changes:

- Increased the console timeout value when retrieving VPN information to prevent communication
  errors. (SE-14788)

## 1.92.0

**March 9, 2021**

This release includes the following changes:

- Added reliability and resiliency enhancements.

- Added the runtime distribution number and release date to the application startup log message.
  (SE-17821)

  Worker(<ip>): Starting your application on mule=<mule version>-<runtime distribution> Release date
  <MM-dd-yyyy>

- Fixed improperly handled responses in which CloudHub returned `500` instead of `400` or `401`.

- Improved troubleshooting information to include Mule EE logs in the CloudHub application logs when
  an app fails to deploy multiple times in a row. (SE-14788)

## 1.91.1

**March 4, 2021**

This release includes the following changes:

- The CloudHub API for performing bulk application updates now has a limit of 100 application
  domains per API call.

## 1.91.0

**January 26, 2021**

This release includes the following changes:

- Added reliability and resiliency enhancements.

- Fixed an issue in which the CloudHub API sometimes failed to update apps due to a race condition
  and returned `409 Application not updated`. (SE-18659)

- Fixed an issue in which calls to the `cloudhub/api/v2/applications/` endpoint failed if the worker
  type was not specified. (SE-19234)

## 1.90.1

**January 21, 2021**

This release includes the following change:

- If an application exceeds the rate limit for a shared load balancer, the load balancer now returns
  response code `429` instead of `503`. (SE-15733)

## See Also

- [Salesforce Help](https://help.salesforce.com)

- [Troubleshoot Transit Gateway Attachments](https://docs.mulesoft.com/cloudhub/tgw-troubleshoot)

- [Known Issues](https://help.salesforce.com/s/issues)
