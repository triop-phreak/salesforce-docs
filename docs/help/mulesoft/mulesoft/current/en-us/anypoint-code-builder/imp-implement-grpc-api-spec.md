---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 921e65a49c3f87d48b939002f812cd26cb780646b2ec9112493a4316712278d2
title: Implementing a gRPC API Specification with Anypoint Code Builder
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/anypoint-code-builder/imp-implement-grpc-api-spec.md
canonical_url: https://docs.mulesoft.com/anypoint-code-builder/imp-implement-grpc-api-spec
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c8e42325df68a2736cf9fe5d77fc8c7b6d99ab570d13287a9c74d147a860ee38
description: MuleSoft Documentation Site
products:
  - Anypoint Code Builder
latest: true
---
---
product: Anypoint Code Builder
---

# Implementing a gRPC API Specification with Anypoint Code Builder

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

After you publish your gRPC API specification to Anypoint Exchange, use Anypoint Code Builder to
scaffold it into a Mule implementation project. Scaffolding generates the routing logic and a flow
for each RPC method defined in your `.proto` file so you can implement and run the gRPC service in a
Mule application.

Scaffolding is supported for gRPC API specifications that are published to Anypoint Exchange.

Anypoint Code Builder uses the service and method definitions in your Protobuf specification to
autogenerate an interface that includes:

- A flow for each RPC method (unary, client streaming, server streaming, or bidirectional streaming)

- A gRPC listener configuration for incoming requests

You can scaffold a gRPC API specification from Exchange into a new project or into an existing
integration project:

