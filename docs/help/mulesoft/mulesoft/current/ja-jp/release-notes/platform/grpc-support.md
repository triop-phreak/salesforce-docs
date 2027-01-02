---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 0e9e9ae4ab2655ef76c8f477fd02d5a2296755f5daaa66b1ff97b09db2709847
title: gRPC Support on Anypoint Platform
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/platform/grpc-support.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/platform/grpc-support
source_site: docs.mulesoft.com
content_type: documentation
content_hash: b3145b59b0239556a2e83a677db4c6ace705f3ebf054e0bf297f34813d99650e
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# gRPC Support on Anypoint Platform

Implement and consume gRPC APIs as part of your API-led strategy using gRPC support in Anypoint Platform. gRPC is a high-performance, open-source framework for remote procedure calls (RPCs) that uses Protocol Buffers (protobuf) as the interface definition language. gRPC uses HTTP/2 for transport and is well-suited for server-to-server communication and microservices architectures.

Anypoint Platform supports gRPC in the following products and stages:

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 16.6666%;">
<col style="width: 25%;">
<col style="width: 8.3333%;">
<col style="width: 50.0001%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">API-Led Journey Stage</th>
<th class="tableblock halign-left valign-top">Product</th>
<th class="tableblock halign-left valign-top">Versions Supported</th>
<th class="tableblock halign-left valign-top">Learn More</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Design Specs</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Anypoint Code Builder</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Protobuf 3</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Design your gRPC specs (API Type: gRPC API, Protobuf 3) in <a href="https://docs.mulesoft.com/anypoint-code-builder/des-design-grpc-api-spec" class="xref page">Anypoint Code Builder</a> and verify them in the API console.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Govern Specs</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Anypoint API Governance</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Protobuf 3</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Validate your gRPC API specs against governance rulesets during the design phase. After you publish the specs to Exchange, govern them using <a href="https://docs.mulesoft.com/api-governance/find-conformance-issues" class="xref page">API Governance</a>.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Publish Specs</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Anypoint Exchange</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Protobuf 3</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Publish your gRPC API specs to <a href="https://docs.mulesoft.com/jp/exchange/about-sharing-assets" class="xref page">Exchange</a> to share and promote collaboration. When implementing, you can filter by gRPC when searching for specs in Exchange.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="2"><div class="content"><div class="paragraph">
<p>Implement APIs</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Anypoint Code Builder</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Protobuf 3</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Scaffold and implement gRPC specs in a Mule project using <a href="https://docs.mulesoft.com/anypoint-code-builder/imp-implement-grpc-api-spec" class="xref page">Anypoint Code Builder</a>. Discover specs from <a href="https://docs.mulesoft.com/jp/exchange/about-sharing-assets" class="xref page">Exchange</a>; APIkit generates the implementation from your .proto file. The minimum Mule runtime engine requirement for this feature is Mule 4.11.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>APIkit for gRPC</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Protobuf 3</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Scaffold and implement gRPC APIs in a Mule project from a .proto file using <a href="#apikit::apikit-for-grpc.adoc" class="xref unresolved">APIkit for gRPC</a>. The minimum Mule runtime engine requirement for this feature is Mule 4.11.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Deploy</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Runtime Fabric</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Protobuf 3</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Deploy your gRPC API to <a href="https://docs.mulesoft.com/runtime-fabric/latest/deploy-index" class="xref page">Runtime Fabric</a>. When deploying a gRPC API, you must enable HTTP/2 ingress. The minimum Mule runtime engine requirement is Mule 4.11 or later.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="2"><div class="content"><div class="paragraph">
<p>Manage APIs</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Anypoint API Manager</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Protobuf 3</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/api-manager/latest/api-instance-landing-page" class="xref page">Create and manage</a> your gRPC API instances and proxies; apply policies and SDLC for gRPC and HTTP/2.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Omni Gateway</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Protobuf 3</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Manage and govern your external gRPC services using <a href="https://docs.mulesoft.com/gateway/latest/" class="xref page">Omni Gateway</a>.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Connect to gRPC Services</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Anypoint Connector for gRPC (gRPC Connector)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Protobuf 3</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Call external gRPC services from your Mule applications using <a href="https://docs.mulesoft.com/grpc-connector/latest/" class="xref page">gRPC Connector</a></p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#history-of-grpc-support)History of gRPC Support

Following is a history of support for gRPC in Anypoint Platform.

### [](#march-18-2026)March 18, 2026

- Anypoint Platform supports gRPC in the following products and capabilities:
    
    - Anypoint Connector for gRPC (gRPC Connector) for connecting to gRPC services from Mule applications

### [](#march-17-2026)March 17, 2026

- Anypoint Platform supports gRPC in the following products and capabilities:
    
    - Anypoint Code Builder for designing gRPC API specifications (Protobuf 3)
    - Anypoint Code Builder for implementing and scaffolding gRPC APIs
    - APIkit for gRPC for scaffolding gRPC APIs from .proto specifications
    - Anypoint Exchange for publishing and discovering gRPC API specifications
    - Anypoint API Manager for managing gRPC API instances and applying policies
    - Omni Gateway for managing external gRPC services
    - Runtime Fabric and Hybrid Standalone (self-hosted deployments) for deploying gRPC APIs (HTTP/2 ingress; Mule runtime 4.11 or later required)
    - Anypoint API Governance for governing gRPC API specifications

## [](#see-also)See Also

- [Anypoint Code Builder Release Notes](https://docs.mulesoft.com/jp/release-notes/code-builder/acb-release-notes#March16-2026)
- [APIkit for gRPC Release Notes](https://docs.mulesoft.com/jp/release-notes/apikit/apikit-for-grpc-1.0.0)
- [API Governance Release Notes](https://docs.mulesoft.com/jp/release-notes/api-governance/api-governance-release-notes#feb-20-2026)
- [Anypoint Exchange Release Notes](https://docs.mulesoft.com/jp/release-notes/exchange/anypoint-exchange-release-notes#march-2026)
- [gRPC Connector Release Notes](https://docs.mulesoft.com/jp/release-notes/connector/grpc-connector-release-notes-mule-4)
- [gRPC documentation at grpc.io](https://grpc.io/docs/)
- [Known Issues](https://help.salesforce.com/s/issues)