---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: b4f2c29ad6510919197c9c15c857a5d3d330763d560c017e2665e2abe492058e
title: Anypoint Platform Command-Line Interface 4.x Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/cli/anypoint-platform-cli-4.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/cli/anypoint-platform-cli-4
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 81be60e71fbc88014dce1b05db915aac6ff7c73358fdc5c66d10e0557186dc9a
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# Anypoint Platform Command-Line Interface 4.x Release Notes

## [](#1-6-28)1.6.28

**October 13, 2026**

### What’s New

- `api-mgr upstream list` now returns upstream objects in JSON format when using `--output json`.
- Basic endpoint creation with `--type raml` now preserves the endpoint type as RAML. RAML is still mapped to `rest-api` when creating an API with `--withProxy`.

## [](#1-6-27)1.6.27

**August 24, 2026**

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
<p>The DX Mule plugin dependency is upgraded to address several reported security vulnerabilities in bundled Java JARs and npm dependencies.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23852828</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-6-26)1.6.26

**July 29, 2026**

### What’s New

- The `dx:mule:describe-connector` command now supports describing private and custom connectors published to your organization’s Anypoint Exchange. Connected App credentials configured via `anypoint-cli-v4 conf` are automatically used to authenticate with Exchange when resolving the connector artifact.
- You can now download a JDK using the new `dx:mule:jdk:download` command, which automatically detects your OS and architecture and downloads the latest version by default.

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
<p>The Governance plugin is upgraded to address a reported security vulnerability.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23086228</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <code>minimatch</code> dependency in the Design Center plugin is upgraded to address a reported security vulnerability.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21680716</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-6-25)1.6.25

**July 8, 2026**

### What’s New

- New `governance:ruleset` commands are added to author governance rulesets locally, without a network connection or APB dependency. For more information, see the [API Governance Command Documentation](https://docs.mulesoft.com/jp/anypoint-cli/latest/api-governance).
- The `amf` metadata domain is renamed to `api-spec` in the ruleset authoring commands. If you used `--domain amf` to filter classes, use `--domain api-spec` instead.
- The `api-instance` metadata domain is removed from ruleset authoring. This domain and its related types are no longer targetable when authoring rulesets.

## [](#1-6-23)1.6.23

**June 24, 2026**

### What’s New

- You can now create Mule projects from Anypoint Exchange templates or local template files using the new `dx:mule:project:create` command flags:
    
    - `--template-asset <groupId:assetId:version>` — Creates a project from an Anypoint Exchange template.
    - `--template-file <path>` — Creates a project from a local `.jar` or `.zip` template file.
    - `--asset-type template|example` — Specifies the Maven classifier when downloading from Exchange.
    - `--skip-environment` — Bypasses environment resolution for local template flows that don’t require an Anypoint API call.
- Consumers of the `anypoint-cli-core-library` can now customize the `User-Agent` header value sent in HTTP requests. If no custom value is provided, the default `Anypoint-CLI/<version>` is used to ensure backward compatibility.
- The Anypoint CLI Exchange plugin npm package has been renamed to `mulesoft-anypoint-cli-exchange-plugin`.
    
    If you’re using the former package name (`anypoint-cli-exchange-plugin`), update your `package.json` to use the new package name. The old package name no longer receives updates.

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
<p>The 200 MB upload limit in <code>anypoint-cli-core-library</code> that caused <code>ERR_FR_MAX_BODY_LENGTH_EXCEEDED</code> errors when uploading assets larger than 200 MB is increased.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23086435</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-6-22)1.6.22

**June 4, 2026**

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
<p>The <code>minimatch</code> transitive dependency is upgraded to address reported security vulnerabilities.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22309904</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The DX Mule plugin dependency is upgraded to address a reported security vulnerability.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22587408</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-6-21)1.6.21

**May 19, 2026**

### What’s New

