---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 30e243c5a9dd2c14e8af29682603f1ec55dc5002e9aae7a0aa07263f889bb6e9
title: Runtime Manager Agent 2.7.x Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/runtime-manager-agent/runtime-manager-agent-2.7.x-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/runtime-manager-agent/runtime-manager-agent-2.7.x-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 10d79727ba0c86983d6b65d37db73048e9bae18bc0e6e9039d0293b3fd11e07d
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# Runtime Manager Agent 2.7.x Release Notes

## [](#2-7-23)2.7.23

**Dec 9 2026**

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">For the best performance and stability on Windows deployments, use Runtime Manager agent 2.7.4 and later.</td></tr></tbody></table>

### Fixed Issues

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Runtime Manager agent now uses RSA-4096 keys for new registrations and certificate renewals. During online hybrid upgrades, the renewed certificate’s private key and full certificate chain are now saved correctly.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-25126036</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">HTTP proxy and Kerberos proxy settings are now applied correctly when installing Runtime Manager agent for Hyperforce or Anypoint Platform Private Cloud Edition.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-25073977</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The <code>jetty-util-ajax</code> dependency is removed to address the CVE-2026-95533 vulnerability.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-25122739, W-25124106</p></td>
</tr>
</tbody>
</table>

### Upgrade

To use the RSA-4096 certificate on an existing connected hybrid installation, upgrade with `amc_setup -U`, then restart Mule runtime engine. For FIPS environments, use `amc_setup -U --fips`.

Automatic certificate renewal requires a configured authentication proxy and valid existing credentials. Cloud certificate renewal is skipped for Anypoint Platform Private Cloud Edition.

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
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
<p>Mule runtime engine</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>This Runtime Manager agent version is compatible with Mule 4.9.16 and later for FIPS-140-3, and 4.11.3 and later for TLS 1.3 support.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Java</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>JRE/JDK 1.8.0, JDK 11, and JDK 17 (4.6.x and later).</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>OS</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>MacOS 10.11.x, HP-UX 11i V3, AIX 7.2, Windows 2016 Server, Windows 10, Solaris 11.3, RHEL 9, and Ubuntu Server 20.04.</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#2-7-22)2.7.22

**Dec 1 2026**

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">For the best performance and stability on Windows deployments, use Runtime Manager agent 2.7.4 and later.</td></tr></tbody></table>

### Fixed Issues

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Application monitoring counters no longer report negative deltas after an application is redeployed.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-24492765</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The Mule Agent UBP plugin is updated to address the CVE-2026-110879 vulnerability.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-24881222</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The <code>guava</code> dependency is upgraded to 33.8.0-jre to address reported security vulnerabilities.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-3300013</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">FIPS cryptography initialization no longer overrides the <code>org.bouncycastle.fips.approved_only</code> system property.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-23938090</p></td>
</tr>
</tbody>
</table>

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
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
<p>Mule runtime engine</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>This Runtime Manager agent version is compatible with Mule 4.9.16+ for FIPS-140-3 and 4.11.3+ for TLS 1.3 support.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Java</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>JRE/JDK 1.8.0, JDK 11, and JDK 17 (4.6.x and later).</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>OS</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>MacOS 10.11.x, HP-UX 11i V3, AIX 7.2, Windows 2016 Server, Windows 10, Solaris 11.3, RHEL 9, and Ubuntu Server 20.04.</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#2-7-21)2.7.21

**Oct 28 2026**

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">For the best performance and stability on Windows deployments, use Runtime Manager agent 2.7.4 and later.</td></tr></tbody></table>

