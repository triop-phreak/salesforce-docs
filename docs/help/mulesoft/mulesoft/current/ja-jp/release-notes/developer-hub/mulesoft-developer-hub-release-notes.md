---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 8523c6269c88b6eacde75039a4e5a2ac6cc5333a71893e7928b2b7e3e9d4a1c2
title: MuleSoft Developer Hub Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/developer-hub/mulesoft-developer-hub-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/developer-hub/mulesoft-developer-hub-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 23d2d6dd4a0e744b3698c855954db60cb5237017a6a99f9d06bf2e083f2d571d
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# MuleSoft Developer Hub Release Notes

MuleSoft Developer Hub is a unified experience where humans and AI agents can discover, interact, and automate with MuleSoft APIs, skills, MCP servers, and Terraform. With everything in one place, you can find the right assets faster, reduce integration friction, and build with confidence.

Visit [MuleSoft Developer Hub](https://dev-portal.mulesoft.com) to get started.

## [](#august-7-2026)August 7, 2026

### What’s New

- The Australia (`au1`) region is now available in the region selector, making it easier to configure and test APIs and MCP servers deployed in the Australia platform environment.
- The authentication panel now uses a region-first selection experience. Selecting a region automatically configures the appropriate platform domain. You can still specify a custom region when needed.
- API Try It panels, guided workflow steps, and MCP server endpoints now automatically use the selected region. If an API isn’t available in the selected region, the portal displays an availability message.
- API operation pages now use concise operation summaries as their primary titles, making endpoints easier to scan and understand.
- Try It forms now display prerequisite request parameters before parameters that depend on them.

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
<p>The <strong>Browse all services</strong> link now returns you to the catalog when an error occurs on a nested URL.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22617454</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Operation titles now render identifiers that contain numbers more clearly.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-23431001</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#june-26-2026)June 26, 2026

### What’s New

- India (in1) region support: The `in1` region is now selectable in the auth panel, enabling testing and configuration of APIs deployed to the India platform environment.
- Catalog empty state: When home catalog filters or searches return no results, users now see a clear `We didn’t find any results` message instead of a silent blank grid.
- Persistent tag suggestions: The tag-search dropdown on the home page now retains the last non-empty suggestion list when the current query matches nothing, so users are never left without selectable options.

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
<p>The try-it playground endpoint now respects the user’s region selection. Previously, the playground ignored the selected region and always used the default endpoint.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22945464</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Nested scrollable containers on the detail page no longer trap scroll input or break keyboard or mouse wheel navigation.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-22617450</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#may-28-2026)May 28, 2026

### What’s New

- The MuleSoft Developer Portal is now named MuleSoft Developer Hub.
- [MCP Servers](https://dev-portal.mulesoft.com/index.html?filter=mcp): MuleSoft platform capabilities packaged as ready-to-use tools for AI agents
- [Terraform](https://dev-portal.mulesoft.com/index.html?filter=terraform): MuleSoft Terraform Provider resources and data sources
- [More skills](https://dev-portal.mulesoft.com/index.html?filter=skill): Expanded skills library with additional agent-executable workflows across the MuleSoft development lifecycle
- Dark mode: New dark theme for the MuleSoft Developer Hub experience

## [](#may-8-2026)May 8, 2026

### What’s New

- [MuleSoft Developer Portal](https://dev-portal.mulesoft.com) is now generally available with these features:
    
    - 35 platform APIs organized by category across the MuleSoft development lifecycle
    - Skills layer for agent-executable workflows built on top of MuleSoft APIs
    - In-browser testing playground for trying APIs and skills
    - Searchable, tag-based directory for discovering APIs and skills
    - Detailed reference documentation with endpoints, versioning, and full API details
    - Feedback mechanism to report issues or contribute via GitHub PRs

## [](#see-also)See Also

- [Known Issues](https://help.salesforce.com/s/issues)