- The DX Mule plugin is added to manage Mule runtimes, scaffold Mule projects, and introspect connector metadata from the command line. For more information, see the [anypoint-cli::dx-mule.adoc](#anypoint-cli::dx-mule.adoc).

## [](#1-6-20)1.6.20

**May 13, 2026**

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
<p>CloudHub 2.0 application updates using <code>runtime-mgr:application:modify</code> no longer reset ingress settings when no HTTP flags are provided. The CLI now omits <code>deploymentSettings.http</code> unless at least one HTTP-related flag is explicitly passed.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-20365627</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Using <code>runtime-mgr:application:modify</code> with <code>--publicEndpoints</code> now correctly controls default public URL generation for CloudHub 2.0 applications by setting <code>generateDefaultPublicUrl</code> when appropriate.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-20365627</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-6-19)1.6.19

**May 6, 2026**

### What’s New

- The Anypoint CLI Governance plugin 1.0.19. npm package name is now `mulesoft-anypoint-cli-governance-plugin`.
    
    If you’re using the former package name (`anypoint-cli-governance-plugin`), update your `package.json` to use the new package name. The old package name no longer receives updates. See [Migrate to the New Governance Plugin Package Name](https://docs.mulesoft.com/jp/anypoint-cli/latest/install#migrate-governance-plugin).
- Validation reports now include source information by default with accurate file, line, and column locations for each governance violation.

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
<p>The AJV dependency is upgraded to 6.14.0 to address reported security vulnerabilities.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-19028240</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Error messages now provide helpful information when validating rulesets with unsupported file extensions.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22139481</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Exchange asset downloads via S3 signed URLs no longer fail with <code>403 Forbidden</code> errors.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22139481</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-6-18)1.6.18

**April 15, 2026**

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
<p>The Design Center plugin now functions correctly after resolving an internal reference issue.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21665505</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-6-17)1.6.17

**April 6, 2026**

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
<p>Design Center projects that use connected apps with the <code>client_credentials</code> grant type can now be published to Exchange using Anypoint CLI.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21343761</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Publishing Design Center projects with connected app authentication no longer returns a 404 error.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21720296</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Design Center now correctly handles GitHub-synced projects when publishing through Anypoint CLI.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21621786</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-6-16)1.6.16

**February 2, 2026**

### What’s New

- You can now use the new `api-mgr:client-provider:list-importable` command to list client applications that can be imported from client providers in API Manager.
- You can now use the new `api-mgr:application:import` command to import client applications from client providers into API Manager.
- You can now use the new `api-mgr:application:possible-owners-list` command to list possible owners for client applications.
- You can now use the new `api-mgr:application:add-owner` command to add an owner to a client application.
- The `anypoint-cli-v4` library is renamed to `anypoint-cli-v4-public`.
    
    Use `npm i anypoint-cli-v4-public` instead of `npm i anypoint-cli-v4`.

## [](#1-6-15)1.6.15

**January 16, 2026**

### What’s New

- The Anypoint CLI Agent Fabric plugin npm package has been renamed to `mulesoft-anypoint-cli-agent-fabric-plugin`.
    
    If you previously installed the plugin using the former package name, installing the new package results in an `npm error EEXIST: file already exists` error because both packages share the same command alias.
    
    To resolve this issue, reinstall the plugin using the `--force` flag to overwrite the existing alias: `npm i mulesoft-anypoint-cli-agent-fabric-plugin --force`

## [](#1-6-14)1.6.14

**November 14, 2025**

### What’s New

- The runtime manager plugin now includes support for Managed Omni Gateway operations.

## [](#1-6-13)1.6.13

**November 10, 2025**

### What’s New

- You can now use the `api-mgr:api:manage` command to work with server endpoint types.
- You can now use the `api-mgr:api:manage` command with the `--groupId` flag to create an API instance using a specification from a different business group.

## [](#1-6-12)1.6.12

**October 11, 2025**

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
<p>Concurrency race conditions that occurred when commands were run in parallel or in quick succession have been resolved.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-19025514</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-6-11)1.6.11

**October 3, 2025**

### What’s New

The Agent Fabric plugin is added to create, build, publish, and deploy agent networks. For more information, see the [Agent Fabric for CLI documentation](#anypoint-cli::agent-fabric.adoc).

## [](#1-6-10)1.6.10

**July 14, 2025**

### What’s New

- You can now use the new `api-mgr:policy:order` command to retrieve or update the policy order for an API instance.
- You can now use the new `api-mgr:upstream:bulk-edit` command to edit the TLS context for all upstreams of an API instance.

## [](#1-6-6)1.6.6

**June 5, 2025**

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
<p>You can now successfully authenticate using the proxy.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-17710058</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-6-5)1.6.5

