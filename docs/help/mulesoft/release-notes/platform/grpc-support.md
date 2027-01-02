---
product: Release Notes
version: master
---

# gRPC Support on Anypoint Platform

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Implement and consume gRPC APIs as part of your API-led strategy using gRPC support in Anypoint
Platform. gRPC is a high-performance, open-source framework for remote procedure calls (RPCs) that
uses Protocol Buffers (protobuf) as the interface definition language. gRPC uses HTTP/2 for
transport and is well-suited for server-to-server communication and microservices architectures.

Anypoint Platform supports gRPC in the following products and stages:

<table><colgroup><col> <col> <col> <col></colgroup><thead><tr><th>API-Led Journey Stage</th><th>Product</th><th>Versions Supported</th><th>Learn More</th></tr></thead><tbody><tr><td><div><div><p>Design Specs</p></div></div></td><td><div><div><p>Anypoint Code Builder</p></div></div></td><td><div><div><p>Protobuf 3</p></div></div></td><td><div><div><p>Design your gRPC specs (API Type: gRPC API, Protobuf 3) in <a href="../../anypoint-code-builder/des-design-grpc-api-spec">Anypoint Code Builder</a> and verify them in the API console.</p></div></div></td></tr><tr><td><div><div><p>Govern Specs</p></div></div></td><td><div><div><p>Anypoint API Governance</p></div></div></td><td><div><div><p>Protobuf 3</p></div></div></td><td><div><div><p>Validate your gRPC API specs against governance rulesets during the design phase. After you publish the specs to Exchange, govern them using <a href="../../api-governance/find-conformance-issues">API Governance</a>.</p></div></div></td></tr><tr><td><div><div><p>Publish Specs</p></div></div></td><td><div><div><p>Anypoint Exchange</p></div></div></td><td><div><div><p>Protobuf 3</p></div></div></td><td><div><div><p>Publish your gRPC API specs to <a href="../../exchange/about-sharing-assets">Exchange</a> to share and promote collaboration. When implementing, you can filter by gRPC when searching for specs in Exchange.</p></div></div></td></tr><tr><td rowspan="2"><div><div><p>Implement APIs</p></div></div></td><td><div><div><p>Anypoint Code Builder</p></div></div></td><td><div><div><p>Protobuf 3</p></div></div></td><td><div><div><p>Scaffold and implement gRPC specs in a Mule project using <a href="../../anypoint-code-builder/imp-implement-grpc-api-spec">Anypoint Code Builder</a>. Discover specs from <a href="../../exchange/about-sharing-assets">Exchange</a>; APIkit generates the implementation from your .proto file. The minimum Mule runtime engine requirement for this feature is Mule 4.11.</p></div></div></td></tr><tr><td><div><div><p>APIkit for gRPC</p></div></div></td><td><div><div><p>Protobuf 3</p></div></div></td><td><div><div><p>Scaffold and implement gRPC APIs in a Mule project from a .proto file using <a href="../../apikit/latest/apikit-for-grpc">APIkit for gRPC</a>. The minimum Mule runtime engine requirement for this feature is Mule 4.11.</p></div></div></td></tr><tr><td><div><div><p>Deploy</p></div></div></td><td><div><div><p>Runtime Fabric</p></div></div></td><td><div><div><p>Protobuf 3</p></div></div></td><td><div><div><p>Deploy your gRPC API to <a href="../../runtime-fabric/latest/deploy-index">Runtime Fabric</a>. When deploying a gRPC API, you must enable HTTP/2 ingress. The minimum Mule runtime engine requirement is Mule 4.11 or later.</p></div></div></td></tr><tr><td rowspan="2"><div><div><p>Manage APIs</p></div></div></td><td><div><div><p>Anypoint API Manager</p></div></div></td><td><div><div><p>Protobuf 3</p></div></div></td><td><div><div><p><a href="../../api-manager/latest/api-instance-landing-page">Create and manage</a> your gRPC API instances and proxies; apply policies and SDLC for gRPC and HTTP/2.</p></div></div></td></tr><tr><td><div><div><p>Omni Gateway</p></div></div></td><td><div><div><p>Protobuf 3</p></div></div></td><td><div><div><p>Manage and govern your external gRPC services using <a href="../../gateway/latest/">Omni Gateway</a>.</p></div></div></td></tr><tr><td><div><div><p>Connect to gRPC Services</p></div></div></td><td><div><div><p>Anypoint Connector for gRPC (gRPC Connector)</p></div></div></td><td><div><div><p>Protobuf 3</p></div></div></td><td><div><div><p>Call external gRPC services from your Mule applications using <a href="../../grpc-connector/latest/">gRPC Connector</a></p></div></div></td></tr></tbody></table>

## History of gRPC Support

Following is a history of support for gRPC in Anypoint Platform.

### March 18, 2026

- Anypoint Platform supports gRPC in the following products and capabilities:

  - Anypoint Connector for gRPC (gRPC Connector) for connecting to gRPC services from Mule
    applications

### March 17, 2026

- Anypoint Platform supports gRPC in the following products and capabilities:

  - Anypoint Code Builder for designing gRPC API specifications (Protobuf 3)

  - Anypoint Code Builder for implementing and scaffolding gRPC APIs

  - APIkit for gRPC for scaffolding gRPC APIs from .proto specifications

  - Anypoint Exchange for publishing and discovering gRPC API specifications

  - Anypoint API Manager for managing gRPC API instances and applying policies

  - Omni Gateway for managing external gRPC services

  - Runtime Fabric and Hybrid Standalone (self-hosted deployments) for deploying gRPC APIs (HTTP/2
    ingress; Mule runtime 4.11 or later required)

  - Anypoint API Governance for governing gRPC API specifications

## See Also

- [Anypoint Code Builder Release Notes](../code-builder/acb-release-notes#March16-2026)

- [APIkit for gRPC Release Notes](../apikit/apikit-for-grpc-1.0.0)

- [API Governance Release Notes](../api-governance/api-governance-release-notes#feb-20-2026)

- [Anypoint Exchange Release Notes](../exchange/anypoint-exchange-release-notes#march-2026)

- [gRPC Connector Release Notes](../connector/grpc-connector-release-notes-mule-4)

- [gRPC documentation at grpc.io](https://grpc.io/docs/)

- [Known Issues](https://help.salesforce.com/s/issues)