### Fixed Issues

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Deployment failure responses can now include a compact <code>stackTrace</code> field with available exception cause details to aid troubleshooting.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-24461538</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The Java 8-compatible UBB plugin is upgraded from 1.1.6 to 1.1.7.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-24532077</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The <code>async-http-client</code> dependency is upgraded to 2.16.1 to address reported security vulnerabilities.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-24453076</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The <code>jackson-databind</code> dependency is upgraded to 2.22.3 to address reported security vulnerabilities.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-24453067</p></td>
</tr>
</tbody>
</table>

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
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
<p>Mule runtime engine</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>This Runtime Manager agent version is compatible with Mule 4.9.16+ for FIPS-140-3 and 4.11.3+ for TLS 1.3 support.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Java</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>JRE/JDK 1.8.0, JDK 11, and JDK 17 (4.6.x and later).</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>OS</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>MacOS 10.11.x, HP-UX 11i V3, AIX 7.2, Windows 2016 Server, Windows 10, Solaris 11.3, RHEL 9, and Ubuntu Server 20.04.</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#2-7-20)2.7.20

**Sep 24 2026**

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">For the best performance and stability on Windows deployments, use Runtime Manager agent 2.7.4 and later.</td></tr></tbody></table>

### Fixed Issues

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Changing an application’s log level no longer removes existing Log4j appender references or changes logger additivity. Clearing the change restores the original log level.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-18145972</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Undeploying an application no longer resequences unrelated additional Java properties in the <code>wrapper.conf</code> file.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-23716595</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Timed-out WebSocket connection attempts are now canceled before the agent starts another connection attempt.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-24093711</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The deployment operation status tracking API introduced in Runtime Manager agent 2.7.18 is removed.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-23438297</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The Java 8-compatible UBB plugin is upgraded from 1.1.4 to 1.1.6.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-23137965, W-24048672, W-24276290</p></td>
</tr>
</tbody>
</table>

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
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
<p>Mule runtime engine</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>This Runtime Manager agent version is compatible with Mule 4.9.16+ for FIPS-140-3 and 4.11.3+ for TLS 1.3 support.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Java</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>JRE/JDK 1.8.0, JDK 11, and JDK 17 (4.6.x and later).</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>OS</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>MacOS 10.11.x, HP-UX 11i V3, AIX 7.2, Windows 2016 Server, Windows 10, Solaris 11.3, RHEL 9, and Ubuntu Server 20.04.</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#2-7-19)2.7.19

**Aug 21 2026**

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">For the best performance and stability on Windows deployments, use Runtime Manager agent 2.7.4 and later.</td></tr></tbody></table>

### Fixed Issues

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The <code>io.netty</code> dependency is upgraded to 4.2.17.Final to address CVE vulnerabilities.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-23716580, W-3300013</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The <code>bouncycastle</code> dependency is upgraded to 1.85 to address CVE vulnerabilities.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-23716580, W-3300013</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The <code>jackson-databind</code> dependency is upgraded to 2.22.2 to address CVE vulnerabilities.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-3300013</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The <code>wire-runtime</code> dependency is upgraded to 6.4.1 to address CVE vulnerabilities.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-23716580</p></td>
</tr>
</tbody>
</table>

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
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
<p>Mule runtime engine</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>This Runtime Manager agent version is compatible with Mule 4.9.16+ for FIPS-140-3 and 4.11.3+ for TLS 1.3 support.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Java</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>JRE/JDK 1.8.0, JDK 11, and JDK 17 (4.6.x and later).</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>OS</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>MacOS 10.11.x, HP-UX 11i V3, AIX 7.2, Windows 2016 Server, Windows 10, Solaris 11.3, RHEL 9, and Ubuntu Server 20.04.</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#2-7-18)2.7.18

**Jul 29 2026**

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">For the best performance and stability on Windows deployments, use Runtime Manager agent 2.7.4 and later.</td></tr></tbody></table>

### Fixed Issues

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">A new REST endpoint now provides deployment status reporting used by CloudHub 1.0 runtimes.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-23438297</p></td>
</tr>
</tbody>
</table>

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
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
<p>Mule runtime engine</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>This Runtime Manager agent version is compatible with Mule 4.9.16+ for FIPS-140-3 and 4.11.3+ for TLS 1.3 support.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Java</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>JRE/JDK 1.8.0, JDK 11, and JDK 17 (4.6.x and later).</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>OS</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>MacOS 10.11.x, HP-UX 11i V3, AIX 7.2, Windows 2016 Server, Windows 10, Solaris 11.3, RHEL 9, and Ubuntu Server 20.04.</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#2-7-17)2.7.17