**May 15, 2025**

### What’s New

- You can now use the `--config` flag on the `api-mgr:policy:apply` command to apply `jwtExpression` JWT policies.

## [](#1-6-4)1.6.4

**May 12, 2025**

### What’s New

- You can now use the new `--version` and `--format` flags on the `designcenter:project:create` command.
- You can now specify OAS format when using the `--type` flag on the `designcenter:project:create` command

## [](#1-6-3)1.6.3

**March 15, 2025**

### What’s New

- You can now use the `api-mgr:api:deploy` command to deploy API instances to managed Flex Gateways.
- You can now use the `--routing` flag on the `api-mgr:api:edit` command to configure upstreams to API instances.
- You can now use the `--upstreamId` flag on the `api-mgr:policy:apply` command to configure outbound policies.

## [](#1-6-2)1.6.2

**November 7, 2024**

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
<p>You can now successfully authenticate using the proxy.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-17029367</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>You can now successfully authenticate using MFA environments.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-16953543</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>You can now successfully authenticate using the HTTP proxy.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-16452550</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-6-1)1.6.1

**October 14, 2024**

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
<p>You can now use the <code>exchange:asset:download</code> command without getting an <code>ERR_BAD_REQUEST</code> error message.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-16952385</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-6-0)1.6.0

**October 3, 2024**

### What’s New

- You can now use the `--status` flag on the `designcenter:project:publish` command.
- Certain dependencies are updated to improve security.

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
<p>The connected app token now works as expected.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-16239175</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-5-8)1.5.8

**July 25, 2024**

### What’s New

- Certain dependencies are updated to improve security.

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
<p>An endpoint <code>defaultSslEndpoint</code> is now automatically provided in CloudHub commands.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-15453317</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>You can now use the <code>governance:ruleset:clone</code> command without cloning the rulesets from the original severity.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-16225975</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-5-7)1.5.7

**June 27, 2024**

### What’s New

- You can now use the `--output` flag on all API Manager commands.
- The CloudHub plugin is updated to accept 8 and 16 vCores.
- You can now use the `--configFile` flag on the `api-mgr:policy:edit` command.
- You now get an error message specifying details if the `api-mgr:policy:apply` command fails.

## [](#1-5-6)1.5.6

**April 25, 2024**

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
<p>You can now publish Mule applications with the <code>exchange:asset:upload</code> command successfully.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-15279240</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>You can now use the <code>--releaseChannel</code>, <code>--publicEndpoints</code>, and <code>--javaVersion</code> flags on CloudHub 2.0 commands.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-15227119, W-15227226</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>You can now use the <code>--pageSize</code> flag on the <code>designcenter:project:list</code> command.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-15303243</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-5-5)1.5.5

**March 15, 2024**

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
<p>You can now successfully use API Designer commands.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-15263849</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-5-2)1.5.2

**February 29, 2024**

### What’s New

- The runtime version is now upgraded to 4.6.0.
- New deployments for CloudHub 2.0 and Anypoint Runtime Fabric are now supported.

## [](#1-5-1)1.5.1

**February 7, 2024**

### What’s New

- New `--releaseChannel`, `--javaVersion` flags for Cloudhub commands are added. For more information, see [Cloudhub](https://docs.mulesoft.com/jp/anypoint-cli/latest/cloudhub-apps).

## [](#1-5-0)1.5.0

**February 6, 2024**

### What’s New

- The new Secrets Manager plugin is added to manage secrets and secret groups. For more information see the [Secrets Manager documentation](#anypoint-cli::secrets-manager.adoc).
- New `--releaseChannel`, `--javaVersion` flags for Cloudhub 2.0 commands are added. For more information, see [Cloudhub 2.0 Commands](https://docs.mulesoft.com/jp/anypoint-cli/latest/cloudhub2-apps).
- Errors are now tracked for better support.

## [](#1-4-4)1.4.4

**January 18, 2024**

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
<p>You now see an authentication header when making a request.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14838539</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-4-3)1.4.3

**January 15, 2024**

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
<p>You now download the <code>exchange_module</code> folder when using the <code>designcenter:project:download</code> command</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14581414</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>You no longer get a 429 error message when doing multiple requests.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14667994</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-4-2)1.4.2

**December 1, 2023**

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
<p>You can now use GraphQL commands without getting empty responses.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14588742</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-4-0)1.4.0

