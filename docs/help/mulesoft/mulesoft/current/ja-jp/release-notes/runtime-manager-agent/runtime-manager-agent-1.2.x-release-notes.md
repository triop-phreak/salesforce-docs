---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: d997b616d83a270789386361c8785b0d4fac30bbe7960a9004cb4878c9e50afe
title: Runtime Manager Agent 1.2.x Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/runtime-manager-agent/runtime-manager-agent-1.2.x-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/runtime-manager-agent/runtime-manager-agent-1.2.x-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a94c4dadc38c7fdaec56b9e562f58527333c4daebc6f524aac0f750e6374b04c
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# Runtime Manager Agent 1.2.x Release Notes

## [](#1-2-0)1.2.0

_September 17, 2015_

Runtime Manager Agent 1.2.0 provides a new downloadable zip file to easily update Runtime Manager Agent. Download the Runtime Manager agent from the following URL:

[MuleSoft Downloads](https://help.salesforce.com/s/mulesoft-product-downloads)

You must supply your Anypoint login and password to access this page. **Runtime Manager Agent Install Guide**: [Install or Update the Runtime Manager Agent](https://docs.mulesoft.com/jp/runtime-manager/installing-and-configuring-runtime-manager-agent)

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
<p>3.6.n and 3.7.n</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>API Gateway</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>2.n</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#features-in-this-release)Features in this Release

- Support Splunk and Logs Mule Events integration
- Support Splunk and Logs API Gateway Analytics Integration

### [](#fixed-in-this-version)Fixed in this Version

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 80%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>AGENT-188</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Internal Message Handler for Tracking should be disabled by default</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>AGENT-194</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Add password encryption for configurable fields</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>AGENT-197</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Integrate Gateway Analytics collection within Runtime Manager Agent</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>AGENT-211</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Problems changing Splunk configuration using Administration Service</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>AGENT-226</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>YML dateFormatPattern incorrect</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>AGENT-231</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Splunk isn’t splitting the events when buffering is enabled</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#known-issues)Known Issues

None.

## [](#see-also)See Also

- [Runtime Manager Agent](https://docs.mulesoft.com/jp/runtime-manager/runtime-manager-agent)
- [Known Issues](https://help.salesforce.com/s/issues)