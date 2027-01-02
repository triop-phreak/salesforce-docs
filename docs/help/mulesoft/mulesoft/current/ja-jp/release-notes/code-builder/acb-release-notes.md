---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 1fe03e6a6d8e555a63ec461de55db42577958a9aca92164092f27cac12fbfb22
title: Anypoint Code Builder Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/code-builder/acb-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/code-builder/acb-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 55bae95dd0453a3b1d6e1b2a6f937aa0307dd6a6ef6fa59eb08abdcf1936108d
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# Anypoint Code Builder Release Notes

**進行中のベータリリース**​: **クラウド IDE は進行中のベータリリースです**​。ベータ状態での Anypoint Code Builder の使用には、IDE で入手できる、該当するベータサービス契約条件が適用されます。

Use the Anypoint Code Builder integrated development environment (IDE) for your API designs, implementations, and integration development. Work locally with Anypoint Code Builder for Desktop on Microsoft Visual Studio Code (VS Code) or from your browser with Anypoint Code Builder on Anypoint Platform. The IDEs support the development lifecycle:

- API specification design (AsyncAPI, gRPC, OAS, and RAML), a mocking service for testing, source control, and publication to Anypoint Exchange
- API implementation features for importing supported API specifications (AsyncAPI, GraphQL, gRPC, OAS, and RAML) and autogenerating interfaces (scaffolding) for flows and error handlers within a Mule application
- Integration development to connect systems, transform data to required formats, and provide business logic to manage messages and events programmatically within a Mule application

## [](#december-4-2026)December 4, 2026

Anypoint Code Builder releases this version in the Anypoint Extension Pack.