**October 25, 2023**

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
<p>You can now use certificates without getting an <strong>Unsafe Legacy Renegotiation</strong> error message.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14147387</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>You can now render reports for Governance projects.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14274588</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>You can now successfully use the <code>--fragment-type</code> flag  with Design Center commands.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14153380</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-3-0)1.3.0

**September 27,2023**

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
<p>You can now use the <code>designcenter:project:create command</code> for RAML and RAML-fragment types projects without getting a <code>status code 500</code> error.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13999860</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>You can now successfully use the <code>designcenter:project:download</code> command to download exchange dependencies.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14058134</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-2-9)1.2.9

**August 9, 2023**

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
<p>You can now use the <code>--output</code> option with the <code>runtime-mgr:application:describe</code> command to specify the <code>json</code> response format.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13813626</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-2-8)1.2.8

**July 26, 2023**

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
<p>You can now upload <code>ruleset.yaml</code> files when using the <code>governance:api:validate</code> command.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13701374</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-2-7)1.2.7

**June 14, 2023**

### What’s New

- You can now use the new `--secureProperty` flag to set encrypted properties on `runtime-mgr application modify` and `runtime-mgr application deploy` commands.

## [](#1-2-6)1.2.6

**May 31, 2023**

- Certain dependencies are updated to improve functionality.

<table><tbody><tr><td class="icon"><i class="fa icon-warning" title="Warning"></i></td><td class="content">Anypoint CLI versions 1.0.0 to 1.2.5 use old dependencies that do not work at the moment.</td></tr></tbody></table>

## [](#1-2-5)1.2.5

**May 17, 2023**

### What’s New

- You can now use objectStoreV2 flags on Cloudhub commands. For more information, see [Cloudhub](https://docs.mulesoft.com/jp/anypoint-cli/latest/cloudhub-apps) and [Cloudhub 2.0 Commands](https://docs.mulesoft.com/jp/anypoint-cli/latest/cloudhub2-apps).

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
<p>You can now use <code>true</code> and <code>false</code> boolean flags.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13135940</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>You now see descriptions for ruleset error messages.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-11124216</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-2-4)1.2.4

**May 3, 2023**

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
<p>You no longer get an error message when using the <code>ANYPOINT_CERTIFICATE</code> environment variable.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12976257</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-2-3)1.2.3

**April 14, 2023**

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
<p>Governance commands now work as expected.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13038510</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-2-2)1.2.2

**April 5, 2023**

### What’s New

For the Anypoint API Manager CLI:

- The `api-mgr:api:deploy` command can deploy Flex Gateway APIs and APIs created using the UI.
- The `api-mgr:api:redeploy` command can redeploy Flex Gateway APIs.
- The `api-mgr:api:describe` command includes the API type and deployment target ID in the description.
- The `api-mgr:api:delete` command undeploys deployed APIs before deleting.
- The `api-mgr:api:edit` command supports Flex Gateway APIs and redeploys the edited API if it was previously deployed.
- The `api-mgr:api:manage` command supports Flex Gateway APIs.
- You can add TLS configuration for Flex Gateway APIs using the `api-mgr:api:manage` and `api-mgr:api:edit` commands.

For more information, see [API Manager Commands](https://docs.mulesoft.com/jp/anypoint-cli/latest/api-mgr).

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
<p>The <code>api-mgr:api:download-proxy</code> command now works as expected.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12221664</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <code>governance:api:validate</code> command now works as expected and no longer shows the incorrect error <code>TypeError: global.<em>AMF</em>terminateValidator is not a function</code>.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12266732</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>You can now use the <code>governance:api:inspect</code> command with Windows paths.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12120881</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <code>governance:profile:create</code> and <code>governance:profile:update</code> option to configure notifications now works as documented.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12651115</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-2-1)1.2.1