**Jul 14 2026**

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">For the best performance and stability on Windows deployments, use Runtime Manager agent 2.7.4 and later.</td></tr></tbody></table>

### Fixed Issues

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The <code>jackson-core</code> dependency is upgraded to 2.22.0 to address CVE vulnerabilities.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-22806004, W-23037571</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The <code>log4j-core</code> dependency is upgraded to 2.26.1 to address CVE vulnerabilities.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-22939392</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The <code>wire-runtime-jvm</code> dependency is upgraded to 6.3.0 to address CVE vulnerabilities.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-21688020</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The <code>commons-configuration2</code> and <code>commons-io</code> dependencies are upgraded to 2.15.1 and 2.22.0 respectively to address CVE vulnerabilities.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-22806009</p></td>
</tr>
</tbody>
</table>

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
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
<p>Mule runtime engine</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>This Runtime Manager agent version is compatible with Mule 4.9.16+ for FIPS-140-3 and 4.11.3+ for TLS 1.3 support.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Java</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>JRE/JDK 1.8.0, JDK 11, and JDK 17 (4.6.x and later).</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>OS</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>MacOS 10.11.x, HP-UX 11i V3, AIX 7.2, Windows 2016 Server, Windows 10, Solaris 11.3, RHEL 9, and Ubuntu Server 20.04.</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#2-7-16)2.7.16

**Jun 17 2026**

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">For the best performance and stability on Windows deployments, use Runtime Manager agent 2.7.4 and later.</td></tr></tbody></table>

### Fixed Issues

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The ConfigurationWatcher no longer generates unnecessary error logs during a Mule upgrade.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-22734121</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The <code>amc_setup --encrypt</code> command now uses a strong cryptographic algorithm to encrypt <code>mule-agent.yaml</code>.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-22678184</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The <code>plexus-utils</code> dependency is upgraded to 4.0.3</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-22389904</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The <code>io.netty</code> dependency is upgraded to 4.2.15.Final</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-22389904</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The <code>async-http-client</code> dependency is upgraded to 2.15.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-22389904, W-22052914</p></td>
</tr>
</tbody>
</table>

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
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
<p>Mule runtime engine</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>This Runtime Manager agent version is compatible with Mule 4.9.16+ for FIPS-140-3 and 4.11.3+ for TLS 1.3 support.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Java</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>JRE/JDK 1.8.0, JDK 11, and JDK 17 (4.6.x and later).</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>OS</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>MacOS 10.11.x, HP-UX 11i V3, AIX 7.2, Windows 2016 Server, Windows 10, Solaris 11.3, RHEL 9, and Ubuntu Server 20.04.</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#2-7-15)2.7.15

**May 15 2026**

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">For the best performance and stability on Windows deployments, use Runtime Manager agent 2.7.4 and later.</td></tr></tbody></table>

### Fixed Issues

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The transitive <code>org.apache.avro</code> dependency is updated to address the CVE-2025-33042 vulnerability.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-21305070</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Startup failures due to version incompatibilities no longer occur.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-22389904</p></td>
</tr>
</tbody>
</table>

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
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
<p>Mule runtime engine</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>This Runtime Manager agent version is compatible with Mule 4.9.16+ for FIPS-140-3 and 4.11.3+ for TLS 1.3 support.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Java</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>JRE/JDK 1.8.0, JDK 11, and JDK 17 (4.6.x and later).</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>OS</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>MacOS 10.11.x, HP-UX 11i V3, AIX 7.2, Windows 2016 Server, Windows 10, Solaris 11.3, RHEL 9, and Ubuntu Server 20.04.</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#2-7-14)2.7.14

**May 1 2026**

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">For the best performance and stability on Windows deployments, use Runtime Manager agent 2.7.4 and later.</td></tr></tbody></table>