- To scaffold a gRPC spec from Exchange into a new project, see
  [Scaffold a gRPC API into a New Project](#scaffold-new-grpc-project).

- To scaffold a gRPC spec from Exchange into an existing project, see
  [Import a gRPC API Spec into an Existing Project](#import-grpc-spec-into-project).

- To update your project with the latest changes to a gRPC spec in Exchange, see
  [Re-scaffold a gRPC API Specification into a Project](#re-scaffold-grpc-spec).

After scaffolding, implement the business logic in each flow, then run and deploy your Mule app as
described in [Developing Integrations](https://docs.mulesoft.com/anypoint-code-builder/int-developing-integrations).

## Before You Begin

- [Design a gRPC API specification](https://docs.mulesoft.com/anypoint-code-builder/des-design-grpc-api-spec) in Anypoint Code Builder, then
  [publish it to Exchange](https://docs.mulesoft.com/anypoint-code-builder/des-publish-grpc-api-to-exchange). Scaffolding is supported only for gRPC
  API specs published to Anypoint Exchange as a **gRPC API** asset. The specification must be
  available in Exchange before you can scaffold it into a project.

- [Set up and access Anypoint Code Builder](https://docs.mulesoft.com/anypoint-code-builder/start-acb).

- Verify that your Mule runtime supports gRPC. gRPC uses HTTP/2; Mule runtime 4.11 or later is
  required. See [Version Settings for Mule, Java, and Connectors](https://docs.mulesoft.com/anypoint-code-builder/int-versions).

- [Set up and access Anypoint Code Builder](https://docs.mulesoft.com/anypoint-code-builder/start-acb).

- [Create and test your API spec](https://docs.mulesoft.com/anypoint-code-builder/des-create-api-specs).

- [Publish your API spec to Exchange](https://docs.mulesoft.com/anypoint-code-builder/des-publish-api-spec-to-exchange).

- Optionally, [create your integration project (Mule app)](https://docs.mulesoft.com/anypoint-code-builder/int-create-integrations).

## Scaffold a gRPC API into a New Project

Use Anypoint Code Builder to scaffold a gRPC API specification from Exchange into a new Mule
project:

1.  In the activity bar, click the ![](/mulesoft/current/en-us/anypoint-code-builder/_images/icon-ms-logo.png) (**Anypoint Code Builder**) icon.

2.  From **Create**, click **Implement an API**:

3.  Complete the **Implement an API Specification** form:

    <table><colgroup><col> <col></colgroup><thead><tr><th>Field Name</th><th>Field Value</th></tr></thead><tbody><tr><td><div><div><p><strong>Project Name</strong></p></div></div></td><td><div><div><p>Unique name for your implementation project.</p></div></div></td></tr><tr><td><div><div><p><strong>Project Location</strong></p></div></div></td><td><div><div><p>Your home directory or another directory you create.</p></div><div><p>See <a href="https://docs.mulesoft.com/anypoint-code-builder/start-add-folders">Adding Folders to Your Home Directory</a>.</p></div><div><p>Don’t create the project within another project directory.</p></div></div></td></tr><tr><td><div><div><p><strong>Search an API Specification from Exchange</strong></p></div></div></td><td><div><div><p>Name of the gRPC API specification in Exchange.</p></div><div><p>Use <a href="https://docs.mulesoft.com/anypoint-code-builder/imp-filter-search-results">search filters</a> and select the <strong>Type</strong> that corresponds to gRPC API to narrow results to gRPC specifications.</p></div></div></td></tr><tr><td><div><div><p><strong>Mule runtime</strong></p></div></div></td><td><div><div><p>Mule runtime version 4.11 or later (required for gRPC).</p></div></div></td></tr><tr><td><div><div><p><strong>Java Version</strong></p></div></div></td><td><div><div><p>Java version compatible with your Mule runtime.</p></div></div></td></tr><tr><td><div><div><p><strong>Add to workspace</strong></p></div></div></td><td><div><div><p>Optionally select or deselect to add the new project to the current workspace. Deselect to create the project in the chosen location without opening it in the current workspace.</p></div></div></td></tr></tbody></table>

4.  Search for the gRPC API spec, select it, and click **Add Asset** (or equivalent) to add the
    selected spec to the form.

5.  Click **Create Project**.

    If prompted, trust the authors of the files in the folder.

    The scaffolding engine runs and generates the Mule project from the gRPC API specification.
    During this process, Anypoint Code Builder downloads and generates the compiled Protobuf
    descriptor file (`.protobin`) from the selected gRPC spec. The descriptor is stored in the
    `src/main/resources/grpc/` directory and is referenced by the gRPC server configuration and RPC
    operations in the Mule project.

    Once scaffolding completes, Anypoint Code Builder shows a notification such as **Scaffolding
    finished successfully** and the project reloads.

    When you create the project, Anypoint Code Builder:

    - Adds the gRPC API spec as a dependency in your project’s `pom.xml` file.

    - Adds the Mule and Java versions to the project’s `mule-artifact.json` file.

    - Scaffolds the gRPC specification into the new Mule project and opens the configuration XML
      file.

The configuration XML file includes the interface for your implementation project. It also has a
flow for each RPC method in the spec and a gRPC listener configuration. For streaming RPC patterns
(server streaming or bidirectional streaming), additional server-side operations such as **Respond
Server Stream** and **End Stream** are available to control how messages are sent and when the
stream is closed.

Add your business logic to each flow and run or deploy the application.

### Generate Project Structure

After scaffolding finishes, the new Mule project contains:

- **`flows.xml`** (in `src/main/mule/`)–Contains a flow for each RPC method defined in the gRPC
  service. Each flow includes a gRPC listener source and a logger. Update the logic in these flows
  to implement your use case.

- **`global-configs.xml`** (in `src/main/mule/`)–Defines the HTTP Listener configuration and the
  gRPC server configuration (`grpc-server-config`). The gRPC server config references the generated
  Protobin descriptor so the run-time can serve the gRPC API.

- **`grpc-properties.properties`** (in `src/main/resources/`)–Properties for the gRPC server, such
  as `grpc.server.host`, `grpc.server.port`, and `grpc.server.descriptorFile`.

- **`src/main/resources/grpc/`**–Folder containing the generated `.protobin` descriptor file used by
  the gRPC connector at run time. The descriptor is stored in a subfolder organized by the asset’s
  unique ID and version (for example, `src/main/resources/grpc/<id>/<version>/<name>.protobin`). You
  can confirm successful generation by opening this folder in the project explorer.

## Import a gRPC API Spec into an Existing Project

If you [created an integration project](https://docs.mulesoft.com/anypoint-code-builder/int-create-integrations), you can scaffold a gRPC API
specification from Exchange into that project using the same **MuleSoft: Import Asset from
Exchange** command. For gRPC API assets, Anypoint Code Builder automatically generates the Protobuf
descriptor file (`.protobin`) as part of the import and scaffolding flow. Anypoint Code Builder
creates a separate configuration XML file for the gRPC interface in your integration project.

1.  In Anypoint Code Builder, open your integration project in the Explorer view.

2.  Open the Command Palette.

    Show me how

    - Use the keyboard shortcuts:

      - Mac: Cmd+Shift+p

      - Windows: Ctrl+Shift+p

    - Select **View** > **Command Palette**.

3.  Provide the following command:

    ```command
    MuleSoft: Import Asset from Exchange
    ```

4.  Depending on the language of your API spec, select one of these options:

    - **Rest API** for OAS or RAML

    - **GraphQL API**

5.  If prompted, click **Allow** to allow sign in using Anypoint Platform and select the business
    group.

6.  Type the name of the API spec, and press Enter.

7.  Wait for Anypoint Code Builder to load a list of matches to the name.

8.  From the list of asset types, select **gRPC API**.

    ![Assets from Exchange dropdown](/mulesoft/current/en-us/anypoint-code-builder/_images/imp-assets-from-exchange.png)

9.  Select the gRPC API specification to import.

10. At the prompt, select the version of the gRPC API spec (for example, `1.0.0`).

11. When prompted to scaffold the API dependency, select **Yes**.

    When you scaffold the gRPC API dependency, Anypoint Code Builder:

    - Adds the gRPC API spec as a dependency in your project’s `pom.xml` file.

    - Adds a new configuration XML file for the gRPC interface to the project.

The new configuration XML file includes flows for each RPC method in the spec and a gRPC listener
configuration. Implement the business logic in each flow within the Mule app.

## Re-scaffold a gRPC API Specification into a Project

Re-scaffolding updates your implementation or integration project with the latest changes and
version of a gRPC API specification in Anypoint Exchange. Re-scaffolding updates the configuration
XML and dependencies in your project.

1.  In Anypoint Code Builder, open your implementation or integration project in the Explorer view.

2.  Open the Command Palette.

    Show me how

    - Use the keyboard shortcuts:

      - Mac: Cmd+Shift+p

      - Windows: Ctrl+Shift+p

    - Select **View** > **Command Palette**.

3.  Provide the following command:

    ```command
    MuleSoft: Import Asset from Exchange
    ```

4.  Depending on the language of your API spec, select one of these options:

    - **Rest API** for OAS or RAML

    - **GraphQL API**

5.  If prompted, click **Allow** to allow sign in using Anypoint Platform and select the business
    group.

6.  Type the name of the API spec, and press Enter.

7.  Wait for Anypoint Code Builder to load a list of matches to the name.

8.  From the list of asset types, select **gRPC API**.

    ![Assets from Exchange dropdown](/mulesoft/current/en-us/anypoint-code-builder/_images/imp-assets-from-exchange-multiversion.png)

9.  Select the same gRPC API specification (or the updated asset).

10. At the prompt, select the newer version of the gRPC API spec (for example, `2.0.0`).

11. When prompted to scaffold the API dependency, select **Yes**.

    Anypoint Code Builder updates the project with the new flows and configuration. Review the
    configuration XML and adjust your business logic as needed.

## See Also

- [Designing a gRPC API Specification with Anypoint Code Builder](https://docs.mulesoft.com/anypoint-code-builder/des-design-grpc-api-spec)

- [Publishing Your gRPC API to Exchange](https://docs.mulesoft.com/anypoint-code-builder/des-publish-grpc-api-to-exchange)

- [Implementing APIs](https://docs.mulesoft.com/anypoint-code-builder/imp-implementing-apis)

- [Iteratively Design and Implement APIs](https://docs.mulesoft.com/anypoint-code-builder/imp-implement-local-apis)

- [Developing Integrations](https://docs.mulesoft.com/anypoint-code-builder/int-developing-integrations)

- [Version Settings for Mule, Java, and Connectors](https://docs.mulesoft.com/anypoint-code-builder/int-versions)
