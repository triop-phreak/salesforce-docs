---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 14a146421412c4d7dd2e05a715a924d09b36a5906b10077abd08f6879edfa984
title: Anypoint API Community Manager Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/api-community-manager/api-community-manager-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/api-community-manager/api-community-manager-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: aeef8f2d987ea7419d883be36db2eb4e58962bc3318ae83994f9e7a7a96d24eb
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# Anypoint API Community Manager Release Notes

Use Anypoint API Community Manager to build and operate communities around your APIs for developers and partners, both inside and outside of your organization, who write applications that use your APIs.

Update manually to version 2.2.0 or later to enable receiving automatic scheduled updates to the latest version. These dates are subject to change.

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 22.2222%;">
<col style="width: 11.1111%;">
<col style="width: 33.3333%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Release</th>
<th class="tableblock halign-left valign-top">Version</th>
<th class="tableblock halign-left valign-top">Sandbox Environment Auto-Update</th>
<th class="tableblock halign-left valign-top">Production Environment Auto-Update</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>January 2026</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>2.31.0</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>January 5, 2026</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>January 10, 2026</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>June 2026</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>2.35.0</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>June 1, 2026</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>June 4, 2026</p>
</div></div></td>
</tr>
</tbody>
</table>

Because API Community Manager follows the standard support policy for MuleSoft cloud offerings, only the latest version of API Community Manager 2.x is supported. Additionally, API Community Manager 1.x reached End of Life (EOL) on August 14, 2021.

## [](#june-2026)June 2026

Anypoint API Community Manager Package Version: 2.35.0

Download the managed package for this release from this location:

