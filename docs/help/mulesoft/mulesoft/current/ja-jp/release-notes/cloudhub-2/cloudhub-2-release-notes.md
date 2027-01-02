---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 6169ef18593eaab4ba5ceb18036dd46f7f0748ce74a7169940def5b42cc4b2bd
title: CloudHub 2.0 Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/cloudhub-2/cloudhub-2-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/cloudhub-2/cloudhub-2-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 74448d1fb657ed198e01116dd0f047ecf7c254327dc835ec7e6982f939f1d098
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# CloudHub 2.0 Release Notes

## [](#july-27-2026)July 27, 2026

### What’s New

- Horizontal Pod Autoscaling (HPA) is available to organizations with an Enterprise License Agreement (ELA). If the HPA option is not visible in the Runtime Manager UI, contact your account team to confirm the SKU is enabled.
    
    For more information, see [Configuring Horizontal Autoscaling (HPA) for CloudHub 2.0 Deployments](https://docs.mulesoft.com/cloudhub-2/ch2-configure-horizontal-autoscaling).

## [](#january-28-2026)January 28, 2026

### What’s New

- You can now establish secure and private outbound connections to various services hosted on AWS using CloudHub 2.0 private space and Outbound Private Link.
    
    For more information about configuring Outbound Private Link connections, see [Setting Up an Outbound Private Link Connection](https://docs.mulesoft.com/cloudhub-2/ps-outbound-private-link).

## [](#january-15-2026)January 15, 2026

### What’s New

- CloudHub 2.0 private spaces now include an updated ingress architecture that improves traffic reliability through enhanced connection pooling.
    
    This update applies to private spaces in the EU (eu-west-1) region only.

## [](#october-27-2025)October 27, 2025

### What’s New

- You can now use the MuleSoft diagnostics agent to collect diagnostics data from your applications and analyze them with Einstein.
    
    See [Generating Apps Diagnostics and Analyzing with Einstein](https://docs.mulesoft.com/cloudhub-2/ch2-view-diag).

## [](#september-15-2025)September 15, 2025

### What’s New

- You can now use the in-product app migration tool in Runtime Manager to migrate your CloudHub applications to CloudHub 2.0.
    
    For more information, see [Migrate Applications](https://docs.mulesoft.com/cloudhub-2/ch2-migration-apps).
- You can now configure path rewriting per endpoint in your application’s **Ingress** configuration. When used in conjunction with the app migration tool, you can carry over differing mapping rules for different endpoints within the application.
- You can now configure custom domains for internal endpoints that are only accessible from within your private network. Use the new **Access** field to specify internal or external access for your custom endpoints.

## [](#august-5-2025)August 5, 2025

### What’s New

- You can now set a TCP keepalive within the private space to prevent outgoing Mule application requests from timing out. To enable it at the socket level, set the `keepAlive` flag in your HTTP connector’s TCP client properties.
    
    For more information, see [TCP Client Socket Properties](https://docs.mulesoft.com/http-connector/latest/http-documentation#TcpClientSocketProperties).

## [](#july-1-2025)July 1, 2025

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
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
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The system now mitigates the delay in applying app-level egress rules to applications.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-18711089</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#june-13-2025)June 13, 2025

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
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
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>SFTP connectors no longer display as manageable schedulers in Runtime Manager.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14782361</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#april-25-2025)April 25, 2025

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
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
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>You can now revert applications from Mule runtime 4.9 to 4.4. For more information, see <a href="https://help.salesforce.com/s/issue?language=en_US&amp;id=a028c000010FchmAAC">Known Issues</a>.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-17934919</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#april-23-2025)April 23, 2025

### What’s New

- The VPCs that were previously ineligible for upgrade to CloudHub 2.0 Private Space due to deprecated AZs are now eligible.

## [](#march-7-2025)March 7, 2025

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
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
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>When the client sends the <code>Expect:100-Continue</code> header, <code>HTTP/1.1 Continue</code> is now returned, followed by the response payload.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-16954712</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The precedence of validations in CloudHub 2.0 and Runtime Fabric deployments is now enforced.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-16971170</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#february-4-2025)February 4, 2025

### What’s New

- You can now use the in-product VPC upgrade tool in Runtime Manager to migrate your CloudHub dedicated Virtual Private Clouds (VPCs) to CloudHub 2.0 private spaces.
    
    For more information, see [Upgrade a VPC to a Private Space](https://docs.mulesoft.com/cloudhub-2/ch2-migration-infrastructure-vpc-upgrade).

## [](#october-15-2024)October 15, 2024

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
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
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Schedulers configured with variable properties now work as expected after editing any of their settings.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13974038</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#october-7-2024)October 7, 2024

### What’s New

- The maximum number of inbound firewall rules for CloudHub 2.0 is now 300.

## [](#september-13-2024)September 13, 2024

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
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
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>CloudHub 2.0 scheduler settings are now retained when redeploying an app using the Mule Maven plugin.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14325188</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#august-23-2024)August 23, 2024

### What’s New

- The maximum number of replicas per application deployed to CloudHub 2.0 is now 16 for organizations having the Anypoint Integration Advanced package or a Platinum or Titanium subscription to Anypoint Platform.

## [](#june-13-2024)June 13, 2024

### What’s New

- You can now deploy [`SNAPSHOT` version assets](https://docs.mulesoft.com/jp/exchange/to-publish-assets-maven#asset-lifecycle-state) to CloudHub 2.0 via the Mule Maven plugin.
    
    Using Exchange snapshot assets in Anypoint Exchange during the development and testing phase, you can avoid incrementing your application’s version number for small changes. After your snapshot asset is overwritten in Anypoint Exchange, you can redeploy your `SNAPSHOT` version application to CloudHub 2.0 via the Mule Maven plugin to deploy the latest changes.

## [](#june-5-2024)June 5, 2024

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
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
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Access to internal endpoints from external internet is now disallowed.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-15031444</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>X-Forwarded-Host headers received from the client are no longer overwritten or replaced.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-15748883</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#may-16-2024)May 16, 2024

### What’s New

- You can no longer send `deploy` or `modify` deployment requests via [Application Manager API](https://anypoint.mulesoft.com/exchange/portals/anypoint-platform/f1e97bc6-315a-4490-82a7-23abe036327a.anypoint-platform/amc-application-manager) that have values other than `null` in the HTTP inbound configuration for the fields `pathRewrite` and `forwardSslSession` when the target is a CloudHub 2.0 Shared Space.
    
    The detailed paths to the affected fields are `target.deploymentSettings.http.inbound.pathRewrite` and `target.deploymentSettings.http.inbound.forwardSslSession`.

## [](#april-25-2024)April 25, 2024

### What’s New

- You can now schedule private space infrastructure upgrades earlier than the scheduled patching process.

## [](#march-25-2024)March 25, 2024

### What’s New

- When you create a private space, you can now specify reserved CIDR blocks to connect your cloud or on-premises corporate network without a risk of IP address overlap.

## [](#march-7-2024)March 7, 2024

### What’s New

- Customers using the new pricing and packaging model can now leverage CPU-based horizontal autoscaling on CloudHub 2.0.
    
    For more information, see [Configuring Horizontal Autoscaling (HPA) for CloudHub 2.0 Deployments](https://docs.mulesoft.com/cloudhub-2/ch2-configure-horizontal-autoscaling).

## [](#march-6-2024)March 6, 2024

### What’s New

- You can now enable trace data collection for applications using Mule Runtime 4.6 deployed to either shared or private spaces to leverage trace data export through Anypoint Monitoring [Telemetry Exporter](https://docs.mulesoft.com/jp/monitoring/telemetry-exporter).

## [](#november-29-2023)November 29, 2023

### What’s New

- You can now opt into private-space infrastructure upgrade earlier than the scheduled patching process.
- You can now configure application-level egress control rules.

## [](#september-25-2023)September 25, 2023

### What’s New

- For the 0.1 vCore offering in CloudHub 2.0, heap memory is now 480 MB.

## [](#august-25-2023)August 25, 2023

### What’s New

- When you attempt to delete a private space that has apps deployed, a warning appears, confirming you want to delete the private space and the apps that are deployed to it. If you continue to deletion, the private space and all its deployed apps are deleted.

## [](#august-18-2023)August 18, 2023

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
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
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>You can now use protected properties to configure a custom log appender. It requires update to the latest runtime 4.4 or 4.3 patch.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12756066</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#july-25-2023)July 25, 2023

### What’s New

- You can now configure private space inbound firewall rules to manage TCP-based traffic. You can then use the Application Manager API to [deploy apps using TCP ports](https://docs.mulesoft.com/cloudhub-2/ch2-deploy-api).

## [](#july-7-2023)July 7, 2023

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Issue Resolution</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ID</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Security fixes and infrastructure updates were added. You might experience app restarts due to infrastructure patching outside the CloudHub 2.0 monthly patching window. For more details, see <a href="https://docs.mulesoft.com/cloudhub-2/ch2-patch-updates" class="xref page">CloudHub 2.0 Infrastructure Updates</a>.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-13643956</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Long-lived connections to edge now remain up.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-13236396</p></td>
</tr>
</tbody>
</table>

## [](#may-8-2023)May 8, 2023

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Issue Resolution</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ID</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The Download Logs feature no longer truncates the downloaded file when many entries are present.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12756506</p></td>
</tr>
</tbody>
</table>

## [](#april-24-2023)April 24, 2023

### What’s New

- For sizing replicas, the 0.1 vCore memory offering has been increased from 1 GB to 1.2 GB.
- The application size limit for uploading and deploying CloudHub 2.0 apps through the Runtime Manager UI has increased from 200 MB to 350 MB.
- The number of application properties you can configure has increased from 100 to 300. You can view these properties in the **Settings** section of your application.

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Issue Resolution</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ID</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">When you had multiple log level options selected and then unchecked a selection in the <strong>Log Levels</strong> menu, all log entries disappeared even if there were results that matched the selected filter.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12499456</p></td>
</tr>
</tbody>
</table>

## [](#april-20-2023)April 20, 2023

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Issue Resolution</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ID</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">TGW route <code>0.0.0.0/0</code> no longer shows up as "inactive" when added in a space with network isolation enabled.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12982406</p></td>
</tr>
</tbody>
</table>

## [](#march-28-2023)March 28, 2023

### What’s New

- CloudHub 2.0 now supports the deployment of API Gateways.

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Issue Resolution</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ID</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">CloudHub 2.0 now supports the protection of API Gateway client ID and secret.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12047768</p></td>
</tr>
</tbody>
</table>

## [](#march-27-2023)March 27, 2023

### What’s New

- The limit for inbound and outbound firewall rules in a private space has increased from 40 to 180.
- The limit for HTTP header length (`maxHeaderLength`) has increased from 16K to 32K.

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Issue Resolution</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ID</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Traffic within a VPC now allows networking components to function in all private spaces.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12471336</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">When you add or update inbound or outbound firewall rules, you can now specify <code>local-private-network</code> as the CIDR block in an API. You are no longer forced to add the individual CIDRs that are required to enable traffic within a private network.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12060691</p></td>
</tr>
</tbody>
</table>

## [](#march-23-2023)March 23, 2023

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Issue Resolution</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ID</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Application logs are now visible in Anypoint Monitoring when third-party appenders are enabled in the application Log4j2 configuration.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12716627</p></td>
</tr>
</tbody>
</table>

## [](#march-8-2023)March 8, 2023

### What’s New

- You can now enable VPN logs to be directly accessible by MuleSoft support engineers. This shortens the process for obtaining the logs from AWS. For more information, see [Enable VPN Logs](https://docs.mulesoft.com/cloudhub-2/ps-manage#enable-vpn-logs).
- When you configure a new private space, you can now remove the default route from the routing table.

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Issue Resolution</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ID</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Creating a redundant VPN now works correctly.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12555193</p></td>
</tr>
</tbody>
</table>

## [](#march-6-2023)March 6, 2023

### What’s New

- Limits for vCores, VPCs, and networking connections across CloudHub and CloudHub 2.0 are now enforced at the organization level. Running applications are not impacted, but you must keep your applications in compliance to ensure all operations run smoothly. For more information, see [Organization Entitlements](https://docs.mulesoft.com/cloudhub-2/ps-gather-setup-info#organization-limits).

## [](#february-2-2023)February 2, 2023

### What’s New

- You can now use queries to search application logs in Runtime Manager.

## [](#january-31-2023)January 31, 2023

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Issue Resolution</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ID</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The validation when creating multiple VPN connections in a private space now prevents you from specifying different local ASNs, which could result in creating new VPN gateways and VPN connections.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12362854</p></td>
</tr>
</tbody>
</table>

## [](#january-17-2023)January 17, 2023

### What’s New

- The **Create VPN Connection** > **Advanced Options** UI has changed.
    
    When you select custom tunnel configuration, you must provide values for all four fields:
    
    - **Inside IP CIDRs**
        
        - **Tunnel 1**
        - **Tunnel 2**
    - **Pre-Shared Keys**
        
        - **Tunnel 1**
        - **Tunnel 2**
    
    Previously, these settings were optional.

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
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
<td class="tableblock halign-left valign-top"><p class="tableblock">Selecting a custom CIDR for a firewall rule now works correctly.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12165021</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The VPN configuration UI now validates tunnel settings.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12077102</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">You can now delete internal DNS servers from <strong>Private Spaces</strong> &gt; <strong>Private network</strong>.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12076991</p></td>
</tr>
</tbody>
</table>

## [](#january-12-2023)January 12, 2023

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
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
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Detaching a transit gateway previously attached to multiple private spaces now works correctly.</p>
</div>
<div class="paragraph">
<p>If you are unable to detach an existing transit gateway, remove it from your Anypoint Platform organization, and then recreate and attach it to a private space. For information about removing the transit gateway from Anypoint Platform, see the <a href="https://anypoint.mulesoft.com/exchange/portals/anypoint-platform/f1e97bc6-315a-4490-82a7-23abe036327a.anypoint-platform/cloudhub-20-api/minor/1.0/console/method/%234082/">CloudHub 2.0</a> API on Exchange. For information about recreating the transit gateway attachment, see <a href="https://docs.mulesoft.com/cloudhub-2/ps-create-configure-tgw" class="xref page">Creating Transit Gateway Attachments</a>.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12212180</p></td>
</tr>
</tbody>
</table>

## [](#october-31-2022)October 31, 2022

### What’s New

- The Log Points and Reports features in Anypoint Monitoring are now supported for CloudHub 2.0.

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Issue Resolution</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ID</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Fixed an issue that prevented you from searching logs using event IDs.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11644799</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Fixed an issue related to cron-based schedulers. You can now set the timezone in the user interface.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11389859</p></td>
</tr>
</tbody>
</table>

## [](#october-12-2022)October 12, 2022

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Issue Resolution</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ID</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Fixed an issue that raised an <code>AlreadyExists</code> error when you tried to assign the same VPN to more than one private space.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11846052</p></td>
</tr>
</tbody>
</table>

## [](#october-6-2022)October 6, 2022

### What’s New

- Application endpoints now support path rewrite. The Path Rewrite feature is available only for apps deployed in private spaces.

## [](#august-16-2022)August 16, 2022

MuleSoft announces the release of CloudHub 2.0.

CloudHub 2.0 is a fully managed, containerized integration platform as a service (iPaaS) where you can deploy APIs and integrations as lightweight containers in the cloud.

Using CloudHub 2.0, you can:

- Get started fast  
    Set up an environment quickly with simplified configuration for private spaces and network connectivity.
- Streamline your operations  
    Reduce management overhead with new auto-provisioning and auto-scaling ingress and load balancer in private spaces.
- Take advantage of lightweight isolation  
    Improve performance and scale quickly with lightweight container-based application isolation.
- Implement tighter security controls  
    Simplify static IP management and customize outbound firewall rules at the private space level.
- Meet present and future needs, faster  
    Take advantage of new products and features faster to accelerate growth and innovation.

To learn more about CloudHub 2.0, see the [CloudHub 2.0 overview](https://docs.mulesoft.com/cloudhub-2/).

## [](#see-also)See Also

- [Known Issues](https://help.salesforce.com/s/issues)