---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 9511f909ddd42336f45786e5e3b6c6446fafbfa7ad38f99f7af1e2bc2b5bab03
title: OpenAPI Specification Support Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/platform/oas3.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/platform/oas3
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 32de7073252a4684eefb8a672da34e12de6fc02628ded1948dac9b0852063e2f
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# OpenAPI Specification Support Release Notes

You can implement, deploy, and operate REST APIs using native OpenAPI Specification (OAS) formats in Anypoint Platform.

## [](#december-15-2026)December 15, 2026

Support for OAS 3.2 is now available across the API lifecycle in Anypoint Platform, including Anypoint Code Builder, Exchange, APIkit for REST, API Manager, Omni Gateway, and API Experience Hub.

### [](#whats-new-in-oas-3-2)What’s New in OAS 3.2

OAS 3.2 supports these capabilities:

- `QUERY` HTTP method support, which enables sending rich input payloads (acting as a GET with a request body) for read-only search operations
- Alignment with JSON Schema 2020-12, including `oneOf`, `anyOf`, `allOf`, `if/then/else`, `prefixItems`, and `const`
- Nullable types declared natively with `type: ["string", "null"]` instead of `nullable: true`
- Sibling properties alongside `$ref`
- Numeric `exclusiveMinimum` and `exclusiveMaximum` values
- SPDX license identifiers in `info.license.identifier`

### [](#oas-3-2-support-in-anypoint-platform)OAS 3.2 Support in Anypoint Platform

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 20%;">
<col style="width: 60%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">API Lifecycle Stage</th>
<th class="tableblock halign-left valign-top">Product</th>
<th class="tableblock halign-left valign-top">Additional Information</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Design</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Anypoint Code Builder</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>You can design, develop, and implement OAS 3.2 API specifications in YAML or JSON format, with inline validation and autocompletion for JSON Schema 2020-12 keywords. You can create OAS 3.2 API fragments and reference them with <code>$ref</code>. You can publish the specifications to Exchange directly from Anypoint Code Builder. OAS 3.2 support requires Anypoint Code Builder extension pack version 1.29.0 or later. To scaffold OAS 3.2 specifications, use Mule runtime 4.13 or later. For more information, see:</p>
</div>
<div class="ulist">
<ul>
<li>
<p><a href="https://docs.mulesoft.com/anypoint-code-builder/des-designing-api-specs#supported-spec-languages" class="xref page">Supported Languages for API Specs</a></p>
</li>
<li>
<p><a href="https://docs.mulesoft.com/anypoint-code-builder/des-create-api-fragments#add-fragments-to-spec" class="xref page">Add an API Fragment to Your API Spec</a></p>
</li>
<li>
<p><a href="https://docs.mulesoft.com/anypoint-code-builder/imp-implement-api-specs#scaffold-new-integration" class="xref page">Scaffold an API into a New Project</a></p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Catalog</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Anypoint Exchange</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>You can upload and publish OAS 3.2 API specifications in YAML or JSON format and view the specification documentation. You can download OAS 3.2 assets in their original OAS version or as RAML. REST Connect generates Mule 4 connectors from OAS 3.2 API specifications. API Console renders OAS 3.2 schemas, and the mocking service validates requests against JSON Schema 2020-12.
Exchange displays <code>QUERY</code> endpoints with the correct HTTP method badge.
You can also filter assets by specification version.
API Console renders <code>QUERY</code> endpoints.
For more information, see:</p>
</div>
<div class="ulist">
<ul>
<li>
<p><a href="https://docs.mulesoft.com/jp/exchange/to-create-an-asset#create-an-api-asset" class="xref page">Create an API Asset</a></p>
</li>
<li>
<p><a href="https://docs.mulesoft.com/jp/exchange/to-download-an-asset" class="xref page">Download an API Asset</a></p>
</li>
<li>
<p><a href="https://docs.mulesoft.com/jp/exchange/to-deploy-using-rest-connect#api-spec-support" class="xref page">API Specification Support</a></p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Implement</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>APIkit for REST</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>You can scaffold Mule flows from OAS 3.2 API specifications. OAS 3.2 support requires APIkit for REST version 1.13.2 or later and Mule runtime 4.13 or later. The minimum Mule runtime version for other specifications doesn’t change. For more information, see <a href="https://docs.mulesoft.com/jp/apikit/latest/apikit-compatibility#language-and-protocol-support" class="xref page">APIkit Compatibility</a> and <a href="https://docs.mulesoft.com/jp/apikit/latest/apikit-4-scaffolding-reference" class="xref page">APIkit for REST Scaffolding Reference</a>.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Manage</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>API Manager</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>You can create API instances from OAS 3.2 API specifications for Mule Gateway and apply policies to them. For more information, see <a href="https://docs.mulesoft.com/jp/api-manager/latest/create-instance-task-mule" class="xref page">Adding a Mule Gateway API Instance</a>.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Manage</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Omni Gateway</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>You can create API instances from OAS 3.1 and OAS 3.2 API specifications for Omni Gateway in all modes (including managed, connected, and local modes) and apply policies, including on <code>QUERY</code> endpoints. OAS 3.2 support requires Omni Gateway version 1.15 or later. For more information, see <a href="https://docs.mulesoft.com/gateway/latest/#supported-protocols" class="xref page">Supported Protocols</a>.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Integration</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>MCP Server Bridge</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>You can expose OAS 3.2 API specifications as tools for Model Context Protocol (MCP) servers and manage client connections. For more information, see <a href="https://docs.mulesoft.com/agent-fabric/services-create-mcp-server" class="xref page">MCP Server Bridge</a>.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Share</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>API Experience Hub</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>You can publish OAS 3.2 API specifications and view the specification documentation.</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#upgrade-oas-3-1-api-specifications-to-oas-3-2)Upgrade OAS 3.1 API Specifications to OAS 3.2

