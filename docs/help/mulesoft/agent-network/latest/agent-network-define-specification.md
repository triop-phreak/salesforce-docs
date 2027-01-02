---
product: Build Agent Networks
version: 2.0
is-latest-version: true
---

# Define Your Agent Network

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

After you create your agent network project, configure your network by editing `agent-network.yaml`,
the `.agent` files in the `/brokers` directory, and `exchange.json`. As you edit, use the read-only
visual canvas alongside the code editor to verify the structure of your network and to navigate
quickly between graph nodes and the code that defines them.

## Before You Begin

Review the [prerequisites](agent-network-get-started#before-you-begin) and make sure that you’ve
created an agent network project. See [Create Agent Networks](agent-network-create).

> [!NOTE] For a complete, working example you can use as a starting point for your own agent network
> project, see
> [Example: Building an IT Investigation Broker](agent-network-example-it-investigation-broker). The
> example walks through a fully configured `agent-network.yaml`, `exchange.json`, and `/brokers`
> directory that you can adapt to your own project.

## Define an Agent Network Using MuleSoft Vibes

Use natural language prompts in MuleSoft Vibes to configure your agent network specification. For
more information, see
[Creating API Specs with MuleSoft Vibes](../../anypoint-code-builder/vibes-api-ai-create-spec).

1.  In the Anypoint Code Builder activity bar, click the agent icon
    ![](_images/af-acb-dev-agent-icon.png).

2.  Give the agent information about your agent network, including the brokers, agents, MCP servers,
    and LLMs you want to connect. MuleSoft Vibes updates `agent-network.yaml`, `exchange.json`, and
    the appropriate `.agent` files in the `/brokers` directory.

To get started, try one of these suggested prompts:

- Help me build an agent network configuration for my Employee Onboarding project.

- Revise my Employee Onboarding agent network project. Use OpenAI for the LLM.

- Add a new broker for employee offboarding to my HR agent network.

- Add a new skill to my Offboarding broker.

## Define Your Network in Anypoint Code Builder

Use the code view editor and the visual canvas together to define your agent network. The canvas is
read-only and syncs automatically as you make changes to the code. Make all changes in the project
files and use the canvas to navigate, verify the shape of your network, and jump back to the lines
you need to edit.

> [!NOTE] Using the visual canvas is optional. If you prefer a code-only workflow, edit
> `agent-network.yaml`, the `.agent` files under `/brokers`, and `exchange.json` directly without
> ever opening the canvas. Auto-completion menus in Anypoint Code Builder work the same way in both
> workflows. For more information, see
> [Use Auto-Completion Menus](../../anypoint-code-builder/start-discover-ui#use-autocomplete).

![Anypoint Code Builder canvas showing the executor node highlighted in the code view editor](_images/af-acb-canvas-v2.png)

### Open Your Project

Open your agent network project in Anypoint Code Builder and display the canvas alongside the code
editor.

1.  In Anypoint Code Builder, open your agent network project. By default, `agent-network.yaml`
    opens in the editor.

2.  In the editor action bar, click **Show canvas**.

    The canvas opens to the right of the code editor, giving you a side-by-side layout.

    The canvas renders all graphs in the project from left to right. Each broker appears as its own
    graph with a header that includes the broker name.

### Edit Your Project

With the canvas open beside the code editor, edit your project files. The visual canvas updates with
your changes as you save your work.

1.  Edit `agent-network.yaml` to declare assets in the **registry** section and to define
    connections and policies in the **context** section.

2.  In the Explorer, navigate to the `/brokers` directory and open the `.agent` file for the broker
    you want to edit (for example, `broker1.agent`). Edit the `.agent` file to define the broker,
    its nodes (trigger, subagent, orchestrator, generator, executor, handoff, echo, router), and the
    transitions between them.

    To understand the schema and expected values for each file, see
    [Agent Network Project File Reference](agent-network-project-files).

3.  Update `exchange.json` to manage Anypoint Exchange dependencies by using the **Add Exchange
    Assets** action rather than editing it by hand. See
    [Add Exchange Assets to Your Agent Network Project](#add-exchange-assets).

### Navigate Between Canvas and Code View

Use the navigation shortcuts on the canvas to jump straight to the lines you need to edit.

1.  To edit a node’s configuration, click the **Open in code view** icon on the node.

    Anypoint Code Builder opens the corresponding `.agent` file in the code editor and highlights
    the line that defines the node.

2.  To open the full Agent Script for a broker, click the **Open in code view** button in that
    broker’s graph header.

3.  To zoom into a specific graph, click the graph name in the **Project Palette**.

4.  To switch the canvas to the Project Assets view, use the toggle at the top of the Project
    Palette.

#### Adjust the Canvas View

Adjust nodes on the canvas view while you edit your project.

- Use the **zoom** controls and the **organize/reset to default view** button on the canvas footer
  to adjust the view.

- Resize each broker’s graph independently as needed.

## Manage Project Assets

The **Project Assets** view lists every asset (agent, LLM, MCP server, or policy) you declared in
the **registry** section of `agent-network.yaml`. Use this view to manage those assets or add new
dependencies from Anypoint Exchange.

1.  In the Project Palette, select **Project Assets**.

    The Project Assets view displays two sections:

    - **Created in Project**

      Lists assets you defined locally in this project. These assets get published to Anypoint
      Exchange when you publish the project. Each card shows the asset type icon, the asset name,
      and the version.

    - **Imported from Exchange**

      Lists Exchange assets you added as dependencies via `exchange.json`. Each card shows the asset
      type icon, the asset name, and the version.

2.  Use the **search** and **filter** controls at the top of the Project Assets view to find assets
    across both sections.

3.  To open a locally defined asset’s definition in `agent-network.yaml`, click the asset card.

4.  To open an imported asset’s page in Anypoint Exchange, click the asset card.

## Add Exchange Assets to Your Agent Network Project

If you have existing Exchange assets to use in your agent network, add them to the project’s
dependencies through the **Add Exchange Assets** action. This action updates `exchange.json` and
adds the asset to the **Imported from Exchange** section of the Project Assets.

### Add Assets Using MuleSoft Vibes

Use natural language prompts in MuleSoft Vibes to add Exchange assets to your project.

1.  In the Anypoint Code Builder activity bar, click the agent icon
    ![](_images/af-acb-dev-agent-icon.png).

2.  Tell the agent that you want to add Exchange assets to your project. MuleSoft Vibes does the
    rest.

To get started, try one of these suggested prompts:

- Add tools for background check processing in my Employee Onboarding project.

- Add a Talent Pool MCP server to my Employee Onboarding agent network project.

### Add Assets from the Project Assets

Use the **Project Assets** view to search Anypoint Exchange and add assets directly from the canvas.

1.  In the Project Palette, open the **Project Assets** view.

2.  Click **Add Exchange Assets**.

    The **Add Exchange Assets to Project** UI opens with the Exchange search and listing experience.

3.  Search for the asset you want to add, select it, and choose the version to import.

4.  Click **Add to Project**.

    The asset is added to the `dependencies` attribute in `exchange.json` and appears in the
    **Imported from Exchange** section of the Project Assets.

5.  Edit `agent-network.yaml` to add a connection entry in the `context.connections` section that
    references the new asset, and edit the relevant `.agent` files in `/brokers` to use the
    connection in node configurations.

    If you added a dependency that doesn’t belong to the same business group as your agent network,
    specify the `namespace` property at the same level as `name` in `agent-network.yaml`. Provide
    the `groupId` (business group ID) for the business group that the dependency belongs to. The
    `groupId` value is the same as the `groupId` value of the corresponding dependency in
    `exchange.json`. If you don’t provide a namespace value, the same `groupId` as the agent network
    project is used.

### Add Assets from the Command Palette

You can also start the **Add Exchange Assets** flow without opening the canvas:

1.  In your Anypoint Code Builder project, choose one of the following:

    - In Explorer, right-click a project file and select **Add Exchange Assets to Agent Network
      Project**.

    - In the **Command Palette**, run this command: **MuleSoft: Add Agent Network Assets to Agent
      Network Project**.

2.  In **Add Exchange Assets to Project**, search for and select the asset.

3.  Click **Add to Project**.

After you add dependencies, their asset names are available as values in auto-completion menus in
the code editor. For example, after you add `test-agent` to `exchange.json`, the value `test-agent`
is available in auto-completion menus in `agent-network.yaml` when you reference an agent.

## Share Connections Across Agent Network Projects

By default, a connection that you define in `context.connections` is available only to the agent
network project that defines it. To reuse a connection in other projects instead of defining it
again, mark the connection as shared in the project that defines it (the producer project). Other
agent network projects that depend on the producer project (consuming projects) can then reference
the shared connection by its path.

You can share connections of any kind: `mcp`, `a2a`, or `llm`.

### How Shared Connections Work

- The producer project deploys the connection. A consuming project doesn’t deploy its own copy.
  Instead, it points to the connection that the producer project deployed, so traffic from the
  consuming project goes to the producer project’s deployed connection.

- A consuming project uses the connection exactly as the producer project defines it. You can’t
  override the connection’s URL, authentication, or policies in the consuming project.

- A connection is `internal` by default. You can reference only connections that the producer
  project explicitly marks as `shared`.

- Sharing isn’t transitive. A consuming project can’t share a connection that it references from
  another project. To use the connection, a downstream project must depend on the producer project
  directly.

### Share a Connection

In the producer project, set `access` to `shared` on the connection that you want other projects to
use.

1.  Open `agent-network.yaml` in the producer project.

2.  In `context.connections`, add `access: shared` to the connection:

    ```yaml
    context:
      connections:
        slack_mcp:
          access: shared
          kind: mcp
          ref:
            name: slack-mcp
          url: https://mcp.example.com/slack
    ```

3.  Publish the producer project to Anypoint Exchange so that other projects can depend on it. See
    [Publish Agent Network Assets](agent-network-publish).

4.  To deploy a consuming project to a remote target, deploy the producer project first, in the same
    environment, at the version the consumer depends on, and on the same egress gateway. A local run
    starts the referenced producer projects automatically. See
    [Deploy a Network That Uses Shared Connections](agent-network-deploy-targets#deploy-shared-connections)
    and
    [Deploy and Test a Network That Uses Shared Connections](agent-network-local-deploy-and-test#shared-connections-local).

### Use a Shared Connection

In the consuming project, add the producer project as a dependency and reference the shared
connection in your `.agent` file.

1.  Add the published producer project to the dependencies of the consuming project. The **Add
    Exchange Assets** action updates `exchange.json` for you. See
    [Add Exchange Assets to Your Agent Network Project](#add-exchange-assets).

    You can also add the dependency manually, but this approach is more error prone. In
    `exchange.json`, add the producer project to `dependencies` with the `groupId`, `assetId`, and
    `version` of the published producer project. Set `classifier` to `agentic-network` and
    `packaging` to `zip`:

    ```json
    "dependencies": [
      {
        "groupId": "<producer-groupId>",
        "assetId": "<producer-assetId>",
        "version": "1.0.0",
        "classifier": "agentic-network",
        "packaging": "zip"
      }
    ]
    ```

    The consuming project builds against the producer project version in `dependencies`. After you
    change the producer project, publish a new version and update the dependency version in the
    consuming project.

2.  In the `/brokers` directory, open the `.agent` file for the broker that uses the connection and
    set the `target` of the action or LLM to the path of the shared connection:

    ```yaml
    actions:
      send_slack_message:
        target: "mcp://<producer-assetId>/slack_mcp"
        kind: "mcp:tool"
        tool_name: "send-message"
    ```

Don’t add the shared connection to `context.connections` in the consuming project.

The path in the `target` URI determines where the connection is defined:

<table><colgroup><col> <col></colgroup><thead><tr><th>URI Form</th><th>Connection Location</th></tr></thead><tbody><tr><td><p><code>mcp://&lt;connection-name&gt;</code></p></td><td><p>A connection defined in this project.</p></td></tr><tr><td><p><code>mcp://&lt;assetId&gt;/&lt;connection-name&gt;</code></p></td><td><p>A shared connection in a producer project that belongs to the same business group as this project.</p></td></tr><tr><td><p><code>mcp://&lt;groupId&gt;/&lt;assetId&gt;/&lt;connection-name&gt;</code></p></td><td><p>A shared connection in a producer project that belongs to a different business group. <code>&lt;groupId&gt;</code> is the business group ID of the producer project.</p></td></tr></tbody></table>

In the table, `<assetId>` is the `assetId` of the producer project in its `exchange.json`, and
`<connection-name>` is the name of the connection under `context.connections` in the producer
project. The same forms apply to the `a2a://` and `llm://` schemes.

If the build fails when you reference a shared connection, see
[Build Errors](agent-network-troubleshoot-errors#build-errors). For example, the build fails if the
producer project isn’t listed in `dependencies`, the connection doesn’t exist in the producer
project, or the connection isn’t marked `access: shared`.

### Deploy and Test Shared Connections

- To deploy to a remote target, deploy the producer project first. The producer project’s deployed
  version must match the version in the consuming project’s dependency, and both projects must use
  the same gateway. See
  [Deploy a Network That Uses Shared Connections](agent-network-deploy-targets#deploy-shared-connections).

- To test locally, deploy the consuming project locally. The producer projects that it references
  start automatically. See
  [Deploy and Test a Network That Uses Shared Connections](agent-network-local-deploy-and-test#shared-connections-local).

## Use an LLM Proxy in Your Agent Network

You can use an Omni Gateway LLM Proxy as the LLM connection for your agent broker. The LLM Proxy
must use the OpenAI, Anthropic, or Gemini format. For a complete configuration example, see
[Configure a Model Router for an Agent Broker](agent-network-model-router). For supported models,
see [Large Language Models](agent-network-overview#llm-support).

### Create and Activate the LLM Model Proxy

Create an LLM Model Proxy in Omni Gateway and verify that it is active in Anypoint Exchange before
adding it to your agent network.

1.  [Create an LLM Model Proxy in Omni Gateway](../../agent-fabric/model-proxy-create-model-proxy).
    The proxy format must be OpenAI, Anthropic, or Gemini.

2.  [Request access to the LLM Model Proxy asset](../../exchange/to-request-access) in Anypoint
    Exchange and verify that the proxy status is **Active**.

3.  Note the client ID and client secret, as you need these to authenticate with the proxy when you
    deploy your agent network.

### Add the LLM Proxy to Your Agent Network

Add the LLM Proxy Exchange asset to your project and configure the connection in
`agent-network.yaml` and your broker’s `.agent` file.

1.  Add the LLM Proxy Exchange asset to your agent network project by using one of the following
    methods:

    - [Add Exchange Assets from the Project Assets or the Command Palette](#add-exchange-assets)

    - [Use MuleSoft Vibes](#define-dev-agent)

2.  In the Explorer, open `exchange.json` and copy the `assetId` for the LLM Proxy dependency.

3.  Open `agent-network.yaml` and add a connection entry in the `context.connections` section:

    1.  Set `kind` to `llm`.

    2.  Set `ref.name` to the `assetId` value you copied from `exchange.json`.

    3.  Set `url` to the consumer endpoint URL for the LLM Proxy. You can find this URL on the **LLM
        Proxy** page in the Anypoint Platform UI.

        You don’t need to add the LLM Proxy to the `registry` section of `agent-network.yaml`.

4.  In the `/brokers` directory, open the `.agent` file for the broker that uses this LLM and set
    the `target` of the LLM node to the connection name you defined in `agent-network.yaml`.

### Provide Authentication Credentials at Deployment

When you deploy your agent network, provide an `apiKey` to authenticate with the LLM Proxy. LLM
Proxy authenticates with a `client_id` and `client_secret`. Provide the value in this format:

`<client_id>:<client_secret>`

### Troubleshoot Version Mismatches

If you reuse an existing LLM Proxy Exchange asset in your agent network, ensure that the
`apiVersion` in the `exchange.json` dependency matches the version group name in your LLM Proxy
asset. To verify, open the Exchange asset page for your LLM Proxy and confirm that the version group
name matches the `apiVersion` value in `exchange.json`.

## See Also

- [Create Agent Networks](agent-network-create)

- [Agent Network Project File Reference](agent-network-project-files)

- [Agent Script Reference](agent-network-script-reference)
