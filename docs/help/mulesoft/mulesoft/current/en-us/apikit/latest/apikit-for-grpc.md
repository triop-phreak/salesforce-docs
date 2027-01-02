---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 0d9c7f212d8a6143756a84b4df504df75c5ca3b66c9f36755eb7a946a2e16f6e
title: APIkit for gRPC
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/apikit/latest/apikit-for-grpc.md
canonical_url: https://docs.mulesoft.com/apikit/latest/apikit-for-grpc
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c44f28d327149058e6eafb50ed65dcd924d4195cf74b0269e96abadf3996bcc7
description: MuleSoft Documentation Site
products:
  - APIkit
release: 4.x
latest: true
---
---
product: APIkit
version: 4.x
is-latest-version: true
---

# APIkit for gRPC

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Implement gRPC APIs in Mule projects with APIkit for gRPC by modeling services in Protocol Buffers
(`.proto` files) and extending the scaffolder output with your business logic. Google Remote
Procedure Call (gRPC) runs over HTTP/2 and supports unary calls plus server streaming, client
streaming, and bidirectional streaming for microservices and backend-to-backend traffic.

The APIkit scaffolder generates Mule project structure, routing, and a flow per `.proto` method from
published specifications. Import from Anypoint Exchange or scaffold a gRPC API project in Anypoint
Code Builder, and publish reusable Protobuf assets to Exchange when you share contracts across
teams.

> [!NOTE] APIkit for gRPC requires Mule runtime engine 4.11 or later to provide the necessary HTTP/2
> support. At this time, deployment is supported on Runtime Fabric and Hybrid Standalone (HSA)
> infrastructure.

## See Also

- [gRPC Support on Anypoint Platform](https://docs.mulesoft.com/release-notes/platform/grpc-support)

- [Implementing a gRPC API Specification with Anypoint Code Builder](https://docs.mulesoft.com/anypoint-code-builder/imp-implement-grpc-api-spec)