OAS 3.2 is backward compatible with OAS 3.1 and adds these capabilities:

- The `QUERY` HTTP method, which sends a request body for read-only search operations
- Hierarchical tags for grouping operations

### [](#limitations)Limitations

- OAS 3.2 streaming responses, such as Server-Sent Events (SSE), aren’t supported in this release. This includes streaming response policies in API Manager and streaming indicators in API Console.
- OAS 3.2 top-level `webhooks` objects for describing out-of-band events aren’t supported.
- Exchange doesn’t resolve dynamic references (`$dynamicRef` and `$dynamicAnchor`) in OAS 3.2 API specifications and doesn’t apply custom `$schema` dialects. For more information, see [Creating an Asset](https://docs.mulesoft.com/jp/exchange/to-create-an-asset).
- Exchange doesn’t support importing and managing OAS 3.x components as Exchange dependencies inside a specification.
- API Manager doesn’t support the OAS 3.2 callback feature. To work around this limitation, handle the callback outside of the Mule runtime engine domain or use an OAS 3.2 specification that doesn’t use callbacks. For more information, see [Adding a Mule Gateway API Instance](https://docs.mulesoft.com/jp/api-manager/latest/create-instance-task-mule#notes).
- API Designer, Anypoint Studio, and API Community Manager don’t support OAS 3.2. To design OAS 3.2 API specifications, use Anypoint Code Builder.
- REST Connect doesn’t support webhooks or the `mutualTLS` security scheme in OAS 3.2 API specifications.
- CloudHub 2.0 doesn’t support the HTTP `QUERY` method.

## [](#november-19-2026)November 19, 2026

### [](#whats-new-in-oas-3-1)What’s New in OAS 3.1

- Omni Gateway now supports OAS 3.1 API specifications.
    
    You can create API instances from OAS 3.1 API specifications for Omni Gateway in all modes (including managed, connected, and local modes) and apply policies, including on QUERY endpoints. OAS 3.1 support requires Omni Gateway version 1.15 or later. For more information, see [Supported Protocols](https://docs.mulesoft.com/gateway/latest/#supported-protocols).
- MCP Bridge now supports OAS 3.1 API specifications.
    
    You can expose OAS 3.1 API specifications as tools for Model Context Protocol (MCP) servers and manage client connections. For more information, see [MCP Server Bridge](https://docs.mulesoft.com/agent-fabric/services-create-mcp-server).

## [](#october-22-2026)October 22, 2026

Support for OAS 3.1 is now available across the API lifecycle in Anypoint Platform, including Anypoint Code Builder, Anypoint Exchange, APIkit for REST, API Manager, and API Experience Hub.

OAS 3.1 is fully aligned with JSON Schema 2020-12, so you can describe your APIs with precise schemas that AI agents can consume without translation.

### [](#whats-new-in-oas-3-1-2)What’s New in OAS 3.1

OAS 3.1 introduces these capabilities:

- Alignment with JSON Schema 2020-12, including `oneOf`, `anyOf`, `allOf`, `if`/`then`/`else`, `prefixItems`, and `const`
- Nullable types declared natively with `type: ["string", "null"]` instead of `nullable: true`
- Sibling properties alongside `$ref`
- Numeric `exclusiveMinimum` and `exclusiveMaximum` values
- SPDX license identifiers in `info.license.identifier`

### [](#oas-3-1-support-in-anypoint-platform)OAS 3.1 Support in Anypoint Platform

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 20%;">
<col style="width: 60%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">API Lifecycle Stage</th>
<th class="tableblock halign-left valign-top">Product</th>
<th class="tableblock halign-left valign-top">Additional Information</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Design</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Anypoint Code Builder</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>You can create, edit, and validate OAS 3.1 API specifications in YAML or JSON format, with inline validation and autocompletion for JSON Schema 2020-12 keywords. You can create OAS 3.1 API fragments and reference them with <code>$ref</code>. You can publish the specifications to Exchange directly from Anypoint Code Builder. OAS 3.1 support requires Anypoint Code Builder extension pack version 1.28.0 or later. To scaffold OAS 3.1 specifications, use Mule runtime 4.13 or later. For more information, see:</p>
</div>
<div class="ulist">
<ul>
<li>
<p><a href="https://docs.mulesoft.com/anypoint-code-builder/des-designing-api-specs#supported-spec-languages" class="xref page">Supported Languages for API Specs</a></p>
</li>
<li>
<p><a href="https://docs.mulesoft.com/anypoint-code-builder/des-create-api-fragments#add-fragments-to-spec" class="xref page">Add an API Fragment to Your API Spec</a></p>
</li>
<li>
<p><a href="https://docs.mulesoft.com/anypoint-code-builder/imp-implement-api-specs#scaffold-new-integration" class="xref page">Scaffold an API into a New Project</a></p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Catalog</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Anypoint Exchange</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>You can upload and publish OAS 3.1 API specifications in YAML or JSON format and view the specification documentation. You can download OAS 3.1 assets in their original OAS version or as RAML. REST Connect generates Mule 4 connectors from OAS 3.1 API specifications. API Console renders OAS 3.1 schemas, and the mocking service validates requests against JSON Schema 2020-12.
For more information, see:</p>
</div>
<div class="ulist">
<ul>
<li>
<p><a href="https://docs.mulesoft.com/jp/exchange/to-create-an-asset#create-an-api-asset" class="xref page">Create an API Asset</a></p>
</li>
<li>
<p><a href="https://docs.mulesoft.com/jp/exchange/to-download-an-asset" class="xref page">Download an API Asset</a></p>
</li>
<li>
<p><a href="https://docs.mulesoft.com/jp/exchange/to-deploy-using-rest-connect#api-spec-support" class="xref page">API Specification Support</a></p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Implement</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>APIkit for REST</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>You can scaffold Mule flows from OAS 3.1 API specifications. OAS 3.1 support requires APIkit for REST version 1.13.2 or later and Mule runtime 4.13 or later. The minimum Mule runtime version for other specifications doesn’t change. For more information, see <a href="https://docs.mulesoft.com/jp/apikit/latest/apikit-compatibility#language-and-protocol-support" class="xref page">APIkit Compatibility</a> and <a href="https://docs.mulesoft.com/jp/apikit/latest/apikit-4-scaffolding-reference" class="xref page">APIkit for REST Scaffolding Reference</a>.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Manage</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>API Manager</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>You can create API instances from OAS 3.1 API specifications for Mule Gateway and apply policies to them. For more information, see <a href="https://docs.mulesoft.com/jp/api-manager/latest/create-instance-task-mule" class="xref page">Adding a Mule Gateway API Instance</a>.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Share</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>API Experience Hub</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>You can publish OAS 3.1 API specifications and view the specification documentation.</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#upgrade-oas-3-0-api-specifications-to-oas-3-1)Upgrade OAS 3.0 API Specifications to OAS 3.1

OAS 3.1 isn’t backward compatible with OAS 3.0. To upgrade an OAS 3.0 API specification to OAS 3.1, update constructs such as `nullable: true` to the JSON Schema 2020-12 equivalents. Your existing OAS 3.0 API specifications continue to work without changes.

### [](#limitations-2)Limitations

- OAS 3.2 isn’t supported in this release.
- Exchange doesn’t resolve dynamic references (`$dynamicRef` and `$dynamicAnchor`) in OAS 3.1 API specifications and doesn’t apply custom `$schema` dialects. For more information, see [Creating an Asset](https://docs.mulesoft.com/jp/exchange/to-create-an-asset).
- Exchange doesn’t support importing and managing OAS 3.x components as Exchange dependencies inside a specification.
- API Manager doesn’t support the OAS 3.1 callback feature. To work around this limitation, handle the callback outside of the Mule runtime engine domain or use an OAS 3.1 specification that doesn’t use callbacks. For more information, see [Adding a Mule Gateway API Instance](https://docs.mulesoft.com/jp/api-manager/latest/create-instance-task-mule#notes).
- Omni Gateway doesn’t support OAS 3.1 API specifications in this release.
- API Designer, Anypoint Studio, and API Community Manager don’t support OAS 3.1. To design OAS 3.1 API specifications, use Anypoint Code Builder.
- REST Connect doesn’t support webhooks and or the `mutualTLS` security scheme in OAS 3.1 API specifications.

## [](#february-2-2021)February 2, 2021

Support for OAS 3.0 is included in API Designer, Anypoint Studio, Anypoint Exchange, API Manager, and Anypoint API Community Manager.

You can catalog existing REST OAS 3.0 API specifications to share with partners, customers, and developers in the platform or in internal and external API communities. You can also manage and secure your OAS 3.0 APIs by applying appropriate policies.

Additionally, if required, Anypoint Platform enables you to [convert](#convert_specs) an OAS 3.0 specification to RAML or OAS 2.0.

### [](#oas-3-0-support-in-anypoint-platform)OAS 3.0 Support in Anypoint Platform

OAS 3.0 is supported by all the products in Anypoint Platform for the API lifecycle stages of design, publish, and manage.

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 16.6666%;">
<col style="width: 16.6666%;">
<col style="width: 16.6666%;">
<col style="width: 50.0002%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">API Lifecycle Stage</th>
<th class="tableblock halign-left valign-top">Product</th>
<th class="tableblock halign-left valign-top">OAS 3.0 Supported?</th>
<th class="tableblock halign-left valign-top">Additional Information</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Design</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>API Designer</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Yes</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>You can <a href="#api_designer">create</a> an OAS 3.0 API specification or import one from Anypoint Exchange.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Design</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Anypoint Studio</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Yes</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>You can <a href="https://docs.mulesoft.com/studio/sync-api-projects-design-center" class="xref page">import an OAS 3.0 API specification</a> from Design Center as an editable API specification project in Studio. You can also <a href="https://docs.mulesoft.com/studio/create-api-specification-studio" class="xref page">create an API specification project</a> from scratch in Studio and then synchronize it with Design Center.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Publish</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Anypoint Exchange</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Yes</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>You can <a href="#exchange">download, and publish</a> an OAS 3.0 specification and view the specification documentation in Exchange.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Publish</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Anypoint API Community Manager</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Yes</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>You can <a href="#community_manager">publish</a> an OAS 3.0 specification and view the specification documentation.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Publish</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>REST Connect</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Yes</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>API specifications are typically published from API Designer to Anypoint Exchange, except when a connector cannot be generated from the API specification. For such cases, an email is sent to the user, explaining the cause of the error.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Implement</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Anypoint Studio</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Yes</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>You can import your OAS 3.0 API specification from <a href="https://docs.mulesoft.com/studio/import-api-specification-exchange" class="xref page">Exchange</a> or <a href="https://docs.mulesoft.com/studio/import-api-specification-maven" class="xref page">Maven</a> and write your flows.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Deploy</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Mule runtime engine</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Yes</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>OAS 3.0 is supported in Mule runtime engine.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Operate</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>API Manager</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Yes</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>OAS 3.0 is supported in <a href="#apim">API Manager</a>.</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#convert_specs)Convert Specifications

The RAML and OAS specification standards have some differences. RAML has constructs such as resource types, traits, and overlays, which do not exist in OAS. Similarly, OAS 3.0 has constructs such as server-templating, links, and callbacks, which do not exist in RAML. The conversion between these standards is a best effort only.

#### [](#convert-to-raml)Convert to RAML

When you upload an OAS 3.0 specification to Anypoint Exchange, it automatically generates a RAML version.

To convert an OAS 3.0 API specification to RAML in API Designer:

1. Import the OAS 3.0 API specification to API Designer.
2. Click the three dots next to the filename in the **Files** pane and select **Duplicate as…​**.
3. In the **Duplicate As** dialog, select **RAML**.
4. Set the root file of the project to the RAML version of the API specification.

You can use the converted RAML specification in Anypoint Studio and API Manager.

#### [](#convert-to-oas-2-0)Convert to OAS 2.0

Currently, Anypoint Platform does not support converting OAS 3.0 APIs to OAS 2.0. To convert an API from OAS 3.0 to OAS 2.0, download the OAS 3.0 specification and convert it using a third-party or open-source tool, such as APImatic Transformer. You can upload the converted OAS 2.0 specification to Exchange.

Converting an asset in API Designer creates a new version of the asset in Exchange and does not create a second duplicate asset in Exchange. Downloading an asset from Exchange, converting it by using a third-party tool such as APIMatic Transformer, and uploading the converted asset back to Exchange does create a second duplicate asset in Exchange. It is best to have no duplicate assets. However, only third-party tools can convert OAS 3.0 to OAS 2.0.

### [](#api_designer)Work with OAS 3.0 APIs in API Designer

API Designer supports these actions with OAS 3.0 APIs:

- Create API specifications in OAS 3.0.
    
    When creating a new API-specification project, select **OAS 3.0** in the **Language** field.
- Import OAS 3.0 specifications from Anypoint Exchange or from your filesystem:
    
    ![Options for importing](/mulesoft/current/ja-jp/release-notes/_images/platform/apid-import.png)
    
    Figure 1. How to import files into an API-specification project in API Designer
    
    1. Click the gear icon in the top-right corner of the text editor.
    2. Select either of these options:
        
        - Select **Import from Exchange** to see both of these lists:
            
            - A list of the API specifications that are available from the business organization that your user ID belongs to in Anypoint Platform
            - A list of the API specifications that are published by MuleSoft
        - Select **Import** to import an API specification from your local filesystem.
- Develop and edit OAS 3.0 specifications.
- View documentation that is included in OAS 3.0 API specifications.
- Simulate calls to methods that are in OAS 3.0 API specifications by activating the mocking service.
- Publish OAS 3.0 API specifications to Anypoint Exchange.

### [](#exchange)Work with OAS 3.0 APIs in Anypoint Exchange

Exchange supports these actions with OAS 3.0 APIs:

- Publish an existing OAS 3.0 API specification.
    
    On the **Publish a new asset** page, select **REST API - OAS** in the **Asset type** field.
    
    The API is now visible to Exchange users, and the users can explore the documentation and specification as with any other API, including the original OAS 3.0 specification and the generated RAML specification.
- Download OAS 3.0 API specifications as RAML API specifications for scaffolding and implementation with third-party IDEs.

### [](#apim)Work with OAS 3.0 APIs in API Manager

You can create OAS 3.0 APIs as the following types in API Manager:

- Basic Endpoint for Mule applications (callbacks not supported)
- Basic Endpoint for non-Mule applications
- Endpoint with proxy (callbacks not supported)

You can manage your OAS 3.0 APIs by creating versions and instances, and applying policies from API Manager.

### [](#community_manager)Work with OAS 3.0 APIs in API Community Manager

Publish APIs written in OAS 3.0 and cataloged in the platform into your API communities.

OAS 3.0 APIs are presented to your target audiences the same way as RAML and OAS 2.0 APIs, so that your audiences can discover, learn, and consume the APIs seamlessly, regardless of the specification language.

## [](#see-also)See Also

- [Anypoint Exchange release notes](https://docs.mulesoft.com/jp/release-notes/exchange/anypoint-exchange-release-notes)
- [Anypoint API Community Manager release notes](https://docs.mulesoft.com/jp/release-notes/api-community-manager/api-community-manager-release-notes)
- [Anypoint API Designer release notes](https://docs.mulesoft.com/jp/release-notes/design-center/design-center-release-notes-api_specs)
- [OpenAPI Initiative](https://www.openapis.org/)
- [Known Issues](https://help.salesforce.com/s/issues)