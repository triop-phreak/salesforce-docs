---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 4e59d3491adbe5630688e2f811435133a41b33e554dc0b2217c2d8b3ef1fb49c
title: Designing a gRPC API Specification with Anypoint Code Builder
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/anypoint-code-builder/des-design-grpc-api-spec.md
canonical_url: https://docs.mulesoft.com/anypoint-code-builder/des-design-grpc-api-spec
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 3552ab448bf4817b917d5e3e55d0d835f0a8c13d36be9adf592047a0e7f8d656
description: MuleSoft Documentation Site
products:
  - Anypoint Code Builder
latest: true
---
---
product: Anypoint Code Builder
---

# Designing a gRPC API Specification with Anypoint Code Builder

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Anypoint Code Builder supports designing gRPC API specifications using Protocol Buffers 3 (Protobuf
3). Create and edit `.proto` files, import reusable Protobuf libraries from Anypoint Exchange, and
use syntax highlighting and validation. gRPC uses HTTP/2 and supports four RPC patterns:

- Unary

- Client streaming

- Server streaming

- Bidirectional streaming

You author service and message definitions in `.proto` files and can reuse shared types by importing
Protobuf fragments (libraries) from Exchange.

## Before You Begin

- [Getting Started with Anypoint Code Builder](https://docs.mulesoft.com/anypoint-code-builder/start-acb).

- Understand the basics of gRPC and Protocol Buffers (Protobuf 3). See
  [Introduction to gRPC](https://grpc.io/docs/what-is-grpc/introduction/) and the
  [Protocol Buffers 3 Language Guide](https://protobuf.dev/programming-guide/proto3/).

- Have some familiarity with
  [Anypoint Platform Business Groups](https://docs.mulesoft.com/access-management/business-groups).

## Create a New gRPC API Specification Project

To create a gRPC API spec project in Anypoint Code Builder:

1.  In the activity bar, click the ![](/mulesoft/current/en-us/anypoint-code-builder/_images/icon-ms-logo.png) (**Anypoint Code Builder**) icon.

2.  From **Create**, click **Design an API**:

3.  Complete the **API Specification** form:

    <table><colgroup><col> <col></colgroup><thead><tr><th>Field Name</th><th>Field Value</th></tr></thead><tbody><tr><td><div><div><p><strong>Project Name</strong></p></div></div></td><td><div><div><p>Unique name for your project.</p></div><div><p>This name is used as the API spec title in Exchange, the name of the spec file, and the name of the project’s root directory.</p></div><div><p>To reuse an existing project name, you must delete the project that is already using the name first. See <a href="https://docs.mulesoft.com/anypoint-code-builder/des-delete-api-projects">Deleting API Specs and Fragments</a>.</p></div></div></td></tr><tr><td><div><div><p><strong>Project Location</strong></p></div></div></td><td><div><div><p>Your home directory or another directory you create.</p></div><div><p>See <a href="https://docs.mulesoft.com/anypoint-code-builder/start-add-folders">Adding Folders to Your Home Directory</a>.</p></div><div><p>Don’t create the project within another project directory.</p></div></div></td></tr><tr><td><div><div><p><strong>API Type</strong></p></div></div></td><td><div><div><p>The type of API spec to create.</p></div><div><p>Select <strong>gRPC API</strong> to create a gRPC project.</p></div></div></td></tr><tr><td><div><div><p><strong>API Specification Language</strong></p></div></div></td><td><div><div><p>The language for the API specification.</p></div><div><p>Select <strong>Protobuf 3</strong> for gRPC API projects.</p></div></div></td></tr></tbody></table>

4.  Click **Create Project**.

    If prompted, trust the authors of the files in the folder.

    When the project is ready, the API project opens with a default `.proto` file in the Editor
    view.

5.  Continue designing your gRPC API spec.

    As you enter elements, use [auto-complete](https://docs.mulesoft.com/anypoint-code-builder/start-discover-ui#auto-complete) (or press
    Ctrl+Space) to display available options within the context.

## Organize gRPC API Projects and Dependencies

A new gRPC API project includes a root `.proto` file (for example, `main.proto` or a file named
after your project) that defines your service and messages.

Edit the main `.proto` file to define `service`, `rpc`, and `message` blocks. To reuse shared types,
add new `.proto` files in the same project and import them. You can also add a Protobuf fragment as
a dependency from Exchange and import it in your specification.

## Publish a gRPC Fragment to Exchange

Publish reusable `.proto` definitions as a fragment to Anypoint Exchange so other gRPC API
specifications can import them as dependencies.

A fragment contains shared definitions such as `message` or `enum` blocks.

### Publish the Fragment

To publish a gRPC fragment to Exchange:

1.  Ensure that you’re logged in to Anypoint Platform.

2.  Open the project that contains your reusable `.proto` files.

3.  Select the publish action.

4.  When prompted:

    - Select the business group.

    - Provide the asset name and version.

    - Add any required metadata.

5.  Confirm the publication.

After publishing, the fragment appears in Exchange as an API Fragment asset and can be added as a
dependency to other gRPC API specification projects.

To use the fragment in another gRPC API specification:

1.  Add the fragment as a dependency from Exchange.

2.  Import the corresponding `.proto` file in your main specification.

3.  Validate that all references resolve correctly.

## Import a Protobuf Library from Anypoint Exchange

Import reusable Protobuf libraries (fragments) from Anypoint Exchange and add them as dependencies
to your gRPC API project. You can reuse messages and services across multiple specifications.

To use a Protobuf fragment published to Exchange:

1.  Ensure you’re logged in to Anypoint Platform.

2.  Open your gRPC API project.

3.  Open the Command Palette (Cmd+Shift+P on macOS or Ctrl+Shift+P on Windows).

4.  Select **MuleSoft: Add Fragment dependency from Exchange**.

5.  Search for the Protobuf fragment you need and select the version to add.

6.  After the dependency is added, the library appears under **Project Dependencies** in Explorer.

7.  In your main `.proto` file, use `import` to reference the library’s package and message or
    service definitions. For example:

    ```protobuf
    syntax = "proto3";

    import "path/to/library.proto";

    service MyService {
      rpc GetOrder(OrderRequest) returns (OrderResponse);
    }
    ```

8.  Save the spec. Anypoint Code Builder resolves the dependency and validates references. You can
    reuse messages and services from the imported library across your gRPC specs.

## Define Technical Details for gRPC Specifications

Specify RPC communication patterns in your service definitions and use built-in validation to verify
your Protobuf specification.

### Declare Communication Patterns for gRPC Services

Anypoint Code Builder and Mule runtime support all four gRPC RPC patterns:

- **Unary** – Single request, single response.

- **Client streaming** – Client sends a stream of messages; server returns a single response.

- **Server streaming** – Client sends a single request; server returns a stream of messages.

- **Bidirectional streaming** – Both client and server send and receive streams of messages.

Define these in your `.proto` file using the appropriate `rpc` declarations and stream modifiers.

### Verify Specification Accuracy with Syntax Validation

Anypoint Code Builder provides syntax highlighting and validation for Protobuf 3 specifications.
Validation is performed using the API Modeling Framework (AMF) parser, so you get inline feedback
and error reporting as you edit your `.proto` files. Use the editor and the
[output panel](https://docs.mulesoft.com/anypoint-code-builder/start-open-output-panel) to track validation and scaffolding status.

## See Also

- [Getting Started with Anypoint Code Builder](https://docs.mulesoft.com/anypoint-code-builder/start-acb)

- [Implementing a gRPC API Specification with Anypoint Code Builder](https://docs.mulesoft.com/anypoint-code-builder/imp-implement-grpc-api-spec)

- [Designing API Specs and Fragments](https://docs.mulesoft.com/anypoint-code-builder/des-designing-api-specs)

- [Creating and Importing API Specifications](https://docs.mulesoft.com/anypoint-code-builder/des-create-api-specs)

- [Creating and Using API Spec Fragments](https://docs.mulesoft.com/anypoint-code-builder/des-create-api-fragments)

- [Publishing Your gRPC API to Exchange](https://docs.mulesoft.com/anypoint-code-builder/des-publish-grpc-api-to-exchange)

- [Publishing API Projects to Exchange](https://docs.mulesoft.com/anypoint-code-builder/des-publish-api-spec-to-exchange)

- [Use Auto-Complete in the Editors](https://docs.mulesoft.com/anypoint-code-builder/start-discover-ui#use-autocomplete)
