---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 4e91478a5a8cb9a08be0d944634aa578573a83d5f66a174f104b6ddd4f2b8a70
title: Runtime Manager Agent 2.8.x Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/runtime-manager-agent/runtime-manager-agent-2.8.x-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/runtime-manager-agent/runtime-manager-agent-2.8.x-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 53a189fd2acf51d161766086bcfb371857f6a1bef46d1a3d1b260a3d71f958fc
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# Runtime Manager Agent 2.8.x Release Notes

## [](#2-8-8)2.8.8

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
<p>JDK 17 (4.6.x and later).</p>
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

## [](#2-8-7)2.8.7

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
<td class="tableblock halign-left valign-top"><p class="tableblock">The <code>guava</code> dependency is upgraded to 33.7.2-android to address reported security vulnerabilities.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-3300013</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The <code>bouncycastle</code> dependency is upgraded to 1.87 to address reported security vulnerabilities.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-3300013</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The <code>jetty</code> dependency is upgraded to 12.1.15 to address reported security vulnerabilities.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-3300013</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The <code>jackson-databind</code> dependency is upgraded to 2.23.0 to address reported security vulnerabilities.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-3300013</p></td>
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
<p>JDK 17 (4.6.x and later).</p>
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

## [](#2-8-6)2.8.6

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
<td class="tableblock halign-left valign-top"><p class="tableblock">The UBB plugin is upgraded from 1.1.6 to 1.1.7.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-24532077</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The <code>async-http-client</code> dependency is upgraded to 2.16.1 to address reported security vulnerabilities.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-24453076</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The <code>jetty</code> dependency is upgraded to 12.1.13 to address reported security vulnerabilities.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-3300013</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The <code>guava</code> dependency is upgraded to 33.4.2-android to address reported security vulnerabilities.</p></td>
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
<p>JDK 17 (4.6.x and later).</p>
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

## [](#2-8-5)2.8.5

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
<td class="tableblock halign-left valign-top"><p class="tableblock">The agent logging endpoint now deserializes artifact and scope logging configurations correctly on Java 25, preventing unknown runtime status and log-level failures.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-24110885</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The agent now injects the Tooling Service correctly in Mule 4.12.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-22692660</p></td>
</tr>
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
<td class="tableblock halign-left valign-top"><p class="tableblock">The deployment operation status tracking API introduced in Runtime Manager agent 2.8.3 is removed.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-23438297</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The UBB plugin is upgraded from 1.1.4 to 1.1.6.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-24048672, W-24276290</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The <code>avro</code> dependency is upgraded to 1.12.1 to address reported security vulnerabilities.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-3300013</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The <code>plexus-utils</code> dependency is upgraded to 4.1.0 to address reported security vulnerabilities.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-3300013</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The <code>snakeyaml</code> dependency is upgraded to 2.4 to address reported security vulnerabilities.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-3300013</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The <code>io.netty</code> dependency is upgraded to 4.2.18.Final to address reported security vulnerabilities.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-3300013</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The <code>jackson-databind</code> dependency is upgraded to 2.22.3 to address reported security vulnerabilities.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-3300013</p></td>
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
<p>JDK 17 (4.6.x and later).</p>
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

## [](#2-8-4)2.8.4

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
<td class="tableblock halign-left valign-top"><p class="tableblock">The <code>jetty</code> dependency is upgraded to 12.1.12 to address CVE vulnerabilities.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-23716580</p></td>
</tr>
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
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The <code>commons-lang</code> (v2) dependency is replaced by <code>commons-lang3</code> to address CVE vulnerabilities.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-23564887</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The <code>jsendnsca</code> dependency is upgraded to 2.2.0 to remove the transitive end-of-life <code>commons-lang(v2)</code> dependency.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-23564887</p></td>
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
<p>JDK 17 (4.6.x and later).</p>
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

## [](#2-8-3)2.8.3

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Fix Jetty 12 connection issue.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-23427722</p></td>
</tr>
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
<p>JDK 17 (4.6.x and later).</p>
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

## [](#2-8-2)2.8.2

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
<p>JDK 17 (4.6.x and later).</p>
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

## [](#2-8-1)2.8.1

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

## [](#2-8-0)2.8.0

**June 9 2026**

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">Runtime Manager agent 2.8.0 and later is compatible only with JDK 17 and requires Runtime Manager 4.9.0 and later.</td></tr></tbody></table>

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
<td class="tableblock halign-left valign-top"><p class="tableblock">The Jetty HTTP library is updated to address CVE-2026-2332.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-22391892</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The Jetty library is upgraded to version 12.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-22203900</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Runtime Manager agent now compiles and packages with Java 17.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-22163115</p></td>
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
<p>This Runtime Manager agent version is compatible with Mule 4.9.16 and later for FIPS 140-3 and Mule 4.11.3 and later for TLS 1.3 support.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Java</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>JDK 17 (4.6.x and later).</p>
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