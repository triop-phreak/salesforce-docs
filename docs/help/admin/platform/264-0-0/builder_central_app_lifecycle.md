---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e2bb2ef0e4b59eb0e0eb462fd4257dcc86e1df71759b121ccdd91f403c8b5da1
title: "Build an App: The Lifecycle"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/builder_central_app_lifecycle.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.builder_central_app_lifecycle.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b9d98b87bb2a83d06d10ed2167ba1b907076c6b4cd9a55312e1b9305c2b8f6c8
description: Every Builder Central build follows the same general flow, whatever you're building. This flow describes the phases in a build from start to finish.
products:
  - Platform
release: "264"
---
# Build an App: The Lifecycle

Every Builder Central build follows the same general flow, whatever you're building. This flow describes the phases in a build from start to finish.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Partner Developer</strong> Editions</td></tr></tbody></table>

These phases describe the lifecycle, not a rigid click-by-click sequence. The agent works conversationally and in batches. It generates work all at once or asks questions in a different order. Use these phases as a map of what happens, not a fixed sequence. The process is also iterative. Even after you deploy an app, you can keep refining it as your needs change.

## Phase 1: Describe What You Want

Open Builder Central and start in the full-screen chat. Type your goal in plain language. Describe what the app is for, who uses it, and what it does.

Select a prompt under Try one of these prompts, or describe your app from scratch. When you select a prompt, its text appears in the chat. You can edit it to fit your goal before you send it to the agent.

## Phase 2: Review the Project Details

Project details are an organized summary of requirements in the Explorer. They list the objects that the agent creates, what any agent does, and what your app includes. Depending on how you start, the agent shares the project details up front or confirms them as it builds.

Describe the app that you want to build and Builder Central generates a project plan.

Review the plan in the canvas to confirm the proposed scope, features, and target users.

To refine the plan, request changes in chat. For example, enter Add a new section about responsive web design or Also let guests see their past cases. The agent updates the project details. You can also click **Edit** in the project plan to edit the details directly in the Explorer.

Answer any follow-up questions to clarify requirements, or ask Builder Central to use defaults.

When the plan is ready and the details look right, approve it in chat to start building your app. The agent checks in with you along the way, so you stay in control.

## Phase 3: Build and Use Design View

When the project details look right, you tell the agent to go ahead, right in the chat, and it starts building. It creates the data model, automation, and the interface for your app and, where relevant, adds an agent grounded in the information that you provided. You can follow along as it builds, with your chat on one side and a live, in-app preview on the other. This in-app preview is the Design view, which is separate from a preview org that you open later with Preview.

## Phase 4: Review Your App

Builder Central gives you two kinds of checks, and they answer different questions. Use the metadata visualizations to confirm that the app is structured correctly, and see it running to confirm that it looks and behaves the way you want. You can see it running two ways: use Design for a quick, in-app look at the interface while you build, and use Preview (Beta) to validate in a preview org.

**Check the structure with the metadata visualizations**

Visualizers turn the metadata that the agent generates into interactive diagrams, so you can review and understand it without reading raw metadata. Viewing metadata this way doesn't change it.

The Explorer panel organizes everything that your app is built from, and each category shows how many items it holds. Select an item to open its visualization on the design canvas.