### Fixed Issues

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The <code>log4j</code> dependency is updated to address the CVE-2025-68161 vulnerability.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-22310570</p></td>
</tr>
</tbody>
</table>

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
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
<p>Mule runtime engine</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>This Runtime Manager agent version is compatible with Mule 4.9.16+ for FIPS-140-3 and 4.11.3+ for TLS 1.3 support.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Java</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>JRE/JDK 1.8.0, JDK 11, and JDK 17 (4.6.x and later).</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>OS</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>MacOS 10.11.x, HP-UX 11i V3, AIX 7.2, Windows 2016 Server, Windows 10, Solaris 11.3, RHEL 9, and Ubuntu Server 20.04.</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#2-7-13)2.7.13

**April 23 2026**

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">For the best performance and stability on Windows deployments, use Runtime Manager agent 2.7.4 and later.</td></tr></tbody></table>

### Fixed Issues

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">BouncyCastle bcprov-jdk15to18.jar is updated to resolve CVE-2026-5598 security vulnerability.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-22110728</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The UBB plugin is updated from version 1.0.9 to 1.1.0.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-22030519</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The non-FIPS Bouncy Castle library location is now adjusted for Mule Runtime Distribution.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-22143421</p></td>
</tr>
</tbody>
</table>

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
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
<p>Mule runtime engine</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>This Runtime Manager agent version is compatible with Mule 4.9.16+ for FIPS-140-3 and 4.11.3+ for TLS 1.3 support.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Java</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>JRE/JDK 1.8.0, JDK 11, and JDK 17 (4.6.x and later).</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>OS</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>MacOS 10.11.x, HP-UX 11i V3, AIX 7.2, Windows 2016 Server, Windows 10, Solaris 11.3, RHEL 9, and Ubuntu Server 20.04.</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#2-7-12)2.7.12

**April 06 2026**

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">For the best performance and stability on Windows deployments, use Runtime Manager agent 2.7.4 and later.</td></tr></tbody></table>

### Fixed Issues

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Runtime Manager agent supports FIPS-140-3 security model.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-21191356</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Runtime Manager agent supports TLS 1.3.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-19654603</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Runtime Manager agent now works with Bouncy Castle FIPS 2.x library.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-21716139</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The transitive <code>commons-beanutils</code> dependency is updated to address the CVE-2025-48734 vulnerability.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-21688021</p></td>
</tr>
</tbody>
</table>

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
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
<p>Mule</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>4.4.0-20221111 and later; 4.9.16 and later for FIPS-140-3; 4.11.3 and later for TLS 1.3 support</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Java</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>JRE/JDK 1.8.0, JDK 11, and JDK 17 (4.6.x and later).</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>OS</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>MacOS 10.11.x, HP-UX 11i V3, AIX 7.2, Windows 2016 Server, Windows 10, Solaris 11.3, RHEL 9, and Ubuntu Server 20.04.</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#2-7-11)2.7.11

**March 17 2026**

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">For the best performance and stability on Windows deployments, use Runtime Manager agent 2.7.4 and later.</td></tr></tbody></table>

### Fixed Issues

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The transitive <code>netty-codec-http</code> dependency is updated to address the CVE-2025-67735 vulnerability.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-21289678</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The transitive <code>bcpkix-jdk15to18</code> dependency is updated to address the CVE-2025-8916 vulnerability.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-21289678</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule Agent UBP plugin is updated to address the CVE-2025-48924 vulnerability.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-21289717</p></td>
</tr>
</tbody>
</table>

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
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
<p>Mule runtime engine</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>This Runtime Manager agent version is compatible with Mule 4.4.0-20221111 and later.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Java</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>JRE/JDK 1.8.0, JDK 11, and JDK 17 (4.6.x and later).</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>OS</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>MacOS 10.11.x, HP-UX 11i V3, AIX 7.2, Windows 2016 Server, Windows 10, Solaris 11.3, RHEL 9, and Ubuntu Server 20.04.</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#2-7-10)2.7.10

**January 10 2026**

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">For the best performance and stability on Windows deployments, use Runtime Manager agent 2.7.4 and later.</td></tr></tbody></table>

