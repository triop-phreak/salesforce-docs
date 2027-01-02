---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ba193b6a5e48d4815fae0edf4f63b25dfcb26d4ff4a2976e96e51477a4f6ecab
title: Connector Builder Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/connector-builder/connector-builder-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/connector-builder/connector-builder-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: b95f1a59dfd49faa704721f90351de2a3b9da2fd3c685b3e0530497674f55e88
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# Connector Builder Release Notes

Use Connector Builder to create your own connectors easily. Connector Builder is an extension that streamlines and accelerates connector development by creating connectors either from an API specification (OAS 3.0), AI assistance (available when using Cursor), or MCP tools (available when using Cursor). These connectors integrate with SaaS applications that use HTTP-based connectivity.

For more information, see [Connector Builder Overview](https://docs.mulesoft.com/connector-builder/).

## [](#1-5-2)1.5.2

**September 21, 2026**

### What’s New

This release includes only non-user-impacting changes.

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule runtime engine</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.10 and later</p></td>
</tr>
</tbody>
</table>

## [](#1-5-0)1.5.0

**July 22, 2026**

### What’s New

- Connector Builder now includes usage telemetry to help improve the product. For more information, see [Telemetry in Connector Builder](https://docs.mulesoft.com/connector-builder/telemetry).
- After the latest pre-release (Connector Builder 1.4.0), Connector Builder again supports generating Anypoint connectors alongside Flow connectors.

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule runtime engine</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.10 and later</p></td>
</tr>
</tbody>
</table>

## [](#1-4-0)1.4.0

**June 2, 2026**

<table><tbody><tr><td class="icon"><i class="fa icon-important" title="Important"></i></td><td class="content">Connector Builder 1.4 is a pre-release that supports creating Flow connectors only. To create Anypoint connectors, use any other version of Connector Builder.</td></tr></tbody></table>

### What’s New

- You can now use Connector Builder to create Flow connectors that run in Salesforce Flow. All Connector Builder features are available for both Anypoint and Flow connectors.
- These new MCP tools are available for use in Connector Builder. See [MuleSoft DX MCP Server Tool Reference](https://docs.mulesoft.com/mulesoft-mcp-server/reference-mcp-tools).
    
    - `uc_get_test_generation_info`
        
        See [Generate Tests With MCP Tools](https://docs.mulesoft.com/connector-builder/testing-connectors#generate-tests-with-mcp-tools).
    - `uc_generate_tests`
        
        See [Generate Tests With MCP Tools](https://docs.mulesoft.com/connector-builder/testing-connectors#generate-tests-with-mcp-tools).
- These MCP tools are renamed in this version.
    
    - `uc_generate_api_spec` is renamed to `uc_manage_api_spec`. The renamed tool also supports research-only and validation modes. See [Generate Base Connectivity with MCP Tools](https://docs.mulesoft.com/connector-builder/base-connectivity#generate-base-connectivity-with-mcp-tools).
    - `uc_publish_connector` is renamed to `uc_connector_lifecycle`. The renamed tool supports both `build` and `publish` actions. See [Package Connectors with MCP Tools](https://docs.mulesoft.com/connector-builder/packaging-connectors#package-connectors-with-mcp-tools) and [Release Connectors to Anypoint Platform with MCP Tools](https://docs.mulesoft.com/connector-builder/releasing-connectors#release-connectors-to-anypoint-platform-with-mcp-tools).
- You can now execute operations directly from the editor at design time using the Try It panel, without packaging or deploying the connector. The Try It panel is available for all operations, regardless of platform. See [Execute Operations Using the Try It Panel](https://docs.mulesoft.com/connector-builder/operations#execute-operations-try-it).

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule runtime engine</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.10 and later</p></td>
</tr>
</tbody>
</table>

## [](#1-3-0)1.3.0

**March 6, 2026**

### What’s New

- These new MCP tools are available for use in Connector Builder. See [MuleSoft DX MCP Server Tool Reference](https://docs.mulesoft.com/mulesoft-mcp-server/reference-mcp-tools).
    
    - `uc_add_pagination`
        
        See [Define Pagination with MCP Tools](https://docs.mulesoft.com/connector-builder/pagination#define-pagination-with-mcp-tools).
    - `uc_list_connection_profiles`
        
        See [List Connection Profiles with MCP Tools](https://docs.mulesoft.com/connector-builder/connections#list-connection-profiles-with-mcp-tools).
    - `uc_manage_operations`
        
        See [Manage Operations with MCP Tools](https://docs.mulesoft.com/connector-builder/operations#manage-operations-with-mcp-tools).
    - `uc_publish_connector`
        
        See [Release Connectors to Anypoint Platform with MCP Tools](https://docs.mulesoft.com/connector-builder/releasing-connectors#release-connectors-to-anypoint-platform-with-mcp-tools).
- You can now create connection profiles in Connector Builder. See [Use Connection Profiles](https://docs.mulesoft.com/connector-builder/connections#use-connection-profiles).
- You can now generate tests for your Anypoint Connectors. See [Testing Connectors](https://docs.mulesoft.com/connector-builder/testing-connectors).
- You can now specify your own base package and Maven group ID for connectors, rather than using the default values (`com::mulesoft::connectivity` for the base package and `com.mulesoft.connectivity` for the Maven group ID).
- The UI for creating a new project is improved. See [Base Connectivity](https://docs.mulesoft.com/connector-builder/base-connectivity).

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule runtime engine</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.10 and later</p></td>
</tr>
</tbody>
</table>

## [](#1-2-0)1.2.0

**December 18, 2025**

### What’s New

- Connector Builder now automatically performs pre-publish validation tasks before publishing connectors to Anypoint Exchange. The improved publishing workflow checks and updates `pom.xml` files to validate group IDs and distribution management settings. It also checks `settings.xml` for Anypoint credentials configuration and provides code snippets to help you configure authentication. Any formatting errors in these files are now displayed directly in the UI for quick resolution.
- Version information is now retrieved from the Language Server instead of the CLI, improving accuracy and reliability of dependency version management in project metadata.
- Connector name validation now enforces a 20-character limit to prevent malfunction during connector operations.
- The default Maven repository ID in the Anypoint `pom.xml` file is now set to `Repository`.
- Maven profiles are added to configure private Exchange deployment and remove unnecessary artifacts during publishing.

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule runtime engine</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.10 and later</p></td>
</tr>
</tbody>
</table>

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
<p>Text in operation types no longer overflows and is readable for all transformed operations, including paginated CCM operations.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-20295471</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Version comparison logic during project regeneration now properly detects version mismatches and displays correct values in comparison pop-ups.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-20406985</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#1-1-1)1.1.1

**December 18, 2025**

The features and fixed issues for this version are in version 1.2.0.

## [](#1-1-0)1.1.0

**November 20, 2025**

### What’s New

- You can now use the MuleSoft MCP Server to build connectors with Connector Builder. For more information, see [MuleSoft DX MCP Server Tool Reference](https://docs.mulesoft.com/mulesoft-mcp-server/reference-mcp-tools) and [Generate Base Connectivity with MCP Tools](https://docs.mulesoft.com/connector-builder/base-connectivity#generate-base-connectivity-with-mcp-tools). These new MCP tools are available for use in Connector Builder.
    
    - `uc_create_connector_workflow`
    - `uc_generate_api_spec`
    - `uc_generate_connector`
- You can now easily publish connectors to Anypoint Exchange with the improved UI, which clearly guides you through each step of the publishing process. For more information, see [Release Connectors to Anypoint Platform](https://docs.mulesoft.com/connector-builder/releasing-connectors#release-connectors-to-anypoint-platform).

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule runtime engine</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.10 and later</p></td>
</tr>
</tbody>
</table>

## [](#1-0-0)1.0.0

**October 22, 2025**

### What’s New

- Connector Builder is now generally available.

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule runtime engine</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.10 and later</p></td>
</tr>
</tbody>
</table>

## [](#see-also)See Also

- [Salesforce Help](https://help.salesforce.com)
- [MuleSoft Services](https://www.mulesoft.com/support-and-services)
- [Troubleshooting Connector Builder](https://docs.mulesoft.com/connector-builder/troubleshooting)
- [Known Issues](https://help.salesforce.com/s/issues)