- Data model—an entity-relationship diagram of your objects. Standard and custom objects are visually distinct. Master-detail relationships appear as solid lines, and lookup relationships appear as dashed lines. In addition to objects and fields, you can view object components, such as field sets and list views, under each object. For the full list, see [Supported Metadata Types](https://help.salesforce.com/s/articleView?id=platform.builder_central_supported_metadata_types.htm&release=264.0.0&type=5 "You can visualize these metadata types. Metadata types that aren't listed here appear under Miscellaneous, where you can open the file and read its XML.").
- Agents—a hierarchical diagram of your agent’s structure and request-routing paths, showing the main agent, its start agent, and any subagents.
- Flows—a flowchart of execution paths and decision logic. Standard and fault paths use different line styles, and decision branches expand and collapse.
- Flexipages—a diagram of each Lightning page's regions, the components within them, and their fields and properties.
- Permission sets—an easy-to-scan overview of the permissions that a permission set grants.
- Other Files—visualizations of other supported metadata types, such as custom labels, list views, and field sets. Each one shows an overview of the file, its settings by field and value, and any lists of items in collapsible sections. A search bar appears when a section has more than 12 rows. For the full list, see [Supported Metadata Types](https://help.salesforce.com/s/articleView?id=platform.builder_central_supported_metadata_types.htm&release=264.0.0&type=5 "You can visualize these metadata types. Metadata types that aren't listed here appear under Miscellaneous, where you can open the file and read its XML.").
- Miscellaneous—Metadata that doesn't have a visualizer yet. Open the file to read its XML.

Explore a visualization by zooming, panning, and selecting elements in diagrams to see their details, or by expanding and collapsing sections in overviews to show or hide their contents.

To ask about or edit your metadata, describe what you want to the agent in chat, or select one or more elements in the visualization first. Selecting an element gives the agent the context that it needs. For more information, see [Edit Metadata Through Visualizations in Builder Central](https://help.salesforce.com/s/articleView?id=platform.builder_central_edit_metadata_visualizations.htm&release=264.0.0&type=5 "In Builder Central, when you visualize metadata such as a data model, an agent, a flow, or a permission set, you can select one or more elements in the visualization and ask the agent to edit or explain them. For example, ask the agent to rename it or ask what a field is used for.").

**See it in action**

Use both views as you work.

Design—a live, in-app preview. Design in the Explorer shows a live preview of your app's interface as the agent builds, so you can check the layout and navigation without leaving Builder Central. Design is interface-only, so it doesn't read your org's data.

Preview (Beta)—validate in a preview org. Selecting **Preview** deploys your app and other metadata to a preview org, a temporary copy of your sandbox. When the preview is ready, select **Open in Preview Org** to open it in a new browser tab and validate your app without affecting your sandbox. For example, check that a permission set gives users the access you intended. Anything you change directly in the preview org isn't saved to your sandbox or your project. To make a change, refine it with the agent, and then preview again.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-builder_central-264-0-0-production-enus/851609dd-d190-4c35-87fa-1996360a540d/images/icon_note.png)

Note Preview orgs are supported only if the sandbox size is less than 100 GB. Otherwise, preview returns an error.

_Preview is a beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement, if executed by Customer. Use of this beta service is at the Customer's sole discretion._

- The preview org is temporary and expires after 24 hours, so it doesn't drift far from your sandbox. It's a snapshot of your sandbox from when you previewed, so later changes to your sandbox don't appear in it. After it expires, click **Preview** to create a new one from your current sandbox. Your metadata stays in your project.
- While the preview org is active, previewing again applies only your new changes.
- Agents are deployed to the preview org but aren't published. To validate an agent, publish it to a sandbox.
- If your project includes a Lightning app, Open in Preview Org opens that app. If it doesn't, Open in Preview Org opens the home page of the preview org. From there, go to the metadata that you want to check.
- Data 360 isn't supported because external connections aren't copied. To test an agent that uses Data 360, use your sandbox.
- You don't have to keep the dialog open while Builder Central creates your preview org. When the preview org is ready, a banner appears at the top of the left panel, above the chat. To open the preview org, select **Open in Preview Org** in the banner.

## Phase 5: Refine Your App

You can refine the app in two ways. Neither one requires code.

- Ask the agent—Describe the change in plain language to adjust the data model, restyle the UI, or change behavior. To restyle, describe the look you want. For example, enter Use coral and teal for the headers and buttons. The agent updates the design and refreshes the live preview in Design.
- Edit in Design—In the Design tab of the Explorer, select an element and adjust its style and appearance in the property panel. This is separate from Preview, which opens the preview org. When you apply your changes, the agent updates the underlying code. Style changes that you make to a reusable element, a component used in more than one place, such as a tile or heading, apply to every instance of that element in the app.

## Phase 6: Test and Deploy

Before you publish, validate your app and other metadata in a preview org. To test an agent that uses Data 360, publish your app to the sandbox with **Publish** and test the agent there.

Select **Publish** to save your app in the org where you build, which is your source org. You can publish as often as you like while you work. Publishing is always something that you start; Builder Central never publishes automatically. The Publish button doesn't appear in Developer Edition orgs.

When testing is complete, deploy your published app to a sandbox or production org from the chat or the Publish menu.

You don't have to stay on the page while Builder Central publishes your app. When the publish is complete or fails, Builder Central sends you a browser notification.

- **[Governance with Lifecycle Center](https://help.salesforce.com/s/articleView?id=platform.builder_central_governance_with_lifecycle_center.htm&release=264.0.0&type=5)**  
    Governance isn't a separate build phase. It's an org-level control that applies as your work moves toward production.
- **[Supported Metadata Types](https://help.salesforce.com/s/articleView?id=platform.builder_central_supported_metadata_types.htm&release=264.0.0&type=5)**  
    You can visualize these metadata types. Metadata types that aren't listed here appear under Miscellaneous, where you can open the file and read its XML.

#### See Also

- [Builder Central Best Practices](https://help.salesforce.com/s/articleView?id=platform.builder_central_describe_app_best_practices.htm&release=264.0.0&type=5 "Get better results from Builder Central: describe what you want clearly, keep your data private, and refine effectively when a result isn't what you want.")
- [Build an App or Agent in Builder Central](https://help.salesforce.com/s/articleView?id=platform.builder_central_build_first_app.htm&release=264.0.0&type=5 "Here's the fastest way to see how Builder Central works. Follow these steps to build, preview, test, and deploy your first app or agent.")
- [Edit Metadata Through Visualizations in Builder Central](https://help.salesforce.com/s/articleView?id=platform.builder_central_edit_metadata_visualizations.htm&release=264.0.0&type=5 "In Builder Central, when you visualize metadata such as a data model, an agent, a flow, or a permission set, you can select one or more elements in the visualization and ask the agent to edit or explain them. For example, ask the agent to rename it or ask what a field is used for.")
- [Builder Central Limitations](https://help.salesforce.com/s/articleView?id=platform.builder_central_limitations.htm&release=264.0.0&type=5 "Builder Central is generally available, but Preview is a beta feature. Keep these limits in mind as you build.")
- [Refine and Edit Your Builder Central App](https://help.salesforce.com/s/articleView?id=platform.builder_central_refine_edit_app.htm&release=264.0.0&type=5 "After the agent creates your app, you can refine it in Builder Central without starting over. Describe the changes that you want in the chat or use the visual editing features to adjust elements directly on the design canvas.")