### Fixed Issues

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The transitive <code>jetty-server</code> dependency is updated to address the CVE-2024-8184 vulnerability.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-20525474</p></td>
</tr>
</tbody>
</table>

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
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
<p>Mule runtime engine</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>This Runtime Manager agent version is compatible with Mule 4.4.0-20221111 and later.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Java</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>JRE/JDK 1.8.0, JDK 11, and JDK 17 (4.6.x and later).</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>OS</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>MacOS 10.11.x, HP-UX 11i V3, AIX 7.2, Windows 2016 Server, Windows 10, Solaris 11.3, RHEL 9, and Ubuntu Server 20.04.</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#2-7-9)2.7.9

**December 4 2025**

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">For the best performance and stability on Windows deployments, use Runtime Manager agent 2.7.4 and later.</td></tr></tbody></table>

### Fixed Issues

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The transitive <code>netty-codec</code> dependency is updated to address the CVE-2025-58057 vulnerability.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-20142478</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The transitive <code>netty-codec-http</code> dependency is updated to address the CVE-2025-58056 vulnerability.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-201424798</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The transitive <code>org.glassfish.jersey.core:jersey-client</code> dependency is updated to address the CVE-2025-12383 vulnerability.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-20266857</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The Runtime Manager agent FIPS installation now works correctly on Windows machines with Java 11 or later.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-19842756</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The keepalive service now shuts down correctly when a Mule instance is deleted.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-13847247</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Keepalive messages from Runtime Manager Agent to Runtime Manager now include logging to help diagnose network issues.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-19721110</p></td>
</tr>
</tbody>
</table>

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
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
<p>Mule runtime engine</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>This Runtime Manager agent version is compatible with Mule 4.4.0-20221111 and later.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Java</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>JRE/JDK 1.8.0, JDK 11, and JDK 17 (4.6.x and later).</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>OS</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>MacOS 10.11.x, HP-UX 11i V3, AIX 7.2, Windows 2016 Server, Windows 10, Solaris 11.3, RHEL 9, and Ubuntu Server 20.04.</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#2-7-8)2.7.8

**October 24 2025**

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">For the best performance and stability on Windows deployments, use Runtime Manager agent 2.7.4 and later.</td></tr></tbody></table>

### Fixed Issues

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Runtime Manager agent logging is now enhanced to improve network diagnostics.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-19721110</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The Trace method now returns the correct HTTP status code.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-18751510</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The <code>mule-agent-ubb-module</code> dependency is updated to the latest version.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-19057569</p></td>
</tr>
</tbody>
</table>

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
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
<p>Mule runtime engine</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>This Runtime Manager agent version is compatible with Mule 4.4.0-20221111 and later.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Java</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>JRE/JDK 1.8.0, JDK 11, and JDK 17 (4.6.x and later).</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>OS</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>MacOS 10.11.x, HP-UX 11i V3, AIX 7.2, Windows 2016 Server, Windows 10, Solaris 11.3, RHEL 9, and Ubuntu Server 20.04.</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#2-7-7)2.7.7

**August 29 2025**

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">For the best performance and stability on Windows deployments, use Runtime Manager agent 2.7.4 and later.</td></tr></tbody></table>

### Fixed Issues

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Application JAR signature validation now works with Java 17.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-19247658</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Runtime Manager agent now reports JVM initial and maximum heap size metrics.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-19092305</p></td>
</tr>
</tbody>
</table>

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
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
<p>Mule runtime engine</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>This Runtime Manager agent version is compatible with Mule 4.4.0-20221111 and later.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Java</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>JRE/JDK 1.8.0, JDK 11, and JDK 17 (4.6.x and later).</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>OS</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>MacOS 10.11.x, HP-UX 11i V3, AIX 7.2, Windows 2016 Server, Windows 10, Solaris 11.3, RHEL 9, and Ubuntu Server 20.04.</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#2-7-6)2.7.6

**July 31 2025**

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">For the best performance and stability on Windows deployments, use Runtime Manager agent 2.7.4 and later.</td></tr></tbody></table>

