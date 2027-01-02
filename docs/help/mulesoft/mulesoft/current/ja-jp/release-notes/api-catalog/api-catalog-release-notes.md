---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 118d25be9104d0bf436ad3f5deb6ee01ebfb5c82382ca6cdbb8de7c25b3c30d0
title: API Catalog CLI Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/api-catalog/api-catalog-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/api-catalog/api-catalog-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 1efe392d986dfffc87df7fe63615797d682b5d8f3ce5196aae574d741a144ef4
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# API Catalog CLI Release Notes

MuleSoft announces the release of Anypoint API Catalog CLI.

API Catalog CLI enables you to discover and catalog your API definitions, documentation files, and associated metadata by running commands at a command prompt or as part of your automation tools, such as a CI/CD pipeline or custom scripts.

## [](#1-1-2)1.1.2

**March 06, 2024**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">API Catalog now shows a detailed error message when the publication of an asset fails.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-15084821</p></td>
</tr>
</tbody>
</table>

## [](#1-1-1)1.1.1

**October 31, 2023**

### What’s New

- Certain dependencies are updated.

## [](#1-1-0)1.1.0

**April 1, 2023**

### What’s New

- You can now use API Catalog CLI with a Network Proxy. For more information, see [Using API Catalog CLI with a Network Proxy.](https://docs.mulesoft.com/jp/exchange/apicat-use-proxy)
- You can now authenticate to API Catalog with the new environment variable `ANYPOINT_CERTIFICATE`. This variable adds CAcert certificates to API Catalog CLI.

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
<td class="tableblock halign-left valign-top"><p class="tableblock">API Catalog now successfully publishes ASSETs when running behind a proxy.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12353992</p></td>
</tr>
</tbody>
</table>

## [](#1-0-2)1.0.2

**July 23, 2022**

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
<td class="tableblock halign-left valign-top"><p class="tableblock">API Catalog now successfully creates the documentation page when defining references between markdown files.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11133763</p></td>
</tr>
</tbody>
</table>

## [](#1-0-1)1.0.1

May 17, 2022

### What’s New

This release includes the following changes:

- Improvements to the documentation in the `api-catalog-tool` Github repository and the `api-catalog-cli` npm page

## [](#1-0-0)1.0.0

May 16, 2022

### What’s New

You can autocatalog your APIs using the API Catalog CLI commands as follows:

- Run the API Catalog `create-descriptor` command to identify and create descriptor information for all API assets in your API project directory structure.
- Run the API Catalog `update-descriptor` command to identify new and changed APIs and update the descriptor information.
- Reference the descriptor file in the API Catalog `publish-asset` command to publish the API assets to Exchange either at a command prompt or as part of your CI/CD pipelines or custom scripts.

You can control the API information to publish using the descriptor file as follows:

- Add descriptor information that cannot be automatically generated, such as version strategies and tags.
- Add descriptor conditions and pass parameters to the publish command to determine whether all or some of the APIs are published.
- Add descriptor conditions and pass parameters to the publish command to control the version strategy of the APIs that are published.

### [](#commands)Commands

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 35%;">
<col style="width: 65%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Command</th>
<th class="tableblock halign-left valign-top">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>api-catalog autocomplete</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Configures autocompletion for API Catalog commands</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>api-catalog conf</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Creates or deletes a credentials configuration file</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>api-catalog create-descriptor</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Creates a descriptor file</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>api-catalog update-descriptor</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Updates a descriptor file</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>api-catalog publish-asset</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Publishes assets to Exchange</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#documentation)Documentation

For details, see the [API Catalog CLI documentation](https://docs.mulesoft.com/jp/exchange/apicat-about-api-catalog-cli).

## [](#see-also)See Also

- [Salesforce Help](https://help.salesforce.com)
- [MuleSoft Services](https://www.mulesoft.com/support-and-services)
- [Known Issues](https://help.salesforce.com/s/issues)