**March 8, 2023**

### What’s New

- You can now install the `<cli> autocomplete` plugin to generate autocomplete files. Use tab to use the autocomplete feature.
- You can now authenticate with the new environment variable `ANYPOINT_CERTIFICATE`. This variable adds CAcert certificates to Anypoint CLI.

## [](#1-2-0)1.2.0

**February 22,2023**

### What’s New

- You can now search by organization ID when using the `account:business-group:describe` command.
- You can now use the `--output` flag when using the `runtime-mgr:application:list` command.
- You can now write all commands separated by spaces instead of colons (for example: `runtime-mgr:application:list` can also be `runtime-mgr application list`).

## [](#1-1-1)1.1.1

**February 8, 2023**

### What’s New

- You can now use the new optional `--timeout` flag when using the `runtime-mgr:cloudhub-application:deploy` command.
- You can now use the `--fragmentType` flag of the `designcenter:project:create` command to select `oas-components` and `json-schema` fragment types.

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
<p>The <code>certificateName</code> flag is now optional on Cloudhub dedicated load balancer commands.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12289516</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>You can now use the <code>--categories</code> flag while using the <code>exchange:asset:upload</code> command.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12385831</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Your password is now obfuscated when stored in your credentials file.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12397848</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>You can now use the <code>artifactid</code> and <code>runtimeVersion</code> flags when using the <code>runetime-mgr:application:modify</code> command.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12438267</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <code>api-mgr:api:deploy</code> command now works as expected.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12475213</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>You can now edit an API specification that is published using the <code>designcenter:project:publish</code> command in Exchange</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12230497</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-1-0)1.1.0

**January 11, 2023**

### What’s New

- The new API Governance plugin is added to apply governance rules to your APIs. For more information see the [API Governance Command Documentation](https://docs.mulesoft.com/jp/anypoint-cli/latest/api-governance).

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
<p>The <code>api-mgr:api:manage</code> command now works as expected.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12128681</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <code>runtime-mgr:cloudhub-application:copy</code> command now works as expected.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12165914</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>You can now use the <code>runtime-mgr:cloudhub-application:copy</code> command with targets with static IPs.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12167960</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>You can now use the <code>api-mgr:api:describe</code> command with deployment target IDs from Hybrid, Flex, and Runtime Fabric APIs.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12221558</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>You can now use the <code>--categories</code> flag while using the <code>exchange:asset:upload</code> and <code>exchange:asset.mutableDataUpload</code> commands.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12270382</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-0-3)1.0.3

**November 29, 2022**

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
<p>You can now use the <code>cloudhub-application:copy</code> command without deleting the application that you copy.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-11584309</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <code>exchange:asset:uploadv2</code> command now works as expected.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12113687</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The MB value is now set to <code>1,048,576</code>.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12065146</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-0-2)1.0.2

**November 14, 2022**

### What’s New

- You can now use multi-factor authentication (MFA) by logging in through the browser.
- New CloudHub 2.0 commands are added for managing applications.

## [](#1-0-0)1.0.0

**October 13, 2022**

Mulesoft announces the release of Anypoint CLI 4.x.

Anypoint Platform CLI is a scripting and command-line tool for Anypoint Platform and Anypoint Platform Private Cloud Edition (Anypoint Platform PCE).

### What’s New

- New standardized CLI framework: OCLIF, aligned with all Salesforce products.
- New support for API Catalog.
- Individual plug-ins per each topic. This new architecture extends CLI functionality by delivering new plug-ins, and by fixing and updating each plug-in separately without updating the whole suite of CLI.

- Node JS v16+ is required.

To see how version 4.x differs from previous versions, see the [Anypoint CLI 4.x documentation](https://docs.mulesoft.com/jp/anypoint-cli/latest/diff-earlier-ver).

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">You can still download and use Anypoint CLI 3.x. The product will be available until it reaches its End Of Life, when extended support ends.</td></tr></tbody></table>

## [](#see-also)See Also

- [anypoint-cli::troubleshooting.adoc](#anypoint-cli::troubleshooting.adoc)
- [Known Issues](https://help.salesforce.com/s/issues)