- For production environments:
    
    [https://login.salesforce.com/packaging/installPackage.apexp?p0=04tKe000000D3cw](https://login.salesforce.com/packaging/installPackage.apexp?p0=04tKe000000D3cw)
- For sandbox environments:
    
    [https://test.salesforce.com/packaging/installPackage.apexp?p0=04tKe000000D3cw](https://test.salesforce.com/packaging/installPackage.apexp?p0=04tKe000000D3cw)

### What’s New

- This release includes minor infrastructure and performance updates.

## [](#january-2026)January 2026

Anypoint API Community Manager Package Version: 2.31.0

Download the managed package for this release from this location:

- For production environments:
    
    [https://login.salesforce.com/packaging/installPackage.apexp?p0=04tKe000000D3OZ](https://login.salesforce.com/packaging/installPackage.apexp?p0=04tKe000000D3OZ)
- For sandbox environments:
    
    [https://test.salesforce.com/packaging/installPackage.apexp?p0=04tKe000000D3OZ](https://test.salesforce.com/packaging/installPackage.apexp?p0=04tKe000000D3OZ)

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
<p>Workflow Rules and Process Builder are retired as of December 31, 2025. Migrate existing automation to Flow Builder.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-19336473</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#october-2025)October 2025

Anypoint API Community Manager Package Version: 2.29.0

Download the managed package for this release from this location:

- For production environments:
    
    [https://login.salesforce.com/packaging/installPackage.apexp?p0=04tKe000000D2eq](https://login.salesforce.com/packaging/installPackage.apexp?p0=04tKe000000D2eq)
- For sandbox environments:
    
    [https://test.salesforce.com/packaging/installPackage.apexp?p0=04tKe000000D2eq](https://test.salesforce.com/packaging/installPackage.apexp?p0=04tKe000000D2eq)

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
<p>Manual-approve contracts now create successfully without showing an error when you create a second contract in a different asset instance.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-19594858</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#august-2025)August 2025

Anypoint API Community Manager Package Version: 2.29.0

Download the managed package for this release from this location:

- For production environments:
    
    [https://login.salesforce.com/packaging/installPackage.apexp?p0=04tKe000000D2eq](https://login.salesforce.com/packaging/installPackage.apexp?p0=04tKe000000D2eq)
- For sandbox environments:
    
    [https://test.salesforce.com/packaging/installPackage.apexp?p0=04tKe000000D2eq](https://test.salesforce.com/packaging/installPackage.apexp?p0=04tKe000000D2eq)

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
<p>Asset icons now show as expected.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-18706927 and W-19155848</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>In the API Console, specs no longer show duplicated back-slashes or quotes in examples.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-18736958 and W-19012689</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#july-2025)July 2025

Anypoint API Community Manager Package Version: 2.28.0

Download the managed package for this release from this location:

- For production environments:
    
    [https://login.salesforce.com/packaging/installPackage.apexp?p0=04tKe000000D2bw](https://login.salesforce.com/packaging/installPackage.apexp?p0=04tKe000000D2bw)
- For sandbox environments:
    
    [https://test.salesforce.com/packaging/installPackage.apexp?p0=04tKe000000D2bw](https://test.salesforce.com/packaging/installPackage.apexp?p0=04tKe000000D2bw)

### What’s New

- The API Header Lightning component has a new parameter. Administrators can now select the **Disable Request Access Anypoint Email** parameter to disable emails sent from Anypoint when a contract is approved or revoked.
    
    For more information, see [API Header](https://docs.mulesoft.com/jp/api-community-manager/acm-lightning-components#api-header).
- You can now use the new Tab Layout Lightning component in place of the Tabs component for better performance.
    
    For more information, see [Tab Layout](https://help.salesforce.com/s/articleView?id=experience.rss_tabs.htm&type=5).

## [](#june-2025)June 2025

Anypoint API Community Manager Package Version: 2.27.0

Download the managed package for this release from this location:

- For production environments:
    
    [https://login.salesforce.com/packaging/installPackage.apexp?p0=04tKe000000D2MC](https://login.salesforce.com/packaging/installPackage.apexp?p0=04tKe000000D2MC)
- For sandbox environments:
    
    [https://test.salesforce.com/packaging/installPackage.apexp?p0=04tKe000000D2MC](https://test.salesforce.com/packaging/installPackage.apexp?p0=04tKe000000D2MC)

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
<p>Duplicate branded emails are no longer sent when contracts are approved or revoked.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-18623114</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#april-2025)April 2025

Anypoint API Community Manager Package Version: 2.26.0

Download the managed package for this release from this location:

- For production environments:
    
    [https://login.salesforce.com/packaging/installPackage.apexp?p0=04tKe000000D2GYIA0](https://login.salesforce.com/packaging/installPackage.apexp?p0=04tKe000000D2GYIA0)
- For sandbox environments:
    
    [https://test.salesforce.com/packaging/installPackage.apexp?p0=04tKe000000D2GYIA0](https://test.salesforce.com/packaging/installPackage.apexp?p0=04tKe000000D2GYIA0)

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
<p>The search now searches in HTTP and evented API documentation.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-18097110</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The search now has a feedback spinner when a search is in progress.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-18218251</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#march-2025)March 2025

Download the managed package for this release from the following location:

- For production environments:
    
    [https://login.salesforce.com/packaging/installPackage.apexp?p0=04tKe000000D23iIAC](https://login.salesforce.com/packaging/installPackage.apexp?p0=04tKe000000D23iIAC)
- For sandbox environments:
    
    [https://test.salesforce.com/packaging/installPackage.apexp?p0=04tKe000000D23iIAC](https://test.salesforce.com/packaging/installPackage.apexp?p0=04tKe000000D23iIAC)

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
<p>The search box component now searches API documentation in child business groups.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-17099315</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#december-2024)December 2024

### What’s New

- This product is now available on Hyperforce.
    
    Anypoint Platform instances on the Hyperforce infrastructure are:
    
    - [Canada Cloud](https://ca1.platform.mulesoft.com)
    - [Japan Cloud](https://jp1.platform.mulesoft.com)

## [](#october-2024)October 2024

Download the managed package for this release from the following location:

- For production environments:
    
    [https://login.salesforce.com/packaging/installPackage.apexp?p0=04tKe000000D22BIAS](https://login.salesforce.com/packaging/installPackage.apexp?p0=04tKe000000D22BIAS)
- For sandbox environments:
- [https://test.salesforce.com/packaging/installPackage.apexp?p0=04tKe000000D1xaIAC](https://test.salesforce.com/packaging/installPackage.apexp?p0=04tKe000000D1xaIAC)

### What’s New

- The self-registration approval process is updated to prevent automatic approval of new users.
    
    For more information, see [Require Admin Approval for Guest Registration](https://docs.mulesoft.com/jp/api-community-manager/create-community#require-admin-approval-for-guest-registration).
- API Community Manager now includes the latest version of the API Console.
- You can now view AsyncAPI 2.6 specifications with Avro schemas to share, discover, and reuse within your organization.
    
    To learn about the AsyncAPI journey, see [AsyncAPI Support to Implement Event-Driven Architecture](https://docs.mulesoft.com/jp/release-notes/platform/event-driven-api).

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
<p>Self-registration no longer automatically approves new users if an admin’s approval is required.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-16796717</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>When a request takes more time than other requests, the response for all requests are no longer delayed.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-16606519</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#august-2024)August 2024

### What’s New

- The analytics tooling is changing to Anypoint Monitoring on September 25, 2024. To continue to view the metrics of an application from the **My Applications** details page, you must add the Monitoring Viewer permission from Access Management.
    
    For more information, see:
    
    - [インストールの前提条件](https://docs.mulesoft.com/jp/api-community-manager/installation-prerequisites)
    - [Managing Client Contracts](https://docs.mulesoft.com/jp/api-community-manager/client-apps-contracts#managing-client-apps-and-contracts)
    - [Application Analytics Graph](https://docs.mulesoft.com/jp/api-community-manager/acm-lightning-components#application-analytics-graph)
    - [アプリケーションのメトリクスが表示されない](https://docs.mulesoft.com/jp/api-community-manager/troubleshooting-metrics-not-showing-for-applications)

## [](#june-2024)June 2024

**Anypoint API Community Manager Package Version: 2.22.0**

Download the managed package for this release from the following location:

- For production environments:
    
    [https://login.salesforce.com/packaging/installPackage.apexp?p0=04tKe000000D1wNIAS](https://login.salesforce.com/packaging/installPackage.apexp?p0=04tKe000000D1wNIAS)
- For sandbox environments:
    
    [https://test.salesforce.com/packaging/installPackage.apexp?p0=04tKe000000D1wNIAS](https://test.salesforce.com/packaging/installPackage.apexp?p0=04tKe000000D1wNIAS)

### What’s New

- API Community Manager now includes the latest version of the API Console.
- You can now view AsyncAPI 2.6 specifications to discover and reuse within your organization.
    
    To learn about the AsyncAPI journey, see [AsyncAPI Support to Implement Event-Driven Architecture](https://docs.mulesoft.com/jp/release-notes/platform/event-driven-api).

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
<p>API Console mocking service now accepts certificates with any valid name.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-15715586</p>
</div></div></td>
</tr>
</tbody>
</table>

### Known Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 40%;">
<col style="width: 40%;">
<col style="width: 20%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Known Issue</th>
<th class="tableblock halign-left valign-top">Workaround</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The guest and member user profiles contain the Exchange Viewer permission that gives access to all assets in Exchange with this visibility. An impersonated guest user can potentially exploit this visibility and access assets that are not intended for them.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>For more information, see <a href="#api-community-manager::troubleshooting-avoid-a-potential-security-vulnerability.adoc" class="xref unresolved">api-community-manager::troubleshooting-avoid-a-potential-security-vulnerability.adoc</a>.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>N/A</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The guest and member permission sets are automatically assigned and cannot be disabled.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13198180</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The mocking service does not work when a multi-part request is sent.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12625052</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Guest users cannot view Community APIs.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-11178590</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#may-2024)May 2024

**Anypoint API Community Manager Package Version: 2.21.0**

Download the managed package for this release from the following location:

- For production environments:
    
    [https://login.salesforce.com/packaging/installPackage.apexp?p0=04t4P000002GKmwQAG](https://login.salesforce.com/packaging/installPackage.apexp?p0=04t4P000002GKmwQAG)
- For sandbox environments:
    
    [https://test.salesforce.com/packaging/installPackage.apexp?p0=04t4P000002GKmwQAG](https://test.salesforce.com/packaging/installPackage.apexp?p0=04t4P000002GKmwQAG)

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
<p>Diagnostic tools are updated to use the Salesforce v60 Metadata API.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-15546944</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>In the API Console, the mocking URL now displays as expected when selecting different endpoints.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-15125368</p>
</div></div></td>
</tr>
</tbody>
</table>

### Known Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 40%;">
<col style="width: 40%;">
<col style="width: 20%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Known Issue</th>
<th class="tableblock halign-left valign-top">Workaround</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The guest and member user profiles contain the Exchange Viewer permission that gives access to all assets in Exchange with this visibility. An impersonated guest user can potentially exploit this visibility and access assets that are not intended for them.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>For more information, see <a href="#api-community-manager::troubleshooting-avoid-a-potential-security-vulnerability.adoc" class="xref unresolved">api-community-manager::troubleshooting-avoid-a-potential-security-vulnerability.adoc</a>.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>N/A</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The guest and member permission sets are automatically assigned and cannot be disabled.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13198180</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The mocking service does not work when a multi-part request is sent.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12625052</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Guest users cannot view Community APIs.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-11178590</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#march-2024)March 2024

**Anypoint API Community Manager Package Version: 2.20.0**

Use these managed package links for downloads:

- For production environments:
    
    [https://login.salesforce.com/packaging/installPackage.apexp?p0=04t4P000002GKiZQAW](https://login.salesforce.com/packaging/installPackage.apexp?p0=04t4P000002GKiZQAW)
- For sandbox environments:
    
    [https://test.salesforce.com/packaging/installPackage.apexp?p0=04t4P000002GKiZQAW](https://test.salesforce.com/packaging/installPackage.apexp?p0=04t4P000002GKiZQAW)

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
<p>Instances now display in the API Details page as expected.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-15052796</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>In the  API Catalog, selecting a filter option now works as expected.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-15080316</p>
</div></div></td>
</tr>
</tbody>
</table>

### Known Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 40%;">
<col style="width: 40%;">
<col style="width: 20%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Known Issue</th>
<th class="tableblock halign-left valign-top">Workaround</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The guest and member user profiles contain the Exchange Viewer permission that gives access to all assets in Exchange with this visibility. An impersonated guest user can potentially exploit this visibility and access assets that are not intended for them.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>For more information, see <a href="#api-community-manager::troubleshooting-avoid-a-potential-security-vulnerability.adoc" class="xref unresolved">api-community-manager::troubleshooting-avoid-a-potential-security-vulnerability.adoc</a>.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>N/A</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The guest and member permission sets are automatically assigned and cannot be disabled.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13198180</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The mocking service does not work when a multi-part request is sent.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12625052</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Guest users cannot view Community APIs.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-11178590</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#february-2024)February 2024

**Anypoint API Community Manager Package Version: 2.19.0**

Use these managed package links for downloads:

- For production environments:
    
    [https://login.salesforce.com/packaging/installPackage.apexp?p0=04t4P000002GKiAQAW](https://login.salesforce.com/packaging/installPackage.apexp?p0=04t4P000002GKiAQAW)
- For sandbox environments:
    
    [https://test.salesforce.com/packaging/installPackage.apexp?p0=04t4P000002GKiAQAW](https://test.salesforce.com/packaging/installPackage.apexp?p0=04t4P000002GKiAQAW)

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
<p>The <strong>Scopes</strong> parameter in the payload is no longer missing when requesting access.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14795167</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>An error message now displays while adding an asset when the maximum storage limit is reached.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14722281</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>API Community Manager now includes the latest version of the API Console.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14979707</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>In the API Console, Design Center now generates JSON with nested objects for OAS 3.0.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14278539</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>AsyncAPI examples now appear in the API Console.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14588829</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>XML examples now show in REST APIs for OAS.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14651311</p>
</div></div></td>
</tr>
</tbody>
</table>

### Known Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 40%;">
<col style="width: 40%;">
<col style="width: 20%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Known Issue</th>
<th class="tableblock halign-left valign-top">Workaround</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The guest and member permission sets are automatically assigned and cannot be disabled.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13198180</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The mocking service does not work when a multi-part request is sent.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12625052</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Guest users cannot view Community APIs.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-11178590</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#january-2024)January 2024

**Anypoint API Community Manager Package Version: 2.18.0**

Use these managed package links for downloads:

- For sandbox environments:
    
    [https://test.salesforce.com/packaging/installPackage.apexp?p0=04t4P000002GKgYQAW](https://test.salesforce.com/packaging/installPackage.apexp?p0=04t4P000002GKgYQAW)
- For production environments:
    
    [https://login.salesforce.com/packaging/installPackage.apexp?p0=04t4P000002GKgYQAW](https://login.salesforce.com/packaging/installPackage.apexp?p0=04t4P000002GKgYQAW)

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
<p>API documentation now displays as expected.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12598552</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The API Curator now contains a scroll bar when displaying an API with more than four versions.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14719778</p>
</div></div></td>
</tr>
</tbody>
</table>

### Known Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 40%;">
<col style="width: 40%;">
<col style="width: 20%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Known Issue</th>
<th class="tableblock halign-left valign-top">Workaround</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The guest and member permission sets are automatically assigned and cannot be disabled.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13198180</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The mocking service does not work when a multi-part request is sent.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12625052</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Guest users cannot view Community APIs.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-11178590</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#november-2023)November 2023

**Anypoint API Community Manager Package Version: 2.17.0**

Use these managed package links for downloads:

- For sandbox environments:
    
    [https://test.salesforce.com/?ec=302&startURL=/packaging/installPackage.apexp?p0%3D04t4P000002GKfGQAW](https://test.salesforce.com/?ec=302&startURL=/packaging/installPackage.apexp?p0%3D04t4P000002GKfGQAW)
- For production environments:
    
    [https://login.salesforce.com/?ec=302&startURL=%2Fpackaging%2FinstallPackage.apexp%3Fp0%3D04t4P000002GKfGQAW](https://login.salesforce.com/?ec=302&startURL=%2Fpackaging%2FinstallPackage.apexp%3Fp0%3D04t4P000002GKfGQAW)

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
<p>In the API Console, the example for an API is no longer missing.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14102462</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>In the API Console, an unexpected <strong>Content type</strong> header is no longer added to a GET request when a POST request was sent  previously during the same browser session.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13959789</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <strong>Preview your Site</strong> button is now working properly.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14145755</p>
</div></div></td>
</tr>
</tbody>
</table>

### Known Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 40%;">
<col style="width: 40%;">
<col style="width: 20%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Known Issue</th>
<th class="tableblock halign-left valign-top">Workaround</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The guest and member permission sets are automatically assigned and cannot be disabled.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13198180</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>API documentation is not displayed.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Go to <strong>Setup</strong> &gt; <strong>Session Settings</strong> and uncheck <strong>Use Lightning Web Security for Lightning web components (GA) and Aura components (Beta)</strong>.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12598552</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The mocking service does not work when a multi-part request is sent.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12625052</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Guest users cannot view Community APIs.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-11178590</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#september-2023)September 2023

**Anypoint API Community Manager Package Version: 2.16.0**

Use these managed package links for downloads:

- For sandbox environments:
    
    [https://test.salesforce.com/packaging/installPackage.apexp?p0=04t4P000002bPlwQAE](https://test.salesforce.com/packaging/installPackage.apexp?p0=04t4P000002bPlwQAE)
- For production environments:
    
    [https://login.salesforce.com/packaging/installPackage.apexp?p0=04t4P000002bPlwQAE](https://login.salesforce.com/packaging/installPackage.apexp?p0=04t4P000002bPlwQAE)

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
<p>In the API Console, the child property no longer displays mandatory fields.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13772034</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>In the API Console, the query parameters are now rendering properly and the parameter value box is no longer hidden.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13813608</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>In the API Console, a new error message now displays for error code 0.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13957966</p>
</div></div></td>
</tr>
</tbody>
</table>

### Known Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 40%;">
<col style="width: 40%;">
<col style="width: 20%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Known Issue</th>
<th class="tableblock halign-left valign-top">Workaround</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The guest and member permission sets are automatically assigned and cannot be disabled.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13198180</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>API documentation does not display.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Go to <strong>Setup</strong> &gt; <strong>Session Settings</strong> and uncheck <strong>Use Lightning Web Security for Lightning web components (GA) and Aura components (Beta)</strong>.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12598552</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The mocking service does not work when a multi-part request is sent.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12625052</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Guest users cannot view Community APIs.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-11178590</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#august-2023)August 2023

**Anypoint API Community Manager Package Version: 2.15.0**

Use these managed package links for downloads:

- For sandbox environments:
    
    [https://test.salesforce.com/packaging/installPackage.apexp?p0=04t4P000002uvZMQAY](https://test.salesforce.com/packaging/installPackage.apexp?p0=04t4P000002uvZMQAY)
- For production environments:
    
    [https://login.salesforce.com/packaging/installPackage.apexp?p0=04t4P000002uvZMQAY](https://login.salesforce.com/packaging/installPackage.apexp?p0=04t4P000002uvZMQAY)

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
<p>In the API Console, the Authorization header is no longer missing from the request.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13755140</p>
</div></div></td>
</tr>
</tbody>
</table>

### Known Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 40%;">
<col style="width: 40%;">
<col style="width: 20%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Known Issue</th>
<th class="tableblock halign-left valign-top">Workaround</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The guest and member permission sets are automatically assigned and cannot be disabled.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13198180</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>API documentation does not display.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Go to <strong>Setup</strong> &gt; <strong>Session Settings</strong> and uncheck <strong>Use Lightning Web Security for Lightning web components (GA) and Aura components (Beta)</strong>.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12598552</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The mocking service does not work when a multi-part request is sent.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12625052</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Guest users cannot view Community APIs.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-11178590</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#july-2023)July 2023

**Anypoint API Community Manager Package Version: 2.14.0**

Use these managed package links for downloads:

- For sandbox environments:
    
    [https://test.salesforce.com/packaging/installPackage.apexp?p0=04t4P000002uvZ2QAI](https://test.salesforce.com/packaging/installPackage.apexp?p0=04t4P000002uvZ2QAI)
- For production environments:
    
    [https://login.salesforce.com/packaging/installPackage.apexp?p0=04t4P000002uvZ2QAI](https://login.salesforce.com/packaging/installPackage.apexp?p0=04t4P000002uvZ2QAI)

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
<p>The API Console components now work as expected.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-1346993</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>All the fields in RAML specifications no longer display as required.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13544586</p>
</div></div></td>
</tr>
</tbody>
</table>

### Known Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 40%;">
<col style="width: 40%;">
<col style="width: 20%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Known Issue</th>
<th class="tableblock halign-left valign-top">Workaround</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The guest and member permission sets are automatically assigned and cannot be disabled.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13198180</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>API documentation does not display.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Go to <strong>Setup</strong> &gt; <strong>Session Settings</strong> and uncheck <strong>Use Lightning Web Security for Lightning web components (GA) and Aura components (Beta)</strong>.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12598552</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The mocking service does not work when a multi-part request is sent.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12625052</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Guest users cannot view Community APIs.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-11178590</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#june-2023)June 2023

**Anypoint API Community Manager Package Version: 2.12.0**

Use these managed package links for downloads:

- For sandbox environments:
    
    [https://test.salesforce.com/packaging/installPackage.apexp?p0=04t4P000002uvWSQAY](https://test.salesforce.com/packaging/installPackage.apexp?p0=04t4P000002uvWSQAY)
- For production environments:
    
    [https://login.salesforce.com/packaging/installPackage.apexp?p0=04t4P000002uvWSQAY](https://login.salesforce.com/packaging/installPackage.apexp?p0=04t4P000002uvWSQAY)

### What’s New

- The Salesforce metadata and enterprise JARs are updated using Salesforce Organization v57.

### Known Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 40%;">
<col style="width: 40%;">
<col style="width: 20%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Known Issue</th>
<th class="tableblock halign-left valign-top">Workaround</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The guest and member permission sets are automatically assigned and cannot be disabled.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13198180</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>API documentation does not display.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Go to <strong>Setup</strong> &gt; <strong>Session Settings</strong> and uncheck <strong>Use Lightning Web Security for Lightning web components (GA) and Aura components (Beta)</strong>.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12598552</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The mocking service does not work when a multi-part request is sent.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12625052</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Guest users cannot view Community APIs.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-11178590</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#may-2023)May 2023

**Anypoint API Community Manager Package Version: 2.11.0**

Use these managed package links for downloads:

- For sandbox environments:
    
    [https://test.salesforce.com/packaging/installPackage.apexp?p0=04t4P000002OxwTQAS](https://test.salesforce.com/packaging/installPackage.apexp?p0=04t4P000002OxwTQAS)
- For production environments:
    
    [https://login.salesforce.com/packaging/installPackage.apexp?p0=04t4P000002OxwTQAS](https://login.salesforce.com/packaging/installPackage.apexp?p0=04t4P000002OxwTQAS)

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
<p>The request handler for the API Console is behaving as expected. When the <code>Browser Requests Enabled</code> option is selected, access tokens and other requests go through the browser. When the option is not selected, the requests go through Apex.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12776683</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>You can now publish API groups as child APIs.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13088893 and W-13138467</p>
</div></div></td>
</tr>
</tbody>
</table>

### Known Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 40%;">
<col style="width: 40%;">
<col style="width: 20%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Known Issue</th>
<th class="tableblock halign-left valign-top">Workaround</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>API documentation does not display.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Go to <strong>Setup</strong> &gt; <strong>Session Settings</strong> and uncheck <strong>Use Lightning Web Security for Lightning web components (GA) and Aura components (Beta)</strong>.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12598552</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The mocking service does not work when a multi-part request is sent.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12625052</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Guest users cannot view Community APIs.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-11178590</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#april-2023)April 2023

**Anypoint API Community Manager Package Version: 2.10.4**

Use these managed package links for downloads:

- For sandbox environments:
    
    [https://test.salesforce.com/packaging/installPackage.apexp?p0=04t4P000002bPelQAE](https://test.salesforce.com/packaging/installPackage.apexp?p0=04t4P000002bPelQAE)
- For production environments:
    
    [https://login.salesforce.com/packaging/installPackage.apexp?p0=04t4P000002bPelQAE](https://login.salesforce.com/packaging/installPackage.apexp?p0=04t4P000002bPelQAE)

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
<p>The request access token is now working as expected with an implicit OAuth 2.0 flow.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12227877</p>
</div></div></td>
</tr>
</tbody>
</table>

### Known Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 40%;">
<col style="width: 40%;">
<col style="width: 20%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Known Issue</th>
<th class="tableblock halign-left valign-top">Workaround</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>API documentation does not display.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Go to <strong>Setup</strong> &gt; <strong>Session Settings</strong> and uncheck <strong>Use Lightning Web Security for Lightning web components (GA) and Aura components (Beta)</strong>.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12598552</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The mocking service does not work when a multi-part request is sent.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12625052</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Guest users cannot view Community APIs.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-11178590</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#march-2023)March 2023

**Anypoint API Community Manager Package Version: 2.10.3**

Use these managed package links for downloads:

- For sandbox environments:
    
    [https://test.salesforce.com/packaging/installPackage.apexp?p0=04t4P000002bPeWQAU](https://test.salesforce.com/packaging/installPackage.apexp?p0=04t4P000002bPeWQAU)
- For production environments:
    
    [https://login.salesforce.com/packaging/installPackage.apexp?p0=04t4P000002bPeWQAU](https://login.salesforce.com/packaging/installPackage.apexp?p0=04t4P000002bPeWQAU)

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
<p>The mocking service now receives the <code>Content-Type</code> as multipart/form-data when sending the request for the /storage/file/add endpoint.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12146715</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>An asset description that is longer than two lines now displays correctly.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12277575</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The navigation panel of the API Console now displays correctly when the request panel is expanded or collapsed.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12280580</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>From the Request Access screen, selecting an SLA tier now works as expected.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12386522</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The API Console is now updated to 6.6.27 to resolve an issue with Boundary missing from multipart content-type headers.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12473066</p>
</div></div></td>
</tr>
</tbody>
</table>

### Known Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 40%;">
<col style="width: 40%;">
<col style="width: 20%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Known Issue</th>
<th class="tableblock halign-left valign-top">Workaround</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>API documentation does not display.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Go to <strong>Setup</strong> &gt; <strong>Session Settings</strong> and uncheck <strong>Use Lightning Web Security for Lightning web components (GA) and Aura components (Beta)</strong>.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12598552</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The mocking service does not work when a multi-part request is sent.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12625052</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Guest users cannot view Community APIs.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-11178590</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#february-2023)February 2023

**Anypoint API Community Manager Package Version: 2.10.2**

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
<p>The mocking service now receives the <code>Content-Type</code> as multipart/form-data when sending the request for the  /storage/file/add endpoint.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12146715</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>An asset description that is longer than two lines now displays correctly.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12277575</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The navigation panel of the API Console now displays correctly when the request panel is expanded or collapsed.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12280580</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>From the Request Access screen, selecting a SLA tier now works as expected.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12386522</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The API Console is now updated to 6.6.27 to resolve an issue with Boundary missing from multipart content-type headers.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12473066</p>
</div></div></td>
</tr>
</tbody>
</table>

### Known Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 40%;">
<col style="width: 40%;">
<col style="width: 20%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Known Issue</th>
<th class="tableblock halign-left valign-top">Workaround</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Guest users cannot view Community APIs.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-11178590</p>
</div></div></td>
</tr>
</tbody>
</table>

**Anypoint API Community Manager Package Version: 2.9.5**

To download the managed package for sandbox environments, use this link:

[https://test.salesforce.com/packaging/installPackage.apexp?p0=04t4P000000A9JEQA0](https://test.salesforce.com/packaging/installPackage.apexp?p0=04t4P000000A9JEQA0)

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
<p>An asset description that is longer than two lines now displays correctly.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12277575</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The navigation panel of the API Console now displays correctly when the request panel is expanded or collapsed.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12280580</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>From the Request Access screen, selecting a SLA tier now works as expected.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12386522</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The API Console is now updated to 6.6.27 to resolve an issue with Boundary missing from multipart content-type headers.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12473066</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The mocking service now receives the correct <code>Content-Type</code> as multipart/form-data when sending the request for the endpoint /storage/file/add.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12146715</p>
</div></div></td>
</tr>
</tbody>
</table>

### Known Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 40%;">
<col style="width: 40%;">
<col style="width: 20%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Known Issue</th>
<th class="tableblock halign-left valign-top">Workaround</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Guest users cannot view Community APIs.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-11178590</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#january-2023)January 2023

**Anypoint API Community Manager Package Version: 2.9.3**

Use these managed package links for downloads:

- For sandbox environments:
    
    [https://test.salesforce.com/packaging/installPackage.apexp?p0=04t4P000000A9DkQAK](https://test.salesforce.com/packaging/installPackage.apexp?p0=04t4P000000A9DkQAK)
- For production environments:
    
    [https://login.salesforce.com/packaging/installPackage.apexp?p0=04t4P000000A9DkQAK](https://login.salesforce.com/packaging/installPackage.apexp?p0=04t4P000000A9DkQAK)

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
<p>The API Console no longer gives an error when accessing an endpoint.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12126979</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The API Console now shows all response objects.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12138301</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The Request Access screen no longer scrolls up when clicking items from the screen.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12218778</p>
</div></div></td>
</tr>
</tbody>
</table>

### Known Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 40%;">
<col style="width: 40%;">
<col style="width: 20%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Known Issue</th>
<th class="tableblock halign-left valign-top">Workaround</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Guest users cannot view Community APIs.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-11178590</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#november-2022)November 2022

**Anypoint API Community Manager Package Version: 2.9.2**

Use these managed package links for downloads:

- For sandbox environments: [https://test.salesforce.com/packaging/installPackage.apexp?p0=04t4P000000A93YQAS](https://test.salesforce.com/packaging/installPackage.apexp?p0=04t4P000000A93YQAS)
- For production environments: [https://login.salesforce.com/packaging/installPackage.apexp?p0=04t4P000000A93YQAS](https://login.salesforce.com/packaging/installPackage.apexp?p0=04t4P000000A93YQAS)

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
<p>Client credentials can now be sent using Apex code.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-11793957</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>You can now try out OAuth (Okta) enabled Anypoint APIs in the API Community Management portal.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-11889482</p>
</div></div></td>
</tr>
</tbody>
</table>

### Known Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 40%;">
<col style="width: 40%;">
<col style="width: 20%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Known Issue</th>
<th class="tableblock halign-left valign-top">Workaround</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Guest users cannot view Community APIs.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-11178590</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#october-2022)October 2022

**Anypoint API Community Manager Package Version: 2.9.1**

To download the managed package for production environments, use this link:

[https://login.salesforce.com/packaging/installPackage.apexp?p0=04t4P000000A93TQAS](https://login.salesforce.com/packaging/installPackage.apexp?p0=04t4P000000A93TQAS)

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Branded emails are now working for API Groups.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-11785031</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Changing the visibility of a group immediately after it is created is now working as expected.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-10758951</p>
</div></div></td>
</tr>
</tbody>
</table>

### Known Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 40%;">
<col style="width: 40%;">
<col style="width: 20%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Known Issue</th>
<th class="tableblock halign-left valign-top">Workaround</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Guest users cannot view Community APIs.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-11178590</p>
</div></div></td>
</tr>
</tbody>
</table>

**Anypoint API Community Manager Package Version: 2.9.0**

To download the managed package for sandbox environments, use this link:

[https://test.salesforce.com/packaging/installPackage.apexp?p0=04t4P000002mcv6QAA](https://test.salesforce.com/packaging/installPackage.apexp?p0=04t4P000002mcv6QAA)

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>An error no longer displays in the Application Details page for a selected application.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-11739869</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Child APIs now display for API groups.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-11797215</p>
</div></div></td>
</tr>
</tbody>
</table>

### Known Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 40%;">
<col style="width: 40%;">
<col style="width: 20%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Known Issue</th>
<th class="tableblock halign-left valign-top">Workaround</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Branded emails are not working for API Groups.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-11785031</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Guest users cannot view Community APIs.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-11178590</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Changing the visibility of a group immediately after it is created might fail.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Wait a few seconds before editing the group and clicking <strong>Apply</strong>.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-10758951</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#september-2022)September 2022

**Anypoint API Community Manager Package Version: 2.8.3**

To download the managed package for production environments, use this link:

[https://login.salesforce.com/packaging/installPackage.apexp?p0=04t4P000002qo4CQAQ](https://login.salesforce.com/packaging/installPackage.apexp?p0=04t4P000002qo4CQAQ)

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>After a new release, permission sets are no longer assigned automatically to an existing guest.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-11644522</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Contracts email notifications now send one mail per API application.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-11606316</p>
</div></div></td>
</tr>
</tbody>
</table>

### Known Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 40%;">
<col style="width: 40%;">
<col style="width: 20%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Known Issue</th>
<th class="tableblock halign-left valign-top">Workaround</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Branded emails are not working for API Groups.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-11785031</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Guest users cannot view Community APIs.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-11178590</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Changing the visibility of a group immediately after it is created might fail.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Wait a few seconds before editing the group and clicking <strong>Apply</strong>.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-10758951</p>
</div></div></td>
</tr>
</tbody>
</table>

**Anypoint API Community Manager Package Version: 2.8.2**

To download the managed package for sandbox environments, use this link:

[https://test.salesforce.com/packaging/installPackage.apexp?p0=04t4P000002qo42QAA](https://test.salesforce.com/packaging/installPackage.apexp?p0=04t4P000002qo42QAA)

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Salesforce owner no longer receives an email for an error tracking user login message.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-1139855</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The API Documentation Viewer is now displaying properly.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-11637585</p>
</div></div></td>
</tr>
</tbody>
</table>

### Known Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 40%;">
<col style="width: 40%;">
<col style="width: 20%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Known Issue</th>
<th class="tableblock halign-left valign-top">Workaround</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Guest users cannot view Community APIs.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-11178590</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Changing the visibility of a group immediately after it is created might fail.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Wait a few seconds before editing the group and clicking <strong>Apply</strong>.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-10758951</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#august-2022)August 2022

**Anypoint API Community Manager Package Version: 2.8.1**

Use these managed package links for downloads:

- For sandbox environments: [https://test.salesforce.com/packaging/installPackage.apexp?p0=04t4P000002qo3dQAA](https://test.salesforce.com/packaging/installPackage.apexp?p0=04t4P000002qo3dQAA)
- For production environments: [https://login.salesforce.com/packaging/installPackage.apexp?p0=04t4P000002qo3dQAA](https://login.salesforce.com/packaging/installPackage.apexp?p0=04t4P000002qo3dQAA)

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The behavior for downloading an API specification now works as expected.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-11435372</p>
</div></div></td>
</tr>
</tbody>
</table>

### Known Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 40%;">
<col style="width: 40%;">
<col style="width: 20%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Known Issue</th>
<th class="tableblock halign-left valign-top">Workaround</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Guest users cannot view Community APIs.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-11178590</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Changing the visibility of a group immediately after it is created might fail.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Wait a few seconds before editing the group and clicking <strong>Apply</strong>.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-10758951</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#july-2022)July 2022

**Anypoint API Community Manager Package Version: 2.8.0**

Use these managed package links for downloads:

- For sandbox environments: [https://test.salesforce.com/packaging/installPackage.apexp?p0=04t4P000002fQVSQA2](https://test.salesforce.com/packaging/installPackage.apexp?p0=04t4P000002fQVSQA2)
- For production environments: [https://login.salesforce.com/packaging/installPackage.apexp?p0=04t4P000002fQVSQA2](https://login.salesforce.com/packaging/installPackage.apexp?p0=04t4P000002fQVSQA2)

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The Apex CPU time limit no longer exceeds when searching for APIs.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-10910613</p>
</div></div></td>
</tr>
</tbody>
</table>

### Known Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 40%;">
<col style="width: 40%;">
<col style="width: 20%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Known Issue</th>
<th class="tableblock halign-left valign-top">Workaround</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Guest users cannot view Community APIs.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-11178590</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Changing the visibility of a group immediately after it is created might fail.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Wait a few seconds before editing the group and clicking <strong>Apply</strong>.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-10758951</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#june-2022)June 2022

**Anypoint API Community Manager Package Version: 2.7.2**

- For sandbox environments: [https://test.salesforce.com/packaging/installPackage.apexp?p0=04t4P000002XGnSQAW](https://test.salesforce.com/packaging/installPackage.apexp?p0=04t4P000002XGnSQAW)
- For production environments: [https://login.salesforce.com/packaging/installPackage.apexp?p0=04t4P000002XGnSQAW](https://login.salesforce.com/packaging/installPackage.apexp?p0=04t4P000002XGnSQAW)

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The error message was updated to specify more administrator permissions are necessary.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-11096730</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Branded emails no longer fail when the API Community Manager package is updated.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-10831783</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The administrator profile is now updated in the push upgrade process.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-10521730</p>
</div></div></td>
</tr>
</tbody>
</table>

### Known Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 40%;">
<col style="width: 40%;">
<col style="width: 20%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Known Issue</th>
<th class="tableblock halign-left valign-top">Workaround</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Guest users cannot view Community APIs.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-11178590</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Changing the visibility of a group immediately after it is created might fail.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Wait a few seconds before editing the group and clicking <strong>Apply</strong>.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-10758951</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#may-2022)May 2022

**Anypoint API Community Manager Package Version: 2.7.1**

Use this link to download the managed package of the production environment: [https://login.salesforce.com/packaging/installPackage.apexp?p0=04t4P000002XGnIQAW](https://login.salesforce.com/packaging/installPackage.apexp?p0=04t4P000002XGnIQAW)

### Known Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 40%;">
<col style="width: 40%;">
<col style="width: 20%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Known Issue</th>
<th class="tableblock halign-left valign-top">Workaround</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>When the API Community Manager package is updated, the AnyPointContracts entity is removed from the Salesforce change data capture functionality. Branded emails fail as a result.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Manually add the AnyPointContracts entity in the change data capture. See <a href="https://docs.mulesoft.com/jp/api-community-manager/branded-emails#configure-data-change-capture" class="xref page">Configure Data Change Capture</a> for more information.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-10831783</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Changing the visibility of a group immediately after it is created might fail.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Wait a few seconds before editing the group and clicking <strong>Apply</strong>.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-10758951</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The administrator profile is not updated in the push upgrade process.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Manually update the administrator profile. See <a href="https://docs.mulesoft.com/jp/api-community-manager/update-acm" class="xref page">Upgrades</a> for more information.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-10521730</p>
</div></div></td>
</tr>
</tbody>
</table>

**Anypoint API Community Manager Package Version: 2.7.0**

Use this link to download the managed package of the sandbox environment: [https://test.salesforce.com/packaging/installPackage.apexp?p0=04t4P000002fQUAQA2](https://test.salesforce.com/packaging/installPackage.apexp?p0=04t4P000002fQUAQA2)

### What’s New

- API Console 6.6.13
- This release now uses the following permission sets to define visibility and access to the external objects part of the ACM package instead of using the user profiles.
    
    - ACM Administrator User
    - ACM Guest User
    - ACM Member User

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Markdown links work properly.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-10866375</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Asset versions with hyphens are working properly.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-10915042</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Creating an application for a group with an IDP now displays the grant types selection.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-10964207</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The View asset in Exchange button now displays.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-11017253</p>
</div></div></td>
</tr>
</tbody>
</table>

### Known Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 40%;">
<col style="width: 40%;">
<col style="width: 20%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Known Issue</th>
<th class="tableblock halign-left valign-top">Workaround</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>When the API Community Manager package is updated, the AnyPointContracts entity is removed from the Salesforce change data capture functionality. Branded emails fail as a result.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Manually add the AnyPointContracts entity in the change data capture. See <a href="https://docs.mulesoft.com/jp/api-community-manager/branded-emails#configure-data-change-capture" class="xref page">Configure Data Change Capture</a> for more information.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-10831783</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Changing the visibility of a group immediately after it is created might fail.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Wait a few seconds before editing the group and clicking <strong>Apply</strong>.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-10758951</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The administrator profile is not updated in the push upgrade process.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Manually update the administrator profile. See <a href="https://docs.mulesoft.com/jp/api-community-manager/update-acm" class="xref page">Upgrades</a> for more information.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-10521730</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#april-2022)April 2022

**Anypoint API Community Manager Package Version: 2.6.1**

Use these managed package links for downloads:

- For sandbox environments: [https://test.salesforce.com/packaging/installPackage.apexp?p0=04t4P000000A8qyQAC](https://test.salesforce.com/packaging/installPackage.apexp?p0=04t4P000000A8qyQAC)
- For production environments: [https://login.salesforce.com/packaging/installPackage.apexp?p0=04t4P000000A8qyQAC](https://login.salesforce.com/packaging/installPackage.apexp?p0=04t4P000000A8qyQAC)

### Known Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 40%;">
<col style="width: 40%;">
<col style="width: 20%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Known Issue</th>
<th class="tableblock halign-left valign-top">Workaround</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>When the API Community Manager package is updated, the AnyPointContracts entity is removed from the Salesforce change data capture functionality. Branded emails fail as a result.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Manually add the AnyPointContracts entity in the change data capture. See <a href="https://docs.mulesoft.com/jp/api-community-manager/branded-emails#configure-data-change-capture" class="xref page">Configure Data Change Capture</a> for more information.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-10831783</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Changing the visibility of a group immediately after it is created might fail.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Wait a few seconds before editing the group and clicking <strong>Apply</strong>.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-10758951</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The administrator profile is not updated in the push upgrade process.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Manually update the administrator profile. See <a href="https://docs.mulesoft.com/jp/api-community-manager/update-acm" class="xref page">Upgrades</a> for more information.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-10521730</p>
</div></div></td>
</tr>
</tbody>
</table>

**Anypoint API Community Manager Package Version: 2.6.0**

To download the managed package for sandbox environments, use this link:

[https://test.salesforce.com/packaging/installPackage.apexp?p0=04t4P000002T7EAQA0](https://test.salesforce.com/packaging/installPackage.apexp?p0=04t4P000002T7EAQA0)

### What’s New

- API Console is updated to 6.6.10
- API Community Manager collects product metrics with the consent of the administrator

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>SOQL query limit was reached error message requesting access no longer displays.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-10802345</p>
</div></div></td>
</tr>
</tbody>
</table>

### Known Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 40%;">
<col style="width: 40%;">
<col style="width: 20%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Known Issue</th>
<th class="tableblock halign-left valign-top">Workaround</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>When the API Community Manager package is updated, the AnyPointContracts entity is removed from the Salesforce change data capture functionality. Branded emails fail as a result.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Manually add the AnyPointContracts entity in the change data capture. See <a href="https://docs.mulesoft.com/api-community-manager/branded-emails#configure-data-change-capture">Configure Data Change Capture</a> for more information.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-10831783</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Changing the visibility of a group immediately after it is created might fail.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Wait a few seconds before editing the group and clicking <strong>Apply</strong>.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-10758951</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The administrator profile is not updated in the push upgrade process.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Manually update the administrator profile. See <a href="https://docs.mulesoft.com/jp/api-community-manager/update-acm" class="xref page">Upgrades</a> for more information.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-10521730</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#march-2022)March 2022

**Anypoint API Community Manager Package Version: 2.5.3**

Use these managed package links for downloads:

- For sandbox environments: [https://test.salesforce.com/packaging/installPackage.apexp?p0=04t4P000002uvCrQAI](https://test.salesforce.com/packaging/installPackage.apexp?p0=04t4P000002uvCrQAI)
- For production environments: [https://login.salesforce.com/packaging/installPackage.apexp?p0=04t4P000002uvCrQAI](https://login.salesforce.com/packaging/installPackage.apexp?p0=04t4P000002uvCrQAI)

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Branded emails no longer fail when there are multiple communities with branded email configurations.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-10721244</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Email notifications are now sent using the HTML template when available.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-10795587</p>
</div></div></td>
</tr>
</tbody>
</table>

### Known Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 40%;">
<col style="width: 40%;">
<col style="width: 20%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Known Issue</th>
<th class="tableblock halign-left valign-top">Workaround</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>When the API Community Manager package is updated, the AnyPointContracts entity is removed from the Salesforce change data capture functionality. Branded emails fail as a result.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Manually add the AnyPointContracts entity in the change data capture. See <a href="https://docs.mulesoft.com/api-community-manager/branded-emails#configure-data-change-capture">Configure Data Change Capture</a> for more information.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-10831783</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Changing the visibility of a group immediately after it is created might fail.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Wait a few seconds before editing the group and clicking <strong>Apply</strong>.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-10758951</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The administrator profile is not updated in the push upgrade process.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Manually update the administrator profile. See <a href="https://docs.mulesoft.com/jp/api-community-manager/update-acm" class="xref page">Upgrades</a> for more information.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-10521730</p>
</div></div></td>
</tr>
</tbody>
</table>

**Anypoint API Community Manager Package Version: 2.5.2**

Use these managed package links for downloads:

- For sandbox environments: [https://test.salesforce.com/packaging/installPackage.apexp?p0=04t4P000002uvChQAI](https://test.salesforce.com/packaging/installPackage.apexp?p0=04t4P000002uvChQAI)
- For production environments: [https://login.salesforce.com/packaging/installPackage.apexp?p0=04t4P000002uvChQAI](https://login.salesforce.com/packaging/installPackage.apexp?p0=04t4P000002uvChQAI)

### Known Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 40%;">
<col style="width: 40%;">
<col style="width: 20%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Known Issue</th>
<th class="tableblock halign-left valign-top">Workaround</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Branded emails fail when there are multiple communities with branded email configurations. Changing the visibility of a group immediately after it is created may not work successfully.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Wait a few seconds before editing the group and clicking <strong>Apply</strong>.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-10721244</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The administrator profile is not updated in the push upgrade process.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Manually update the administrator profile. See <a href="https://docs.mulesoft.com/jp/api-community-manager/update-acm" class="xref page">Upgrades</a> for more information.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-10521730</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#february-2022)February 2022

**Anypoint API Community Manager Package Version: 2.5.1**

To download the managed package for sandbox environments, use this link:

[https://test.salesforce.com/packaging/installPackage.apexp?p0=04t4P000002uvCXQAY](https://test.salesforce.com/packaging/installPackage.apexp?p0=04t4P000002uvCXQAY)

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Requesting access for an API with non-managed instances does not produce an error.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-10554322</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Learn More option is now accessible.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-10554372</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Request Access button remains disabled until required fields are entered.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W10555732 and W-10554325</p>
</div></div></td>
</tr>
</tbody>
</table>

### Known Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 40%;">
<col style="width: 40%;">
<col style="width: 20%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Known Issue</th>
<th class="tableblock halign-left valign-top">Workaround</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Not receiving emails when request to access an API is approved and when a contract status changes.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-10647533</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The administrator profile is not updated in the push upgrade process.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Manually update the administrator profile. See <a href="https://docs.mulesoft.com/jp/api-community-manager/update-acm" class="xref page">Upgrades</a> for more information.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-10521730</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#january-2022)January 2022

**Anypoint API Community Manager Package Version: 2.5.0**

To download the managed package for sandbox environments, use this link: [https://test.salesforce.com/packaging/installPackage.apexp?p0=04t4P000002T70kQAC](https://test.salesforce.com/packaging/installPackage.apexp?p0=04t4P000002T70kQAC)

### What’s New

- The API curator enables you to:
    
    - View APIs in your site and APIs in Exchange, with detailed information about each API and improved searching and filtering.
    - Add single APIs or multiple APIs from Exchange to your site.
    - Remove single APIs or multiple APIs from your site.
    - Edit the name, description, and visibility of APIs on your site, and the visibility of the instances in each API.
- The member management interface shows:
    
    - A searchable list of current members, with the option to disable and enable their accounts.
    - A searchable list of requests for access submitted through the member sign-up form, with the options to approve a request, reject a request, show rejected requests, and undo a rejection by retrieving a rejected request.
- The API Engagement component shows the number of likes and subscriptions for an API and enables users to like and subscribe to the API.
- The User Subscriptions custom component shows users their API subscriptions and the option to unsubscribe from each API.
- The User Settings custom component enables users to configure notification settings and control what emails they receive.
- The API Header component shows an email address to contact with questions about the API.
    
    This contact email is set for each API in Anypoint Exchange.

### Known Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 40%;">
<col style="width: 40%;">
<col style="width: 20%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Known Issue</th>
<th class="tableblock halign-left valign-top">Workaround</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The administrator profile is not updated in the push upgrade process.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Manually update the administrator profile. See <a href="https://docs.mulesoft.com/jp/api-community-manager/update-acm" class="xref page">Upgrades</a> for more information.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-10521730</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#december-2021)December 2021

**Anypoint API Community Manager Package Version: 2.4.4**

Use these managed package links for downloads:

- For sandbox environments: [https://test.salesforce.com/packaging/installPackage.apexp?p0=04t4P000000A8eOQAS](https://test.salesforce.com/packaging/installPackage.apexp?p0=04t4P000000A8eOQAS)
- For production environments: [https://login.salesforce.com/packaging/installPackage.apexp?p0=04t4P000000A8eOQAS](https://login.salesforce.com/packaging/installPackage.apexp?p0=04t4P000000A8eOQAS)

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Client credential fields are preserved after you modify a header field.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>AAP-2825</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Selecting documentation pages in the API Console works correctly.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>AAP-2824</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Editing the API Console component works without errors.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>AAP-2821</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The Spec Downloader component displays the download button correctly when OAS3 is selected in the Download Spec Options menu.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>AAP-2802</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#november-2021)November 2021

**Anypoint API Community Manager Package Version: 2.4.3**

Use these managed package links for downloads:

- For sandbox environments: [https://test.salesforce.com/packaging/installPackage.apexp?p0=04t4P000000A8eJQAS](https://test.salesforce.com/packaging/installPackage.apexp?p0=04t4P000000A8eJQAS)
- For production environments: [https://login.salesforce.com/packaging/installPackage.apexp?p0=04t4P000000A8eJQAS](https://login.salesforce.com/packaging/installPackage.apexp?p0=04t4P000000A8eJQAS)

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>When no identity provider is defined in your Anypoint Platform organization, guided setup shows an improved error message.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>AAP-2756</p>
</div></div></td>
</tr>
</tbody>
</table>

### Known Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Known Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>After you select an operation and populate the credentials, clicking the same operation in the navigation resets the credentials.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>AAP-2714</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>By default, each API displays all applications rather than only the applications that have contracts with that API’s instances.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>AAP-2713</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#october-2021)October 2021

**Anypoint API Community Manager Package Version: 2.4.0**

Use these managed package links for downloads:

- For sandbox environments: [https://test.salesforce.com/packaging/installPackage.apexp?p0=04t4P000002qnqYQAQ](https://test.salesforce.com/packaging/installPackage.apexp?p0=04t4P000002qnqYQAQ)
- For production environments: [https://login.salesforce.com/packaging/installPackage.apexp?p0=04t4P000002qnqYQAQ](https://login.salesforce.com/packaging/installPackage.apexp?p0=04t4P000002qnqYQAQ)

### What’s New

- API Console is updated from 6.6.1 to 6.6.5, including general bug fixes and improvements described in the [API Console release notes](https://docs.mulesoft.com/jp/release-notes/api-console/api-console-release-notes).
- When an application specification has annotations for the `clientId` and `clientSecret` credentials, the API Console request editor enables populating the credentials from the application.
- When you select the option `Enable advance links` in the components `ACM Search Box` and `ACM Search Result`, and a user’s search results show a matching API endpoint, clicking the result opens the API details page with the API console tab selected and the matching endpoint expanded.

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Zip files from the component <code>SpecDownloader</code> include the folder <code>exchange_modules</code>.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>AAP-2658</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>When some items fail in a search, the search still shows results from all available items without errors.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>AAP-2647</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>When the latest version of an API does not match a search and an earlier version does, the search results link to the latest matching version.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>AAP-2646</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>API details correctly highlight custom fields.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>AAP-2645</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Searches process and show custom field values but not custom field keys.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>AAP-2644</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Inline search supports the use of keyboard arrow keys to move between links.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>AAP-2643</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Notification emails with custom branding work correctly in current and previous versions of API Community Manager, including sending emails to more than 20 contacts without errors, and instantiating variables in email subjects.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>AAP-2458, AAP-2639</p>
</div></div></td>
</tr>
</tbody>
</table>

### Known Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Known Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>After you select an operation and populate the credentials, clicking the same operation in the navigation resets the credentials.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>AAP-2714</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>By default, each API displays all applications rather than only the applications that have contracts with that API’s instances.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>AAP-2713</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#september-2021)September 2021

### [](#anypoint-api-community-manager-package-version-2-2-5)Anypoint API Community Manager Package Version: 2.2.5

There are no known issues in this release.

#### [](#new-features)New Features

- API Console is updated from 6.5.0 to 6.6.1, including general bug fixes and improvements described in the [API Console release notes](https://docs.mulesoft.com/jp/release-notes/api-console/api-console-release-notes).
- API Console supports non-managed instances. (AAP-2376)

#### [](#fixed-issues-38)Fixed Issues

- The diagnostics tool includes more properties and metadata types. (AAP-2480)
- Values of `timePeriodInMilliseconds` larger than 2147483647 work correctly. (AAP-2450)
- `AnypointApiPages` gets information from the latest patch version, so that documentation pages display correctly. (AAP-2427)
- The request panel sends credential headers correctly regardless of endpoint changes. (AAP-2422)
- API Catalog advanced search correctly applies complex filters such as filters with values for multiple categories. (AAP-2344)
- Method calls executed in the API Console Documentation panel work correctly. (AAP-2518)
- Business groups display correctly and not as "unknown" in current and previous versions of API Community Manager. (SE-23151)

## [](#august-2021)August 2021

### [](#anypoint-api-community-manager-package-version-2-2-3)Anypoint API Community Manager Package Version: 2.2.3

There are no new features or known issues in this release.

#### [](#fixed-issues-39)Fixed Issues

- All community pages render correctly for guest users.

## [](#july-2021)July 2021

### [](#anypoint-api-community-manager-package-version-2-2-2)Anypoint API Community Manager Package Version: 2.2.2

#### [](#new-features-2)New Features

There are no new features in this release.

#### [](#fixed-issues-40)Fixed Issues

- The **Request Access** interface renders correctly regardless of client provider configuration errors.
- Requests made in direct browser calls from the API console correctly include attached payloads.

#### [](#known-issues-35)Known Issues

There are no known issues in this release.

### [](#anypoint-api-community-manager-package-version-2-2-0)Anypoint API Community Manager Package Version: 2.2.0

#### [](#new-features-3)New Features

- API Console is updated from 6.4.9 to 6.5.0, including general bug fixes and improvements described in the [API Console release notes](https://docs.mulesoft.com/jp/release-notes/api-console/api-console-release-notes).
- On a page with an API record ID in scope, such as an API details page, the Lightning component [Application Listing](https://docs.mulesoft.com/jp/api-community-manager/acm-lightning-components#application-listing) shows only the applications with access to the current version of that API.
- The API Community Manager connection now supports selecting one of the multiple identity providers supported in Anypoint Platform.

#### [](#fixed-issues-41)Fixed Issues

- Creating a new community using an API Community Manager template succeeds without an error.
- The documentation component correctly renders numbered lists and bulleted lists.
- The filter in the Lightning component **API Catalog** shows the API display name and not the API ID.
    
    The parameter **Categories Filter (Advanced)** still uses the category ID. If you enter incorrect syntax in the filter, a message shows the correct category names and syntax.
- The **Save to file** button works without errors.
- When the API console displays a method in a version and you select another version that does not have the same method, the console displays the selected version with no errors.
- Finding assets by custom fields works correctly.
- The request access interface works correctly regardless of browser refreshes.

#### [](#known-issues-36)Known Issues

There are no known issues in this release.

## [](#june-2021)June 2021

### [](#anypoint-api-community-manager-package-version-2-0)Anypoint API Community Manager Package Version: 2.0

#### [](#new-features-4)New Features

- After the manual upgrade to version 2.0, all future upgrades are automatic.
    
    Upgrades with new features are applied to sandbox environments four weeks before they are applied to production environments. Upgrades with only bug fixes are applied to sandbox environments two weeks before they are applied to production environments.
- The Lightning component **Application Details** includes the option **Enable Application Editing**, which enables users to edit application details and reset an application’s client credentials.

#### [](#fixed-issues-42)Fixed Issues

- The instance selector displays all of an asset’s instance versions, including the patch versions.
- In the builder, when the Lightning component **API Catalog** shows an asset list of more than 100 assets, it successfully requests the categories of the assets from Anypoint Platform and displays them.

#### [](#known-issues-37)Known Issues

- Under very rare circumstances, creating a new community using an API Community Manager template fails, but using a different template works correctly.

### [](#anypoint-api-community-manager-package-version-1-82)Anypoint API Community Manager Package Version: 1.82

#### [](#new-features-5)New Features

- The guided setup and diagnostics offer simpler and improved configuration of profile permissions.
- The Lightning component **ACM Search Box** returns results found in API specifications, documentation pages, and custom fields.
- The new Lightning components **Custom Fields Table** and **Custom Fields Pills** display the custom field values of APIs.
- The Lightning component **Spec Downloader** includes the option to hide or show the warning message about possible inconsistencies in automatically generated API specifications.
- API Console is updated from 6.3.7 to 6.4.9, including general bug fixes and improvements described in the [API Console release notes](https://docs.mulesoft.com/jp/release-notes/api-console/api-console-release-notes).
- The Lightning component **API Console** provides you with the ability to:
    
    - Make API calls either through Salesforce Experience Cloud or directly from the browser.
    - Supply credentials either automatically from a client application or manually.
    - Expand or hide the request panel.

#### [](#fixed-issues-43)Fixed Issues

- API Community Manager loads large asset lists from Exchange correctly.

#### [](#known-issues-38)Known Issues

- Under very rare circumstances, creating a new community using an API Community Manager template fails, but using another template works correctly.
- Occasionally, the Lightning component **API Catalog** fails during a request for the categories of a large asset list.

## [](#march-2021)March 2021

### [](#anypoint-api-community-manager-package-version-1-80-5)Anypoint API Community Manager Package Version: 1.80.5

#### [](#new-features-6)New Features

There are no new features in this release.

#### [](#fixed-issues-44)Fixed Issues

- The API Detail component now always displays the latest patch version for the API.
- Communities with more than 100 APIs operate correctly without generating errors on the control panel.
- The API version selector now shows the version label correctly, without the `v` prefix.

#### [](#known-issues-39)Known Issues

- Under very rare circumstances, creating a new community using an API Community Manager template fails, but using another template works correctly.

## [](#february-2021)February 2021

### [](#anypoint-api-community-manager-package-version-1-80-1)Anypoint API Community Manager Package Version: 1.80.1

#### [](#new-features-7)New Features

- API Console is updated from 6.3.6 to 6.3.7, including general bug fixes and improvements described in the [API Console release notes](https://docs.mulesoft.com/jp/release-notes/api-console/api-console-release-notes).
- When publishing an API group to a community, administrators have the option to edit the APIs in the group.
- The API Access Requester Lightning component includes grant type selection for client applications that have identity providers.

#### [](#fixed-issues-45)Fixed Issues

- On the **Manage APIs** page, administrators can search for APIs by business group by using the syntax `businessGroup:myGroup`.
- Assets in API Community Manager without a corresponding asset in Exchange show an improved error message.
- Administrator-only assets are visible only to administrators.
- The **Request Access** button is not visible to guest users.

#### [](#known-issues-40)Known Issues

- Under very rare circumstances, creating a new community using an API Community Manager template fails, but using another template works correctly.

## [](#january-2021)January 2021

### [](#anypoint-api-community-manager-package-version-1-79)Anypoint API Community Manager Package Version: 1.79

#### [](#new-features-8)New Features

- API Community Manager supports MuleSoft Government Cloud.
- API Console is updated from 6.3.5 to 6.3.6, including general bug fixes and improvements described in the [API Console release notes](https://docs.mulesoft.com/jp/release-notes/api-console/api-console-release-notes).
- When requesting access to an application, contract information is retrieved more quickly.

#### [](#fixed-issues-46)Fixed Issues

- Attempting to create a new client application with the same name as an existing client application shows a correct error message.
- Using separate console components works correctly.
- Deleting an asset that is in the community and is not in Exchange works without an error.
- Resetting credentials and editing an application work correctly when the application uses an identity provider.

#### [](#known-issues-41)Known Issues

- Under very rare circumstances, creating a new community using an API Community Manager template fails, but using another template works correctly.

## [](#december-2020)December 2020

The December release is distributed in two packages. Version 1.77 includes bug fixes, corrections, and new features, and version 1.76 includes only the bug fixes and corrections. Version 1.77 includes all the changes in version 1.76 and other previous versions.

**Please contact your customer success representative for guidance on adopting this release.**

### [](#anypoint-api-community-manager-package-version-1-77)Anypoint API Community Manager Package Version: 1.77

#### [](#new-features-9)New Features

- API Community Manager Guided Setup makes installation and configuration faster, easier, and simpler.
- API Community Manager Diagnostics show status information on your community to make identifying and resolving configuration problems faster, easier, and simpler.
- Navigating APIs and publishing assets to the community use a new API model that groups all versions of an API or API Group together.
- The **API Header** component shows an asset version selector.

#### [](#fixed-issues-47)Fixed Issues

- Version 1.77 includes all the bug fixes and corrections in package version 1.76.

#### [](#known-issues-42)Known Issues

- Version 1.77 includes the known issues of package version 1.76.
- Upgrading requires permissions configuration.
    
    Follow the steps to ensure all permissions are correct during the [upgrade process](https://docs.mulesoft.com/jp/api-community-manager/update-acm).
- After updating, uploading an API Group to the community may cause errors, until the group is removed from the community and published again.
- Unpublishing an API from the community that does not exist in Exchange shows an error in the ACM administration interface until the page is refreshed.

### [](#anypoint-api-community-manager-package-version-1-76)Anypoint API Community Manager Package Version: 1.76

#### [](#new-features-10)New Features

- None

#### [](#fixed-issues-48)Fixed Issues

- API Console is updated from 6.2.6 to 6.3.5, including general bug fixes described in the [API Console release notes](https://docs.mulesoft.com/jp/release-notes/api-console/api-console-release-notes).
- Caching improves the API console load time.
- API Community Manager administration renders correctly when no APIs are available for publishing, such as when all APIs in Exchange are already published.
- In the applications detail page, API contracts display only APIs published in the community.
- CMS articles open correctly from the search results.

#### [](#known-issues-43)Known Issues

- Under very rare circumstances, opening a page with the API Console component displays the error `Cannot read property 'aml' of undefined`.
- Under very rare circumstances, creating a new community using an ACM template fails, but using another template works correctly.

## [](#november-2020)November 2020

API Community Manager package version: 1.74

### [](#new-features-11)New Features

- The **Instances Viewer** component shows instances of an API.
- Administrator search is enhanced.
- The resources displayed in the **API Console** component can be filtered.
- The **API Console** component is updated to version 6.2.6.

### [](#fixed-issues-49)Fixed Issues

- Links from API documentation pages to headers within markdown pages work correctly.
- The **Spec Downloader** component supports selection of download languages and has corrected labels.
- The named credential is not distributed in the package, so the upgrade does not fail due to an attempt to modify a "managed element".
- Wrapping console navigation item text is supported with a CSS variable.
- When a user first accesses the API console, the summary section is selected by default.
- The **API Console** component includes the following bug fixes:
    
    - For partial models, rendered examples show all properties, including properties with an empty string value, the integer value `0`, or the boolean value `false`.
    - In type documentation, enum array properties render correctly.
    - When the `queryString` node is defined on an operation, the **Try it** panel renders the query parameters.
    - XML example structures match the definition in the RAML type.
    - JSON schemas in RAML render completely.

### [](#known-issues-44)Known Issues

- Using the `anypoint.mulesoft` named credential distributed with the package causes the installation error `(anypoint_mulesoft) Cannot Modify Managed Component`.
    
    To prevent this, do not use the `anypoint.mulesoft` named credential, and create a new named credential in the Salesforce organization when you [upgrade](https://docs.mulesoft.com/jp/api-community-manager/update-acm).
- Under very rare circumstances, opening a page with the **API Console** component shows the error `Cannot read property 'aml' of undefined`.
    
    To remove this error, reload the page.
- After installing this version, all instances of the **Spec Downloader** component on all pages stop rendering.
    
    To correct this, remove each instance of the component from each page, add the component again from the builder palette, and publish your community.

## [](#september-2020)September 2020

API Community Manager package version: 1.69

### [](#new-feature)New Feature

- Communities support linking to specific documentation pages, resources, and methods in the APIs in the **API Documentation Viewer**, **API Console**, and **API Console Navigation** components.

### [](#fixed-issues-50)Fixed Issues

- APIs with no endpoints render correctly.
- The **API Catalog** and **Search Results** components have a wait state that shows a spinner.
- The **API Console** component displays the **Client ID** and **Client secret** fields in the correct order.
- The **API Console** component does not generate duplicate examples for type elements.
- The **API Console** component displays query string documentation correctly.
- The **API Console** component shows the media types selector correctly on specs that define multiple media types.
- The **API Console** component shows increased space between inputs, selectors, and labels.
- The **API Console** component renders string examples correctly in table view.

### [](#known-issues-45)Known Issues

- This release includes many security changes.
    
    After installing the new package, update the permissions of the member and guest profiles on the **SelfRegisterUserRequests** object, and carefully check all the permissions of all other object fields.
    
    Follow the steps to ensure all permissions are correct during the [upgrade process](https://docs.mulesoft.com/jp/api-community-manager/update-acm).
- In an API documentation page, links to headers within the same page do not work.

## [](#august-2020)August 2020

API Community Manager package version: 1.66

### [](#new-features-12)New Features

- The `External Data Source` supports JSON Web Token (JWT) based authentication for simpler configuration, simpler maintenance, and improved security.
- The API Header Lightning component optionally displays an API version number.
- The API console optionally displays an API specification with all resources expanded.

### [](#updates)Updates

There are no updates in this release.

### [](#fixed-issues-51)Fixed Issues

- The API Catalog Lightning component has correct filter keywords.
- The mocking service correctly handles OAuth request tokens.
- The community page correctly displays icons.
- A longer console timeout accommodates APIs with longer response times.
- API Community Manager prevents some problems that cause the error message `Too many SOQL queries: 101`.
- The API Documentation Viewer Lightning component correctly highlights selected pages and sections.
- The Application Listing Lightning component has correct styling.
- When the API Carousel Lightning component is set to show children, it correctly shows the APIs in the API group to registered users.
- The API console shows only the API instances that have consumer endpoints.

### [](#known-issues-46)Known Issues

- IMPORTANT: Both `Member` and `Guest` profiles must have field-level `Read` access to the `ParentId` field in the `CommunityAPI` object, so follow the steps to ensure this during the [upgrade process](https://docs.mulesoft.com/jp/api-community-manager/update-acm).
- Your Salesforce organizations must have the "External Data Change Tracking for OData 4.0 Adapter" feature enabled, so follow the steps to ensure this during the [upgrade process](https://docs.mulesoft.com/jp/api-community-manager/update-acm).

## [](#july-2020)July 2020

API Community Manager package version: 1.62

### [](#new-features-13)New Features

- MuleSoft introduces OAS 3.0 support for design and discovery across API Designer, Anypoint Exchange, and Anypoint API Community Manager, so users can author, catalog, and showcase API specifications in the OAS 3 language throughout the platform.
- Search results include articles in the content management system (CMS), also known as _managed content_.

### [](#updates-2)Updates

There are no updates in this release.

### [](#fixed-issues-52)Fixed Issues

There are no fixed issues in this release.

### [](#known-issues-47)Known Issues

- Your Salesforce organizations must have the "External Data Change Tracking for OData 4.0 Adapter" feature enabled, so follow the steps to ensure this during the [upgrade process](https://docs.mulesoft.com/jp/api-community-manager/update-acm).

## [](#june-2020)June 2020

API Community Manager package version: 1.61

### [](#new-features-14)New Features

- Introducing platform-wide support for API Groups across API Manager, Exchange, and API Community Manager.
    
    API Groups enable combining multiple API instances into a cohesive unit to present to API consumers in Exchange and API Communities.
- The Spec Downloader Lightning component enables developers to download specifications of APIs presented in communities.

### [](#updates-3)Updates

There are no updates in this release.

### [](#fixed-issues-53)Fixed Issues

There are no fixed issues in this release.

### [](#known-issues-48)Known Issues

There are no known issues in this release.

## [](#may-2020)May 2020

API Community Manager package version: 1.56

### [](#new-features-15)New Features

- Email notifications for contract approval events support custom branding.
- Contract approval events can trigger custom actions.

### [](#updates-4)Updates

- Improved error and warning messages for end-users in all consumer-facing components.

### [](#fixed-issues-54)Fixed Issues

There are no fixed issues in this release.

### [](#known-issues-49)Known Issues

There are no known issues in this release.

## [](#march-2020)March 2020

API Community Manager package version: 1.53

### [](#new-features-16)New Features

- MuleSoft introduces platform-wide support across Access Management, API Manager, Exchange, and API Community Manager to support multiple identity providers for client management.
    
    Client applications created through the community are registered in the appropriate identity provider based on environment, business group, and API configuration.
- Users can manage in the community all the client applications visible to them, including applications created in the community and applications created outside the community.
- Standardized security credentials to OAuth 2.0 and standardized authentication provider for named credentials, removing the need to store Anypoint credentials.

### [](#fixed-issues-55)Fixed Issues

- The API console correctly displays body examples and types of responses.
- Links across API documentation pages in the same API work correctly in the API documentation viewer.
- The API console handles mocking service paths without incorrect 404 errors.
- Client apps without contracts render correctly.

### [](#known-issues-50)Known Issues

- When an access request (contract) for a client application is approved, the client application owner receives a standard Anypoint Platform email notification instead of email customized with community branding.

## [](#february-2020)February 2020

API Community Manager package version: 1.46

### [](#new-features-17)New Features

There are no new features in this release.

### [](#updates-5)Updates

There are no updates in this release.

### [](#fixed-issues-56)Fixed Issues

- API tier limits use the correct large integer datatype.
- The change SLA tier dialog honors fonts defined in the template and branding settings.
- The platform cache includes API categories for improved API catalog performance.
- API Console navigation works correctly.
- Legacy mode includes the previous version of API Console (v5).
- The reset credentials action works correctly.
- The request access dialog presents multiple SLA tier limits.
- API Community Manager components work as expected after object layout changes.
- Client application analytics charts scale correctly.

### [](#known-issues-51)Known Issues

- When an access request (contract) for a client application is approved, the client application owner receives a standard Anypoint Platform email notification instead of email customized with community branding.

## [](#january-2020)January 2020

API Community Manager package version: 1.42

### [](#new-features-18)New Features

- API Community Manager [supports Salesforce Platform Cache](https://docs.mulesoft.com/jp/api-community-manager/cache) for better performance and responsiveness of all pages and components.

### [](#updates-6)Updates

- All components are now compliant with the WCAG 2.1 accessibility standard Level AA, and customers can certify their communities at this level of the standard.
- Product documentation includes a section on how to [administer your API community](https://docs.mulesoft.com/jp/api-community-manager/administer-community).
- API Console is upgraded to version 6.
- The API Carousel and API Catalog Lightning components now support a [simplified syntax](https://docs.mulesoft.com/jp/api-community-manager/acm-lightning-components#filter-conditions) for advanced filter conditions.

### [](#fixed-issues-57)Fixed Issues

- API specifications that include fragments render correctly in API Console.
- Advanced filter conditions work as expected in all cases, including when the conditions use category names that contain spaces.
- The API name in the cards of the API Carousel and API Catalog Lightning components has correct line height, and correctly renders characters with descenders: g, j, p, q, and y.
- When permissions are incorrectly configured for categories in the API Catalog Lightning component, the community builder shows an improved and clearer error message.

### [](#known-issues-52)Known Issues

- Upgrading from a package version before 1.26 requires additional steps during the [upgrade process](https://docs.mulesoft.com/jp/api-community-manager/update-acm).
- When an access request (contract) for a client application is approved, the client application owner receives a standard Anypoint Platform email notification instead of email customized with community branding.

## [](#december-2019)December 2019

API Community Manager package version: 1.35

### [](#new-features-19)New Features

There are no new features in this release.

### [](#updates-7)Updates

- API Community Manager introduces limited support of Microsoft Internet Explorer 11 for API discovery and displaying content components including API Carousel, API Catalog, and API Documentation Viewer.
- Improved install process.

### [](#fixed-issues-58)Fixed Issues

- Improved informative messages in the components and control panel when data is not available.
- The API Carousel, API Catalog, and Search Results components sort APIs alphabetically.
- Search operates on global and API-level forums and topics.
- Corrected API Console navigation and display of request headers.
- Images in API Exchange markdown pages render correctly in a community, including images from API assets that are not public in Exchange.
- If the API Community Manager control panel is open in one browser tab, and the community is activated and published in a second browser tab or window, then the Open Community button in the control panel opens the community correctly.
- If a client application has a contract with an API instance, and a new SLA tier is added after the client is created, then this client application can upgrade to the new tier.
- Advanced filtering in the API Carousel and API Catalog components supports Exchange category names that contain spaces.

### [](#known-issues-53)Known Issues

- Upgrading from a package version before 1.26 requires additional steps during the [upgrade process](https://docs.mulesoft.com/jp/api-community-manager/update-acm).
- When an access request (contract) for a client application is approved, the client application owner receives a standard Anypoint Platform email notification instead of email customized with community branding.

## [](#november-2019)November 2019

API Community Manager package version: 1.26

### [](#new-features-20)New Features

- New [API Catalog](https://docs.mulesoft.com/jp/api-community-manager/acm-lightning-components#api-catalog) Lightning component enables discovering APIs by exploring interactively.
- New [ACM Search Box](https://docs.mulesoft.com/jp/api-community-manager/acm-lightning-components#acm-search-box) and [ACM Search Results](https://docs.mulesoft.com/jp/api-community-manager/acm-lightning-components#acm-search-results) Lightning components enable integrated search across business-oriented and API-specific content.

### [](#updates-8)Updates

- Performance is improved through usage of platform cache.
- Lightning components are compliant with WCAG-2.1 (A-level).
- Lightning components are updated to API version 45.
- Exchange categories are supported for [advanced filtering](https://docs.mulesoft.com/jp/api-community-manager/acm-lightning-components#categories-filter) in the API Carousel and API Catalog components.

### [](#fixed-issues-59)Fixed Issues

- No fixed issues in this release.

### [](#known-issues-54)Known Issues

- Upgrading from a previous version of the package requires [additional steps](https://docs.mulesoft.com/jp/api-community-manager/update-acm).
- Exchange categories with spaces are not supported for advanced filtering in the API Carousel and API Catalog components.
- After activating and publishing a community in a different browser tab or window, the API Community Manager control panel must be refreshed (reloaded) for the Open Community button to correctly open the community.
- Client applications that have an existing contract with an API instance can’t be upgraded to new SLA tiers added after the client was created.
    
    To use these new SLA tiers, you must create a new client application and request a new contract.
- When an access request (contract) for a client application is approved, the client application owner receives a standard Anypoint Platform email notification instead of a customized email with the community branding.
- Images in API Exchange markdown pages are not rendered correctly in a community unless the API asset is made public in Exchange.

## [](#august-2019)August 2019

API Community Manager package version: 1.16

### [](#new-features-21)New Features

There are no new features in this release.

### [](#updates-9)Updates

- Support provided for multiple API Consoles in the same page.
- New "Learn More" component provides direct access to the API business page from any other page.
- New "API details" component provides direct access to the API details page from any other page.
- Member lists allow refresh without reloading the complete control panel.
- Confirmation requested when activating or deactivating a member.

### [](#fixed-issues-60)Fixed Issues

- Corrected position of endpoint information in the API Console component.
- Corrected spacing and tab highlighting on the API Console Try it now panel.
- Corrected response preview rendering in the API Console Try it now panel.

### [](#known-issues-55)Known Issues

- After activating and publishing a community in a different browser tab or window, the API Community Manager control panel must be refreshed (reloaded) for the Open Community button to correctly open the community.
- Client applications that have an existing contract with an API instance can’t be upgraded to new SLA tiers added after the client was created.
    
    To use these new SLA tiers, you must create a new client application and request a new contract.
- When an access request (contract) for a client application is approved, the client application owner receives a standard Anypoint Platform email notification instead of a customized email with the community branding.
- Images in API Exchange markdown pages are not rendered correctly in a community unless the API asset is made public in Exchange.

## [](#july-2019)July 2019

Initial release of API Community Manager.

API Community Manager package version: 1.14

### [](#features)Features

- Simple out-of-the-box API portal/API community template.
- Point-and-click and code-based branding, look and feel, and customization of site structure.
- Publishing of API specs, documentation pages and API Console from Exchange for selected APIs.
- CMS content authoring and publication (news, articles, events, and blogs).
- Salesforce Lightning components to interact with the Anypoint Platform from a community.
- Discussion forums.
- Member onboarding with approval process.
- Client application onboarding, application credentials management, and consumption analytics view.
- Extensibility through custom components.

### [](#known-issues-56)Known Issues

- After activating and publishing a community in a different browser tab or window, the API Community Manager control panel must be refreshed (reloaded) for the Open Community button to correctly open the community.
- Client applications that have an existing contract with an API instance can’t be upgraded to new SLA tiers added after the client was created.
    
    To use these new SLA tiers, you must create a new client application and request a new contract.
- When an access request (contract) for a client application is approved, the client application owner receives a standard Anypoint Platform email notification instead of a customized email with the community branding.
- Images in API Exchange markdown pages are not rendered correctly in a community unless the API asset is made public in Exchange.

## [](#see-also)See Also

- [API Community Manager Documentation](https://docs.mulesoft.com/jp/api-community-manager/)
- [Product Versioning and Back Support Policy](https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/legal/Agreements/versioning-back-support-policy.pdf)
- [トラブルシューティング](https://docs.mulesoft.com/jp/api-community-manager/troubleshooting)
- [Known Issues](https://help.salesforce.com/s/issues)