### Fixed Issues

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">CloudHub 2.0 can now capture application events for pricing calculation.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-19013687</p></td>
</tr>
</tbody>
</table>

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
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
<p>Mule runtime engine</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>This Runtime Manager agent version is compatible with Mule 4.4.0-20221111 and later.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Java</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>JRE/JDK 1.8.0, JDK 11, and JDK 17 (4.6.x and later).</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>OS</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>MacOS 10.11.x, HP-UX 11i V3, AIX 7.2, Windows 2016 Server, Windows 10, Solaris 11.3, RHEL 9, and Ubuntu Server 20.04.</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#2-7-5)2.7.5

**June 20 2025**

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">For the best performance and stability on Windows deployments, use Runtime Manager agent 2.7.4 and later.</td></tr></tbody></table>

### Fixed Issues

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The transitive <code>commons-beanutils</code> dependency is updated to address the CVE-2025-48734 vulnerability.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-18679781</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The transitive <code>jetty-server</code> dependency is updated to address the CVE-2024-6763, CVE-2024-13009, and CVE-2024-8184  vulnerabilities.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-18665780</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Runtime Manager agent now works correctly in FIPS-configured PCE environments.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-18719047</p></td>
</tr>
</tbody>
</table>

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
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
<p>Mule runtime engine</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>This Runtime Manager agent version is compatible with Mule 4.4.0-20221111 and later.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Java</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>JRE/JDK 1.8.0, JDK 11, and JDK 17 (4.6.x and later).</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>OS</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>MacOS 10.11.x, HP-UX 11i V3, AIX 7.2, Windows 2016 Server, Windows 10, Solaris 11.3, RHEL 9, and Ubuntu Server 20.04.</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#2-7-4)2.7.4

**May 30 2025**

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">For the best performance and stability on Windows deployments, use Runtime Manager agent 2.7.4 and later.</td></tr></tbody></table>

### Fixed Issues

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The transitive <code>logback-core</code> dependency is updated to address the CVE-2024-12798 vulnerability.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-18220563</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Agents running only Windows OS are enhanced to avoid disk buffering issues.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-18623872</p></td>
</tr>
</tbody>
</table>

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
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
<p>Mule runtime engine</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>This Runtime Manager agent version is compatible with Mule 4.4.0-20221111 and later.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Java</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>JRE/JDK 1.8.0, JDK 11, and JDK 17 (4.6.x and later).</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>OS</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>MacOS 10.11.x, HP-UX 11i V3, AIX 7.2, Windows 2016 Server, Windows 10, Solaris 11.3, RHEL 9, and Ubuntu Server 20.04.</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#2-7-3)2.7.3

**April 4 2025**

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">For the best performance and stability on Windows deployments, use Runtime Manager agent 2.7.4 and later.</td></tr></tbody></table>

### Fixed Issues

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">All Spring Framework Dependencies in Runtime Manager agent have been removed.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-17818536</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Resolve Incorrect Transient Application Status Bug.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-17990784</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>commons.io</code> has been updated to resolve the CVE-2024-47554 security vulnerability.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-17776646</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>com.google.code.gson</code> has been updated to resolve the sonatype-2025-000535 security vulnerability.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-17896352</p></td>
</tr>
</tbody>
</table>

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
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
<p>Mule runtime engine</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>This Runtime Manager agent version is compatible with Mule 4.4.0-20221111 and later.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Java</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>JRE/JDK 1.8.0, JDK 11, and JDK 17 (4.6.x and later).</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>OS</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>MacOS 10.11.x, HP-UX 11i V3, AIX 7.2, Windows 2016 Server, Windows 10, Solaris 11.3, RHEL 9, and Ubuntu Server 20.04.</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#2-7-2)2.7.2

**March 25 2025**

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">For the best performance and stability on Windows deployments, use Runtime Manager agent 2.7.4 and later.</td></tr></tbody></table>

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">This Runtime Manager agent version 2.7.2 supports <code>keystore.type=FIPS</code> and <code>bouncycastle.fips.approved_only</code> mode for strong secure compliance.</td></tr></tbody></table>