- Extension pack version: 1.29.1
    
    To use this extension pack, see [Set up Anypoint Code Builder](https://docs.mulesoft.com/anypoint-code-builder/start-acb#set-up-desktop).

To learn about hardware and storage requirements, see [Anypoint Code Builder Hardware and Storage Requirements](https://docs.mulesoft.com/anypoint-code-builder/start-acb#hardware-storage-requirements).

For extension versions, see the [Change Log](https://marketplace.visualstudio.com/items/salesforce.mule-dx-extension-pack/changelog) in the VS Code Marketplace.

For more information, see [Compatibility](#compatibility).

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
<p>On Windows, the terminal that runs the Mule server now lets you scroll and select text while the server is running.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-25005922</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#november-16-2026)November 16, 2026

Anypoint Code Builder releases this version in the Anypoint Extension Pack.

- Extension pack version: 1.29.0
    
    To use this extension pack, see [Set up Anypoint Code Builder](https://docs.mulesoft.com/anypoint-code-builder/start-acb#set-up-desktop).

To learn about hardware and storage requirements, see [Anypoint Code Builder Hardware and Storage Requirements](https://docs.mulesoft.com/anypoint-code-builder/start-acb#hardware-storage-requirements).

For extension versions, see the [Change Log](https://marketplace.visualstudio.com/items/salesforce.mule-dx-extension-pack/changelog) in the VS Code Marketplace.

For more information, see [Compatibility](#compatibility).

### [](#features-november-16-2026)What’s New

This release introduces these features.

- [Support for OAS 3.2 API Specifications](#support-for-oas-3-2-november-16-2026)
- [Support for Hyperforce in the Brazil Region](#support-for-hyperforce-brazil-november-16-2026)

### [](#support-for-oas-3-2-november-16-2026)Support for OAS 3.2 API Specifications

Anypoint Code Builder now supports OpenAPI Specification (OAS) 3.2, so you can create, edit, and validate API specifications in YAML or JSON, reference fragments with `$ref`, and publish the specifications to Anypoint Exchange. Scaffold OAS 3.2 specifications with Mule runtime 4.13 or later.

For more information, see [Supported Languages for API Specs](https://docs.mulesoft.com/anypoint-code-builder/des-designing-api-specs#supported-spec-languages).

### [](#support-for-hyperforce-brazil-november-16-2026)Support for Hyperforce in the Brazil Region

Anypoint Code Builder now supports the [Brazil Cloud](https://br1.platform.mulesoft.com) control plane of Anypoint Platform. For more information about Anypoint Platform availability on control planes, see [Cloud Hosts](https://docs.mulesoft.com/anypoint-code-builder/#us-eu-clouds).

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
<p>The <strong>Transformation Builder</strong> now evaluates simple mappings without spurious errors, keeps variable names and DataWeave expressions, and no longer increases memory use while you edit.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23787844</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>A DataWeave expression for a connector parameter is kept when you switch between Expression mode and Key/value pair mode.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23940459</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>Project Properties</strong> now identifies an imported dependency that contains flows, and shows the type of the Import element.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23990257</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>DataWeave no longer reports incorrect auto-coercing warnings when an expression reads attributes through <code>message.attributes</code>.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24310777</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>Test Connection</strong> for a global element now succeeds when the project contains unrelated configuration errors.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24311506</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The canvas now pastes a copied Batch Step into a Batch Job.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24345329</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The MUnit canvas now pastes a copied component into a test.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24459143</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>Project Properties</strong> keeps the custom metadata example-file association after you close and reopen the panel.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24512797</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Anypoint Code Builder now resolves a <code>${mule.key}</code> placeholder in a secure-properties configuration when the encryption key is supplied outside the project.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24544226</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <code>upgrade-mule-app</code> skill now passes Anypoint Code Builder Maven settings to the Maven commands it runs.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24546981</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Creating an Auto Discovery global element now adds its XML with the other global elements at the top of the file.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24547768</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>Global Elements</strong> now shows the Auto Discovery name, and the XML includes <code>doc:name</code>.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24555123</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Canvas edits now preserve custom formatting in the Mule configuration XML, including blank lines and namespace layout.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24564923</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>A project that references a parent POM with <code>relativePath</code> no longer reports fatal errors in <strong>Problems</strong> when the application builds and runs.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24571586</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>Implement an API</strong> now scaffolds a specification that references fragments in folders without reporting a missing Mule configuration file.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24571699</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The Flow Ref name list now includes flows from an imported Mule plugin when the plugin XML files are in subdirectories of the JAR.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24586882</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <code>upgrade-mule-app</code> skill now reports when the Anypoint CLI Mule plugin is older than version 1.2 before it describes a connector.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24595327</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>Implement an API</strong> now scaffolds a specification when another workspace folder contains a file at the same relative path as a schema reference.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24646205</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The Transform configuration panel now opens when a Transform Message contains an empty variables element from an Anypoint Studio project.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24683118</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Anypoint Code Builder on Private Cloud Edition no longer sends traffic to Monitoring Cloud.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24703983</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Anypoint Code Builder includes internal library updates to improve overall stability and reliability.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24754295</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#agent-network-improvements-november-16-2026)Agent Network Improvements

This release includes improvements for authoring and deploying agent networks for Agent Fabric. For more information, see the [Agent Fabric Release Notes](https://docs.mulesoft.com/jp/release-notes/agent-fabric/agent-fabric-release-notes).

## [](#october-26-2026)October 26, 2026

Anypoint Code Builder releases this version in the Anypoint Extension Pack.

- Extension pack version: 1.28.2
    
    To use this extension pack, see [Set up Anypoint Code Builder](https://docs.mulesoft.com/anypoint-code-builder/start-acb#set-up-desktop).

To learn about hardware and storage requirements, see [Anypoint Code Builder Hardware and Storage Requirements](https://docs.mulesoft.com/anypoint-code-builder/start-acb#hardware-storage-requirements).

For extension versions, see the [Change Log](https://marketplace.visualstudio.com/items/salesforce.mule-dx-extension-pack/changelog) in the VS Code Marketplace.

For more information, see [Compatibility](#compatibility).

### [](#features-october-26-2026)What’s New

This release introduces this feature.

- [Support for MuleSoft Government Cloud Plus](#support-for-government-cloud-plus-october-26-2026)

### [](#support-for-government-cloud-plus-october-26-2026)Support for MuleSoft Government Cloud Plus

Anypoint Code Builder now supports the [MuleSoft Government Cloud Plus](https://gprod1.platform.mulesoft.com) control plane of Anypoint Platform. For more information about Anypoint Platform availability on control planes, see [Cloud Hosts](https://docs.mulesoft.com/anypoint-code-builder/#us-eu-clouds).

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
<p>Anypoint Code Builder includes internal library updates to improve overall stability and reliability.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24628792</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#october-23-2026)October 23, 2026

Anypoint Code Builder releases this version in the Anypoint Extension Pack.

- Extension pack version: 1.28.1
    
    To use this extension pack, see [Set up Anypoint Code Builder](https://docs.mulesoft.com/anypoint-code-builder/start-acb#set-up-desktop).

To learn about hardware and storage requirements, see [Anypoint Code Builder Hardware and Storage Requirements](https://docs.mulesoft.com/anypoint-code-builder/start-acb#hardware-storage-requirements).

For extension versions, see the [Change Log](https://marketplace.visualstudio.com/items/salesforce.mule-dx-extension-pack/changelog) in the VS Code Marketplace.

For more information, see [Compatibility](#compatibility).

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
<p><strong>Global Elements</strong> now shows required external libraries as expected when those libraries are defined on the connector configuration, such as Spring Config.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24612980</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Anypoint Code Builder updates its OpenJDKs.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24630068</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#october-21-2026)October 21, 2026

Anypoint Code Builder releases this version in the Anypoint Extension Pack.

- Extension pack version: 1.28.0
    
    To use this extension pack, see [Set up Anypoint Code Builder](https://docs.mulesoft.com/anypoint-code-builder/start-acb#set-up-desktop).

To learn about hardware and storage requirements, see [Anypoint Code Builder Hardware and Storage Requirements](https://docs.mulesoft.com/anypoint-code-builder/start-acb#hardware-storage-requirements).

For extension versions, see the [Change Log](https://marketplace.visualstudio.com/items/salesforce.mule-dx-extension-pack/changelog) in the VS Code Marketplace.

For more information, see [Compatibility](#compatibility).

### [](#features-october-21-2026)What’s New

This release introduces these features.

- [Support for Mule Runtime 4.13.0](#support-for-mule-runtime-4-13-october-21-2026)
- [Support for Mule Maven Plugin 4.10.3](#support-for-mule-maven-plugin-4-10-3-october-21-2026)
- [Support for Scaffolding OAS 3.1 API Specifications](#oas-3-1-scaffolding-october-21-2026)
- [Support for Anypoint Platform Private Cloud Edition](#pce-support-october-21-2026)
- [Support for Locally Added Mule Runtime Versions](#local-mule-runtime-october-21-2026)
- [Support for Hyperforce in the UK Region](#support-for-uk-region-october-21-2026)
- [Agent Network Improvements](#agent-network-improvements-october-21-2026)

### [](#support-for-mule-runtime-4-13-october-21-2026)Support for Mule Runtime 4.13.0

Anypoint Code Builder now supports Mule runtime version 4.13.0 for developing, running, and deploying Mule applications. Create new projects with Mule runtime 4.13.0 or update existing projects to use this runtime version in project properties.

For more information, see [Bundled Mule Runtime Versions](https://docs.mulesoft.com/anypoint-code-builder/int-versions#bundled-runtimes).

### [](#support-for-mule-maven-plugin-4-10-3-october-21-2026)Support for Mule Maven Plugin 4.10.3

Anypoint Code Builder now supports Mule Maven Plugin version 4.10.3 for developing, running, and deploying Mule applications. Create new projects with Mule Maven Plugin 4.10.3 or update existing projects to use this plugin version in the project POM.

For more information, see [Mule Maven Plugin Release Notes](https://docs.mulesoft.com/jp/release-notes/mule-maven-plugin/mule-maven-plugin-release-notes).

### [](#oas-3-1-scaffolding-october-21-2026)Support for Scaffolding OAS 3.1 API Specifications

Anypoint Code Builder now scaffolds Mule projects from OpenAPI Specification (OAS) 3.1 API specifications, in addition to the formats already supported. You can scaffold from JSON or YAML specifications and get structured diagnostics when a specification can’t be scaffolded.

For more information, see [Implementing OAS, RAML, AsyncAPI, and GraphQL APIs](https://docs.mulesoft.com/anypoint-code-builder/imp-implement-api-specs).

### [](#pce-support-october-21-2026)Support for Anypoint Platform Private Cloud Edition

Anypoint Code Builder now connects to Anypoint Platform Private Cloud Edition (PCE) instances hosted in your own data center, so you can design, develop, and deploy Mule applications against a private control plane.

For more information, see [Cloud Hosts](https://docs.mulesoft.com/anypoint-code-builder/#us-eu-clouds).

### [](#local-mule-runtime-october-21-2026)Support for Locally Added Mule Runtime Versions

Anypoint Code Builder now lists a Mule runtime version that you copy into `${user.home}/AnypointCodeBuilder/runtimes/user-installed`. The version appears when you create a project and in **Project Properties**, so you can use a runtime version that Anypoint Code Builder does not include, such as a version for Private Cloud Edition.

For more information, see [Add a Mule Runtime Version Locally](https://docs.mulesoft.com/anypoint-code-builder/start-acb#add-local-mule-runtime).

### [](#support-for-uk-region-october-21-2026)Support for Hyperforce in the UK Region

Anypoint Code Builder now supports the [United Kingdom Cloud](https://gb1.platform.mulesoft.com) control plane of Anypoint Platform. For more information about Anypoint Platform availability on control planes, see [Cloud Hosts](https://docs.mulesoft.com/anypoint-code-builder/#us-eu-clouds).

### [](#agent-network-improvements-october-21-2026)Agent Network Improvements

This release includes improvements for authoring and deploying agent networks for Agent Fabric. For more information, see the [Agent Fabric Release Notes](https://docs.mulesoft.com/jp/release-notes/agent-fabric/agent-fabric-release-notes).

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
<p>MUnit tests now resolve BOM-managed dependency versions correctly when run from the Anypoint Code Builder UI.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23448108</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <strong>Transformation Builder</strong> now preserves namespaces when mapping input for services that expect XML.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23768550</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <strong>Transformation Builder</strong> now handles several mapping edge cases correctly.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23768451</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Anypoint Code Builder no longer retries Mule framework instance creation repeatedly when a security key is invalid.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23864352</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The debugger now visually indicates a pause after the <strong>Publish</strong> operation when using VM Pub/Sub.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23959396</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>FIPS configuration now references the generated <code>java.fips.security</code> file in the design service JVM launch command.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24176669</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>FIPS setup now applies the trust store password alongside a custom <code>javax.net.ssl.trustStore</code> path, so MAC verification succeeds on the generated BCFKS cacerts.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24176694</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Anypoint Code Builder now keeps the Mule module metadata version and <code>javaSpecificationVersions</code> consistent automatically.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24192883</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>AccessDeniedException errors no longer recur in the logs on Windows.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24207276</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Secure properties connections now resolve reliably instead of intermittently reporting an unknown connection type.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24220432</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Anypoint Code Builder no longer deletes the shared JDK that the platform JVM is running on.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24236209</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Canvas component icons now render correctly instead of showing as <strong>Unknown</strong> when connector types resolve after the first render.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24280838</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <strong>Error Type</strong> list is now contextual and no longer shows every error type.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24335809</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The File connector <strong>Matcher</strong> and other standalone global elements now appear in <strong>Global Elements</strong> and in a Global Reference field as expected.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24337737</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Anypoint Code Builder desktop workspace settings no longer allow arbitrary JVM arguments that could lead to command execution.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24408390</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>Export Project</strong> now uses the current project’s name and saves the JAR to the selected folder.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24455874</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#september-22-2026)September 22, 2026

Anypoint Code Builder releases this version in the Anypoint Extension Pack.

- Extension pack version: 1.27.0
    
    To use this extension pack, see [Set up Anypoint Code Builder](https://docs.mulesoft.com/anypoint-code-builder/start-acb#set-up-desktop).

To learn about hardware and storage requirements, see [Anypoint Code Builder Hardware and Storage Requirements](https://docs.mulesoft.com/anypoint-code-builder/start-acb#hardware-storage-requirements).

For extension versions, see the [Change Log](https://marketplace.visualstudio.com/items/salesforce.mule-dx-extension-pack/changelog) in the VS Code Marketplace.

For more information, see [Compatibility](#compatibility).

### [](#features-september-22-2026)What’s New

This release introduces these features.

- [Managing Global Elements](#managing-global-elements-september-22-2026)
- [Upgrading All Connectors with One Click](#upgrade-all-connectors-september-22-2026)
- [Viewing Project Dependencies](#viewing-project-dependencies-september-22-2026)
- [Navigating to Flows That Reference a Subflow](#navigate-to-referencing-flows-september-22-2026)

### [](#managing-global-elements-september-22-2026)Managing Global Elements

You can now add, edit, and delete global configurations directly from **Global Elements**, without editing XML. Click **New Configuration** to create connector configurations, TLS contexts, object stores, caching strategies, API Autodiscovery, global error handlers, import project references, and properties files, and encrypt secure property values from the same view.

For more information, see [Managing Global Configuration Elements](https://docs.mulesoft.com/anypoint-code-builder/int-global-config-elements).

### [](#upgrade-all-connectors-september-22-2026)Upgrading All Connectors with One Click

You can now upgrade every connector in a project to its latest version with a single action in **Project Properties**, so you no longer need to update connectors one at a time.

For more information, see [Upgrade All Connectors in a Project](https://docs.mulesoft.com/anypoint-code-builder/int-versions#upgrade-all-connectors).

### [](#viewing-project-dependencies-september-22-2026)Viewing Project Dependencies

Anypoint Code Builder now provides a visual way to view the dependencies added to a project, so you no longer need to inspect the project’s POM file to see what a project depends on.

For more information, see [Viewing Project Dependencies](https://docs.mulesoft.com/anypoint-code-builder/start-view-project-dependencies).

### [](#navigate-to-referencing-flows-september-22-2026)Navigating to Flows That Reference a Subflow

From the canvas context menu, you can now select a subflow and navigate to every flow that references it, making it easier to trace execution paths and assess the impact of changes across a project.

For more information, see [Find Flows That Reference a Subflow](https://docs.mulesoft.com/anypoint-code-builder/int-configure-components#find-referencing-flows).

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
<p>The <strong>Add Component</strong> (+) button now appears on hover in the descriptive UI as expected.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23437230</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Bundled connectors now load reliably on startup and are no longer skipped due to a stale interrupt flag.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24014499</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The design service now works as expected for projects using JDK 17 with Mule runtime 4.6.x.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24079635</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The canvas now renders components correctly when the dynamic tooling cache file is truncated, instead of showing every component as <strong>Unknown</strong>.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24154114</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>FIPS trust store setup now succeeds with BCFKS source keystores when a custom Cacerts path is configured.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24152130</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Loading the bundled connector cache no longer causes out-of-memory errors on low-resource machines.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-24117873</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#september-4-2026)September 4, 2026

Anypoint Code Builder releases this version in the Anypoint Extension Pack.

- Extension pack version: 1.26.2
    
    To use this extension pack, see [Set up Anypoint Code Builder](https://docs.mulesoft.com/anypoint-code-builder/start-acb#set-up-desktop).

To learn about hardware and storage requirements, see [Anypoint Code Builder Hardware and Storage Requirements](https://docs.mulesoft.com/anypoint-code-builder/start-acb#hardware-storage-requirements).

For extension versions, see the [Change Log](https://marketplace.visualstudio.com/items/salesforce.mule-dx-extension-pack/changelog) in the VS Code Marketplace.

For more information, see [Compatibility](#compatibility).

### [](#features-september-4-2026)What’s New

This release introduces these features.

- [Support for Mule Runtime 4.12](#support-for-mule-runtime-4-12-september-4-2026)
- [Upgrade Mule Applications with the upgrade-mule-app Skill](#upgrade-mule-app-skill-september-4-2026)

### [](#support-for-mule-runtime-4-12-september-4-2026)Support for Mule Runtime 4.12

Anypoint Code Builder now supports Mule runtime version 4.12 for developing, running, and deploying Mule applications. Create new projects with Mule runtime 4.12.0 or update existing projects to use this runtime version in project properties.

For more information, see [Bundled Mule Runtime Versions](https://docs.mulesoft.com/anypoint-code-builder/int-versions#bundled-runtimes).

### [](#upgrade-mule-app-skill-september-4-2026)Upgrade Mule Applications with the upgrade-mule-app Skill

MuleSoft Vibes now includes the `upgrade-mule-app` skill, which upgrades a Mule application to a later Mule runtime version and Java version.

For more information, see [Using Skills with MuleSoft Vibes](https://docs.mulesoft.com/anypoint-code-builder/vibes-skills).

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
<p>Error handlers scaffolded from an API specification now map the <strong>Error Type</strong> correctly.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-19987815</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Running a Mule application on Windows no longer requires administrator permission.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23172858</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The canvas now loads as expected when the <code>project.json</code> file is corrupted.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23846800</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>MCP server network requests now succeed when a proxy is configured.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23853401</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The debugger’s <strong>Step Over</strong> action now pauses at the next step when <strong>Save &amp; Hot Deploy</strong> is used.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23959338</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#august-24-2026)August 24, 2026

Anypoint Code Builder releases this version in the Anypoint Extension Pack.

- Extension pack version: 1.25.0
    
    To use this extension pack, see [Set up Anypoint Code Builder](https://docs.mulesoft.com/anypoint-code-builder/start-acb#set-up-desktop).

To learn about hardware and storage requirements, see [Anypoint Code Builder Hardware and Storage Requirements](https://docs.mulesoft.com/anypoint-code-builder/start-acb#hardware-storage-requirements).

For extension versions, see the [Change Log](https://marketplace.visualstudio.com/items/salesforce.mule-dx-extension-pack/changelog) in the VS Code Marketplace.

For more information, see [Compatibility](#compatibility).

### [](#features-august-24-2026)What’s New

This release introduces these features.

- [Managing API Spec Versions](#managing-api-spec-versions-august-24-2026)
- [Navigating to Flows in Reusable Libraries](#navigate-to-flows-in-reusable-libraries-august-24-2026)
- [Triggering On-Demand Scheduler from the Canvas](#trigger-on-demand-scheduler-from-canvas-august-24-2026)
- [Agent Network Improvements](#agent-network-improvements-august-24-2026)

### [](#managing-api-spec-versions-august-24-2026)Managing API Spec Versions

Anypoint Code Builder now lets you view API specification details and change API dependency versions from **Project Properties**. When you update a version, the IDE re-scaffolds your project and notifies you about the result, including errors and incompatibilities. You can also manage API versions with MuleSoft Vibes.

For more information, see [Managing API Spec Versions](https://docs.mulesoft.com/anypoint-code-builder/imp-manage-api-spec-versions).

### [](#navigate-to-flows-in-reusable-libraries-august-24-2026)Navigating to Flows in Reusable Libraries

Anypoint Code Builder now supports **Go to Flow** for flows imported from Mule project dependencies (reusable libraries). You can open those flows in a read-only canvas and view their read-only XML to inspect them at design time, and step into them while debugging a Flow Reference.

For more information, see [Navigate to the Referenced Flow](https://docs.mulesoft.com/anypoint-code-builder/acb-component-flow-ref#navigate-to-the-referenced-flow).

### [](#trigger-on-demand-scheduler-from-canvas-august-24-2026)Triggering On-Demand Scheduler from the Canvas

During an active run or debug session, you can now trigger a scheduler flow on demand from a **Play** button on the scheduler source node, without waiting for the next scheduled run. The flow runs exactly as it would on a scheduled trigger, respecting your breakpoints and interceptors.

For more information, see [Trigger a Scheduler On Demand](https://docs.mulesoft.com/anypoint-code-builder/int-trigger-flows#trigger-scheduler-on-demand).

### [](#agent-network-improvements-august-24-2026)Agent Network Improvements

This release includes improvements for authoring and deploying agent networks for Agent Fabric. For more information, see the [Agent Fabric Release Notes](https://docs.mulesoft.com/jp/release-notes/agent-fabric/agent-fabric-release-notes).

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
<p>Canceling the login process no longer displays an unexpected error.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-20636555</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <strong>Problems</strong> tab no longer shows incorrect validation warnings for global configuration.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21322966</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Opening a project no longer overwrites the <code>maven-compiler-plugin</code> source level to <code>1.8</code> when the project declares a different Java specification version.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23357940</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <strong>Re-scaffold this local API</strong> command is now available when you set up a multi-root workspace manually as expected.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23493499</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The FIPS custom <code>cacerts</code> path setting now applies during FIPS conversion as expected.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23517641</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>Implement This Local API</strong> no longer fails intermittently on Windows with a <code>Connection is closed</code> error.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23546215</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The IDE no longer rewrites <code>pom.xml</code> with identical content during DataSense tooling-cache sync.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23604327</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#august-6-2026)August 6, 2026

Anypoint Code Builder releases this version in the Anypoint Extension Pack.

- Extension pack version: 1.24.1
    
    To use this extension pack, see [Set up Anypoint Code Builder](https://docs.mulesoft.com/anypoint-code-builder/start-acb#set-up-desktop).

To learn about hardware and storage requirements, see [Anypoint Code Builder Hardware and Storage Requirements](https://docs.mulesoft.com/anypoint-code-builder/start-acb#hardware-storage-requirements).

For extension versions, see the [Change Log](https://marketplace.visualstudio.com/items/salesforce.mule-dx-extension-pack/changelog) in the VS Code Marketplace.

For more information, see [Compatibility](#compatibility).

### [](#features-august-6-2026)What’s New

This release introduces these features.

- [Support for Hyperforce in the Australia Region](#support-for-hyperforce-australia-august-6-2026)
- [Agent Network Improvements](#agent-network-improvements-august-6-2026)
- [Cloud IDE (Beta) Retirement](#cloud-ide-retirement-august-6-2026)

### [](#support-for-hyperforce-australia-august-6-2026)Support for Hyperforce in the Australia Region

Anypoint Code Builder now supports the [Australia Cloud](https://au1.platform.mulesoft.com) control plane of Anypoint Platform. For more information about Anypoint Platform availability on control planes, see [Cloud Hosts](https://docs.mulesoft.com/anypoint-code-builder/#us-eu-clouds).

### [](#agent-network-improvements-august-6-2026)Agent Network Improvements

This release includes improvements for authoring and deploying agent networks for Agent Fabric. For more information, see the [Agent Fabric Release Notes](https://docs.mulesoft.com/jp/release-notes/agent-fabric/agent-fabric-release-notes).

### [](#cloud-ide-retirement-august-6-2026)Cloud IDE (Beta) Retirement

Cloud IDE (Beta) is scheduled for retirement on August 31, 2026. August 30, 2026 is the last day you can access Cloud IDE (Beta). Download your projects to work from Desktop IDE. Learn more in [Migrate a Project from Cloud IDE to Desktop IDE](https://docs.mulesoft.com/anypoint-code-builder/int-import-mule-project#migrate-cloud-to-desktop).

## [](#july-21-2026)July 21, 2026

Anypoint Code Builder releases this version in the Anypoint Extension Pack.

- Extension pack version: 1.24.0
    
    To use this extension pack in the desktop IDE, see [Set up the Desktop IDE](https://docs.mulesoft.com/anypoint-code-builder/start-acb#set-up-desktop).

To learn about hardware and storage requirements for the desktop IDE, see [Desktop IDE Hardware and Storage Requirements](https://docs.mulesoft.com/anypoint-code-builder/start-acb#hardware-storage-requirements).

For extension versions, see the [Change Log](https://marketplace.visualstudio.com/items/salesforce.mule-dx-extension-pack/changelog) in the Visual Studio Code Marketplace.

For more information, see [Compatibility](#compatibility).

### [](#features-july-21-2026)What’s New

This release introduces these features.

- [FIPS-Compliant Security Support](#fips-support-in-dependencies-july-21-2026)
- [Support for Scaffolding OAS 3.0 APIs That Reference Exchange Fragments](#oas-fragment-scaffolding-july-21-2026)

### [](#fips-support-in-dependencies-july-21-2026)FIPS-Compliant Security Support

Anypoint Code Builder now provides FIPS 140-2 and FIPS 140-3 compliant support through updated dependencies and UI support in the desktop IDE. This helps teams configure and run secure development workflows more consistently in regulated environments.

For more information, see [Configuring FIPS Compliance in Anypoint Code Builder](https://docs.mulesoft.com/anypoint-code-builder/start-fips-compliance).

### [](#oas-fragment-scaffolding-july-21-2026)Support for Scaffolding OAS 3.0 APIs That Reference Exchange Fragments

Anypoint Code Builder now scaffolds OAS 3.0 API specifications that use `$ref` to reference Anypoint Exchange fragments.

For more information, see [Creating and Using API Spec Fragments](https://docs.mulesoft.com/anypoint-code-builder/des-create-api-fragments).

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
<p>Runtime default arguments now parse correctly when you configure application run settings.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23122012</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <strong>Transformation Builder</strong> component now appears with a consistent display name across the UI as expected.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22775707</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <strong>Add Component</strong> button now behaves consistently when you add components to your flow.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22293870</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Autocomplete now supports partial text matches so you can find items faster while typing.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22454656</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>API spec projects now appear correctly in the <strong>Project</strong> and <strong>Project Dependencies</strong> panels.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22715444</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>XML debugger launch configurations now accept the <code>noDebug</code> property in <code>launch.json</code> as expected.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23122632</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#july-14-2026)July 14, 2026

Anypoint Code Builder releases this version in the Anypoint Extension Pack.

- Extension pack version: 1.23.0
    
    To use this extension pack in the desktop IDE, see [Set up the Desktop IDE](https://docs.mulesoft.com/anypoint-code-builder/start-acb#set-up-desktop).

To learn about hardware and storage requirements for the desktop IDE, see [Desktop IDE Hardware and Storage Requirements](https://docs.mulesoft.com/anypoint-code-builder/start-acb#hardware-storage-requirements).

For extension versions, see the [Change Log](https://marketplace.visualstudio.com/items/salesforce.mule-dx-extension-pack/changelog) in the VS Code Marketplace.

For more information, see [Compatibility](#compatibility).

### [](#features-july-14-2026)What’s New

This release introduces these features.

- [Guided Determinism in Agent Broker and Agent Network 2.0](#support-mule-soft-agent-broker-july-14-2026)
- [Improved Exchange Search Results](#improved-exchange-search-results-july-14-2026)
- [Improved Java Detection with the Bundled JDK](#use-bundled-jdk-for-java-detection-july-14-2026)

### [](#support-mule-soft-agent-broker-july-14-2026)Guided Determinism in Agent Broker and Agent Network 2.0

Build agent and brokers and networks with predictable, governed orchestration using [Agent Script](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-script.html)—a graph-based language that gives you explicit control over how brokers coordinate agents, tools, and LLMs. In Agent Network 2.0, agent brokers use guided determinism to separate LLM-powered reasoning from deterministic control flow, giving you intelligent decision-making where you need it and guaranteed execution paths everywhere else.

For more information, see [Agent Fabric Release Notes](https://docs.mulesoft.com/jp/release-notes/agent-fabric/agent-fabric-release-notes) and [Build Agent Networks for Agent Fabric](https://docs.mulesoft.com/agent-network/latest/agent-network-overview).

### [](#improved-exchange-search-results-july-14-2026)Improved Exchange Search Results

Anypoint Code Builder now uses platform search components for Exchange search experiences, which helps you find and select Exchange assets more consistently. This update improves search behavior across supported Exchange workflows.

For more information, see [Importing a Connector from Exchange](https://docs.mulesoft.com/anypoint-code-builder/int-configure-components-import-connector-exchange).

### [](#use-bundled-jdk-for-java-detection-july-14-2026)Improved Java Detection with the Bundled JDK

Anypoint Code Builder now uses the JDK in the `AnypointCodeBuilder` folder as the Java instance for supported workflows. This reduces setup issues and helps projects open and run more reliably across environments.

For more information, see [Mule Runtime Issues and Errors](https://docs.mulesoft.com/anypoint-code-builder/troubleshoot-mule-runtime-errors).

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
<p>Mule language server operations now complete reliably without timing out during normal workflows.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23049419</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>MuleSoft Vibes requests now route through the proxy correctly.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23056251</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The metadata tree now stays expanded when you open Transformation Builder with custom metadata.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23061578</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>Go To Flow</strong> now opens the referenced flow as expected.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23090107</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Debugging now opens dependency flows referenced by <code>flow-ref</code> as expected.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23128325</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Skill auto-update failures no longer display an error toast in the IDE.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23148357</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Opening Mule projects on Windows now handles lowercase drive-letter paths correctly during Maven validation.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21968540</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Uncommenting a component that Studio disabled now preserves valid Mule code.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22708555</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The canvas now loads as expected when dependency resolution takes longer than usual.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23032933</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>DataWeave scripts now update correctly on Windows for array and nested mapping scenarios.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23122433</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Anypoint Code Builder now connects reliably on slower computers during startup.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23232084</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Projects that use CI-friendly <code>${revision}</code> parent POM versions now load the flow canvas as expected.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23293643</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#june26-2026)June 26, 2026

Anypoint Code Builder releases this version in the Anypoint Extension Pack.

- Extension pack version: 1.22.1
    
    To use this extension pack in the desktop IDE, see [Set up the Desktop IDE](https://docs.mulesoft.com/anypoint-code-builder/start-acb#set-up-desktop).

To learn about hardware and storage requirements for the desktop IDE, see [Desktop IDE Hardware and Storage Requirements](https://docs.mulesoft.com/anypoint-code-builder/start-acb#hardware-storage-requirements).

For extension versions, see the [Change Log](https://marketplace.visualstudio.com/items/salesforce.mule-dx-extension-pack/changelog) in the VS Code Marketplace.

For more information, see [Compatibility](#compatibility).

### [](#features-June26-2026)What’s New

This release introduces these features.

- [Faster Startup on Windows](#faster-startup-on-windows-june-26-2026)
- [Faster Extension Startup with Optimized Bundle Loading](#faster-extension-startup-with-optimized-bundle-loading-june-26-2026)
- [Updated MCP Connector Support](#updated-mcp-connector-support-june-26-2026)

### [](#faster-startup-on-windows-june-26-2026)Faster Startup on Windows

Anypoint Code Builder now starts faster on Windows by optimizing Maven bookkeeping and bundle-loading operations during initialization. This reduces startup overhead so you can open projects and begin development more quickly. For more information, see [Anypoint Code Builder Startup](https://docs.mulesoft.com/anypoint-code-builder/#acb-startup).

### [](#faster-extension-startup-with-optimized-bundle-loading-june-26-2026)Faster Extension Startup with Optimized Bundle Loading

Anypoint Code Builder now reads bundle directories directly from the extension path, improving how workspaces initialize extension assets. This streamlines startup behavior and reduces delays in project readiness. For more information, see [Anypoint Code Builder Startup](https://docs.mulesoft.com/anypoint-code-builder/#acb-startup)

### [](#updated-mcp-connector-support-june-26-2026)Updated MCP Connector Support

Anypoint Code Builder now uses an updated MCP connector version to improve compatibility with current MCP integrations. This helps keep tool-driven workflows reliable across supported scenarios. For more information, see [MCP Connector in Anypoint Code Builder](https://docs.mulesoft.com/anypoint-code-builder/vibes-get-started#mcp-connector-in-ACB).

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
<p>The configuration panel now loads as expected for connectors that use XML simple-content elements with attributes.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23048952</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Local JSON-RPC socket connections now initialize more reliably on slower or constrained machines.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23156379</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>MuleSoft Vibes Anypoint Platform tools now fetch user profiles correctly in the India region when listing applications.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23008805</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Language server requests now continue reliably in slower environments without timing out prematurely during startup.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23049419</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Platform shutdown now handles failed JSON-RPC initialization without additional NullPointerException errors.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23049504</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Custom connectors that define union-typed object parameters now load correctly.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22863083</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#june18-2026)June 18, 2026

Anypoint Code Builder releases this version in the Anypoint Extension Pack.

- Extension pack version: 1.22.0
    
    To use this extension pack in the desktop IDE, see [Set up the Desktop IDE](https://docs.mulesoft.com/anypoint-code-builder/start-acb#set-up-desktop).

To learn about hardware and storage requirements for the desktop IDE, see [Desktop IDE Hardware and Storage Requirements](https://docs.mulesoft.com/anypoint-code-builder/start-acb#hardware-storage-requirements).

For extension versions, see the [Change Log](https://marketplace.visualstudio.com/items/salesforce.mule-dx-extension-pack/changelog) in the VS Code Marketplace.

For more information, see [Compatibility](#compatibility).

### [](#features-June18-2026)What’s New

This release introduces these features.

- [Manage Global Elements from the UI](#global-elements-june-2026)
- [Efficient Screen Space Usage in Transformation Builder](#efficient-screen-space-usage-in-transform-builder-june-2026)
- [India Cloud Control Plane Region Support](#hyperforce-india-region-support-june-2026)

### [](#global-elements-june-2026)Manage Global Elements from the UI

Anypoint Code Builder now provides a **Global Elements** panel for viewing and managing the shared configurations your Mule application depends on, including connector configurations, properties files, TLS contexts, and error handlers. Open the panel from the canvas toolbar or **Project Properties**, and add, edit, or remove configurations using the form editor, source editor, or MuleSoft Vibes. For more information, see [Managing Global Configuration Elements](https://docs.mulesoft.com/anypoint-code-builder/int-global-config-elements).

### [](#efficient-screen-space-usage-in-transform-builder-june-2026)Efficient Screen Space Usage in Transformation Builder

**Transformation Builder** now provides enhanced workspace flexibility with improved screen real estate management. For more information, see [Customize the Transformation Builder Layout](https://docs.mulesoft.com/anypoint-code-builder/int-configure-dw-expressions#customize-transformation-builder-layout).

### [](#hyperforce-india-region-support-june-2026)India Cloud Control Plane Region Support

Anypoint Code Builder is now available on the [India Cloud](https://in1.platform.mulesoft.com) control plane of Anypoint Platform. For more information about Anypoint Platform availability on control planes, see [Cloud Hosts](https://docs.mulesoft.com/anypoint-code-builder/#us-eu-clouds).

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
<p><strong>Transformation Builder</strong> source metadata now remains visible after mapping operations.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22767859</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Implicit DataWeave variables, such as <code>correlationId</code>, now work as expected.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-20610661</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Auto-discovery now adds the required namespace information automatically.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22158386</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>Expression Builder</strong> now keeps the cursor position stable so functions insert in the expected location.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22154279</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Namespace additions now apply correctly when editing configurations.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22941217</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Mule runtime downloads from the CLI now complete successfully.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22432886</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Mule runtime download authentication now works correctly in non-production environments.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22434986</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Path handling on Windows now uses consistent separators during URI comparisons.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22770705</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#june11-2026)June 11, 2026

Anypoint Code Builder releases this version in the Anypoint Extension Pack.

- Extension pack version: 1.21.1
    
    To use this extension pack in the desktop IDE, see [Set up the Desktop IDE](https://docs.mulesoft.com/anypoint-code-builder/start-acb#set-up-desktop).
    
    To learn about hardware and storage requirements for the desktop IDE, see [Desktop IDE Hardware and Storage Requirements](https://docs.mulesoft.com/anypoint-code-builder/start-acb#hardware-storage-requirements).

For extension versions, see the [Change Log](https://marketplace.visualstudio.com/items/salesforce.mule-dx-extension-pack/changelog) in the VS Code Marketplace.

For more information, see [Compatibility](#compatibility).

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
<p>MCP tools now display correctly across supported IDEs. The connectivity MCP server can appear without registered tools in this release, which is the expected behavior.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22854860</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#May26-2026)May 26, 2026

Anypoint Code Builder releases this version in the Anypoint Extension Pack.

- Extension pack version: 1.20.1
    
    To use this extension pack in the desktop IDE, see [Set up the Desktop IDE](https://docs.mulesoft.com/anypoint-code-builder/start-acb#set-up-desktop).

To learn about hardware and storage requirements for the desktop IDE, see [Desktop IDE Hardware and Storage Requirements](https://docs.mulesoft.com/anypoint-code-builder/start-acb#hardware-storage-requirements).

For extension versions, see the [Change Log](https://marketplace.visualstudio.com/items/salesforce.mule-dx-extension-pack/changelog) in the VS Code Marketplace.

For more information, see [Compatibility](#compatibility).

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
<p>Anypoint Code Builder no longer shows duplicate or triplicate items when selecting a project for testing.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22565928</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#May19-2026)May 19, 2026

Anypoint Code Builder releases this version in the Anypoint Extension Pack.

- Extension pack version: 1.19.2
    
    To use this extension pack in the desktop IDE, see [Set up the Desktop IDE](https://docs.mulesoft.com/anypoint-code-builder/start-acb#set-up-desktop).
    
    To learn about hardware and storage requirements for the desktop IDE, see [Desktop IDE Hardware and Storage Requirements](https://docs.mulesoft.com/anypoint-code-builder/start-acb#hardware-storage-requirements).

For extension versions, see the [Change Log](https://marketplace.visualstudio.com/items/salesforce.mule-dx-extension-pack/changelog) in the VS Code Marketplace.

For more information, see [Compatibility](#compatibility).

### [](#features-May19-2026)What’s New

This release introduces these features.

- [Auto-Scroll Canvas During Debugging](#auto-scroll-canvas-debugging-may-2026)
- [Enhanced Breakpoint Visualization](#breakpoint-highlighting-may-2026)
- [MuleSoft Vibes Updates](#vibes-updates-may-2026)
- [Deprecation of the Develop the American Flights App Tutorial](#american-flights-tutorial-deprecated-may-2026)

### [](#auto-scroll-canvas-debugging-may-2026)Auto-Scroll Canvas During Debugging

The canvas now automatically scrolls to and centers the active component when you step through your application during debugging. For more information, see [Canvas Behavior While Debugging](https://docs.mulesoft.com/anypoint-code-builder/int-debug-mule-apps#canvas-execution-indicators).

### [](#breakpoint-highlighting-may-2026)Enhanced Breakpoint Visualization

Active breakpoints during debugging now display with a yellow outline on the canvas, making it easy to identify which component execution has paused at. For more information, see [Debugging Mule Applications](https://docs.mulesoft.com/anypoint-code-builder/int-debug-mule-apps).

### [](#vibes-updates-may-2026)MuleSoft Vibes Updates

#### [](#manage-default-skills)Manage Default Skills

Default Skills in MuleSoft Vibes give agents preloaded, reusable instructions for common Mule development tasks such as project work, connector setup, and dependency resolution. For more information, see [Manage Default Skills in MuleSoft Vibes](https://docs.mulesoft.com/anypoint-code-builder/vibes-skills#manage-default-skills).

#### [](#run-multiple-integration-projects-locally)Run Multiple Integration Projects Locally

Run multiple integration projects locally in one runtime to validate service-to-service behavior before deployment. Use MuleSoft Vibes to automatically create and run a reusable multi-project run configuration, including run and debug scenarios. You can also run saved configurations from the standard **Run and Debug** panel. For more information, see [Running Multiple Local Integration Projects with MuleSoft Vibes](https://docs.mulesoft.com/anypoint-code-builder/vibes-run-multiple-integration-projects-locally).

#### [](#modernize-development-with-the-new-descriptive-ui)Modernize Development with the New Descriptive UI

MuleSoft Vibes now features a vertical canvas that uses AI to generate plain-language descriptions for every component in your flow. Build, modify, and document integrations using natural language commands or direct UI interactions. For more information, see [Descriptive UI in MuleSoft Vibes](https://docs.mulesoft.com/anypoint-code-builder/vibes-get-started#vibes-descriptive-ui).

### [](#american-flights-tutorial-deprecated-may-2026)Deprecation of the Develop the American Flights App Tutorial

The **Develop the American Flights App** tutorial is deprecated. For an alternative tutorial, see [Tutorial: Build an API from Start to Finish](https://docs.mulesoft.com/apim-home/api-led-overview).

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
<p>The debugger now focuses on the correct file as expected when debugging multiple files simultaneously.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-20493459</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Sample data specified in custom metadata examples now loads correctly in the transformation window.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21314835</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Sample data displayed in <strong>Expression Builder</strong> now matches the persisted sample data as expected.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21319134</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Type propagation now resolves correctly without unexpected failure errors.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21485471</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The debugger now displays <strong>Mule Message</strong> component values correctly for non-Java data types.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21707026</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Copying JSON from a Mule event in debug mode now works as expected without errors.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21707258</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Type propagation no longer fails when component location returns null values.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21735935</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Variable value updates in the debugger now work as expected during debugging sessions.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21936302</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Error breakpoint exception messages now provide clearer and more actionable information.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21957772</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Breakpoint icons on the canvas now correctly display their muted state.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21986288</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Signing in now works as expected for all users.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22000712</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Document identifiers now propagate correctly across all batch steps in the <strong>Batch Processing</strong> connector.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22002465</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <strong>Go To Flow</strong> navigation feature no longer has intermittent failures.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22043908</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Error objects are now visible in the <strong>VARIABLES</strong> panel when debugging inside error handler scopes.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22099074</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Mapping icons now work correctly when variables are present in scripts.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22100547</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>MuleSoft Vibes no longer shows <strong>ValidationException</strong> errors for large prompts or PII context window connection errors.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22107257</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>MuleSoft Vibes MCP server connections now succeed for servers that don’t support resources or prompts.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22116159</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <strong>MimeType</strong> attributes no longer incorrectly show expression mode as supported.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22164971</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Project artifact IDs can now be directly inherited in parent POMs.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22166146</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The undo command now executes on the first invocation instead of requiring two attempts.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22170160</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The debugger can now introspect <code>ImmutableBatchJobResult</code> objects in the <strong>On Complete</strong> phase.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22177315</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Token refresh no longer enters an infinite loop due to <code>setTimeout</code> overflow.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22251798</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <strong>Apply</strong> button in the <strong>HTTP Listener Global Element</strong> configuration now works as expected.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22321659</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The debugger now processes files within nested folders when debugging as expected.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22349447</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#April27-2026)April 27, 2026

Anypoint Code Builder releases these patch versions in the Anypoint Extension Pack and the Cloud IDE.

- Extension pack version: 1.18.1
    
    To use this extension pack in the desktop IDE, see [Set up the Desktop IDE](https://docs.mulesoft.com/anypoint-code-builder/start-acb#set-up-desktop).
    
    To learn more about hardware and storage requirements for the desktop IDE, see [Desktop IDE Hardware and Storage Requirements](https://docs.mulesoft.com/anypoint-code-builder/start-acb#hardware-storage-requirements).
- Cloud IDE version: 1.18.3
    
    This cloud IDE version runs the 1.18.3 extension pack.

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
<p>Applying policies with required schema properties that have default values in Agent Networks no longer causes failures.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22170170</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#April20-2026)April 20, 2026

Anypoint Code Builder releases these versions in the Anypoint Extension Pack and the Cloud IDE.

- Extension pack version: 1.18.0
    
    To use this extension pack in the desktop IDE, see [Set up the Desktop IDE](https://docs.mulesoft.com/anypoint-code-builder/start-acb#set-up-desktop).
    
    To learn about hardware and storage requirements for the desktop IDE, see [Desktop IDE Hardware and Storage Requirements](https://docs.mulesoft.com/anypoint-code-builder/start-acb#hardware-storage-requirements).
- Cloud IDE version: 1.18.1
    
    This cloud IDE version runs the 1.18.0 extension pack.

### [](#features-April20-2026)What’s New

This release introduces these features.

- [Canvas Actions](#canvas-actions-april-2026)
- [Namespaces in DataWeave Scripts](#namespaces-in-dw-scripts)
- [MuleSoft Vibes Updates](#mulesoft-vibes-updates-april-20-2026)
- [Centralized Errors and Warnings](#acb-logs-centralized-panel-april-2026)

### [](#canvas-actions-april-2026)Canvas Actions

You can now refactor flows directly from the canvas, including moving, copying, and extracting components into new flows or subflows. Fore more information, see [Refactor Flows Using Canvas Actions](https://docs.mulesoft.com/anypoint-code-builder/int-configure-components#canvas-actions).

### [](#namespaces-in-dw-scripts)Namespaces in DataWeave Scripts

Anypoint Code Builder now supports metadata containing namespace URIs. For more information, see [Namespaces in Generated DataWeave](https://docs.mulesoft.com/anypoint-code-builder/int-configure-dw-expressions#namespaces-in-generated-dataweave).

### [](#mulesoft-vibes-updates-april-20-2026)MuleSoft Vibes Updates

MuleSoft Vibes now supports custom metadata and reusable instructions with skills.

#### [](#custom-metadata-full-support)Custom Metadata Full Support

Create, delete, fetch, or edit custom metadata across these metadata types: csv, copybook, excel, fixed width, flat file, json, java, simple type, and xml. For more information, see [Custom metadata in MuleSoft Vibes](https://docs.mulesoft.com/anypoint-code-builder/int-manage-custom-metadata#custom-metadata-vibes).

#### [](#reusable-instructions-with-skills)Reusable Instructions with Skills

Create and reuse instructions with MuleSoft Vibes Skills. Save instructions as skills to easily apply them across multiple conversations and projects, ensuring consistency and efficiency in your interactions. For more information, see [Using Skills with MuleSoft Vibes](https://docs.mulesoft.com/anypoint-code-builder/vibes-skills).

### [](#acb-logs-centralized-panel-april-2026)Centralized Errors and Warnings

The new **ACB Logs** tab provides a single, table-based view of warnings and errors from every Anypoint Code Builder extension, so you can scan, filter, and search without switching between channels. You can filter by log level, source extension, date range, and project name. Expand an entry for full details such as stack traces and include Anypoint Code Builder Logs automatically when you export troubleshooting information. For full raw log streams from one channel at a time, keep using the **Output** panel (for example, **Mule DX Server** or **Mule DX Server: Scaffolding**). For more information, see [Viewing Logs and Errors](https://docs.mulesoft.com/anypoint-code-builder/start-open-output-panel).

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
<p><strong>Enum option</strong> lists now appear as expected inside arrays in the configuration UI.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-20031362</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Publishing a project to Anypoint Exchange no longer creates an example project unexpectedly.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-20969183</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Opening a project no longer takes more time than expected to load XML.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21154541</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Opening a project or XML file again on Windows no longer takes an excessive amount of time.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21239937</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Importing a project without sources no longer produces poor error handling.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21284401</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Anypoint Code Builder AI no longer suggests an outdated Salesforce connector version.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21290906</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <strong>Transform Message</strong> component now shows the output tree for an inner field as expected.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21309692</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Drag-and-drop mapping now works as expected for nested objects in flat file formats.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21310967</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Metadata validation errors now work as expected for JMS and AS2 elements with Mule runtime 4.11.0.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21314344</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>DataWeave data preview works as expected on failure and shows log output.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21324741</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The editor and workspace no longer show an unsaved file warning after saving all changes.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21327302</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Importing a new API from Anypoint Exchange from the command palette no longer requires a reload to show changes.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21341100</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Opening a file in a non-Mule project no longer raises nested project errors.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21341353</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Field concatenation no longer fails across arrays and different sources in DataWeave.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21346401</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Breakpoints in a source now stop execution as expected.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21352232</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Sample generation no longer fails after changing custom metadata for the first time in the transformation window.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21421249</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Progressive mapping now extends existing mappings as expected instead of replacing them.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21462334</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The factory now handles the <strong>object-store-caching-strategy</strong> component as expected.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21467904</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Large log files no longer slow down error logging.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21469432</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The Mule::p function reference now resolves as expected.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21472817</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Incorrect underline placement for DataWeave expressions in set-variable XML is fixed.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21473016</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Verifying a test connection no longer randomly breaks.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21473880</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>A stack overflow in <code>SimpleReferenceType.metadataConstraints</code> in the DataWeave editor is fixed.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21485285</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>DataWeave editor no longer shows inconsistent counts of errors and warnings on the <strong>Problems</strong> tab.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21530956</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The resolution of the <code>p()</code> function in DataWeave now works as expected.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21533179</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Embedded documents now regenerate in DataWeave as expected.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21549247</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The message reference now resolves in DataWeave as expected.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21550252</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>A StatusLogger format or conversion error in the design service is fixed.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21552602</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Missing icons for date fields in DataWeave transforms are fixed.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21560510</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Tests that affected reliability of the test suite are now stabilized and working as expected.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21575885</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>DataWeave syntax errors are now highlighted in configuration XML as expected.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21627864</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>POM.xml now resolves as expected when using a relative path.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21629880</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>An unexpected child element error in <strong>DefaultContainerProcessor</strong> in the DataWeave editor is fixed.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21631829</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>MUnit files now resolve in the workspace as expected.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21631910</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Spacing around the <strong>Transform Message</strong> workspace in the DataWeave UI is tightened.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21638610</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Saving files now persists changes as expected.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21642439</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Clearing search on the Metadata tab now works as expected.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21642458</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The canvas no longer fails to load.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21666326</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Null pointer errors in the DataWeave virtual file system are fixed.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21667508 / W-21770880</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The HTTP port is released as expected after use.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21706607</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The restarts now pick up your latest changes as expected.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21706655</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>New components are no longer occasionally inserted inside a nested body instead of after it on the canvas.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21707238</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Error messages now appear in the Mule event view as expected.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21707484</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Intermittent socket timeout errors from Anypoint Exchange search are fixed.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21709965</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>A stack overflow in <strong>SimpleReferenceType.metadataConstraints</strong> caused by a self-referencing variable is fixed.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21712344</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Contained element content now overrides the parent operation’s general content on the canvas as expected.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21712983</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The first multi-selected canvas node (Shift+click) no longer opens the configuration UI unexpectedly.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21780098</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <strong>Project Properties</strong> header now shows the project name instead of the path.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21804043</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Mapping editor errors caused by VFS initialization failures are fixed.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21809434</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Corrupted JDK downloads no longer report success.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21841815</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Autocompletion now works as expected in customer projects.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21850315</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <strong>Extract To</strong> form now shows the correct project’s file name in the drop-down.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21869137</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <strong>Extract To</strong> form now hides non-extractable nodes when multiple nodes are selected.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21869146</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <strong>Extract To</strong> form no longer appears for nodes that can’t be extracted.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21869157</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <strong>Extract To</strong> form now selects the current file by default as the extraction target.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21873522</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Transform mapping data is no longer overwritten when variables are declared in the header.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21886152</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Signing out of Anypoint Code Builder now works as expected.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21892267</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Creating MUnit tests from a flow now works as expected.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21950086</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Library configuration changes are now saved as expected when a shared library already exists in the POM.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21966352</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Log files no longer use an incorrect file extension.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21978917</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#March20-2026)March 20, 2026

Anypoint Code Builder releases these patch versions in the Anypoint Extension Pack and the Cloud IDE.

- Extension pack version: 1.17.2
    
    To use this extension pack in the desktop IDE, see [Set up the Desktop IDE](https://docs.mulesoft.com/anypoint-code-builder/start-acb#set-up-desktop).
- Cloud IDE version: 1.17.3
    
    This cloud IDE version runs the 1.17.3 extension pack.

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
<p>Opening multiple projects no longer causes errors during the initialization of the embedded DataWeave language server.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21618731</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The file picker for DataWeave transformation configurations now opens as expected on Windows.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21651056</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>API governance validations no longer fail and display a "Validation failed: try again later" error message on Windows.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21568869</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#March16-2026)March 16, 2026

Anypoint Code Builder releases these versions in the Anypoint Extension Pack and the Cloud IDE.

- Extension pack version: 1.17.0
    
    To use this extension pack in the desktop IDE, see [Set up the Desktop IDE](https://docs.mulesoft.com/anypoint-code-builder/start-acb#set-up-desktop).
- Cloud IDE version: 1.17.2
    
    This cloud IDE version runs the 1.17.2 extension pack.

### [](#whats-new)What’s New

This release introduces these features.

- [Anypoint Code Builder Support for gRPC](#anypoint-code-builder-grpc-support)
- [Use More MIME Types in the DataWeave Transformer](#more-mime-types-dataweave-transformer)
- [Export Mule Project Enhancements](#export-mule-project-unified)
- [MuleSoft Vibes Updates](#mulesoft-vibes-updates-march-16-2026)
- [MuleSoft MCP Server Project Updates](#mulesoft-mcp-server-project-updates)
- [Expanded MIME Type Support in DataWeave Transform](#dataweave-transform-mime-type)
- [Removal of Code Snippets Feature](#code-snippets-removal)

### [](#anypoint-code-builder-grpc-support)Anypoint Code Builder Support for gRPC

Anypoint Code Builder now supports gRPC for API specification design, scaffolding, and implementation. Create and import gRPC API specifications in Protocol Buffers (proto) format, scaffold Mule projects based on those specifications, and implement the generated flows using the Anypoint Code Builder. For more information, see [Designing a gRPC API Specification with Anypoint Code Builder](https://docs.mulesoft.com/anypoint-code-builder/des-design-grpc-api-spec).

### [](#more-mime-types-dataweave-transformer)Use More MIME Types in the DataWeave Transformer

Map and transform data using any MIME type supported by the Mule platform. The **DataWeave Transformer** component now supports all Mule runtime MIME types, moving beyond the previous JSON-only limitation. These improvements ensure parity with the Mule runtime and enable you to build diverse integrations without workarounds.

### [](#export-mule-project-unified)Export Mule Project Enhancements

Export a Mule project as a shareable or deployable JAR using a single action in the context menu and command palette. You can optionally include project sources for deployable JARs so the JAR can be opened in the IDE and used for deployment. For more information, see [Exporting Mule Projects](https://docs.mulesoft.com/anypoint-code-builder/int-export-mule-project).

### [](#mulesoft-vibes-updates-march-16-2026)MuleSoft Vibes Updates

Build and manage integrations more efficiently with support for adding images to your conversation, using templates, and generating applications that include your private Exchange assets. These updates allow you to use a wider variety of assets for application generation while tracking your resource usage.

#### [](#add-files-to-prompts-with-multi-modal-support)Add Files to Prompts with Multi-modal Support

Drag and drop images directly into the prompt window to provide context for your tasks. You can add up to 10 files per conversation to help MuleSoft Vibes understand your specific requirements. For more information, see [Add Files to Messages with Multi-Modal Support](https://docs.mulesoft.com/anypoint-code-builder/vibes-get-started#vibes-multimodal-file-prompts).

#### [](#generate-applications-from-templates)Generate Applications from Templates

Use local templates from Anypoint Exchange as the foundation for your generated applications. This ensures that new integrations follow your organization’s established patterns and best practices. For more information, see [Generate Applications from Exchange Templates](https://docs.mulesoft.com/anypoint-code-builder/vibes-create-integrations#vibes-generate-apps-from-templates).

#### [](#include-custom-connectors-in-generated-applications)Include Custom Connectors in Generated Applications

Generate applications that use custom connectors published to your private Anypoint Exchange. This update allows you to integrate with internal or specialized systems during the automated generation process. For more information, see [Include Custom Connectors in Generated Applications](https://docs.mulesoft.com/anypoint-code-builder/vibes-create-integrations#vibes-custom-connectors-generated-apps).

#### [](#invoke-exchange-apis-using-rest-connectors)Invoke Exchange APIs Using REST Connectors

Generate applications that call APIs published to Anypoint Exchange. MuleSoft Vibes now uses REST connectors to invoke these APIs, making it easier to reuse existing assets across your landscape. For more information, see [Invoke Exchange APIs Using REST Connectors](https://docs.mulesoft.com/anypoint-code-builder/vibes-create-integrations#vibes-exchange-apis-rest-connectors).

#### [](#monitor-token-consumption-in-mulesoft-vibes)Monitor Token Consumption in MuleSoft Vibes

Track the number of tokens consumed for each request and task directly within the Vibes window. This visibility helps you manage your usage and understand the resource cost of your generation tasks. For more information, see [Monitor Token Consumption in MuleSoft Vibes](https://docs.mulesoft.com/anypoint-code-builder/vibes-get-started#vibes-token-consumption-monitoring).

### [](#mulesoft-mcp-server-project-updates)MuleSoft MCP Server Project Updates

MuleSoft MCP Server includes tool updates. For more information, see [MuleSoft MCP Server Release Notes](https://docs.mulesoft.com/jp/release-notes/mulesoft-mcp-server/mulesoft-mcp-server-release-notes#new-features-mcp-server-mar16-26).

### [](#dataweave-transform-mime-type)Expanded MIME Type Support in DataWeave Transform

DataWeave Transform in Anypoint Code Builder now expands support for MIME types across the Transform mapper. The component automatically adjusts DataWeave script headers based on the selected metadata and improves preview capabilities across additional formats, including Excel (XLSX) and CSV files with custom separators. These improvements help ensure that generated transformations remain consistent with Mule runtime behavior across a wider range of data formats.

### [](#code-snippets-removal)Removal of Code Snippets Feature

Anypoint Code Builder deprecates the code snippets feature.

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
<p>The <strong>Open Project</strong> tool no longer closes the current workspace when opening a project folder during application generation.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21351774</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Core models for the Mule runtime are now correctly cached. This change prevents the design service from starting unnecessarily and improves startup performance.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21354463</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Workspaces now open correctly when you create an integration project from a template.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21414040</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Integration projects created from a template now correctly include <strong>JavaSpecifications</strong> in the <strong>mule-artifact.json</strong> file.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21439730</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>Project Properties</strong> now correctly reflect the JDK version immediately after it is downloaded.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21514611</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Login now works as expected on VDI machines after a previous logout.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21145337</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Applications now correctly inherit characteristics from the parent pom file.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21368450</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Instantiate a Mule framework instance using plugins without encountering <strong>NoSuchMethodException</strong>.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-20922748</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Project-specific connector operations now display correctly in the canvas without requiring you to reopen the file.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21582912</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#Feb24-2026)February 24, 2026

Anypoint Code Builder releases these patch versions in the Anypoint Extension Pack and the Cloud IDE.

- Extension pack version: 1.16.1
    
    To use this extension pack in the desktop IDE, see [Set up the Desktop IDE](https://docs.mulesoft.com/anypoint-code-builder/start-acb#set-up-desktop).
- Cloud IDE version: 1.16.2
    
    This cloud IDE version runs the 1.16.2 extension pack.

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
<p>The bundled Mule runtime is no longer copied empty in the Web IDE.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21314634</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Mule projects located outside of the Anypoint Studio workspace folder now import correctly into the Anypoint Code Builder workspace.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21294903</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Fixed an issue where project deployment to CloudHub 2.0 failed because the system looked for an incorrect JAR file name after a successful package operation.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21304545</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The custom metadata UI now loads correctly for projects with paths that contain spaces.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21308475</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#Feb17-2026)February 17, 2026

Anypoint Code Builder releases this version in the Anypoint Extension Pack and the Cloud IDE.

- Extension pack version: 1.16.0
    
    To use this extension pack in the desktop IDE, see [Set up the Desktop IDE](https://docs.mulesoft.com/anypoint-code-builder/start-acb#set-up-desktop).
- Cloud IDE version: 1.16.0
    
    This cloud IDE version runs the 1.16.0 extension pack.

### [](#features-Feb17-2026)What’s New

This release introduces these features.

- [External Library Configuration for Mule Projects](#external-libraries-mule-projects-feb17-26)
- [Custom Metadata Support](#custom-metadata-support-feb17-26)
- [AI-Powered Auto Mapping with Enhanced Error Feedback](#ai-powered-auto-mapping-feb17-26)
- [Bundled Runtimes for Instant Project Editing](#bundled-runtimes-feb17-26)
- [Workspace Validation for Mule Projects](#workspace-validation-feb17-26)

### [](#external-libraries-mule-projects-feb17-26)External Library Configuration for Mule Projects

You can now add and manage external libraries for Mule projects directly from Anypoint Code Builder. This lets you configure project-level dependencies using recommended libraries, Maven dependencies, or local files. Configured libraries are added to the project POM and applied to all components that require them. You can also edit or remove libraries from the same configuration interface.

### [](#custom-metadata-support-feb17-26)Custom Metadata Support

You can now define and assign your own custom metadata within the canvas UI to accurately visualize and test your organization’s data structures for your integration projects. By using a dedicated tab in the configuration panel, you can create metadata for inputs and outputs using common formats like CSV, JSON, and XML to make sure your data transformations are accurate. For more information see [Managing Custom Metadata](https://docs.mulesoft.com/anypoint-code-builder/int-manage-custom-metadata).

### [](#ai-powered-auto-mapping-feb17-26)AI-Powered Auto Mapping with Enhanced Error Feedback

You can now better debug your transformations with comprehensive error feedback for GenAI actions—including authorization, metadata, and request limits—ensuring a more reliable and guided mapping experience. The **Transformation Builder** now provides categorized error guidance to help you troubleshoot authorization issues, metadata problems, and request limit errors, making it easier to diagnose and resolve issues when using AI-assisted transformations and mapping features.

### [](#bundled-runtimes-feb17-26)Bundled Runtimes for Instant Project Editing

You can now open and edit projects instantly without downloading separate Mule runtime versions. Anypoint Code Builder now ships bundled runtimes used for editing and metadata discovery (DataSense). You must download the exact runtime versions if running or debugging your app.

### [](#workspace-validation-feb17-26)Workspace Validation for Mule Projects

Anypoint Code Builder now validates your project structure and provides guidance when a Mule project isn’t configured correctly. When creating new projects, you can select **Create in workspace** to organize multiple projects in a multi-root workspace. You can also import and validate existing Anypoint Studio workspaces and use MuleSoft Vibes to switch between workspaces using natural language. For more information, see [Working with Workspaces](https://docs.mulesoft.com/anypoint-code-builder/start-workspaces).

### [](#mulesoft-mcp-server-project-updates-2)MuleSoft MCP Server Project Updates

MuleSoft MCP Server includes tool updates. For more information, see [MuleSoft MCP Server Release Notes](https://docs.mulesoft.com/jp/release-notes/mulesoft-mcp-server/mulesoft-mcp-server-release-notes#new-features-mcp-server-feb17-26).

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
<p>Duplicate runtime arguments from <code>run</code> and <code>debug</code> commands are removed, and arguments are now passed correctly without redundancy in the execution string.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-20293482</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Standalone DataWeave library projects in Anypoint Code Builder now execute correctly across all workspace configurations.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-20334373</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Error handling logic now works as expected and provides uniform behavior and messaging consistency across the IDE.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-20364853</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Project properties and connection lists now display correctly and are no longer hidden or empty.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-20531631</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Mule Maven plugin dependencies now resolve correctly in clean .m2 repositories without manual intervention.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-20825706</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Processors can now be added as expected to the beginning of existing components within the <strong>Process Record</strong> section of a <strong>Batch Job</strong> component.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-20926265</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Components are now placed in the correct location during drag operations on the UI canvas.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-20926514</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <strong>Transform Message</strong> component content is now visible without the requirement of CDATA tags.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21146025</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Database connection configurations in the global configuration page now update the XML source correctly.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21147450</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Socket timeout exceptions no longer occur when loading connector operators.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-20201721</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#Feb06-2026)February 6, 2026

Anypoint Code Builder releases this version in the Anypoint Extension Pack and the Cloud IDE.

- Extension pack version: 1.15.0
    
    To use this extension pack in the desktop IDE, see [Set up the Desktop IDE](https://docs.mulesoft.com/anypoint-code-builder/start-acb#set-up-desktop).
- Cloud IDE version: 1.15.0
    
    This cloud IDE version runs the 1.15.0 extension pack.

### [](#features-Feb06-2026)What’s New

This release introduces these features.

### [](#mule-runtime-4-11-0-support)Support for Mule Runtime 4.11.0

Anypoint Code Builder now supports Mule runtime 4.11.0 for creating and managing Mule projects. Create new projects with Mule runtime 4.11.0 or update existing projects to use this runtime version in project properties.

### [](#new-features-agent-networks-feb6-26)Agent Network Project Updates

Agent networks now support these authentication types:

- OAuth 2.0 OBO Credential Injection using OAuth 2.0 Token Exchange or Microsoft Entra ID On-Behalf-Of protocols
- In-Task Authorization Code

For more information about these types, see the [Agent Network YAML File Reference](https://docs.mulesoft.com/agent-network/1.0/agent-network-project-files#authentication-types).

### [](#mulesoft-mcp-server-project-updates-3)MuleSoft MCP Server Project Updates

MuleSoft MCP Server includes tool updates. For more information, see [MuleSoft MCP Server Release Notes](https://docs.mulesoft.com/jp/release-notes/mulesoft-mcp-server/mulesoft-mcp-server-release-notes#new-features-mcp-server-feb6-26).

### [](#scaffold-and-implement-apis-with-vibes)Scaffold and Implement APIs with Vibes

MuleSoft Vibes can now scaffold and implement API specifications on your local machine or from Anypoint Exchange. This ensures accurate project structures and a seamless transition from scaffolding to adding application logic, reducing manual configuration and preventing project errors.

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
<p>The <code>command 'mule-dx-mule-dev.runMuleProject'</code> error no longer occurs when selecting <strong>Run Mule Project</strong> in the <strong>Mule</strong> option.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-20978630</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>You can now edit nested connections from different XML files as expected.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-20898437</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The Exchange search filter is no longer breaking search results.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-21018002</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#Jan15-2026)January 15, 2026

Anypoint Code Builder releases this patch version in the Anypoint Extension Pack and the Cloud IDE.

- Extension pack version: 1.14.1
    
    To use this extension pack in the desktop IDE, see [Set up the Desktop IDE](https://docs.mulesoft.com/anypoint-code-builder/start-acb#set-up-desktop).
- Cloud IDE version: 1.14.1
    
    This cloud IDE version runs the 1.14.1 extension pack.

### [](#features-Jan15-2026)What’s New

This release introduces these features.

### [](#dataweave-mapping-enhancements)DataWeave Mapping Enhancements

- **Advanced nested array mapping**: **DataWeave Transform** now supports dragging fields within nested objects and arrays more intuitively. When mapping fields into an existing `map` function, the UI automatically resolves the correct scope and variables to generate accurate DataWeave scripts.
- **Automated hierarchical array mapping**: **DataWeave Transform** now intelligently handles mapping between different array levels. When dragging a top-level source array to a nested target array, the tool automatically generates the required parent-to-child wrapping and map functions to maintain the correct output structure.
- **Intelligent scalar-to-object refactoring**: **DataWeave Transform** now automatically handles the transition from scalar assignments to nested object structures. When you map nested fields within an object node, Anypoint Code Builder refactors the script to ensure a valid hierarchy without requiring manual code cleanup.

### [](#canvas-loading-status-indicator)Canvas Loading Status Indicator

A loading status indicator now shows while the canvas initializes. This enhancement provides more visible and integrated feedback during project loading and synchronization tasks, improving the overall responsiveness of the design experience.

### [](#optimized-canvas-connectors)Optimized Canvas Connectors

The design of flow edges and connectors is improved to increase visual density. This update allows for a more compact representation of integration flows, enabling users to view more content and steps within the canvas.

#### [](#agent-network-project-creation)Agent Network Project Creation

You can now create Agent Network projects directly from the project creation flow. The project creation interface includes Agent Network configurations for setting up advanced project environments within the Anypoint Code Builder workspace.

#### [](#refined-api-specification-selection)Refined API Specification Selection

The project creation form is now clearer and more intuitive when starting new Mule projects based on existing API definitions.

#### [](#centralized-dependency-error-reporting)Centralized Dependency Error Reporting

The dependency-related errors are now shown in the **PROBLEMS** tab so that you can identify and resolve Maven resolution or library conflicts more efficiently without searching through background logs.

#### [](#mulesoft-mcp-server-project-updates-4)MuleSoft MCP Server Project Updates

MuleSoft MCP Server includes three new tools:

- `implement_api_spec`
- `generate_munit_test`
- `modify_munit_test`

For more information about these tools, see [MuleSoft MCP Server Release Notes](https://docs.mulesoft.com/jp/release-notes/mulesoft-mcp-server/mulesoft-mcp-server-release-notes#new-features-mcp-server-jan15-26).

#### [](#new-features-agent-networks-jan15-26)Agent Network Project Updates

- Agent network now supports Gemini models. Specify these parameters in the LLM section of the `agent-network.yml` file.
    
    - `thinkingBudget`: Sets a token budget for the reasoning phase. (Applies only to Gemini 2.5 series.)
    - `thinkingLevel`: Controls the depth of the reasoning process. (Applies only to Gemini 3 series.)
    - `temperature`: Controls randomness.
    - `topP`: Nucleus sampling parameter.
    - `responseLogprobs`: Whether to return log probabilities.
    - `maxOutputTokens`: Maximum number of tokens that can be generated in the response.
        
        For more information about these parameters, see the [Agent Network YAML File Reference](https://docs.mulesoft.com/agent-network/1.0/agent-network-project-files#agent-network-yaml).
- The agent broker is now aware of which LLM model you select and uses the appropriate API. For example, if you’re using an OpenAI model, the broker now uses function calling rather than sending the system prompt, broker instructions, tools, and history as one prompt.

### [](#cleaner-project-context-menus)Cleaner Project Context Menus

Project context menus are now consistent across root and multi-root workspaces for supported Mule project types. Anypoint Code Builder actions are shown only when they apply to the selected project or folder, and related actions are grouped more clearly to improve discoverability.

### [](#cleaner-command-palette-actions)Cleaner Command Palette Actions

The Command Palette now shows a cleaner and more consistent set of Anypoint Code Builder commands across single-root and multi-root workspaces. Commands are clearly named, consistently prefixed with MuleSoft, and organized using descriptive categories such as API, Mule, and Agent Network.  
Only actions that initiate complete workflows appear in the Command Palette. Context-specific commands are available only when the required project context is active.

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
<p>Fixed an issue where switching between factory configurations in a JMS publish component caused XML corruption.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-20159060</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Fixed an issue in the Java module <strong>New</strong> operation where the error icon remained visible after the <strong>Constructor</strong> value is successfully configured. The UI now correctly clears the error state after valid configuration data is provided.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-20117914</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Fixed an issue in <strong>DataWeave Transform</strong> where mapping fields from a nested source to a nested target sometimes resulted in incorrect script nesting. The UI now accurately maintains the nested structure and context when multiple fields are mapped to the same target path.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-20208318</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Fixed an issue where creating a new API project inside a nested workspace folder prevented the project from opening or being added to the current workspace. Projects now open correctly regardless of their folder depth within the workspace.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-20212604</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Drag actions in <strong>Transformation Builder</strong> no longer occasionally result in a UI error state.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-20222649</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Anypoint Code Builder now correctly shows an error message when you open a project located outside the root folder or within the current workspace.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-20249789</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The canvas now accurately identifies and displays synthetic routes within connectors.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-20332947</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Anypoint Code Builder now displays an error related to project properties when your project fails to initialize correctly.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-20481957</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The editor now correctly uses UTF-8 encoding across all platforms to ensure that consistent data is displayed in the <strong>Transformation Builder</strong> input and output windows.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-20494670</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Fixed an issue with MCP tools that took no input arguments.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-20474172</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The DataWeave editor no longer becomes slow or unresponsive when working with large transformations, including freezes triggered by auto-save.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-19966256</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>DataWeave scripts no longer lose their formatting or collapse into a single line when you edit connection configurations or make unrelated project changes.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-20082580</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The canvas no longer gets stuck in an infinite loading state.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-20214677</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The HTTP Request component no longer reverts header or body values back to <code>payload</code> when editing them in the canvas UI.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-20581927</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>DataWeave mappings no longer drop type casting when concatenating expressions.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-20582971</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#Dec18-2025)December 18, 2025

Anypoint Code Builder releases this patch version in the Anypoint Extension Pack and the Cloud IDE.

- Extension pack version: 1.13.1
    
    To use this extension pack in the desktop IDE, see [Set up the Desktop IDE](https://docs.mulesoft.com/anypoint-code-builder/start-acb#set-up-desktop).
- Cloud IDE version: 1.13.1
    
    This cloud IDE version runs the 1.13.1 extension pack.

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
<p>CLI for Agent Fabric Plugin is updated to the latest version to address reported security vulnerabilities.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-20573569</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#Dec12-2025)December 12, 2025

Anypoint Code Builder releases this version in the Cloud IDE.

- Cloud IDE version: 1.13.0
    
    This cloud IDE version runs the 1.13.0 extension pack.

For a complete list of the features and fixed issues included in this release, see the [December 11, 2025](#Dec11-2025), Anypoint Code Builder release notes.

## [](#Dec11-2025)December 11, 2025

Anypoint Code Builder releases new features in the Anypoint Extension Pack.

- Extension pack version: 1.13.0
    
    To use this extension pack in the desktop IDE, see [Set up the Desktop IDE](https://docs.mulesoft.com/anypoint-code-builder/start-acb#set-up-desktop).

### [](#features-Dec11-2025)What’s New

This release introduces these features.

#### [](#new-enhancements-to-the-dataweave-transform-component)New Enhancements to the DataWeave Transform Component

This update includes several improvements to UI stability and the generative AI experience, such as optimized behavior in the **Transform Message** component UI and more responsive error handling for AI-powered actions.

#### [](#stability-enhancements)Stability Enhancements

##### [](#improved-mcp-config-reference-editing)Improved MCP Config Reference Editing

The Inference Connector configuration panel now reliably allows the added client to be edited when configuring an MCP config reference field.

##### [](#stabilized-audience-settings-for-mcp-listener)Stabilized Audience Settings for MCP Listener

Configuration of the audience field within the responses group of the MCP Tool Listener is now reliable and consistent, ensuring that the field appears correctly, even when imported from an XML file.

#### [](#new-features-agent-networks-dec11-25)Agent Network Project Updates

- The [Agent Network YAML File Reference](https://docs.mulesoft.com/agent-network/1.0/agent-network-project-files#agent-network-yaml) now includes all available parameters for each section.
- The `agent-network.yml` file now exposes new parameters from OpenAI.
    
    Specify these parameters in the `llm` section settings for OpenAI.
    
    - `reasoningEffort`: Constrains reasoning effort for reasoning models.
    - `temperature`: Controls randomness in the output.
    - `topP`: Nucleus sampling parameter.
    - `topLogprobs`: Number of most likely tokens to return at each position.
    - `maxOutputTokens`: Maximum number of tokens to generate.
    
    For more information about these parameters, see the [Agent Network YAML File Reference](https://docs.mulesoft.com/agent-network/1.0/agent-network-project-files#agent-network-yaml) and [OpenAI Platform API Reference](https://platform.openai.com/docs/api-reference/introduction).
- These agent network dependencies are updated:
    
    - OpenAI SDK version is updated to 4.8.0.
    - Mule HTTP Connector version is updated to 1.11.0.
    - A2A Connector version is updated to 0.4.0-BETA.
    - A2A SDK version is updated to 0.3.3-final.
    - MCP Connector version is updated to 1.3.0.
    - Caffeine version is updated to 3.2.3.
    - JaCoCo version is updated to 0.8.11.
    - `aspectj` version is updated to 1.9.22.1.
    - Common text version is updated to 1.14.0.

#### [](#git-installation-no-longer-required)Git Installation No Longer Required

- You no longer need to install git as part of the Anypoint Code Builder installation process.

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
<p>The <strong>Autodiscovery</strong> element no longer appears in the <strong>Add Component</strong> panel.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-16891052</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Users now receive a notification after successful deployment to CloudHub as expected.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-18079627</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>DataWeave output metadata is now correct in component fields.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-18553945</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The canvas now correctly reflects unsaved changes.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-18657386</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>CloudHub redeployment no longer fails intermittently.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-18727013</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <strong>Transformation Builder</strong> window for DataWeave no longer shows an error in the input sample on Windows systems.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-18911593</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The flow configuration UI attribute for enabling default events is now correctly written in the XML file.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-19117758</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The configuration UI no longer shows a default value for data types when no default value exists in the metadata.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-19175333</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Errors updating XML no longer occur on the canvas when updating auto closed tags.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-19211738</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Editing metadata in the <strong>Transform Message</strong> component now works correctly if the source is a DataWeave file.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-19273485</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <code>M2_REPO</code> variable is now used to populate the repository at startup.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-19476167</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The debugger now correctly pauses in the main flow and sub-flow after using <strong>Step into</strong>.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-19547488</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Toggling between <strong>INLINE</strong> or <strong>Bean</strong> mode to <strong>None</strong> now works correctly in the configuration panel.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-19623905</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>You can now input text for <code>Operations</code> in MuleSoft Vectors Connector as expected.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-19637694</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Validation now shows errors as expected for missing fields in the <strong>Database</strong> component.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-19679369</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The debugger now shows the breakpoint information as expected if <strong>Step into</strong> is used on a flow reference pointing to a flow in the configuration of a sub-folder.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-19679780</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Unauthorized errors no longer occur when the token expires.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-19971283</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>A2A Connector</strong> configurations now appear in version 0.4.0-BETA as expected.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-20004568</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>If deployment to CloudHub 2.0 fails, the user now gets an error notification.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-20030018</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>Transformation Builder</strong> no longer closes unexpectedly on Windows systems when pressing Ctrl+Backspace.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-20031151</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Error messages no longer repeatedly pop up for the same error during dependency resolution.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-20036183</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>A path traversal vulnerability in MuleSoft MCP Server tools is now fixed.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-20039005</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Intermittent corruption of the JDK installation no longer occurs.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-20052935</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>A server-side template injection vulnerability in MCP flow generation tools is now fixed.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-20053148</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The Dev Agent web fetch tool timeout is increased from 10 to 30 seconds to support slow-loading URLs.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-20084547</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>Expression Builder</strong> no longer breaks or displays incorrectly if the DataWeave transformation contains a long script.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-20086693</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The configuration UI in the Java module now successfully loads the <strong>Method</strong> field values.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-20112957</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Misleading stack traces from the Design Service logs that appeared when loading custom connectors are removed.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-20131222</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <strong>HTTP Listener</strong> component now secures the password during TLS setup as expected.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-20135822</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <strong>Anypoint Code Builder Integration Extension</strong> now uses the correct version of <code>org.mule.weave</code> dependencies instead of using the 2.6.1. version.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-20159499</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <strong>Anypoint Code Builder Platform Extension</strong> version 5.9.7 no longer breaks in Windows systems.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-20192341</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <strong>Expression Builder</strong> gear icon is now clickable as expected.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-20203410</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <strong>Audience</strong> field in the MCP tool listener configuration no longer intermittently fails to display.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-19127724</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The MCP configuration reference field in the <strong>Inference Connector</strong> can now be edited as expected.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-20018055</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The internal platform jar socket is now restricted to listening on localhost only, mitigating a potential Remote Code Execution (RCE) vulnerability.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-20194553</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Object group element attributes now update correctly in the UI, and inconsistent behavior related to empty element deletion in the <strong>Transform script</strong> field no longer occurs.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-20244840</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Custom metadata now shows as expected in the <strong>Output</strong> column of the mapping window for transform components.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-20062856</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>SAP Connector test connection no longer fails.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-19124681</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The scaffolding process no longer fails when the project ID used for scaffolding doesn’t match the project ID that was created.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-20201660</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Projects that are inherited from a Parent POM that use Maven’s CI-friendly version properties no longer incorrectly report that the parent POM can’t be found.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-20272484</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <strong>Connectors</strong> tab in <strong>Project Properties</strong> no longer fails to load when an incompatible connector version causes the Mule framework introspection to fail.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-19284941</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The code editor of a component is now resizable and shows line numbers.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-20060203</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The drag and drop action for simple <strong>Transform</strong> components no longer breaks the canvas view and flow XML on Windows systems.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-20439430</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The MuleSoft Dev Agent stream no longer intermittently throws an incorrect <code>ValidationException</code> error embedded within stream chunks.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-20068043</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>MuleSoft Dev Agent no longer fails due to streaming errors or server timeouts during operations.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-20023190</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>MuleSoft Dev Agent no longer experiences a five-second delay before making the first API call after being opened.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-20077965</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <strong>Map with AI</strong> feature in <strong>Transformation Builder</strong> now correctly displays user access errors when they occur.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-20276613</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <strong>Edit Sample Data File</strong> icon is no longer disabled in the <strong>Map with AI</strong> feature in <strong>Transformation Builder</strong>. Also, the default call when opening the Transform UI is removed, and the UI now shows a message instead of a spinning icon when the GenAI API call fails.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-20276613</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Anypoint Code Builder no longer fails to render all configuration parameters, such as the HTTP Requestor parameter, for the RosettaNet Connector in the Configuration UI.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-20190237</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Anypoint Code Builder no longer displays an incorrect compatibility error message when a project dependency is missing in the current Exchange environment.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-19750194</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The Import global element now recognizes flows defined within the imported plugin as expected.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-19986168</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The Visual Designer no longer fails to show and recognize shared configuration components when they’re inherited from a Parent POM.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-20178132</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Keyboard shortcuts, such as Command+C and Command+V, now work as expected when selecting and editing text in the DataWeave Editor.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-20162326</p>
</div></div></td>
</tr>
</tbody>
</table>

This release addresses the following issue with agent network projects:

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
<p>The distributed trace now correctly includes LLM calls for an agent broker.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-19825674</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#Nov12-2025)November 12, 2025

Anypoint Code Builder releases this patch version in the Anypoint Extension Pack and the Cloud IDE.

- Extension pack version: 1.12.2
    
    To use this extension pack in the desktop IDE, see [Set up the Desktop IDE](https://docs.mulesoft.com/anypoint-code-builder/start-acb#set-up-desktop).
- Cloud IDE version: 1.12.2
    
    This cloud IDE version runs the 1.12.2 extension pack.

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
<p>Anypoint Code Builder Platform Extension no longer fails on Windows systems.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-20192341</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#Nov10-2025)November 10, 2025

Anypoint Code Builder releases this patch version in the Anypoint Extension Pack and the Cloud IDE.

- Extension pack version: 1.12.1
    
    To use this extension pack in the desktop IDE, see [Set up the Desktop IDE](https://docs.mulesoft.com/anypoint-code-builder/start-acb#set-up-desktop).
- Cloud IDE version: 1.12.1
    
    This cloud IDE version runs the 1.12.1 extension pack.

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
<p>Some dependencies are updated to address reported vulnerabilities.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-20115973</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#Nov4-2025)November 4, 2025

Anypoint Code Builder releases new features in the Anypoint Extension Pack.

- Extension pack version: 1.12.0
    
    To use this extension pack in the desktop IDE, see [Set up the Desktop IDE](https://docs.mulesoft.com/anypoint-code-builder/start-acb#set-up-desktop).
- Cloud IDE version: 1.12.0
    
    This cloud IDE version runs the 1.12.0 extension pack.

For extension versions, see the [Change Log](https://marketplace.visualstudio.com/items/salesforce.mule-dx-extension-pack/changelog) in the VS Code Marketplace.

For more information, see [Known Issues](#known-issues) and [Compatibility](#compatibility).

### [](#features-Nov25)What’s New

This release introduces these features:

- [Support for Maven Multi-Module Projects and Parent POM Files](#multi-module)
- [Map with AI Now Detects and Applies Existing Metadata MIME Types](#dw-metadata-mime-types)
- [Agent Network Project Updates](#agent-networks-nov-25)
- [Support for Connection Configurations Defined in Dependencies](#dependency-connection-configs)

#### [](#multi-module)Support for Maven Multi-Module Projects and Parent POM Files

Anypoint Code Builder now supports Maven multi-module projects and parent POM file functionality. Define properties, dependencies, and versions once and share them across multiple projects, guaranteeing consistency and eliminating version drift. For more information, see [Importing Projects into Anypoint Code Builder](https://docs.mulesoft.com/anypoint-code-builder/int-import-mule-project).

#### [](#dw-metadata-mime-types)Map with AI Now Detects and Applies Existing Metadata MIME Types

The **Map with AI** tool is now enhanced to automatically detect and apply the existing metadata MIME types (such as `application/json`, `application/xml`, and `application/java`) defined in your project’s flow. When generating a DataWeave script, **Map with AI** now reads the input and output formats from the surrounding connectors and correctly applies those types to the generated script’s directives.

#### [](#agent-networks-nov-25)Agent Network Project Updates

The agent broker now dynamically adapts when any downstream AI asset changes its contract because the MCP and A2A metadata automatically refreshes every hour.

#### [](#dependency-connection-configs)Support for Connection Configurations Defined in Dependencies

Anypoint Code Builder now detects and loads connection configurations that are defined in external project dependencies. The tool scans all import statements in your Mule flows, locates the related files inside dependency JARs, and extracts the connection configurations they define. These configurations appear in both the XML view and the canvas view.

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
<p>Anypoint Code Builder now correctly resolves Maven settings and configurations against the <strong>settings.xml</strong> file and no longer creates a temporary <strong>acb_settings.xml</strong> file.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-19128433</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The canvas now refreshes automatically after updating the runtime version in project properties.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-19285759</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Pasting a component after a disabled component no longer breaks the canvas UI or prevents the flow from rendering.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-19719169</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <strong>Error Handler</strong> configuration now displays all applicable error types based on the components used in the flow as expected.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-19788055</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The Agent Fabric flag is now correctly enabled when switching from the Control Plane to EU Cloud in the desktop IDE.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-19810833</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The context menu no longer appears for nodes in the read-only Agent Fabric Authoring canvas.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-19840137</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The auto approval for tool execution in the Dev Agent chat window now works as expected.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-19842516</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Java processes no longer remain active after closing Anypoint Code Builder.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-19849557</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The local .m2 repository is now populated correctly at startup.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-19860834</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Dev Agent no longer becomes unresponsive.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-20051611</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Validation decorators now appear correctly in the canvas after adding a new connector or updating dependencies in the project <code>pom.xml</code> file.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-18741926</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The Java debug server that started automatically when running Mule apps is now disabled by default to prevent unauthorized access.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-18968450</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Anypoint Code Builder now loads the Maven <strong>settings.xml</strong> file at startup to correctly generate the <strong>acb_settings.xml</strong> file with the user’s configuration.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-19128433</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>MUnit configurations defined in the parent <code>pom.xml</code> file are now correctly inherited by child projects.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-19284704</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <code>minMuleVersion</code> value in the <code>mule-artifact.json</code> file is no longer overwritten by Anypoint Code Builder. Runtime feature toggles are now decoupled from this property.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-19374653</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Anypoint Code Builder no longer becomes unresponsive or stuck on the loading screen when adding components to a flow in customer projects.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-19525162</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The canvas now opens the correct configuration panel when selecting components.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-19687980</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Disabled components can now be copied and pasted successfully without triggering errors during node duplication.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-19760175</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>DataWeave actions now appear in the correct position within the context menu.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-19883653</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Anypoint Code Builder now defaults to the US production environment when the <code>ANYPOINT_ENV</code> variable is set to an unrecognized value.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-20003674</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Exchange search now correctly returns the <strong>Inference</strong> connector when using Mule runtime 4.9.10 or later.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-20054759</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The correct message is now displayed when attribute and variable samples are empty in the configuration panel.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-20057018</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Error messages related to connector dependencies now include a clickable <code>pom.xml</code> link.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-15813306</p>
</div></div></td>
</tr>
</tbody>
</table>

This release addresses the following issues with agent network projects:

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
<p>Agent brokers now maintain conversation context during multi-turn interactions.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-19825674</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Agent brokers now return properly formatted text content in input-required responses instead of empty strings.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-19880599</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#oct24-2025)October 24, 2025

Anypoint Code Builder releases new features in the Anypoint Extension Pack.

- Extension pack version: 1.11.6
    
    To use this extension pack in the desktop IDE, see [Set up the Desktop IDE](https://docs.mulesoft.com/anypoint-code-builder/start-acb#set-up-desktop).
- Cloud IDE version: 1.11.5
    
    This cloud IDE version runs the 1.11.6 extension pack.

For extension versions, see [Change Log](https://marketplace.visualstudio.com/items/salesforce.mule-dx-extension-pack/changelog) in the VS Code Marketplace.

For more information, see [Known Issues](#known-issues) and [Compatibility](#compatibility).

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
<p>Auto-approval for safe commands is now disabled in MuleSoft Dev Agent. Command execution now always requires explicit user approval, unless <strong>Execute all commands</strong> is enabled, preventing potential prompt injection exploits.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-19853225</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Editing VS Code configuration files (<code>.vscode/ and *.code-workspace</code>) now requires explicit approval.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-19853255</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Editing the MCP configuration file (<code>a4d_mcp_settings.json</code>) now requires explicit approval in MuleSoft Dev Agent.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-19853247</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#oct14-2025)October 14, 2025

Anypoint Code Builder releases new features in the Anypoint Extension Pack.

- Extension pack version: 1.11.5
    
    To use this extension pack in the desktop IDE, see [Set up the Desktop IDE](https://docs.mulesoft.com/anypoint-code-builder/start-acb#set-up-desktop).

For extension versions, see the [Change Log](https://marketplace.visualstudio.com/items/salesforce.mule-dx-extension-pack/changelog) in the VS Code Marketplace.

For more information, see [Known Issues](#known-issues) and [Compatibility](#compatibility).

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
<p>Core capabilities in the Design Service, including <strong>Test Connection</strong> and <strong>Run and Debug</strong>, function as expected on slow machines.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-19864902</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Data streaming issues are fixed now and responses from Model API no longer fail.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-19845839</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#oct8-2025)October 8, 2025

Anypoint Code Builder releases new features in the Anypoint Extension Pack and the Cloud IDE.

- Extension pack version: 1.11.4
    
    To use this extension pack in the desktop IDE, see [Set up the Desktop IDE](https://docs.mulesoft.com/anypoint-code-builder/start-acb#set-up-desktop).
- Cloud IDE version: 1.11.4
    
    This cloud IDE version runs the 1.11.4 extension pack.

For extension versions, see the [Change Log](https://marketplace.visualstudio.com/items/salesforce.mule-dx-extension-pack/changelog) in the VS Code Marketplace.

For more information, see [Known Issues](#known-issues) and [Compatibility](#compatibility).

### [](#features-10-08-25)What’s New

This version contains internal bug fixes and performance improvements.

## [](#oct-2025)October 3, 2025

Anypoint Code Builder releases new features in the Anypoint Extension Pack and the Cloud IDE.

- Extension pack version: 1.11.1
    
    To use this extension pack in the desktop IDE, see [Set up the Desktop IDE](https://docs.mulesoft.com/anypoint-code-builder/start-acb#set-up-desktop).
- Cloud IDE version: 1.11.0
    
    This cloud IDE version runs the 1.11.0 extension pack.

For extension versions, see [Change Log](https://marketplace.visualstudio.com/items/salesforce.mule-dx-extension-pack/changelog) in the VS Code Marketplace.

For more information, see [Known Issues](#known-issues) and [Compatibility](#compatibility).

### [](#features-Oct25)What’s New

This release introduces these features:

- [Agent Fabric](#agent-fabric)
- [MuleSoft Dev Agent](#dev-agent)
- [Batch Processing Support](#batch-process-support)
- [Duplicate Flows in Canvas](#duplicate-flows)
- [Copy and Paste Components in Canvas](#copy-paste-components)
- [Stability and Usability enhancements](#stability-usability-enhancements)
- [Mule Runtime Support](#mule-runtime-4-10-0-support)
- [Einstein Features and Free Trial Orgs](#einstein-and-free-trials)
- [More Agentic Integration Development with the Embedded MuleSoft Model Context Protocol (MCP) Server](#mcp-server)

#### [](#agent-fabric)Agent Fabric

Use Anypoint Code Builder to create, publish, and deploy agent networks as part of the Agent Fabric solution. Agent Fabric is a unified solution for governing and monitoring AI agents built anywhere, making it possible to build a collaborative digital workforce across any system or app. For more information, see [Build Agent Networks for Agent Fabric](https://docs.mulesoft.com/agent-network/latest/agent-network-overview).

#### [](#dev-agent)MuleSoft Dev Agent

The Agentforce panel in Anypoint Code Builder has been updated with MuleSoft Dev Agent. MuleSoft Dev Agent is an integrated assistant that enables developers to use natural language prompts to design, develop, and manage applications directly within Anypoint Code Builder.

Dev Agent unifies all generative AI capabilities into a single experience:

- Create and edit flows
- Generate and refine API specifications
- Configure connections and projects
- Deploy applications

Dev Agent can read and write directly to project files, and supports tools provided by embedded MCP servers.

For more information, see:

- [Creating API Specs with MuleSoft Vibes](https://docs.mulesoft.com/anypoint-code-builder/vibes-api-ai-create-spec)
- [Developing Integrations Using MuleSoft Vibes](https://docs.mulesoft.com/anypoint-code-builder/int-ai-developing-integrations)

#### [](#batch-process-support)Batch Processing Support

Create and configure batch jobs for processing large volumes of records asynchronously, in parallel, and in chunks to optimize performance and resource utilization. For more information, see [Batch Job (<batch:job/>)](https://docs.mulesoft.com/anypoint-code-builder/acb-component-batch).

#### [](#duplicate-flows)Duplicate Flows in Canvas

Duplicate flows in the canvas to create copies of existing flows with their components and configurations. For more information, see [Duplicate a Flow](https://docs.mulesoft.com/anypoint-code-builder/int-configure-components#duplicate-a-flow).

#### [](#copy-paste-components)Copy and Paste Components in Canvas

You can now copy components in your flow and paste them in the same or a different flow, while retaining their configuration. For more information, see [Copy Components](https://docs.mulesoft.com/anypoint-code-builder/int-configure-components#copy-components).

#### [](#stability-usability-enhancements)Stability and Usability enhancements

##### [](#object-store-in-global-configuration)Object Store in Global Configuration

Streamline your development with an improved visual and guided experience for configuring object stores in any component and reduce the need for manual XML coding.

##### [](#special-characters-support)Special Characters Support

You can now use special characters in flow names, password fields, connection configurations, and global elements.

##### [](#multiple-versions-of-a-connector-within-a-project)Multiple Versions of a Connector Within a Project

You can now use multiple versions of a connector in your projects.

##### [](#multi-level-connection-configurations)Multi level Connection Configurations

Easily manage and structure complex connection setups by layering connection configurations within each other directly from the UI.

##### [](#flow-error-handler-configuration)Flow Error Handler Configuration

New configuration options for handling errors in your Mule project flow.

##### [](#go-to-flow-keyboard-shortcut)Go to Flow Keyboard Shortcut

You can now quickly open a referenced flow by pressing Ctrl+Alt+g (Windows) or Cmd+Option+g (macOS) while the `Flow ref` component is selected.

For more information, see [Navigate to Referenced Flows](https://docs.mulesoft.com/anypoint-code-builder/int-configure-components#navigate-to-referenced-flows).

##### [](#notifications-with-project-context)Notifications with Project Context

Notifications now provide specific context about which projects are causing errors within a workspace.

##### [](#design-service-connection-on-non-english-computers)Design Service Connection on Non-English Computers

Users can now connect to the design service on a computer with a non-English language setting.

##### [](#initial-pom-xml-template-update)Initial pom.xml Template Update

The initial **pom.xml** template is updated to use HTTPS for Maven XSD to enhance its security.

##### [](#projects-open-in-current-window)Projects Open in Current Window

Projects created using the **Implement an API** option now open in the current window instead of a new one.

##### [](#map-and-transform-with-ai-improvements)Map and Transform with AI Improvements

The **Map and Transform with AI** feature now shows specific messaging when there is an error. Input and output metadata is no longer required for this feature.

##### [](#variable-and-attribute-configuration-in-transformations)Variable and Attribute Configuration in Transformations

You can now edit and configure variables and attributes within transformations from the UI.

#### [](#mule-runtime-4-10-0-support)Mule Runtime Support

Support for Mule runtime engine version 4.10.0 Edge with Java version 17. See [Compatibility](#compatibility).

#### [](#einstein-and-free-trials)Einstein Features and Free Trial Orgs

Einstein features are no longer be available on free trial Salesforce orgs. Users must link to their own Salesforce org to use these features. For more information, see [Anypoint Platform アカウントの管理](https://docs.mulesoft.com/jp/access-management/managing-your-account).

#### [](#mcp-server)More Agentic Integration Development with the Embedded MuleSoft Model Context Protocol (MCP) Server

Use natural language interaction to build Agent Fabric agent networks, manage governance rulesets, and more. Any agent can execute MuleSoft MCP Server tools. MCP provides extensibility for a wide array of agent types. For more information, see [MuleSoft MCP Server Release Notes](https://docs.mulesoft.com/mulesoft-mcp-server/mulesoft-mcp-server-release-notes).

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
<p>When setting up HTTP request headers, the IDE no longer incorrectly adds an empty array symbol #[] in the headers expression section of the flow XML code.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-19152657</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The inference connector no longer fails to retrieve and show dynamic data for the value provider field.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-19084301</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The IDE now correctly generates the default XML code snippets for nested fields, including arrays, objects, and unions.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-19144806</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>In the Salesforce Connector, the parameters for the "Salesforce - Query" connector no longer disappear after clicking on it from the "Set variable" connector.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-18836813</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The Agent Conductor module now displays correctly.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-19094498</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The paths for certain container route types, such as scatter-gather and first successful, no longer overlap with each other.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-19094528</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The connection test for the Kafka connector is now working as expected.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12553536</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The XML code is now generated in the correct order in the A2A Connector.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-19105944</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The MIME type parameters are shown as expected in the user interface.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-18106124</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>DataWeave data and functions no longer return empty if adding a new project to an existing workspace.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-18824864</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The agent conductor data now loads properly in the user interface.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-19154866</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Setting breakpoints on flow control nodes is now working as expected.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-18838355</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The debugger tool no longer disappears unexpectedly.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-19145809</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The flow name updates as expected if you close the panel right after changing the flow name.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-19147834</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The error message <code>java.lang.NoClassDefFoundError: org/mule.apikit.ApiParser</code> no longer appears when the design service starts.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-18195261</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The output of a DataWeave mapping for non-transform components is no longer incorrect.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-18566031</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The startup error no longer occurs in specific customer project.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-19337637</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The output variable of a DataWeave mapping is now correct.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-18566025</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Dynamic control data is no longer overridden if you switch nodes.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-19280291</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Adding a <code>Raise error</code> component no longer breaks DataSense for the entire flow.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-19404195</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Validation issues in the XML file are fixed when using the batch component.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-19136911</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>DataSense resolution errors no longer occur with certain components.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-19367638</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Sample data persistence calls for some nodes no longer fail.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-19145325</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Debug sessions are no longer killed on slower machines.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-19183938</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <code>Flow Ref</code> component now correctly gets the flow list even if a flow is disabled.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-19248177</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Breakpoints set in one file are no longer incorrectly shown in another file’s canvas.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-19302452</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>DataWeave expressions used within a <code>variable</code> of a <code>Transform Message</code> component are no longer lost.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-19336241</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Custom names for flows and error handlers are now correctly updated in the flow canvas.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-19121648</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The error state for connector routes is now displayed correctly.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-19388454</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <strong>Export Shareable Jar</strong> command on Windows no longer includes unwanted folders.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-19461974</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>NullPointerException</strong> no longer occurs if invoking <code>'getElementName()</code>.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-18727157</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <strong>Go to Flow</strong> command now correctly finds a sub-flow in a second file.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-19013755</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <strong>Map and Transform with AI</strong> feature is now working as expected.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-19134821</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#sep-2025)September 3, 2025

Anypoint Code Builder releases new features in the Anypoint Extension Pack and the Cloud IDE.

- Extension pack version: 1.10.2
    
    To use this extension pack in the desktop IDE, see [Set up the Desktop IDE](https://docs.mulesoft.com/anypoint-code-builder/start-acb#set-up-desktop).
- Cloud IDE version: 1.10.2
    
    This cloud IDE version runs the 1.10.2 extension pack.

For extension versions, see [Change Log](https://marketplace.visualstudio.com/items/salesforce.mule-dx-extension-pack/changelog) in the VS Code Marketplace.

For more information, see [Known Issues](#known-issues) and [Compatibility](#compatibility).

### [](#features-Sep25)What’s New

- Support for Mule runtime engine version 4.9.9 LTS with Java version 17. See [Compatibility](#compatibility).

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
<p>The platform extension pack is updated to version 5.7.2 to fix a compatibility issue with Intel Mac machines.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-19359467</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#aug-2025)August 19, 2025

Anypoint Code Builder releases this patch version in the Anypoint Extension Pack and the Cloud IDE.

- Extension pack version: 1.10.1
    
    To use this extension pack in the desktop IDE, see [Set up the Desktop IDE](https://docs.mulesoft.com/anypoint-code-builder/start-acb#set-up-desktop).
- Cloud IDE version: 1.10.1
    
    This cloud IDE version runs the 1.10.1 extension pack.

For extension versions, see [Change Log](https://marketplace.visualstudio.com/items/salesforce.mule-dx-extension-pack/changelog) in the VS Code Marketplace.

For more information, see [Known Issues](#known-issues) and [Compatibility](#compatibility).

## [](#august-11-2025)August 11, 2025

Anypoint Code Builder releases new features in the Anypoint Extension Pack and the Cloud IDE.

- Extension pack version: 1.10.0
    
    To use this extension pack in the desktop IDE, see [Set up the Desktop IDE](https://docs.mulesoft.com/anypoint-code-builder/start-acb#set-up-desktop).
- Cloud IDE version: 1.10.0
    
    This cloud IDE version runs the 1.10.0 extension pack.

For extension versions, see [Change Log](https://marketplace.visualstudio.com/items/salesforce.mule-dx-extension-pack/changelog) in the VS Code Marketplace.

For more information, see [Known Issues](#known-issues) and [Compatibility](#compatibility).

### [](#features-Aug25)What’s New

This release introduces this feature:

- Agentic Integration Development with the Embedded MuleSoft Model Context Protocol (MCP) Server
    
    With agentic integration development, build and manage your integration with natural language interaction, not code. Any agent can execute MuleSoft MCP Server tools to create, test, debug, and deploy Mule applications. MCP provides extensibility for a wide array of agent types. For more information, see [MuleSoft MCP Server Overview](https://docs.mulesoft.com/mulesoft-mcp-server/).

## [](#july-2025)July 21, 2025

Anypoint Code Builder releases new features in the Anypoint Extension Pack and the Cloud IDE.

- Extension pack version: 1.9.2
    
    To use this extension pack in the desktop IDE, see [Set up the Desktop IDE](https://docs.mulesoft.com/anypoint-code-builder/start-acb#set-up-desktop).
- Cloud IDE version: 1.9.2
    
    This cloud IDE version runs the 1.9.2 extension pack.

For extension versions, see [Change Log](https://marketplace.visualstudio.com/items/salesforce.mule-dx-extension-pack/changelog) in the Visual Studio Code Marketplace.

For more information, see [Known Issues](#known-issues) and [Compatibility](#compatibility).

### [](#features-Jul21)What’s New

- Support for Mule runtime engine version 4.9.7 LTS with Java version 17. See [Compatibility](#compatibility).

## [](#july-4-2025)July 4, 2025

Anypoint Code Builder releases new features in the Anypoint Extension Pack and the Cloud IDE.

- Extension pack version: 1.9.0
    
    To use this extension pack in the desktop IDE, see [Set up the Desktop IDE](https://docs.mulesoft.com/anypoint-code-builder/start-acb#set-up-desktop).
- Cloud IDE version: 1.9.0
    
    This cloud IDE version runs the 1.9.0 extension pack.

For extension versions, see [Change Log](https://marketplace.visualstudio.com/items/salesforce.mule-dx-extension-pack/changelog) in the Visual Studio Code Marketplace.

For more information, see [Known Issues](#known-issues) and [Compatibility](#compatibility).

### [](#features-jul-2025)What’s New

This release introduces these features:

- [Map Fields in DataWeave Expressions with AI](#dataweave-transform-map)
- [Generate DataWeave Transformations with AI](#dataweave-transform-map-transform)
- [Design API Specs with AI](#api-design)
- [Use A2A Connector (Beta) with Anypoint Code Builder](#a2a-connector)
- [Use MCP Connector 1.0 (Generally Available) with Anypoint Code Builder](#mcp-connector)
- [Create MUnit Test from Flow](#munit-flow)
- [Scope MUnit Tests to Specific Processors from UI](#munit-processor)
- [Comment Out Components in Canvas](#comment-out-canvas)
- [Navigate to Flows from Connectors](#navigate-to-flows)
- [Review Scaffolding Errors in Output Panel](#scaffolding-errors)
- [Open Projects in Canvas by Default](#canvas-default)
- [Enter Properties as Values in Fields in UI](#properties-in-fields)
- [Check Java and Mule Runtime Compatibility for All Connectors in Your Project](#connector-compatibility)
- [Use Anypoint Code Builder with Windows 11](#windows-11)
- [Agentforce Command Removed](#command-removed)
- [Fixed Issues](#july-25-fixed-issues)

#### [](#dataweave-transform-map)Map Fields in DataWeave Expressions with AI

Automatically generate field-to-field mappings based on input and output metadata with the assistance of AI.

For more information, see [Map with AI](https://docs.mulesoft.com/anypoint-code-builder/int-configure-dw-expressions#map-with-ai).

#### [](#dataweave-transform-map-transform)Generate DataWeave Transformations with AI

Generate full DataWeave transformations from input and output sample data with the assistance of AI.

For more information, see [Map and Transform with AI](https://docs.mulesoft.com/anypoint-code-builder/int-configure-dw-expressions#map-and-transform-with-ai).

#### [](#api-design)Design API Specs with AI

Use Einstein generative AI to generate API specs from a conversation.

For more information, see [Designing API Specs with AI](https://docs.mulesoft.com/anypoint-code-builder/mulesoft-vibes).

#### [](#a2a-connector)Use A2A Connector (Beta) with Anypoint Code Builder

This release introduces support for Anypoint Connector for Agent2Agent (A2A Connector) (beta). A2A Connector (beta) facilitates inter-agent communication for Large Language Model (LLM) agents and other applications by implementing the A2A protocol. This enables agents to interact and delegate specialized tasks to other agents. See [Built-In Connectors](https://docs.mulesoft.com/anypoint-code-builder/ref-connectors).

_A2A Connector is a beta connector that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and the Non-GA Gen AI and Non-GA Credit Consumption terms in the [Product Terms Directory](https://ptd.salesforce.com/?_ga=2.247987783.1372150065.1709219475-629000709.1639001992). Use of this beta connector with external systems or services consumes Mule messages and is at the Customer’s sole discretion._

#### [](#mcp-connector)Use MCP Connector 1.0 (Generally Available) with Anypoint Code Builder

This release introduces support for the generally available version of Anypoint Connector for MCP (MCP Connector). Previously, Anypoint Code Builder supported the beta version of MCP Connector. If you used the beta version of MCP Connector, remove `-Dmule.http.service.implementation=NETTY` from Runtime: Default Arguments in MuleSoft Settings. Also, the Design Service: System Properties setting is removed from MuleSoft Settings.

MCP Connector helps you expose your Mule application as a tool that any AI client supporting Model Context Protocol (MCP) can use to perform real-world actions. See [Built-In Connectors](https://docs.mulesoft.com/anypoint-code-builder/ref-connectors).

#### [](#munit-flow)Create MUnit Test from Flow

Create MUnit tests for your Mule project directly from the context menu of a flow.

For more information, see [Create a Test from a Flow](https://docs.mulesoft.com/anypoint-code-builder/int-test-munit#create-test-from-flow).

#### [](#munit-processor)Scope MUnit Tests to Specific Processors from UI

Select the processors and attributes in a Mule flow from the UI for testing to i​ncrease precision, identify issues faster, and create tests more efficiently.

For more information, see [Targeting Specific Processors and Attributes in Your Test](https://docs.mulesoft.com/anypoint-code-builder/int-test-munit#targeting-specific-processors-and-attributes-in-your-test).

#### [](#comment-out-canvas)Comment Out Components in Canvas

Comment out components directly in Anypoint Code Builder canvas. Disabled components can also be deleted in bulk for cleanup purposes.

#### [](#navigate-to-flows)Navigate to Flows from Connectors

You can now open the target flow referenced by a connector, using the **Go to Flow** option in the context menu for application flows and MUnit test flows to trace and manage application logic across modular flows.

#### [](#scaffolding-errors)Review Scaffolding Errors in Output Panel

Now it’s even easier to troubleshoot errors when creating a project. In the Output panel, there’s a new **MuleDX Server - Scaffolding** option. Select that option to show the MuleDX Server log content that’s related to scaffolding only.

![Output panel with Mule DX Server: Scaffolding selected](/mulesoft/current/ja-jp/release-notes/_images/code-builder/scaffolding.png)

For more information, see [Viewing Logs and Errors](https://docs.mulesoft.com/anypoint-code-builder/start-open-output-panel).

#### [](#canvas-default)Open Projects in Canvas by Default

Anypoint Code Builder now opens projects in the canvas by default. You can save and debug your applications directly from the UI without switching views, streamlining your low-code experience.

#### [](#properties-in-fields)Enter Properties as Values in Fields in UI

Property mode `{}` now makes it possible to enter properties in number and boolean fields in the UI. Previously, it was possible only in the code editor.

![Create parent directories field with Property mode enabled](/mulesoft/current/ja-jp/release-notes/_images/code-builder/bracket.png)

#### [](#connector-compatibility)Check Java and Mule Runtime Compatibility for All Connectors in Your Project

Verify that your local and Anypoint Exchange connectors are compatible with your Java and Mule runtime version for your projects. Project Properties now tells you about incompatible versions and lets you fix them right away, accelerating development and reducing blockers, especially when importing projects. Previously, Project Properties verified compatibility of Anypoint Exchange connectors only.

For more information, see [Version Settings for Mule, Java, and Connectors](https://docs.mulesoft.com/anypoint-code-builder/int-versions).

#### [](#windows-11)Use Anypoint Code Builder with Windows 11

Anypoint Code Builder Desktop IDE now supports Windows 11.

For more information, see [Compatibility](#compatibility).

#### [](#command-removed)Agentforce Command Removed

The **MuleSoft: Open Agentforce** command is removed from the Command Palette. You can use the toolbar button to access the Agentforce panel when available.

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
<p>When you define a DataWeave multiline expression, code highlighting now works as expected.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-11492623</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#may-2025)May 27, 2025

Anypoint Code Builder releases new features in the Anypoint Extension Pack and the Cloud IDE.

- Extension pack version: 1.8.2
    
    To use this extension pack in the desktop IDE, see [Set up the Desktop IDE](https://docs.mulesoft.com/anypoint-code-builder/start-acb#set-up-desktop).
- Cloud IDE version: 1.8.3
    
    This cloud IDE version runs the 1.8.2 extension pack.

For extension versions, see [Change Log](https://marketplace.visualstudio.com/items/salesforce.mule-dx-extension-pack/changelog) in the VS Code Marketplace.

For more information, see [Known Issues](#known-issues) and [Compatibility](#compatibility).

### [](#features-May25)What’s New

- Authentication support for Cursor, Trae, and Windsurf.
- Support for Mule runtime engine version 4.9.4 LTS with Java version 17. See [Compatibility](#compatibility).

## [](#apr-2025)April 29, 2025

Anypoint Code Builder releases new features in the Anypoint Extension Pack and the Cloud IDE.

- Extension pack version: 1.8.1
    
    To use this extension pack in the desktop IDE, see [Set up the Desktop IDE](https://docs.mulesoft.com/anypoint-code-builder/start-acb#set-up-desktop).
- Cloud IDE version: 1.8.3
    
    This cloud IDE version runs the 1.8.1 extension pack.

For extension versions, see [Change Log](https://marketplace.visualstudio.com/items/salesforce.mule-dx-extension-pack/changelog) in the VS Code Marketplace.

For more information, see [Known Issues](#known-issues) and [Compatibility](#compatibility).

### [](#features-Apr25)What’s New

This release introduces support for Anypoint Connector for MCP (MCP Connector) (beta). MCP Connector (beta) helps you expose your Mule application as a tool that any AI client supporting Model Context Protocol (MCP) can use to perform real-world actions. For example, your MCP client can trigger a process, look up data, or transform records. See [Built-In Connectors](https://docs.mulesoft.com/anypoint-code-builder/ref-connectors).

_MCP Connector is a beta connector that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and the Non-GA Gen AI and Non-GA Credit Consumption terms in the [Product Terms Directory](https://ptd.salesforce.com/?_ga=2.247987783.1372150065.1709219475-629000709.1639001992). Use of this beta connector with external systems or services consumes Mule messages and is at the Customer’s sole discretion._

## [](#mar-2025)March 21, 2025

Anypoint Code Builder releases new features in the Anypoint Extension Pack and the Cloud IDE.

- Extension pack version: 1.8.0
    
    To use this extension pack in the desktop IDE, see [Set up the Desktop IDE](https://docs.mulesoft.com/anypoint-code-builder/start-acb#set-up-desktop).
- Cloud IDE version: 1.8.0
    
    This cloud IDE version runs the 1.8.0 extension pack.

For extension versions, see [Change Log](https://marketplace.visualstudio.com/items/salesforce.mule-dx-extension-pack/changelog) in the VS Code Marketplace.

For more information, see [Known Issues](#known-issues) and [Compatibility](#compatibility).

### [](#features-Mar25)What’s New

This release introduces these features:

- New DataWeave Transformation Builder Tool.
    
    Transform your message payload, attributes, and variables to the required output format and data structure with DataWeave Transformation Builder. See [Open Transformation Builder](https://docs.mulesoft.com/anypoint-code-builder/int-configure-dw-expressions#open-transformation-builder).
- Refine your flows through natural language interactions.
    
    Anypoint Code Builder dynamically updates your flow code based on your latest instructions, ensuring an easy and efficient workflow. Plus, access your chat history to track changes.
- Validate and publish your API project to Anypoint Exchange through a new intuitive user interface.
    
    See [Publishing API Projects to Exchange](https://docs.mulesoft.com/anypoint-code-builder/des-publish-api-spec-to-exchange).
- Build Agentforce integrations using Agentforce Connector 1.0.1 and Einstein AI Connector 1.1.1.
    
    See [Built-In Connectors](https://docs.mulesoft.com/anypoint-code-builder/ref-connectors).
- Agentforce for Anypoint Code Builder Generative Flows is now available on these Anypoint Platform control plane regions : [Canada Cloud](https://ca1.platform.mulesoft.com) and [Japan Cloud](https://jp1.platform.mulesoft.com).
- New documentation to help you migrate your Anypoint Studio Mule projects to Anypoint Code Builder.
    
    Learn how to import your Mule projects into Anypoint Code Builder to unlock a modern development experience with faster startup times, streamlined collaboration, and the integration of MuleSoft for Agentforce: Topic Center to enable API projects for topics and agents. See [Migrate Your Mule Project from Anypoint Studio to Anypoint Code Builder](https://docs.mulesoft.com/anypoint-code-builder/int-migrate-studio-to-acb).
- The Einstein generative flow feature is now called the Agentforce generative flow feature.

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
<p>DataSense now works as expected when a tag spans multiple lines.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12482310</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>DataSense now works as expected when you create a project with Mule runtime version 4.4 and no other runtime versions are downloaded.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-16117373</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#feb-2025)February 6, 2025

Anypoint Code Builder releases new features in the Anypoint Extension Pack and the Cloud IDE.

- Extension pack version: 1.7.0
    
    To use this extension pack in the desktop IDE, see [Set up the Desktop IDE](https://docs.mulesoft.com/anypoint-code-builder/start-acb#set-up-desktop).
- Cloud IDE version: 1.7.1
    
    This cloud IDE version runs the 1.7.0 extension pack.

For extension versions, see [Change Log](https://marketplace.visualstudio.com/items/salesforce.mule-dx-extension-pack/changelog) in the VS Code Marketplace.

For more information, see [Known Issues](#known-issues) and [Compatibility](#compatibility).

### [](#features-Feb25)What’s New

This release introduces these features:

- Support for [MuleSoft for Agentforce: Topic Center](https://docs.mulesoft.com/anypoint-code-builder/ai-enabling-api-project-topic-center).
    
    - Use the visual editor when you design an API to enable your API specifications for topics and agents.
    - Make your topic and action-enabled APIs available in Salesforce using Salesforce API Catalog.
    - Augment agent functionality by assigning topics to Agentforce agents in Agent Builder.
    - Use the provided governance rules to validate that your API is ready to generate agent actions and topics in Salesforce.
- Run MUnit tests from the canvas. See [Testing Projects with MUnit](https://docs.mulesoft.com/anypoint-code-builder/int-test-munit#run-tests-from-the-canvas).
- Configure proxy settings. See [Using a Proxy in Anypoint Code Builder](https://docs.mulesoft.com/anypoint-code-builder/ref-proxy-settings).
- Streamline productivity with performance enhancements for DataSense, flow canvas rendering, and connector configuration testing.
- Support for Mule runtime engine version 4.9 LTS with Java version 17. See [Compatibility](#compatibility).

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
<p>A notification now appears after you change the region in the <code>settings.json</code> file.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13184670</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>XML formatting is no longer corrupted when you add or update a connection configuration, or when you use the <strong>Format Document</strong> menu option.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-16850099</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Avro suggestions now appear when you define an Avro schema and declare a record inside a record property.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-16814386</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Correct suggestions now display for inline Avro schema payloads. The issue occurred inside maps that contained arrays.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-16809972</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Correct suggestions now display for values in fields of type map.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-16814887</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Syntax errors in DataWeave expressions in projects imported from Studio no longer occur. Anypoint Code Builder now automatically fetches the required dependencies when the project loads.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14037343</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>When you use a proxy, the Mule runtime options now appear in the UI form for creating a new integration project. You can click <strong>Create Project</strong> to create the project.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>None</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#dec-2024)December 9, 2024

Anypoint Code Builder releases a new feature in the Anypoint Extension Pack.

- Extension pack version: 1.6.0
    
    To use this extension pack in the desktop IDE, see [Set up the Desktop IDE](https://docs.mulesoft.com/anypoint-code-builder/start-acb#set-up-desktop).

For extension versions, see [Change Log](https://marketplace.visualstudio.com/items/salesforce.mule-dx-extension-pack/changelog) in the VS Code Marketplace.

For more information, see [Known Issues](#known-issues) and [Compatibility](#compatibility).

### [](#features-dec24)What’s New

- This product is now available on Hyperforce.
    
    Anypoint Platform instances on the Hyperforce infrastructure are:
    
    - [Canada Cloud](https://ca1.platform.mulesoft.com)
    - [Japan Cloud](https://jp1.platform.mulesoft.com)
        
        Exceptions:
        
        - Einstein for Anypoint Code Builder Generative Flows is available only on US and EU cloud hosts. Canada and Japan cloud hosts are currently not supported.
        - Cloud IDE is available only on US and EU cloud hosts. Canada and Japan cloud hosts are currently not supported.
- “Design Center” UI labels are renamed to “MuleSoft VCS”.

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
<p>Anypoint Connector for Zoom (Zoom Connector) component configuration view now correctly displays relevant options.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-17148078</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Adding a transform connector no longer incorrectly inserts <code>#[]</code> in script fields.</p>
</div>
<div class="paragraph">
<p>Previous:
<code>&lt;![CDATA[#["test"]]]&gt;</code></p>
</div>
<div class="paragraph">
<p>New:
<code>&lt;![CDATA["test"]]&gt;</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-17199037</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#nov-2024)November 4, 2024

Anypoint Code Builder releases a new feature in the Anypoint Extension Pack and the cloud IDE.

- Extension pack version: 1.5.0
    
    To use this extension pack in the desktop IDE, see [Set up the Desktop IDE](https://docs.mulesoft.com/anypoint-code-builder/start-acb#set-up-desktop).
- Cloud IDE version: 1.5.0
    
    This cloud IDE version runs the 1.5.0 extension pack.

For extension versions, see [Change Log](https://marketplace.visualstudio.com/items/salesforce.mule-dx-extension-pack/changelog) in the VS Code Marketplace.

For more information, see [Known Issues](#known-issues) and [Compatibility](#compatibility).

### [](#features-nov24)What’s New

The release introduces the following feature:

- The Einstein for Anypoint Code Builder Generative Flows feature is now enabled and managed in Anypoint Platform Access Management.
    
    For more information, see [Enabling Einstein for Anypoint Platform](#access-management::enabling-einstein.adoc).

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
<p>JMS Connector connections can now be validated with the <strong>Test Connection</strong> button.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-16983063</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#oct-2024)October 8, 2024

Anypoint Code Builder releases new features in the Anypoint Extension Pack and the cloud IDE.

- Extension pack version: 1.4.1
    
    To use this extension pack in the desktop IDE, see [Set up the Desktop IDE](https://docs.mulesoft.com/anypoint-code-builder/start-acb#set-up-desktop).
- Cloud IDE version: 1.4.6
    
    This cloud IDE version runs the 1.4.1 extension pack.

For extension versions, see [Change Log](https://marketplace.visualstudio.com/items/salesforce.mule-dx-extension-pack/changelog) in the VS Code Marketplace.

For more information, see [Known Issues](#known-issues) and [Compatibility](#compatibility).

### [](#features-oct24)What’s New

This release introduces these features:

- [Advanced Data Types](#data-types-advanced)
- [Connection Configurations from the UI](#connection-configurations)
- [Code Coverage Reports](#code-coverage-munit)
- [Deploy to CloudHub 2.0](#cloudhub-2-deployments)
- [Publish Mule Projects to Anypoint Exchange](#app-publish-exchange)
- [AsyncAPI Specification Design and Governance](#asyncapi-design)
- [AsyncAPI Support for Avro Schema Fragments](#asyncapi-avro)
- [AsyncAPI Implementation Support for Solace PubSub+ and Salesforce Platform Events Connectors](#solace-platform-support)
- [Support for Mule Version 4.8](#runtime-version-support)
- [Enhanced API Auto-Completion](#api-autocompletion)
- [API Autodiscovery](#api-autodiscovery)
- [Enhanced Debugging](#visual-debugger)
- [Custom Connector Support](#custom-connector-support)

#### [](#data-types-advanced)Advanced Data Types

The connection configuration panel in the canvas UI adds support for configuring connections, objects, arrays of non-primitive types, and multi-level dynamic lists. In the previous release, the configuration panel supported unions, arrays of primitive types, file selectors, and password fields.

For more information, see [Adding a Component to Your Project](https://docs.mulesoft.com/anypoint-code-builder/int-configure-components-add).

#### [](#connection-configurations)Connection Configurations from the UI

Connection configurations are global configurations that more than one component in a project can use. Anypoint Code Builder improves workflow by enabling you to check for components that use the connection through the UI.

For more information, see [Adding a Component to Your Project](https://docs.mulesoft.com/anypoint-code-builder/int-configure-components-add).

#### [](#code-coverage-munit)Code Coverage Reports

Anypoint Code Builder adds code coverage reports for testing integration and implementation projects with MUnit.

For more information, see [Running MUnit Tests with Coverage](https://docs.mulesoft.com/anypoint-code-builder/int-test-munit#run-coverage).

Additionally, you can now run MUnit tests in Anypoint Code Builder without setting your credentials in Maven.

#### [](#cloudhub-2-deployments)Deploy to CloudHub 2.0

In addition to supporting deployments of your integrations to CloudHub, Anypoint Code Builder adds support for deployments to CloudHub 2.0.

For more information, see [Deploying Mule Apps to CloudHub and CloudHub 2.0](https://docs.mulesoft.com/anypoint-code-builder/int-deploy-mule-apps).

#### [](#app-publish-exchange)Publish Mule Projects to Anypoint Exchange

Anypoint Code Builder adds functionality for publishing project templates and project examples to Anypoint Exchange. Publishing to Exchange enables your team to reuse your applications.

For more information, see [Publishing a Mule Project to Exchange](https://docs.mulesoft.com/anypoint-code-builder/int-export-mule-project#publishable).

#### [](#asyncapi-design)AsyncAPI Specification Design and Governance

Anypoint Code Builder now supports creating, designing, and governing AsyncAPI 2.6 specifications.

For more information, see:

- [Creating and Importing AsyncAPI API Specifications](https://docs.mulesoft.com/anypoint-code-builder/des-create-asyncapi-api-specs)
- [Validating API Specifications Against Governance Rulesets](https://docs.mulesoft.com/anypoint-code-builder/des-govern-api)

#### [](#asyncapi-avro)AsyncAPI Support for Avro Schema Fragments

Anypoint Code Builder adds support for creating and designing Apache Avro schema fragments. Ensure data consistency and interoperability in distributed systems by defining Avro schemas with structured data, including data types and fields.

For more information, see [Creating and Using API Spec Fragments](https://docs.mulesoft.com/anypoint-code-builder/des-create-api-fragments)

#### [](#solace-platform-support)AsyncAPI Implementation Support for Solace PubSub+ and Salesforce Platform Events Connectors

Anypoint Code Builder adds support for Solace PubSub+ and Salesforce platform events connectors.

Expand your integration capabilities and streamline event-driven architectures. For more information, see [Supported Message Brokers](https://docs.mulesoft.com/jp/apikit/latest/apikit-asyncapi-module-reference#supported-message-brokers).

Implementing AsyncAPI specifications using DataSense for Avro schemas requires Mule 4.8 or later.

#### [](#runtime-version-support)Support for Mule Version 4.8

Anypoint Code Builder adds support for Mule version 4.8 with Java versions 11 and 17. For more information, see [Mule and Java version support](#versions-mule-jdk).

#### [](#api-autocompletion)Enhanced API Auto-Completion

Anypoint Code Builder introduces enhanced API auto-completion. Instead of typing Ctrl+Space to activate the auto-completion menu in your API spec, you can place your cursor at the location in your API spec file where you require suggestions. If the line has some content, press Tab, press Space, or start typing after the content on the line to launch the menu. To close the auto-completion menu, press Escape.

- [Mule > Editor > Auto-completion: Enablement](https://docs.mulesoft.com/anypoint-code-builder/ref-mule-settings#setting-auto-complete)
    
    This setting is disabled by default.
- [Mule > Editor > Auto-completion: Trigger Delay](https://docs.mulesoft.com/anypoint-code-builder/ref-mule-settings#setting-auto-complete)

For more information on using auto-complete, see [Use Auto-Complete in the Editors](https://docs.mulesoft.com/anypoint-code-builder/start-discover-ui#use-autocomplete).

#### [](#api-autodiscovery)API Autodiscovery

Anypoint Code Builder supports configuring Mule apps for tracking requests with Autodiscovery.

Configure a Mule app to send request data to an API running on a Mule Gateway runtime in API Manager. The API tracks this data in charts in API Manager.

For more information, see [Tracking Requests with Autodiscovery](https://docs.mulesoft.com/anypoint-code-builder/int-autodiscovery-config).

#### [](#visual-debugger)Enhanced Debugging

Anypoint Code Builder adds breakpoint indicators in the canvas UI for components that have one or more breakpoints in the configuration XML. Indicators also display when stepping through a flow while debugging.

Additionally, you can add and remove breakpoints on components in the canvas UI.

For more information, see [Debugging Mule Applications](https://docs.mulesoft.com/anypoint-code-builder/int-debug-mule-apps).

#### [](#custom-connector-support)Custom Connector Support

Anypoint Code Builder now supports custom connectors that are locally bundled or published to Exchange.

For locally bundled connectors, add the dependency to your integration project by referencing the Maven dependency in your `pom.xml` file.

For connectors published to Exchange, add the component from the **Add Component** panel using the **Search in Exchange** toggle.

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
<p>The <strong>Governance Rulesets</strong> and <strong>Governance Results</strong> panels now update as expected when more than one project folder is open in a VS Code workspace.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-15677742</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>After iteratively scaffolding an API spec into an implementation project, the <strong>Data</strong> and <strong>Functions</strong> tabs in the expression builder no longer display the "loading" animation.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-15828343</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#aug-2024)August 17, 2024

Anypoint Code Builder releases a new feature in the Anypoint Extension Pack and the cloud IDE.

- Extension pack version: 1.3.0
    
    To use this extension pack in the desktop IDE, see [Set up the Desktop IDE](https://docs.mulesoft.com/anypoint-code-builder/start-acb#set-up-desktop).
- Cloud IDE version: 1.3.0
    
    This cloud IDE version runs the 1.3.0 extension pack.

For extension versions, see [Change Log](https://marketplace.visualstudio.com/items/salesforce.mule-dx-extension-pack/changelog) in the VS Code Marketplace.

For more information, see [Known Issues](#known-issues) and [Compatibility](#compatibility).

### [](#features-august-2024)What’s New

The release introduces the following feature:

- You can now use the Einstein for Anypoint Code Builder Generative Flows feature to jumpstart your integration development by generating flows for you. For more information about this feature, see [Developing Integrations Using MuleSoft Vibes](https://docs.mulesoft.com/anypoint-code-builder/int-ai-developing-integrations).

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
<p>The <strong>Governance Rulesets</strong> and <strong>Governance Results</strong> now update as expected when more than one folder is open in a VS Code workspace.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-15677742</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The <strong>Preview</strong> tab in the expression builder UI no longer produces an <code>Internal Error</code> message when you configure an attribute of a component’s child element in the XML editor <em>and</em> that attribute accepts DataWeave expressions. This issue affected all components with child attributes that accept expressions. The following example displays a child element with an attribute that contains a DataWeave expression:</p>
</div>
<div class="imageblock">
<div class="content">
<img src="https://docs.mulesoft.com/jp/release-notes/_images/code-builder/ki-w-15906886-june24.png" alt="Attribute with an expression in nested element of a component">
</div>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-15906886</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#jul-2024)July 2, 2024

This patch release addresses Anypoint Code Builder issues.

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
<p>You no longer have to update the runtime version when deploying a Mule application with Mule runtime version 4.6 or 4.7. This issue occurred when deploying to CloudHub from the IDE.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-15902597</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>A tooling client error no longer appears after creating a Java class, adding a New operation from the Java Module to a flow, selecting the class, and then refreshing Constructor.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-15877062</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The XML now reflects changes after configuring the Send operation of Anypoint Connector for Email (Email Connector) from the component configuration panel.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-15906937</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>After changing the class setting in the <strong>Class</strong> field, you no longer have to refresh the <strong>Method</strong> field before selecting from the list of methods in the class. This issue occurred when updating the Invoke, Invoke Static, or New operations from the Java Module in the configuration panel.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-15111695</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>To import DataWeave libraries when using functions outside of the Core library, you no longer have to use the <strong>Quick Fix</strong> option. The DataWeave libraries are now imported automatically.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-15673127</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The feedback button for the open beta of AsyncAPI support to implement event-driven architecture now consistently appears in the canvas.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-16084084</p>
</div></div></td>
</tr>
</tbody>
</table>

Patching the desktop IDE extensions requires a manual update or installation of the Anypoint Extension Pack. The cloud IDE is updated automatically.

- Extension pack version: 1.2.2
    
    To use this extension pack in the desktop IDE, see [Set up the Desktop IDE](https://docs.mulesoft.com/anypoint-code-builder/start-acb#set-up-desktop).
- Cloud IDE version: 1.2.4
    
    This cloud IDE version runs the 1.2.2 extension pack.

For extension versions, see [Change Log](https://marketplace.visualstudio.com/items/salesforce.mule-dx-extension-pack/changelog) in the VS Code Marketplace.

For more information, see [Known Issues](#known-issues) and [Compatibility](#compatibility).

## [](#jun-24-2024)June 24, 2024

AsyncAPI Beta: AsyncAPI 2.6 and 2.0 implementation features are now available for use in Anypoint Code Builder. The minimum Mule runtime engine requirement for this feature is Mule 4.6.

Before you can use these features, your Anypoint Platform organization administrator must accept the Beta terms and conditions from the Anypoint Code Builder landing page in Anypoint Platform. For guidance, see [Implementing AsyncAPI Specifications](https://docs.mulesoft.com/anypoint-code-builder/imp-asyncapi).

Anypoint Extension Pack has not changed since the [June 4, 2024 release](#jun-2024). If you installed or upgraded your extensions on the desktop IDE in that release, no installation or upgrade is required. The cloud IDE was updated automatically in that release.

To learn about the AsyncAPI journey, see [AsyncAPI Support to Implement Event-Driven Architecture](https://docs.mulesoft.com/jp/release-notes/platform/event-driven-api).

For more information, see [Known Issues](#known-issues) and [Compatibility](#compatibility).

## [](#jun-2024)June 4, 2024

Anypoint Code Builder releases new features in the Anypoint Extension Pack and the cloud IDE.

- Extension pack version: 1.2.1
    
    To use this extension pack in the desktop IDE, see [Set up the Desktop IDE](https://docs.mulesoft.com/anypoint-code-builder/start-acb#set-up-desktop).
- Cloud IDE version: 1.2.1
    
    This cloud IDE version runs the 1.2.1 extension pack.

For extension versions, see [Change Log](https://marketplace.visualstudio.com/items/salesforce.mule-dx-extension-pack/changelog) in the VS Code Marketplace.

### [](#features-jun24)What’s New

The release introduces the following features:

- [DataWeave Expression Builder](#dw-expression-builder)
- [Component Configuration Enhancements](#component-config-ui)
- [Support for Multiple Mule Runtime Versions with Java 17 or 11](#multiruntime)
- [Custom Java Classes and Code](#java-custom)
- [Maven Settings](#maven)
- [MUnit Support](#munit)
- [API Governance for REST APIs](#governance)

For more information, see [Known Issues](#known-issues) and [Compatibility](#compatibility).

#### [](#dw-expression-builder)DataWeave Expression Builder

Use the DataWeave expression builder when configuring your integrations and implementations from the UI.

DataWeave is a programming language designed for transforming data. Most components in Mule application flows use DataWeave expressions to select and transform messages (payload and attributes) or Mule variables.

The DataWeave expression builder helps you configure fields of components that accept expressions (**fx** fields). For each expression field, the feature provides an extra panel with the following tabs:

- **Data** for selecting a value (payload, attributes, or a Mule variables)
- **Functions** for selecting DataWeave functions to use in your expressions
    
    Function documentation is available from this tab by mousing over a function and getting details, including parameter descriptions and examples.
- **Preview** for running the expression on sample data

In addition, you can use autocomplete from an expression (**fx**) field for a component to select DataWeave functions from the Core module and other values accepted in this field.

For details, see [Using DataWeave Expressions and Transformations in Anypoint Code Builder](https://docs.mulesoft.com/anypoint-code-builder/int-configure-dw-expressions).

For more information about DataWeave and the Mule event structure, see [DataWeave Overview](https://docs.mulesoft.com/dataweave/latest/) and [Mule Event Structure](https://docs.mulesoft.com/mule-runtime/latest/about-mule-event).

#### [](#component-config-ui)Component Configuration Enhancements

Configure more of your integrations and implementations from the canvas UI. The configuration panel for components adds:

- An **Input/Output** tab to existing tabs (**General**, **Advanced**, and **Notes**) for Mule event metadata from the payload, attributes, Mule variables
- Support for additional data types in the configuration fields:
    
    - File selectors
    - Passwords
    - Array (primitive types only)
    - Union for some configurable data sets

For examples, see [Using DataWeave Expressions and Transformations in Anypoint Code Builder](https://docs.mulesoft.com/anypoint-code-builder/int-configure-dw-expressions).

#### [](#multiruntime)Support for Multiple Mule Runtime Versions with Java 17 or 11

Anypoint Code Builder now supports Mule runtime versions 4.4, 4.6, and 4.7 and compatible Java versions (Java 11 or Java 17) to run Mule apps for your implementation and integration projects (see [supported Mule and Java versions](#versions-mule-jdk)). In addition, when you create an integration project from a template or example project in Anypoint Exchange, the asset search displays assets set to use Mule 4.4 or higher, instead of 4.4 only.

Select the versions to run when creating or importing Mule applications in Anypoint Code Builder and when scaffolding an API specification into an implementation project.

The following settings are new in this release:

- **Mule > Application: Default Mule Runtime And Java Versions**: Sets default Mule and Java versions for all projects.
- **Project Properties** tabs for setting and changing Mule runtime, Java, and connector versions in an implementation or integration project.
    
    This feature is useful for updating to the latest minor version or when importing projects that use unsupported versions.
- **Mule: Home Directory**: Set the home directory for Mule runtime and Java downloads.
    
    This setting replaces the runtime settings **Mule > Runtime: Mule Home** and **Mule > Runtime: Mule Runtimes Directory**, which are no longer present in the **Settings** tab. In addition, the IDE no longer uses the directory `${user.home}/muleRuntimes/` to store Mule runtime versions.

Anypoint Code Builder - Mule Runtime Extension (`salesforce.mule-dx-mule-runtime`) is removed from Anypoint Extension Pack in this release. Instead of supplying a bundled runtime, the IDE provides an interface for downloading and installing runtime versions to use in your projects.

To remove the runtime extension from VS Code, open the **Extensions** panel, click **Anypoint Code Builder - Mule Runtime Extension**, and select **Uninstall**.

See [Version Settings for Mule, Java, and Connectors](https://docs.mulesoft.com/anypoint-code-builder/int-versions) for project and default version settings.

#### [](#java-custom)Custom Java Classes and Code

The Java module is now bundled into Anypoint Code Builder.

When you create a new Java class in a project, Anypoint Code Builder automatically adds the necessary dependencies to the project’s `pom.xml` and the namespace and schema locations to the configuration XML for the project.

New integration and implementation projects now add the directories `src/main/java` and `/src/test/java` for your custom Java work.

For documentation, see [Anypoint Code Builder を使用した Java Module の設定](https://docs.mulesoft.com/jp/java-module/latest/configure-java-module-acb).

To use auto-complete from the application XML to find module configuration options and to display lists of available Java classes and methods in a selected class, install [Extension Pack for Java](https://marketplace.visualstudio.com/items?itemName=vscjava.vscode-java-pack) from Microsoft to the IDE.

#### [](#maven)Maven Settings

To avoid changing any of your preferred Maven settings in `settings.xml`, Anypoint Code Builder now creates a separate settings file, `acb_settings.xml`.

The setting **Mule: Home Directory**, in the **Settings** tab, configures the location of this file. By default, the full path to the file is `{user.home}/AnypointCodeBuilder/maven/acb_settings.xml`.

For details, see [Maven Settings in Anypoint Code Builder](https://docs.mulesoft.com/anypoint-code-builder/ref-acb-maven).

#### [](#munit)MUnit Support

Anypoint Code Builder introduces limited support for testing with MUnit.

Run, modify, and create MUnit tests for your implementation and integration projects in Anypoint Code Builder. Import projects that contain MUnit test files. Test configuration is supported through the XML editor only at this time. For more information, see [Testing Projects with MUnit](https://docs.mulesoft.com/anypoint-code-builder/int-test-munit).

Some MUnit features supported by Anypoint Studio are not supported by Anypoint Code Builder in this release.

#### [](#governance)API Governance for REST APIs

Anypoint Code Builder now supports API Governance for REST APIs:

- Check conformance status of a project.
- Add rulesets to your project.
    
    You can also remove rulesets, change ruleset versions, and review ruleset configurations.
- Run and re-run validations against your API specifications.
    
    For supported specifications, see [Compatibility](#compatibility).
- Monitor the progress of a validation.
- Fix conformance issues.

See [Validating API Specifications Against Governance Rulesets](https://docs.mulesoft.com/anypoint-code-builder/des-govern-api).

## [](#apr-2024)April 19, 2024

Anypoint Code Builder updates the built-in Mule runtime engine to patch version `4.4.0-20240408`.

The Mule version is updated automatically in the cloud IDE but requires a manual update or installation of the Anypoint Extension Pack in the desktop IDE.

- Extension pack version: 1.0.8
    
    To use this extension pack in the desktop IDE, see [Set up the Desktop IDE](https://docs.mulesoft.com/anypoint-code-builder/start-acb#set-up-desktop).
- Cloud IDE version: 1.1.4
    
    This cloud IDE version runs the 1.0.8 extension pack.

For extension versions, see [Change Log](https://marketplace.visualstudio.com/items/salesforce.mule-dx-extension-pack/changelog) in the VS Code Marketplace.

For more information, see [Known Issues](#known-issues) and [Compatibility](#compatibility).

## [](#feb-2024)February 14, 2024

Anypoint Code Builder releases new features in the Anypoint Extension Pack and the cloud IDE.

- Extension pack version: 1.0.7
    
    To use this extension pack in the desktop IDE, see [Set up the Desktop IDE](https://docs.mulesoft.com/anypoint-code-builder/start-acb#set-up-desktop).
- Cloud IDE version: 1.1.3
    
    This cloud IDE version runs the 1.0.7 extension pack.

For extension versions, see [Change Log](https://marketplace.visualstudio.com/items/salesforce.mule-dx-extension-pack/changelog) in the VS Code Marketplace.

### [](#features-feb24)What’s New

The release introduces the following features:

- [Component Configuration Panel in the UI](#component-ui)
- [Integration Project Creation from Templates and Examples](#project-import)
- [API Design Project Improvements](#api-design-change)
- [Configuration XML File Creation Enhancement](#config-xml-creation)

#### [](#component-ui)Component Configuration Panel in the UI

Anypoint Code Builder introduces a configuration panel in the UI for components, such as connector operations, within integration and implementation projects. This feature simplifies component configuration.

The component configuration panel provides configuration options that are also available through the configuration XML files for your projects. Some components and fields continue to require configuration through the XML in this release. Continue to use XML for complex fields, identified as read-only fields in the UI, and for global configurations, such as connection configurations.

You can open the configuration panel from the canvas or from a configuration XML file within your project. See [Add a Component to Your Project](https://docs.mulesoft.com/anypoint-code-builder/int-create-integrations#add-components) and [Open a Component in the Canvas from the XML Editors](https://docs.mulesoft.com/anypoint-code-builder/int-create-integrations#open-component-from-xml).

#### [](#project-import)Integration Project Creation from Templates and Examples

Anypoint Code Builder adds the ability to import a template or example from Anypoint Exchange into an integration project within Anypoint Code Builder. After importing, you can continue to develop your integration. For information about templates and examples in Exchange, see [アセットタイプ](https://docs.mulesoft.com/jp/exchange/asset-types).

For guidance with importing from Exchange, click the tab **Start with a Project Template or Example** in the procedure [Create an Integration Project](https://docs.mulesoft.com/anypoint-code-builder/int-create-integrations#anchor-for-rns).

#### [](#api-design-change)API Design Project Improvements

This release introduces improvements and simplifications to the design process:

- Import API design projects from Design Center into Anypoint Code Builder. For details, see [Import an API Specification from Design Center](https://docs.mulesoft.com/anypoint-code-builder/des-create-api-specs#import-spec).
- Publish your API specifications and fragments to Anypoint Exchange without first syncing your code changes with the Anypoint source control management (SCM) system.
    
    Creating an API design project from scratch in Anypoint Code Builder no longer spawns a corresponding design project in Design Center or creates a connection to the Anypoint SCM. For details, see [Source Control for API Design Projects](https://docs.mulesoft.com/anypoint-code-builder/des-designing-api-specs#anypoint-scm).
- Set a business group for your API design project when you publish to Exchange instead of when you create the design project. For example, see the steps in [Publish an API Spec to Exchange](https://docs.mulesoft.com/anypoint-code-builder/des-publish-api-spec-to-exchange#publish-spec).

#### [](#config-xml-creation)Configuration XML File Creation Enhancement

Anypoint Code Builder enables you to create one or more additional configuration XML files from within your integration or implementation projects. This feature is useful for adding an implementation for an interface. The feature also enables you to split complex project code into more manageable pieces. For more information, see [Create an Additional Configuration XML File](https://docs.mulesoft.com/anypoint-code-builder/int-create-integrations#create-new-config).

For more information, see [Known Issues](#known-issues) and [Compatibility](#compatibility).

## [](#dec-2023)December 6, 2023

Anypoint Code Builder releases a patch to Anypoint Extension Pack and the cloud IDE.

- Extension pack version: 1.0.6
    
    To use this extension pack in the desktop IDE, see [Set up the Desktop IDE](https://docs.mulesoft.com/anypoint-code-builder/start-acb#set-up-desktop).
- Cloud IDE version: 1.0.3
    
    This cloud IDE version runs on the 1.0.6 extension pack.

The patch addresses the following issues:

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Description</th>
<th class="tableblock halign-left valign-top">Issue</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>When you open the IDE, the exception <code>dw-lang-server-language-0" java.lang.NoClassDefFoundError: org/jboss/shrinkwrap/resolver/api/maven/Maven</code> in the <strong>Mule DX Server</strong> logs no longer occurs because of an open workspace that contains a non-Mule project, such as an API spec project or other folders or files.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14268344</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The issue <code>java.io.FileNotFoundException</code> no longer occurs due to attempted parsing of files that do not exist.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14254505</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>After scaffolding an API spec into an interface within an implementation project, the IDE no longer produces the syntax validation issue <code>Configuration type reference is not compatible (INVALID_CONFIG_REFERENCE)</code> within the configuration XML for <code>config-ref</code> attribute-value pairs. Previously affected components include <code>&lt;http:listener/&gt;</code>, <code>&lt;apikit:router/&gt;</code>, and <code>&lt;apikit:console/&gt;</code>.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14243529</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>A test connection no longer fails with the error <code>'Invalid Connection ElementDeclaration is declaring an extension: 'HTTP' that is not part of the session: '[]'</code> after you copy and paste an HTTP Listener configuration (<code>&lt;http:listener-config/&gt;</code>) into a new project.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14252415</p>
</div></div></td>
</tr>
</tbody>
</table>

For more information, see [Known Issues](#known-issues) and [Compatibility](#compatibility).

## [](#oct-19-2023)October 19, 2023

Anypoint Code Builder releases a patch to the cloud IDE:

- 1.0.2 (Cloud IDE): The cloud IDE removes the proxy for security purposes. URLs that trigger flows in the cloud IDE through the proxy no longer work. To trigger locally hosted flows that use an HTTP listener, see [Triggering Flows in Your Development Environment](https://docs.mulesoft.com/anypoint-code-builder/int-trigger-flows).

There are no changes to the desktop IDE, which remains version 1.0.5.

## [](#oct-16-2023)October 16, 2023

Anypoint Code Builder releases these versions:

- 1.0.5 (Desktop IDE): Anypoint Code Builder for Desktop (desktop IDE) is generally available (GA) in this release.
- 1.0.1 (Cloud IDE): The cloud IDE for Anypoint Code Builder remains in open beta:
    
    <table><tbody><tr><td class="icon"><i class="fa icon-important" title="Important"></i></td><td class="content">Any use of an Anypoint Code Builder IDE in its beta state is subject to the applicable beta services terms and conditions, available from the cloud IDE.</td></tr></tbody></table>

The desktop IDE version 1.0.5 and cloud IDE version 1.0.1 both run on the same versions of the Anypoint Code Builder extensions, described in [Change Log](https://marketplace.visualstudio.com/items/salesforce.mule-dx-extension-pack/changelog), and provide the same features.

To set up and gain access to the IDEs, see [Getting Started with Anypoint Code Builder](https://docs.mulesoft.com/anypoint-code-builder/start-acb).

### [](#whats-new-2)What’s New

This release introduces:

- Anypoint Extension Pack version 1.0.5 for the desktop IDE on [VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=salesforce.mule-dx-extension-pack)
- API fragment support for JSON Schema
    
    See [Supported Specification Languages for API Fragments](https://docs.mulesoft.com/anypoint-code-builder/des-designing-api-specs#supported-fragment-languages).

## [](#open-beta)Open Beta

Prior to the Oct 16, 2023 release, MuleSoft released these open beta versions of Anypoint Code Builder:

- [September 2023 (Open Beta)](#sept-2023)
- [August 2023 (Open Beta)](#aug-2023)
- [June 2023 (Open Beta)](#june-2023)
- [April 24, 2023 (Open Beta)](#april-24-2023)
- [April 2023 (Open Beta)](#april-2023)

### [](#sept-2023)September 2023 (Open Beta)

This update to the open beta introduces Anypoint Code Builder for Desktop on Windows and new features for desktop and cloud IDEs.

- Windows support on the desktop IDE. See [Compatibility](#compatibility).
- Hot deployments are supported for debugging Mule applications. See [Hot Deploy When Debugging](https://docs.mulesoft.com/anypoint-code-builder/int-debug-mule-apps#hot-deploy).
- New export commands for packaging Mule applications within shareable and deployable JAR files. See [Exporting Mule Projects](https://docs.mulesoft.com/anypoint-code-builder/int-export-mule-project).

### [](#aug-2023)August 2023 (Open Beta)

This update to the open beta introduces Anypoint Code Builder for Desktop on MacOS and a new feature for desktop and cloud IDEs.

- Anypoint Extension Pack on [Visual Studio Marketplace](https://marketplace.visualstudio.com/items?itemName=salesforce.mule-dx-extension-pack) to support API specification design (OAS 3 and RAML), API implementation, and integration development  
      
    Install the _pre-release\_version. Attempting to install the \_release_ version produces an error.
- Support for the Mac operating system running on Intel or ARM processors (see [Compatibility](#compatibility))
- Desktop and cloud IDE support for the following features:
    
    - Secure configuration properties in your integrations and API implementations (see [Defining and Securing Properties for a Mule Application](https://docs.mulesoft.com/anypoint-code-builder/int-create-secure-configs))
    - Improvements to avoid reloading the IDE when unpacking the runtime for the first time

### [](#june-2023)June 2023 (Open Beta)

The update to the open beta for the web-based IDE introduces these features and improvements:

- Support for EU Cloud: EU Cloud users of Anypoint Platform can now use Anypoint Code Builder from their management plane.
    
    See [Getting Started with Anypoint Code Builder](https://docs.mulesoft.com/anypoint-code-builder/start-acb) for more information.
- Synchronization between a local API specification and Mule project: You can now work on your API specification and its Mule project implementation simultaneously.
    
    Anypoint Code Builder enables you to scaffold your API specification into a Mule project without publishing it to Exchange. You can work on your Mule project, then edit the API specification, and re-scaffold it to reflect your new changes. Both API design and API implementation tasks are now synchronized. You can then publish your API specification and deploy your Mule project from there.
    
    See [Iteratively Design and Implement an API Specification](https://docs.mulesoft.com/anypoint-code-builder/tut-local-api-specification) for more information.
- Updated UI canvas and code snippet support:
    
    - Directly import connectors from the canvas instead of using the dedicated command.
    - Use code snippets. See [Configuring Components](https://docs.mulesoft.com/anypoint-code-builder/int-configure-components) for more information.

### [](#april-24-2023)April 24, 2023 (Open Beta)

The update to the open beta for the cloud IDE introduces a number of features and improvements:

- Anypoint Code Builder migrated to a new underlying architecture.
- The URL for your cloud IDE instance changed. You can get the new URL by launching the cloud IDE from the central page or checking the IDE details.
- Your session cookie changed, so you must update it when [pinging a locally deployed application](https://docs.mulesoft.com/anypoint-code-builder/int-trigger-flows) from a REST client.

### [](#april-2023)April 2023 (Open Beta)

The update to the open beta for the cloud IDE introduces these features and improvements:

- Business group support enables you to control access to resources when working with assets from Anypoint Exchange.
- Search filters enable you to refine your search results when looking for an API asset from Anypoint Exchange. See [Filtering Search Results](https://docs.mulesoft.com/anypoint-code-builder/imp-filter-search-results) for more information.
- The canvas UI enables you to add components to flows in your integration.

## Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application/Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Platform</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">US Cloud, EU Cloud, and these Anypoint Platform control plane regions: <a href="https://au1.platform.mulesoft.com">Australia Cloud</a>, <a href="https://ca1.platform.mulesoft.com">Canada Cloud</a>, <a href="https://jp1.platform.mulesoft.com">Japan Cloud</a>, and <a href="https://gb1.platform.mulesoft.com">United Kingdom Cloud</a>. Anypoint Code Builder also connects to Anypoint Platform Private Cloud Edition (PCE). (Not supported by MuleSoft Government Cloud)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">API Governance</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Validations for REST API and AsyncAPI specs</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">CloudHub</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.0 and 2.0 (for deployments to the Sandbox environment)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">DataWeave</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Bundled with Mule runtime engine (built-in)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Java</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Multiple versions supported. See <a href="#versions-mule-jdk">supported Mule and Java versions</a>.</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Maven</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.9.4 (built-in)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule runtime engine</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Multiple versions supported. See <a href="#versions-mule-jdk">supported Mule and Java versions</a>.</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Operating system</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Windows 11, Windows 10, macOS Intel and ARM (M1 or M2)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Visual Studio Code</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Minimum version: 1.99.3
 <br>
Tested versions:</p>
</div>
<div class="ulist">
<ul>
<li>
<p>1.99.3 or later (macOS)</p>
</li>
<li>
<p>1.99.3 or later (Windows)</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Web browser</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/general/browser-support" class="xref page">Anypoint Platform のブラウザーサポート</a></p></td>
</tr>
</tbody>
</table>

In Anypoint Code Builder, Mule applications for your implementation and integration projects are compatible with the following Mule runtime engine (Mule) and Java versions:

Supported Mule and Java versions:

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Mule runtime version</th>
<th class="tableblock halign-left valign-top">Java version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule 4.13.x Edge</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Java 17</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule 4.12.x Edge</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Java 17</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule 4.11.x Edge</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Java 17</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule 4.10.x Edge</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Java 17</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule 4.9.x LTS</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Java 17</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule 4.8 Edge</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Java 11, Java 17</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule 4.6.x LTS</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Java 11, Java 17</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule 4.4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Java 11</p></td>
</tr>
</tbody>
</table>

Minor and major version changes to Mule require a manual update to your projects. Periodic Mule patch updates (such as from Mule 4.8.2 to 4.8.3) to Mule versions already downloaded to your IDE occur automatically when you log in to Anypoint Platform from the IDE.

<table>
<tbody><tr>
<td class="icon">
<i class="fa icon-important" title="Important"></i>
</td>
<td class="content">
<div class="paragraph">
<p>Starting May 18, 2026, publishing connectors and Mule plugins to Exchange requires <code>mule-extension-plugin</code> 1.9.0 or later. Update your plugin version before publishing new connector versions.</p>
</div>
</td>
</tr>
</tbody></table>

## Known Issues

For new known issues and workarounds for the February 6, 2025 release and later, see [Salesforce Known Issues](https://help.salesforce.com/s/issues).

These known issues and workarounds from the December 9, 2024 release still apply to this release:

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 83.3333%;">
<col style="width: 16.6667%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Limitation</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>When the Anypoint Code Builder launches for the first time, a corrupted dependency (<code>.m2\repository\net\minidev\accessors-smart\1.2\accessors-smart-1.2.pom</code>) can block the Anypoint Code Builder - Integration Extension when extracting the Mule runtime operation.
 <br>
 <br>
Workaround: Delete the dependency from <code>.m2\repository\net\minidev\accessors-smart</code>, and re-launch the IDE.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-14047707</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Previously configured sample data is overridden when selecting a component in the canvas UI.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-16270847</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>There is no command to delete dependencies related to assets that you import from Exchange to an API design project.
 <br>
 <br>
Workaround: Remove the dependency from the <code>dependencies</code> node in the <code>exchange.json</code> file.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-13822075</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Moving the editors while searching for components from the UI canvas causes your search to be canceled.
 <br>
 <br>
Workaround:
 <br>
Avoid rearranging your editors when using the component palette in the canvas.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-13172200</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Using autocompletion to create a parameter for the <code>value</code> field in the XML adds an extra <code>#[]</code> statement.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12444650</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Autocompletion does not work properly when more than one connector has the same prefix.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10667510</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Anypoint Connector for Apache Kafka (Apache Kafka Connector) does not display the <strong>Test Connection</strong> option.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12553536
<a id="import-issues"></a></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>DataSense doesn’t identify functions provided by a connector.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12448776</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>DataSense doesn’t reflect array structures at the payload’s root level.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12263085</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>DataWeave doesn’t recognize the larger context to which samples belong. So DataWeave requests sample data for all scripts within a single component.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">None</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>DataWeave validations to produce <code>Invalid input</code> errors on some multiline scripts because Anypoint Code Builder does not decode Unicode characters for new lines in XML (<code>&amp;#10;</code>). This limitation does not interrupt the correct execution of your Mule application.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11750473</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Updates to metadata in one component don’t trigger metadata validation in subsequent components. This issue causes Anypoint Code Builder to display potential issues in the subsequent components.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12215165</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>The Batch Job processor is not supported by the UI canvas or through auto-complete in the configuration XML.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">None</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>When scaffolding a GraphQL or AsyncAPI specification on Windows, an empty Mule configuration file with the name of the project is created in addition to the <code>flows.xml</code> file.
 <br>
 <br>
Workaround: Delete the empty file.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-15757808</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>When source validation is enabled, AsyncAPI messages are invalid if <code>mediaType</code> doesn’t match the specification.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-16663560</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>When source validation is disabled, AsyncAPI messages are sent downstream without transforming <code>mediaType</code>.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-16663585</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Source validation is not working with the Salesforce platform events <code>application/xml</code> content type.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-16756836</p></td>
</tr>
</tbody>
</table>

## [](#see-also)See Also

- [CloudHub](https://docs.mulesoft.com/cloudhub/)
- [Salesforce Help](https://help.salesforce.com)
- [MuleSoft Services](https://www.mulesoft.com/support-and-services)
- [Product Versioning and Back Support Policy](https://www.mulesoft.com/legal/versioning-back-support-policy)
- [Troubleshooting](https://docs.mulesoft.com/anypoint-code-builder/troubleshooting)
- [Known Issues](https://help.salesforce.com/s/issues)