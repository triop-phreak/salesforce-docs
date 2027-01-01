---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8ef4a75365f565cc5e1b742ec67e3df527a16e1a95c4ed77cabc0d00d9d3287d
title: Use Agentforce Vibes to Create HXL Widgets
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/headless-experience-layer/headless-experience-layer/guides/quickstart/hxl-vibes.md
canonical_url: https://developer.salesforce.com/docs/platform/hxl/guide/hxl-vibes.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ed2c339ee3b51e2c8d620bfdede3407ee2a568fe8d695b2b9e0b20dcbda0f40f
products:
  - Salesforce Platform
---
# Use Agentforce Vibes to Create HXL Widgets

This quick start assumes that you have completed the [prerequisites](https://developer.salesforce.com/docs/platform/hxl/prerequisites.md). By using Agentforce Vibes, you enter a prompt to generate the widget, Lightning type files, and any Apex classes. Then you deploy the project to your org, and render the widget in a channel, such as Claude or ChatGPT.

## Understand the HXL Skills

To facilitate your HXL widget development, Agentforce Vibes provides several skills that you can invoke with certain keywords in your prompts. The skills include:

- [`platform-widget-generate`](https://github.com/forcedotcom/sf-skills/tree/main/skills/platform-widget-generate): Creates and validates HXL widgets by drafting up a complete `UiWidgetBundle`, which includes the widget composition file, the `schema.json` attribute contract, and the `.uiwidget-meta.xml` configuration file. This skill works with several other orchestrator skills that don't author content directly.
- [`platform-lightning-type-widget-coordinate`](https://github.com/forcedotcom/sf-skills/tree/main/skills/platform-lightning-type-widget-coordinate): Orchestrates an Apex-backed Lightning type and a widget, then wires them with a `renderer.json`. This skill supports only Apex-backed Lightning types. Object- or JSON-based Lightning types aren't supported.
- [`platform-mcp-tool-widget-coordinate`](https://github.com/forcedotcom/sf-skills/blob/main/skills/platform-mcp-tool-widget-coordinate/SKILL.md): Orchestrates two object-based Lightning types (envelope and response), and a widget, then wires them with a `renderer.json`. This skill renders a single tool response. It doesn't render the bulk array of results that an invocable action can return.
- [`platform-custom-lightning-type-generate`](https://github.com/forcedotcom/sf-skills/tree/main/skills/platform-custom-lightning-type-generate): Creates custom Lightning types for structured inputs and outputs
- [`platform-apex-generate`](https://github.com/forcedotcom/sf-skills/tree/main/skills/platform-apex-generate): Creates an Apex class, refactor, or review existing classes for the widget.

**note:** For full details on each skill's instructions and capabilities, see the [Salesforce Skills Library on GitHub](https://github.com/forcedotcom/sf-skills/tree/main/skills).

To verify which skills are active in the Agentforce Vibes panel, click the **Toolkit** tab and go to **Skills**.

![The case review widget shown as a Claude response](https://developer.salesforce.com/media/quickstart-vibes-skills.png '{"class": "image-sm"}')

## Step 1: Enter a Prompt

Here's a sample prompt that invokes the `platform-lightning-type-widget-coordinate` skill followed by the three `platform-*-generate` skills in dependency order:

> Create a case review Lightning Type and a widget that renders it. The review should show the priority, status, subject, case origin. Use a badge for the priority and status. The badge uses a warning variant when status is escalated and an error variant when the priority is high. Create the associated Apex invocable action to return all high priority cases or all escalated cases.

You can also provide details in your prompt, like this:

> Generate an Apex invocable action called `GetHighPriorityCases` that accepts a filter for High Priority or Escalated cases, queries Case records matching the filter, and returns results as a `List<CaseReview.Item>` with fields: `caseId`, `caseNumber`, `priority`, `status`, `subject`, `caseOrigin`. Create the `CaseReview` wrapper class with an inner `Item` class to hold individual case data. Generate a `caseReviewListWidget` UI widget that iterates over `caseReviews` list, displays each case's subject, caseNumber, priority and status badges with conditional styling, and origin. Create the `c__CaseReview` Lightning Type with a renderer.json that maps `CaseReview.Item` properties to widget attributes and proper `@AuraEnabled` annotations for serialization.

The `platform-lightning-type-widget-coordinate` skill determines the required metadata types and produces a build plan for your approval. Then the `platform-*-generate` skills generate these files:

- The Data Transfer Object (DTO) class representing an account briefing payload
- The case review Lightning Type
- The `uiWidgets` files for the widget's input contract (`schema.json`)
- The visual layout (`caseReviewWidget.json`)

For more information on these files, see [Building Blocks of a Widget](https://developer.salesforce.com/docs/platform/hxl/build-rich-ui/hxl-rich-ui.md)

**note:** When you create custom Lightning types (CLTs) and widgets for MCP tools using Agentforce Vibes, the CLTs are tagged with `"lightning:tags": ["mcp"]`. These CLTs are for MCP tool rendition and can't be used in other contexts.

## Step 2: Configure an MCP Server

To set up your MCP server, run this prompt in the Agentforce Vibes chat interface:

> Create a custom MCP server definition with all case related tools

An MCP server definition file is created for you with all the case related tool definitions. For more information, see [Create an MCP server](https://developer.salesforce.com/docs/platform/hxl/build-rich-ui/hxl-mcp-server.md).

## Step 3: Deploy the Metadata and Widget Bundles

After you have all the required files, you're ready to deploy the project to your org.

```bash
   sf project deploy start
```

Alternatively, ask Agentforce Vibes to deploy and retrieve metadata for you. For example, run this prompt in the Agentforce Vibes chat interface:

> Deploy the Apex class, Lightning type, and the UI widget I just created.

For the CLI workflow and more on deploying and retrieving HXL metadata, see [Use HXL Widgets on MCP Channels](https://developer.salesforce.com/docs/platform/hxl/build-rich-ui/hxl-mcp-channels.md).

If you run into any errors, try these solutions.

- Deploy the Apex class folder first, followed by the `uiWidgets` folder and then the `lightningTypes` folder.
- Deploy the response Lightning type before the envelope Lightning type. For the MCP tool workflow, the envelope Lightning type references the response Lightning type by name.

## Step 4: Set Up Org Access

[Prepare your org](https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_org_prep.htm) and [register your agent](https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_register_third_party_agents.htm) in the Headless Toolkit App. The Headless Toolkit App helps you manage the third-party agents that connect to your Salesforce org.

When you register a third-party agent, the app sets up an external client app (ECA) for you. You also get Agentic Security, which helps you identify, scope, and review that agent’s activity. Registration also gives the agent access to Salesforce tools, such as Salesforce Hosted MCP Servers and Metadata Grounding, that it needs to work in your org.

Next, [connect your MCP client to your org](https://developer.salesforce.com/docs/platform/hxl/build-rich-ui/hxl-mcp-setup-client.md). This step configures the MCP client to connect to the specific MCP server you created.

## Step 5: View the Widget

In your MCP client, enter a prompt that returns your widget. For example:

> Show me high priority cases

![The case review widget shown as a Claude response](https://developer.salesforce.com/media/quickstart-case-review.png '{"class": "image-lg"}')

## Supported Capabilities

When you build HXL widgets with Agentforce Vibes, you can:

- **Generate complete bundles**: Describe a widget in natural language, and the skill outputs the composition file, `schema.json`, and `.uiwidget-meta.xml` file together in the `uiWidgets` folder.
- **Bind to your data**: The skill maps each attribute in `schema.json` to a component in the composition file and wires the bindings with `{!$attrs.attributeName}` token expressions.
- **Iterate in real time**: Refine a widget through follow-up prompts in your active session, and the skill updates the local files as you go.
- **Reuse existing metadata**: Generate a widget from metadata that you retrieve and provide, such as a custom Lightning type's `schema.json`.
- **Coordinate a Lightning type and widget together**: When you name a Lightning type, the `platform-lightning-type-widget-coordinate` skill generates or discovers the Apex-backed Lightning type, generates the widget, and wires the two with a `renderer.json`, so the widget is reachable.
- **Render a custom MCP tool's output**: When you point at a custom MCP server tool's output, the `platform-mcp-tool-widget-coordinate` skill models the tool-result envelope as two object-based Lightning types, generates a widget for the payload, and wires them with a `renderer.json`.

If you have existing Lightning web components, you can migrate them to HXL widgets to take advantage of the richer capabilities and improved integration with MCP clients.

### Convert a Lightning Web Component to an HXL Widget

To convert an existing Lightning web component into an HXL widget, open the component in Agentforce Vibes and ask an agent to convert it:

```
Convert this component into an HXL widget.
```

The agent loads the `experience-lwc-widget-migrate` skill, which first evaluates whether your component can be recreated as an HXL widget. If it can, the skill creates the widget in the same step. If it can’t, the agent explains why and doesn’t create a widget.

You can also run the assessment on its own, without committing to a conversion. Ask the agent whether the component can be converted:

```
Can you turn this component into a widget?
```

The agent loads the `experience-lwc-widget-assess` skill, which runs the same assessment as the `experience-lwc-widget-migrate` skill. However, the skill doesn’t create a widget. It only tells you if your component can be converted.

## HXL Skills Limitations

The skills generate widgets from the properties that you describe or provide. They don't scan your org to discover existing widgets or metadata. Additionally, consider these skills constraints.

- The skills can't detect similar widgets or recommend them for reuse before you create a widget.
- The skills can't perform bulk updates across multiple widgets at the same time.
- The skills use semantic styling, such as component variants and sizes, rather than pixel values.