### Fixed Issues

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">FIPS upgrade script <code>amc_setup</code> now detects the fips model automatically.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-14933954</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Runtime Manager agent now supports FIPS keystore.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-16597799</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Runtime Manager agent now honors all the ciphers in the cipher list in <code>tls-fips140-2.conf</code> file, some were getting ignored before.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-16359169</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The <code>io.netty:netty-handler</code> package is updated to fix the CVE-2025-24970 security vulnerability.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-17896363</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The <code>async-http-client</code> library is updated to fix the CVE-2024-53990 security vulnerability.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-17912724</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The configuration watcher now works as expected in Runtime Fabric on OpenShift.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-17507230</p></td>
</tr>
</tbody>
</table>

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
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
<p>Mule runtime engine</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>This Runtime Manager agent version is compatible with Mule 4.4.0-20221111 and later.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Java</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>JRE/JDK 1.8.0, JDK 11, and JDK 17 (4.6.x and later).</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>OS</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>MacOS 10.11.x, HP-UX 11i V3, AIX 7.2, Windows 2016 Server, Windows 10, Solaris 11.3, RHEL 9, and Ubuntu Server 20.04.</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#2-7-1)2.7.1

**March 14 2025**

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">For the best performance and stability on Windows deployments, use Runtime Manager agent 2.7.4 and later.</td></tr></tbody></table>

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">Before upgrading to Runtime Manager agent 2.7.1, review the upgrade requirement below.</td></tr></tbody></table>

### Fixed Issues

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Runtime manager agent upgrade now works correctly in FIPS configured environments.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-17866706</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Runtime manager agent startup now works correctly in FIPS configured environments.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-17937015</p></td>
</tr>
</tbody>
</table>

### Upgrade

If FIPS has been enabled, ensure the upgrade is run using the command: `amc_setup -U --fips`.

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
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
<p>Mule runtime engine</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>This Runtime Manager agent version is compatible with Mule 4.4.0-20221111 and later.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Java</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>JRE/JDK 1.8.0, JDK 11, and JDK 17 (4.6.x and later).</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>OS</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>MacOS 10.11.x, HP-UX 11i V3, AIX 7.2, Windows 2016 Server, Windows 10, Solaris 11.3, RHEL 9, and Ubuntu Server 20.04.</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#2-7-0)2.7.0

**February 17 2025**

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">For the best performance and stability on Windows deployments, use Runtime Manager agent 2.7.4 and later.</td></tr></tbody></table>

### What’s New

Runtime Manager agent 2.7.0 introduces these enhancements:

- Ability to capture flow and message metrics is now available.
- Certificates are now renewed during Runtime Manager agent upgrades.

### Fixed Issues

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The DiskBuffer integration no longer prevents Runtime Manager agent from starting up.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-17292380</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>io.netty</code> dependency has been upgraded to 4.1.115.Final.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-16918281</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Insights are now displayed for customers' Mule runtime.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-16462759</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Ingress Gateway is now supported in Hyperforce.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-16899987</p></td>
</tr>
</tbody>
</table>

### Compatibility

<table><tbody><tr><td class="icon"><i class="fa icon-important" title="Important"></i></td><td class="content">This Runtime Manager agent version is compatible with all HSA flavors, including GovCloud and PCE. However, FIPS is not certified in this version. If you need to enable FIPS, we recommend skipping this version.</td></tr></tbody></table>

### [](#upgrade-requirements)Upgrade Requirements

Before installing or upgrading to Runtime Manager agent 2.7.0, review the updated network configuration requirements on [Ports](https://docs.mulesoft.com/jp/runtime-manager/rtm-agent-allowlists#ports) and [Dynamics IP Addresses](https://docs.mulesoft.com/jp/runtime-manager/rtm-agent-allowlists#dynamic-ip-addresses).

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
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
<p>Mule runtime engine</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>This Runtime Manager agent version is compatible with Mule 4.4.0-20221111 and later.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Java</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>JRE/JDK 1.8.0, JDK 11, and JDK 17 (4.6.x and later).</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>OS</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>MacOS 10.11.x, HP-UX 11i V3, AIX 7.2, Windows 2016 Server, Windows 10, Solaris 11.3, RHEL 9, and Ubuntu Server 20.04.</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#see-also)See Also

- [Known Issues](https://help.salesforce.com/s/issues)