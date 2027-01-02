---
product: APIkit
version: 4.x
is-latest-version: true
---

# APIkit Overview

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

APIkit scaffolds Mule applications from AsyncAPI, gRPC, GraphQL, OData, RAML, OpenAPI Specification
(OAS), and SOAP contracts, validates inbound traffic against those contracts, and can generate
[MUnit test suites](../../munit/latest/munit-scaffold-test-task). Each protocol has a dedicated
module; routing dispatches requests to the flows that implement your resources. The same general
workflow—specify, scaffold, implement, test—applies across modules, so skills transfer among SOAP,
REST, GraphQL, and event-driven APIs.

## Supported Web Service Types

- [APIkit for AsyncAPI](apikit-for-asyncapi) supports AsyncAPI APIs.

- [APIkit for gRPC](apikit-for-grpc) supports gRPC APIs.

- [APIkit for GraphQL](apikit-4-for-graphql) supports GraphQL APIs.

- [APIkit for OData V2](apikit-4-for-odatav2) and [APIkit for OData V4](apikit-4-for-odatav4)
  support OData APIs.

- [APIkit for REST](apikit-4-for-rest) supports RAML and OAS APIs.

- [APIkit for SOAP](apikit-4-for-soap) supports SOAP APIs.

## Features

- APIkit generates the structure of a Mule application based on a supported API specification.

- APIkit includes sources and operations that perform complex input validations according to the
  requirements in the API specification.

- The APIkit for REST module includes an API console that enables you to experiment with the API
  project as you develop it.

- Some APIkit modules include extensions for [Anypoint Studio](../../studio/) and
  [Anypoint Code Builder](../../anypoint-code-builder/) for enhancing your editing experience in the
  supported development environments.

## Before You Begin Using APIkit

You must have access to [Anypoint Studio](../../studio/) or
[Anypoint Code Builder](../../anypoint-code-builder/) to scaffold a supported API specification with
APIkit.

## APIkit Versions

APIkit works as a module with Mule runtime version 4.

By default, Studio includes the APIkit for REST and APIkit for SOAP modules. If you need the GraphQL
or OData modules, follow the installation instructions in each section.

## See Also

- [APIkit Compatibility](apikit-compatibility)

- [APIkit for AsyncAPI](apikit-for-asyncapi)

- [APIkit for gRPC](apikit-for-grpc)

- [APIkit for GraphQL](apikit-4-for-graphql)

- [APIkit for OData V2](apikit-4-for-odatav2)

- [APIkit for OData V4](apikit-4-for-odatav4)

- [APIkit for REST](apikit-4-for-rest)

- [APIkit for SOAP](apikit-4-for-soap)
