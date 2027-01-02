---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: c4c5975d071ca7d5871ca9e05b5f0c64fb5c06c661731b9fe2f90fac0a48e9f8
title: Running Multiple Mule Applications Concurrently
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/anypoint-code-builder/int-run-multiple-mule-apps.md
canonical_url: https://docs.mulesoft.com/anypoint-code-builder/int-run-multiple-mule-apps
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 31370d12e20096588b711da4d6e5069843bc6563c37c9f0d596df5e33e2a1f44
description: MuleSoft Documentation Site
products:
  - Anypoint Code Builder
latest: true
---
---
product: Anypoint Code Builder
---

# Running Multiple Mule Applications Concurrently

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Run multiple Mule applications concurrently in the same local runtime instance by creating a custom
run or debug configuration in your workspace. Use this approach to test service-to-service
interaction and verify end-to-end integration behavior without deploying to remote environments.

To run related projects together, configure a workspace-level launch configuration that includes all
target projects. After you create the configuration, you can reuse it for both run and debug
sessions.

All projects in a multi-project configuration run in the same local Mule runtime and JVM. JVM system
properties are shared by all the applications. If the applications use secure properties with
different encryption keys, configure a distinct encryption-key property name in each application.
For instructions, see
[Configure Separate Encryption Keys for Applications in a Multi-Project Run](https://docs.mulesoft.com/anypoint-code-builder/int-run-mule-apps-with-properties#separate-encryption-keys-workspace).

To create run configurations for multiple projects using MuleSoft Vibes, see
[Running Multiple Local Integration Projects with MuleSoft Vibes](https://docs.mulesoft.com/anypoint-code-builder/vibes-run-multiple-integration-projects-locally).

## Before You Begin

- [Create a multi-root workspace](https://docs.mulesoft.com/anypoint-code-builder/start-workspaces) that contains all the Mule projects you want to
  run concurrently.

- Open the configuration XML files for each project to verify there are no port conflicts between
  the projects.

  For example, if two projects both use port `8081` for an HTTP Listener, change one project to use
  a different port such as `8082`.

## Create a Run Configuration for Multiple Projects

To create a workspace-level run configuration:

1.  Open the configuration XML files for the projects you want to run.

    This step ensures the projects are loaded and available in the workspace.

2.  Open the Run and Debug panel.

    Show me how

    - Click the ![](/mulesoft/current/en-us/anypoint-code-builder/_images/icon-run-debug.png) (**Run and Debug**) icon in the activity bar.

    - Use the keyboard shortcuts:

      - Mac: Cmd+Shift+d

      - Windows: Ctrl+Shift+d

    - Select **View** > **Run**.

3.  In the **Run and Debug** panel, open the launch configuration dropdown and select **Add Config
    (workspace)**.

    If you don’t see this option, ensure all projects are in the same workspace and the workspace is
    open.

4.  Select **Mule XML Debugger** from the list of available debuggers.

    Anypoint Code Builder creates a new launch configuration entry in your `.code-workspace` file
    and opens it for editing.

5.  In the configuration editor, update the `name` field for the **Run** configuration to describe
    the set of projects you are running.

6.  Update the `mule.projects` field to include all project folders you want to run concurrently.

    Use this format
    `"${workspaceFolder:project1FolderName}", "${workspaceFolder:project2FolderName}"`

    Replace `project1FolderName` and `project2FolderName` with the actual folder names of your
    projects. Add additional project folders separated by commas as needed.

7.  Copy the `mule.projects` values and paste them into the `mule.projects` field inside the
    **Debug** configuration.

    This step ensures the same projects are available when you run in debug mode.

    Example configuration:

    ```json
    "version": "0.2.0",
        "configurations": [

          {
            "type": "mule-xml-debugger",
            "request": "launch",
            "name": "Run Multiple Applications",
            "noDebug": true,
            "mule.projects": [
              "${workspaceFolder:first-project}",
              "${workspaceFolder:second-project}"
            ],
            "mule.runtime.args": "${config:mule.runtime.defaultArguments}"
          },
          {
            "type": "mule-xml-debugger",
            "request": "launch",
            "name": "Debug Multiple Applications",
            "mule.projects": [
              "${workspaceFolder:first-project}",
              "${workspaceFolder:second-project}"
            ],
            "mule.runtime.args": "${config:mule.runtime.defaultArguments}"
          }
        ]
    ```

8.  Save the `.code-workspace` file.

    The new configuration now appears in the launch configuration dropdown in the **Run and Debug**
    panel.

## Run the Configuration

After you create the configuration, run it to start all included projects in the same local runtime
instance:

1.  Open the Run and Debug panel.

    Show me how

    - Click the ![](/mulesoft/current/en-us/anypoint-code-builder/_images/icon-run-debug.png) (**Run and Debug**) icon in the activity bar.

    - Use the keyboard shortcuts:

      - Mac: Cmd+Shift+d

      - Windows: Ctrl+Shift+d

    - Select **View** > **Run**.

2.  In the launch configuration dropdown, select the run configuration you created.

3.  Click **Start Debugging** (F5) or **Run Without Debugging** (Ctrl+F5 on Windows, Cmd+F5 on Mac).

    Anypoint Code Builder packages and deploys all projects to the embedded Mule runtime engine. The
    integrated terminal shows Maven and deployment progress for each project, and the status bar
    indicates that the applications are running.

## Update an Existing Configuration

To modify which projects run in the configuration:

1.  Open your `.code-workspace` file.

2.  Locate the launch configuration by name.

3.  Update the `mule.projects` array to add, remove, or reorder projects.

4.  Save the file.

    The updated configuration is immediately available in the **Run and Debug** panel.

## See Also

- [Pass Runtime Properties and Arguments to Mule Applications](https://docs.mulesoft.com/anypoint-code-builder/int-run-mule-apps-with-properties)

- [Launch Configuration Properties Reference](https://docs.mulesoft.com/anypoint-code-builder/ref-launch-json-properties)

- [Working with Workspaces](https://docs.mulesoft.com/anypoint-code-builder/start-workspaces)

- [Debugging Mule Applications](https://docs.mulesoft.com/anypoint-code-builder/int-debug-mule-apps)

- [Creating Integrations](https://docs.mulesoft.com/anypoint-code-builder/int-create-integrations)
