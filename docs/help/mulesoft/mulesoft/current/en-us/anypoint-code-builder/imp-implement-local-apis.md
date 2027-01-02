---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 333be84698bde3be35d9492087943030e7f5a1e20931b07fcbd2f435b32fe751
title: Iteratively Design and Implement APIs
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/anypoint-code-builder/imp-implement-local-apis.md
canonical_url: https://docs.mulesoft.com/anypoint-code-builder/imp-implement-local-apis
source_site: docs.mulesoft.com
content_type: documentation
content_hash: beec857279187acc77c2aaacb1af387ebe10c2c5502f9170f280132ac30a2f8c
description: MuleSoft Documentation Site
products:
  - Anypoint Code Builder
latest: true
---
---
product: Anypoint Code Builder
---

# Iteratively Design and Implement APIs

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Using Anypoint Code Builder, you can scaffold an API specification into a new integration project
without first publishing the API to Anypoint Exchange. As you make changes, you sync changes in the
project by re-scaffolding the spec. For example, after adding a new endpoint to your API spec, you
re-scaffold to add a new flow for that endpoint to the configuration XML file.

Anypoint Code Builder supports scaffolding these schema fragment files if they’re referenced from
API specs:

<table><colgroup><col> <col> <col> <col></colgroup><thead><tr><th></th><th>Avro</th><th>JSON</th><th>RAML</th></tr></thead><tbody><tr><td><p><strong>AsyncAPI</strong></p></td><td><p>Yes</p></td><td><p>Yes</p></td><td><p>No</p></td></tr><tr><td><p><strong>GraphQL</strong></p></td><td><p>No</p></td><td><p>No</p></td><td><p>Yes</p></td></tr><tr><td><p><strong>OData</strong></p></td><td><p>No</p></td><td><p>No</p></td><td><p>Yes</p></td></tr><tr><td><p><strong>REST</strong></p></td><td><p>No</p></td><td><p>Yes</p></td><td><p>Yes</p></td></tr><tr><td><p><strong>SOAP</strong></p></td><td><p>No</p></td><td><p>No</p></td><td><p>Yes</p></td></tr></tbody></table>

If you add a fragment that isn’t supported, the scaffolder doesn’t add these fragments as project
dependencies when you import the spec from Exchange. However, you can scaffold schemas that are
specified inline within the spec.

For AsyncAPI specifications, iterative design and implementation is not supported at this time.

After syncing the API spec and related Mule project, you can modify the API specification and
implement changes simultaneously.

By using this method to implement the API, you reflect your changes to your API design directly into
the interface in your Mule project. Iterating between API design and implementation tasks speeds up
the development process.

When you’re ready, publish your API specification to Exchange and deploy your Mule project.

When you scaffold your API specification into a new integration project, Anypoint Code Builder
creates a configuration XML for your implementation.

## Multi-Root Workspace Considerations

When you scaffold an API, Anypoint Code Builder creates a _multi-root workspace_ in VS Code with
both the API spec and integration projects and keeps them synchronized.

VS Code uses a file with the extension `.code-workspace` to store your multi-root workspace. This
file maps the folders for your API spec and implementation projects.

> [!IMPORTANT] For your projects to work properly, the `.code-workspace` file _must not reside_
> within either project folder.

In addition, Anypoint Code Builder permits only one pair of iterative design and implementation
project folders per multi-root workspace.

