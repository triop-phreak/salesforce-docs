---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 89230803b12a169774dae8721ca2274320d3b304fcebebba95a04b10c76ea0d8
title: Runtime Manager Agent 1.5.x Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/runtime-manager-agent/runtime-manager-agent-1.5.x-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/runtime-manager-agent/runtime-manager-agent-1.5.x-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 83818cfe965c6d04d48a3ae671302580b8a4ad7e68ebc4ec3c1cedd5d9b1c3e4
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# Runtime Manager Agent 1.5.x Release Notes

## [](#1-5-3)1.5.3

_November 7, 2016_

Runtime Manager Agent 1.5.3 provides a new downloadable zip file to easily update Runtime Manager Agent. Download the Runtime Manager agent from the following URL.

[MuleSoft Downloads](https://help.salesforce.com/s/mulesoft-product-downloads)

You must supply your Anypoint login and password to access this page.

**Runtime Manager Agent Install Guide**: [Install or Update the Runtime Manager Agent](https://docs.mulesoft.com/jp/runtime-manager/installing-and-configuring-runtime-manager-agent)

### [](#compatibility)Compatibility

<table class="tableblock frame-all grid-all" style="width: 70%;">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Mule Runtime</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3.6.n, 3.7.n, 3.8.n</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>API Gateway</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>2.n and above</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Runtime Manager</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>V1.5.0 + For Insight and Dashboards</p>
</div></div></td>
</tr>
</tbody>
</table>

<table>
<tbody><tr>
<td class="icon">
<i class="fa icon-note" title="Note"></i>
</td>
<td class="content">
<div class="paragraph">
<p>This version (as a minimum) is required to access features released as part of Runtime Manager Cloud V1.5+.
It’s also required to access Runtime Manager in the Anypoint Platform Private Cloud Edition V 1.0 &amp; V1.5</p>
</div>
<div class="paragraph">
<p>Onprem V1.5 only currently does not include monitoring functionality or insight, but will be available in a future release.</p>
</div>
</td>
</tr>
</tbody></table>

### [](#hardware-and-software-requirements)Hardware and Software Requirements

No change.

### [](#improvements-and-resolved-issues)Improvements and resolved issues

- Host name verification enabled in the Web socket transport.
- Flag added to enable SSL verification for Splunk.
- Support for Mule Agent registration with TLSv1.2 and JVM 1.7. Core Services certificate trust enhancement.
- Fixed the mule-agent.yml generation when using a proxy during registration.

### [](#known-issues)Known Issues

- SE-4508 - Add a MuleSoft NTP server to retrieve the server date

### [](#migration-guide)Migration Guide

See [Install or Update the Runtime Manager Agent](https://docs.mulesoft.com/jp/runtime-manager/installing-and-configuring-runtime-manager-agent).

## [](#1-5-2)1.5.2

_October 17, 2016_

Runtime Manager Agent 1.5.2 provides a new downloadable zip file to easily update Runtime Manager Agent. Download the Runtime Manager agent from the following URL.

[MuleSoft Downloads](https://help.salesforce.com/s/mulesoft-product-downloads)

You must supply your Anypoint login and password to access this page.

**Runtime Manager Agent Install Guide**: [Install or Update the Runtime Manager Agent](https://docs.mulesoft.com/jp/runtime-manager/installing-and-configuring-runtime-manager-agent)

### [](#compatibility-2)Compatibility

<table class="tableblock frame-all grid-all" style="width: 70%;">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Mule Runtime</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3.6.n, 3.7.n, 3.8.n</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>API Gateway</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>2.n and above</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Runtime Manager</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>V1.5.0 + For Insight and Dashboards</p>
</div></div></td>
</tr>
</tbody>
</table>

<table>
<tbody><tr>
<td class="icon">
<i class="fa icon-note" title="Note"></i>
</td>
<td class="content">
<div class="paragraph">
<p>This version (as a minimum) is required to access features released as part of Runtime Manager Cloud V1.5+.
It’s also required to access Runtime Manager in the Anypoint Platform Private Cloud Edition V 1.0 &amp; V1.5</p>
</div>
<div class="paragraph">
<p>Onprem V1.5 only currently does not include monitoring functionality or insight, but will be available in a future release.</p>
</div>
</td>
</tr>
</tbody></table>

### [](#hardware-and-software-requirements-2)Hardware and Software Requirements

No change.

### [](#features-and-functionality)Features and Functionality

- SE-4321: Added a configurable property to exclude the payload from the tracking notifications.
- SE-4507: Added a rolling file appender to the `mule_agent.log` by default, and the possibility to configure a `mule-agent-appender` which will be used by the Mule Agent Plugin in the case is provided on the `$MULE_HOME/conf/log4j2.xml` file. See Logging in Mule.
- URI creation for the `conf/log4j2.xml` file is now fixed
- Added timezone to the log4j PatternLayout.
- Ability to configure proxy settings when executed with the -P option.
- DiskBuffer no longer throws an error with CustomEventProperties

### [](#known-issues-2)Known Issues

- SE-4508: Add a MuleSoft NTP server to retrieve the server date

### [](#migration-guide-2)Migration Guide

See [Install or Update the Runtime Manager Agent](https://docs.mulesoft.com/jp/runtime-manager/installing-and-configuring-runtime-manager-agent).

## [](#1-5-1)1.5.1

_August 15, 2016_

Runtime Manager Agent 1.5.1 provides a new downloadable zip file to easily update Runtime Manager Agent. Download the Runtime Manager agent from the following URL.

[MuleSoft Downloads](https://help.salesforce.com/s/mulesoft-product-downloads)

You must supply your Anypoint login and password to access this page.

**Runtime Manager Agent Install Guide**: [Install or Update the Runtime Manager Agent](https://docs.mulesoft.com/jp/runtime-manager/installing-and-configuring-runtime-manager-agent)

### [](#compatibility-3)Compatibility

<table class="tableblock frame-all grid-all" style="width: 70%;">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Mule Runtime</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3.6.n, 3.7.n, 3.8.n</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>API Gateway</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>2.n and above</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Runtime Manager</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>V1.5.0 + For Insight and Dashboards</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#hardware-and-software-requirements-3)Hardware and Software Requirements

No change.

### [](#features-and-functionality-2)Features and Functionality

### [](#deprecated-features-and-functionality)Deprecated Features and Functionality

None.

### [](#improvements)Improvements

- \[AGENT-336: - Add support for proxies on the communication to the Auth Proxy

### [](#fixed-issues)Fixed Issues

- AGENT-333: ELK Internal Handler Is throwing errors
- AGENT-334: NPE when security is not configured at all
- SE-4208: Runtime Manager Agent API, not returning the list of application

### [](#known-issues-3)Known Issues

None.

## [](#1-5-0)1.5.0

_July 21, 2016_

Runtime Manager Agent 1.5.0 provides a new downloadable zip file to easily update Runtime Manager Agent. Download the Runtime Manager agent from the following URL.

[MuleSoft Downloads](https://help.salesforce.com/s/mulesoft-product-downloads)

You must supply your Anypoint login and password to access this page.

**Runtime Manager Agent Install Guide**: [Install or Update the Runtime Manager Agent](https://docs.mulesoft.com/jp/runtime-manager/installing-and-configuring-runtime-manager-agent)

### [](#compatibility-4)Compatibility

<table class="tableblock frame-all grid-all" style="width: 70%;">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Mule Runtime</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3.6.n, 3.7.n, 3.8.n</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>API Gateway</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>2.n and above</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Runtime Manager</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>V1.5.0 + For Insight and Dashboards</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#hardware-and-software-requirements-4)Hardware and Software Requirements

No change.

### [](#features-and-functionality-3)Features and Functionality

### [](#deprecated-features-and-functionality-2)Deprecated Features and Functionality

None.

### [](#fixed-issues-2)Fixed Issues

- CHHYBRID-1673: Log (ELK) integration doesn’t work with Mule 3.8

### [](#known-issues-4)Known Issues

None.

## [](#see-also)See Also

- [Runtime Manager Agent](https://docs.mulesoft.com/jp/runtime-manager/runtime-manager-agent)
- [Salesforce Help](https://help.salesforce.com)
- [Known Issues](https://help.salesforce.com/s/issues)