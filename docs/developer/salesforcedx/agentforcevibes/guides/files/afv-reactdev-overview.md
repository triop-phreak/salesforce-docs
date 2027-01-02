---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8aec6bebbd8064f3661bd3ed2d33b801f231196e46c97ec64b7b6d93b82f7b2a
title: Build a React App Using Agentforce Vibes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/agentforcevibes/guides/files/afv-reactdev-overview.md
canonical_url: https://developer.salesforce.com/docs/platform/code-builder/guide/afv-reactdev-overview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7bc7dc994f342d99177fee236bc5f81c755ef3fe6fe408f94d0cf9642bfa2a4c
products:
  - Agentforce
---
# Build a React App Using Agentforce Vibes

Build and deploy React apps that run directly on the Agentforce 360 Platform with Salesforce Multi-Framework and Agentforce Vibes. React is an open-source framework for building modular and component-based web user interfaces (UIs), and provides a vast JavaScript library of components.

Vibe code your app using natural language prompts and let Agentforce Vibes handle scaffolding, metadata, and more. Use a template or sample app to get started, and add Salesforce data, Salesforce CMS content, and features such as search, authentication, and the Agentforce Conversation Client.

## Before You Begin

Before you begin, configure your org for React development with Agentforce Vibes. For example, to use content from Salesforce CMS, set up the Content Read-Only and Content Write MCP Servers. Or to add an Agentforce Conversation Client, complete the required configuration steps. See [Set Up Your Org for Multi-Framework App Development](https://developer.salesforce.com/docs/platform/multiframework/guide/mfw-setup.html) in the _Salesforce Multi-Framework Developer Guide_.

Agentforce Vibes is enabled by default in supported editions. For developer environment prerequisites, see [Set Up Agentforce Vibes](https://developer.salesforce.com/docs/platform/code-builder/guide/afv-admin-setup.md).

To use the Metadata Experts and Metadata API Context MCP servers, an admin must activate them in your org. After activation, both servers are automatically enabled in Agentforce Vibes and no additional configuration is required.

To activate the [Metadata Experts MCP Server (Beta)](https://developer.salesforce.com/docs/platform/code-builder/guide/afv-mdexperts.md) and the [Metadata API Context MCP Server (Beta)](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_salesforce_api_mcp_intro.htm):

1. From Setup, in the Quick Find box, enter `MCP`, and then select **MCP Servers**.
2. Select **metadata-experts**, then click **Activate**.
3. Return to the MCP Servers page, select **salesforce-api-context**, then click **Activate**.

**tip:** If you encounter setup issues, see the [Troubleshooting Checklist](https://developer.salesforce.com/docs/platform/code-builder/guide/afv-troubleshooting.md).

## Choose Your Starting Point

A React app is a Salesforce DX project that includes React metadata represented by the UIBundle metadata type. For an overview of the typical project structure, see [Project Structure and Metadata](https://developer.salesforce.com/docs/platform/multiframework/guide/mfw-project-structure.html) in the _Salesforce Multi-Framework Developer Guide_.

The simplest way to create a React app is from the Agentforce Vibes Welcome Page. But before you begin, it helps to understand the available starting points.

### Start from a Project Template

A project template provides a great starting point for building your own React app. The two available templates provide the necessary UIBundle project structure and some basic features that differ by use case but don’t contain Salesforce metadata.

- **Internal User App**: Use this template to create apps for employees signing in with their Salesforce credentials. The template includes an Agentforce Conversation Client and object search.  
  To use this template, make sure that you follow the configuration steps in [Configure Agentforce Conversation Client](https://developer.salesforce.com/docs/platform/multiframework/guide/mfw-setup.html#optional-configure-agentforce-conversation-client).
- **External User App**: Use this template to create apps for business to business (B2B) and business to consumer (B2C) use cases, such as partners or customers signing in from outside your org. The template provides a prebuilt shell that includes an Experience Cloud site with several pages, navigation, authentication, and object search.

### Start from a Sample App

For an example of a more robust React app that includes the required UIBundle project structure, custom objects, sample data, and Apex classes, you can clone a sample app.

- **Property Management App**: Use this sample app to explore an internal employee app for managing properties rentals, tenant applications, and maintenance requests, along with a dashboard and an Agentforce Conversation Client. The app includes custom objects, permission sets, and sample data.  
  To use this sample app, follow the steps in [Configure Agentforce Conversation Client](https://developer.salesforce.com/docs/platform/multiframework/guide/mfw-setup.html#optional-configure-agentforce-conversation-client).
- **Property Rental App**: Use this sample app to test drive the external site where prospective tenants can view and apply for property listings. The app acts as a companion to the Property Management App and includes custom objects, permission sets, an Experience Cloud site, sample data, and Apex classes and triggers.

To get started:

1. In VS Code, create or open a Salesforce DX project, and then use the **SFDX: Authorize an Org** command from the Command Palette to authorize an org.
   Agentforce Vibes requires that you authorize an org before you can use any of its features.
2. To open the Agentforce chat interface, click the Agentforce Vibes icon in the VS Code Activity Bar.
3. To open the Agentforce Vibes Welcome Page, from the chat, click **+ New Project**.
4. Click the **React App** tile.
5. From this page, choose whether to create a project based on a template or clone a sample app.
   Enter the name of the project and the location on your computer where you want Agentforce Vibes to create the DX project. Then click **Create Project**.

Explore the metadata files in your new DX project. All the files are in the `force-app/main/default/uiBundles/{MyProject}` directory under their associated metadata directory, such as `classes` for Apex classes.

**tip:** If your connected org has existing metadata that’s relevant to the project, retrieve the source to the project before you begin a conversation with Agentforce Vibes. By doing so, you provide Agentforce Vibes with the full context of your org, so it can produce better responses.

## Develop Project Requirements

Plan Mode is the best place to start your development process. This read-only interaction mode helps you build a comprehensive implementation plan within the context of the connected org and the existing project code.

For example, you could start the process by instructing Agentforce Vibes, “Use the instructions in the README to build my React application called MyReactApp.” Including the app name produces better results.

If you have a specific purpose in mind, the more detail that you include in your prompt, the better the result. Here’s an example of a prompt that builds a food delivery app.

_“I want you to build a customer-facing React app for a food delivery platform called 'Pronto'. The app must be intentionally simple: one page where customers can browse a restaurant list. Use only mock data for now. Give it a modern, easy-to-use design. Don’t build any other functionality.”_

Then let Agentforce Vibes guide you through its project recommendations. Agentforce Vibes responds with its interpretation of your requirements, flags potential gaps, and asks you for clarification if necessary.

## Generate Metadata

After you confirm your project requirements, switch to Act Mode. In this mode, Agentforce Vibes generates metadata according to the implementation plan. It uses Salesforce-hosted MCP servers and Salesforce skills, along with any external MCP servers, rules, and skills that you enable.

In general, Agentforce Vibes creates metadata in this order.

1. Create the data model, including custom objects and fields.
2. Create application and business logic, such as validation rules, Apex triggers, and flows.
3. Create UI components, such as pages and components.
4. Create permission sets.
5. Create the React app.

You can also ask Agentforce Vibes to add a search feature or authentication. For example, if you tell Agentforce Vibes to add search to the Home page, the agent looks across directories to find any existing search features. If the agent can’t find the feature locally, it searches for a Salesforce-provided feature, such as object search. When Agentforce Vibes finds an appropriate feature, it provides information about the feature, installs it, and integrates it with your app.

To work with record data in a React app, use the Data SDK to run a GraphQL query or mutation operation. See [Data SDK and GraphQL](https://developer.salesforce.com/docs/platform/code-builder/guide/afv-reactdev-data-sdk.md).

Or, to add an Agentforce chat feature to your app, integrate the Agentforce Conversation Client. See [Integrate Agentforce Conversation Client in Your React App](https://developer.salesforce.com/docs/platform/code-builder/guide/afv-reactdev-acc.md).

## Preview Your App

As you iterate on your app with Agentforce Vibes, you can use Live Preview to view changes right when you make them. When Agentforce Vibes saves changes to the source code, Live Preview automatically updates your app preview. Quickly review your app’s progress without deploying code or manually refreshing the preview in your browser.

1. To make sure you’re using the latest version of the CLI commands, run `sf update` before you start a Live Preview instance.
2. To open Live Preview, from VS Code Command Palette, run **SFDX: Open in Live Preview**.
3. Select your React app.
   The app opens in a Live Preview tab in VS Code.

## Brand Your App

Customize the look and feel of your React app so that it matches your organization's brand. If you know exactly which brand you want to apply, use the [experience-cms-brand-apply](https://github.com/forcedotcom/sf-skills/tree/main/skills/experience-cms-brand-apply) skill to find and apply the brand as-is.

To customize an existing CMS brand before applying it to your app, use the Brand Toolkit (Beta) in the Live Preview extension.

1. From VS Code Command Palette, run **SFDX: Open Brand Toolkit (Beta)**.
2. Click **Search in Connected Org**, and then search for and select a published brand from CMS.
3. In the Brand Toolkit (Beta) customize brand attributes and save your changes in your local VS Code Project.
4. To apply the brand, click **Copy Prompt for Agentforce Vibes**, paste the prompt in the Agentforce Vibes chat, and then run the prompt.

Alternatively, you can share a resource, such as a URL or PDF, with Agentforce Vibes. The [experience-cms-brand-create](https://github.com/forcedotcom/sf-skills/tree/main/skills/experience-cms-brand-create) skill extracts brand properties from your resource and creates a new brand in your local VS Code project. Use the Brand Toolkit (Beta) to customize and apply the new brand to your React app.

## Create Tests for Your App

Before you create and run tests for your app, consider running [the validation workflow](https://developer.salesforce.com/docs/platform/code-builder/guide/afv-reactdev-mcpvalidate.md). Ask Agentforce Vibes to validate your app. Apply any necessary fixes in the app so that you don't include anti-patterns in tests.

In the same Agentforce Vibes task, ask Agentforce Vibes to build unit tests. Your request can be simple, such as “Generate comprehensive tests for my React app” or "Generate tests for my-component.tsx." Tests use Vitest and the React Testing Library based on the vitest.setup.ts config file in your project.

You can then ask Agentforce Vibes to run the tests. Alternatively, run the tests from your app directory. For example:

```shell
cd force-app/main/default/uiBundles/internalapp npm run test
```

After your tests pass, run the validation workflow again to confirm that your fixes resolved any issues and that no regressions remain.

**note:** The [Multi-Framework recipes repo](https://github.com/trailheadapps/multiframework-recipes) provides examples of React component tests. Look for files that end with `.test.tsx`.

With the context of your Salesforce DX project, Agentforce Vibes can create a custom test suite that meets code coverage requirements. Apex test methods can test validation rules, flows, object and field relationships, and more.

**important:** Thoroughly review generated tests for consistency in logic, meaningful assertions, and coverage of edge cases.

## Deploy and Test Your App

Before you can run Apex tests, you must deploy your project metadata to an org. To deploy, ask Agentforce Vibes, “Deploy all metadata to my org.” After deployment, Agentforce Vibes provides the deployment results, a deployment summary, and recommended next steps.

After you deploy your React app, run the unit tests. In your project, ask Agentforce Vibes, “Run all test classes” or “Run the test classes that I just deployed.” Agentforce Vibes provides the test results along with suggestions if any of the tests failed.

To access a deployed React app:

- For internal apps, open the App Launcher in your org and select the app. You can also access the React app from the App Launcher in the Salesforce mobile app. Access to internal apps is controlled by permission sets or user profiles.
- For external apps that are based on an Experience Cloud site, you can access the site and some administration settings via the Digital Experiences app.
- For all apps, you can manage them in Setup in App Manager.

As you review your deployed app, you may find areas that you want to fix or improve. To refine your app, use the same Salesforce DX project and begin another conversation with Agentforce Vibes. You can even ask Agentforce Vibes to analyze your project and suggest specific areas for improvement.

## See Also

- _React Documentation:_ [Quick Start](https://react.dev/learn)
- _[Salesforce Multi-Framework Developer Guide](https://developer.salesforce.com/docs/platform/multiframework/guide/multiframework-overview.html)_
- _Salesforce Developers Blog_: [Build with React, Run on Salesforce: Introducing Salesforce Multi-Framework](https://developer.salesforce.com/blogs/2026/04/build-with-react-run-on-salesforce-introducing-salesforce-multi-framework)
- _Salesforce Hosted MCP Servers Developer Guide_: [Content Read-Only](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/content-readonly.html)
- _Salesforce Hosted MCP Servers Developer Guide_: [Content Write](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/content-write.html)