For general information about using workspaces in Anypoint Code Builder, see
[Working with Workspaces](https://docs.mulesoft.com/anypoint-code-builder/start-workspaces).

For more information, see
[Multi-root Workspaces](https://code.visualstudio.com/docs/editing/workspaces/multi-root-workspaces)
in the VS Code documentation.

## Before You Begin

- [Set up and access Anypoint Code Builder](https://docs.mulesoft.com/anypoint-code-builder/start-acb).

- [Create and test your API specification](https://docs.mulesoft.com/anypoint-code-builder/des-create-api-specs).

## Scaffold an API Spec into a New Implementation Project

To scaffold the current API spec into a new implementation project:

1.  Click the ![](/mulesoft/current/en-us/anypoint-code-builder/_images/icon-implement-api.png) (**Implement this local API**) icon in the
    activity bar:

    ![Implement this local API icon in the activity bar](/mulesoft/current/en-us/anypoint-code-builder/_images/imp-local-api.png)

    Alternatively, use the Command Palette.

    Show me how

    1.  Open the Command Palette

        - Use the keyboard shortcuts:

          - Mac: Cmd+Shift+p

          - Windows: Ctrl+Shift+p

        - Select **View** > **Command Palette**.

    2.  Select the following command:

        ```command
        MuleSoft: Implement this Local API
        ```

2.  At the prompt, click **OK**:

    ![Prompt: \*We’ll create a workspace to keep your API specification and Mule project in sync.\*](/mulesoft/current/en-us/anypoint-code-builder/_images/imp-local-workspace-prompt.png)

    After the workspace is created, Anypoint Code Builder builds and packages the API specification,
    and publishes it to a local Maven repository as a snapshot.

3.  Navigate to a directory for your new project, and click **Save**.

    Anypoint Code Builder starts creating a multi-root workspace with your API specification and
    Mule project.

    In the multi-root workspace, you can work with both your API specification and Mule project
    folders at the same time.

    > [!IMPORTANT] Do not accept the default location.
    >
    > Save your `.code-workspace` file in a directory outside of your project folder, _not_ within
    > your API spec folder.

4.  When prompted, provide project configuration details:

    1.  Provide a name for your Mule project.

    2.  Navigate to a folder for your Mule project, and click **Select target folder**.

    3.  Select a Mule runtime version for the project.

    4.  Select a Java version for the project.

        Anypoint Code Builder scaffolds your local API specification into a new Mule project and
        displays a message when complete:

        ![Scaffolding process ended message](/mulesoft/current/en-us/anypoint-code-builder/_images/imp-local-api-scaffolded.png)

        Both the API spec and the Mule project open, for example:

        ![API spec and implementation project in Explorer view](/mulesoft/current/en-us/anypoint-code-builder/_images/imp-local-api-workspace.png)

        <table><tbody><tr><td><i data-value="1"></i><b>1</b></td><td>API spec</td></tr><tr><td><i data-value="2"></i><b>2</b></td><td>Implementation project</td></tr></tbody></table>

5.  In the Explorer view, open the configuration XML file for your interface.

6.  Click the ![](/mulesoft/current/en-us/anypoint-code-builder/_images/icon-tree-view.png) (**Show canvas UI**) icon in the activity bar to open
    the canvas if it doesn’t open automatically.

    Notice that the new Mule project includes flows for each endpoint, a built-in XML-based router,
    and error handlers, which you then implement within a Mule application.

    You can switch between the spec and the implementation project in the Explorer view.

To close or reopen your workspace later, see [Working with Workspaces](https://docs.mulesoft.com/anypoint-code-builder/start-workspaces).

## Re-Scaffold the API Spec

After making changes to your API spec, such as adding a new endpoint, re-scaffold the spec to update
your Mule project:

1.  In the Explorer view, navigate to the API spec file.

2.  Open the Command Palette.

    Show me how

    - Use the keyboard shortcuts:

      - Mac: Cmd+Shift+p

      - Windows: Ctrl+Shift+p

    - Select **View** > **Command Palette**.

3.  Select the following command:

    ```command
    MuleSoft: Re-scaffold this local API
    ```

    > [!NOTE] This command is available only for API specifications that haven’t been published to
    > Anypoint Exchange. If you publish the spec to Exchange, re-scaffolding is no longer available
    > for that asset.

    After you see the message that your project was rescaffolded successfully, navigate to your
    implementation XML file, and notice the new flow was added.

## See Also

- [Working with Workspaces](https://docs.mulesoft.com/anypoint-code-builder/start-workspaces)

- [Iteratively Design and Implement an API Specification](https://docs.mulesoft.com/anypoint-code-builder/tut-local-api-specification) Tutorial
