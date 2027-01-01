---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 195502e83bb70043c95b6c321a10d9f67bf865f77038a2834885467d572fb421
title: HXL Components
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/headless-experience-layer/headless-experience-layer/guides/playground-components.md
canonical_url: https://developer.salesforce.com/docs/platform/hxl/guide/playground-components.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 01d468197ce004316da64d8b4a6369b3fac86cfc8ec006367d99bc4c14775357
products:
  - Salesforce Platform
---
# HXL Components

The [Components](https://www.headlessexperiencelayer.com/#components) page in the HXL playground is an interactive catalog of available HXL components. Inspect a component's configuration and see how it renders across channels. To speed up UI development, copy the JSON into your widget bundle's `.json` composition file.

## Browse the Components

The left sidebar lists all available components, grouped by category. Expand or collapse each category to show or hide its components. Each category shows a component count. A search box at the top of the sidebar filters components by name.

Every component displays a release status badge next to its name.

- **Beta** components are approved and stable for production. Future updates remain backward compatible.
- **Coming soon** components are for internal Salesforce use only. They're not ready for production.
- **Dev Preview** components are for internal Salesforce use only. The APIs for developer preview components can still change.
- **GA** components are generally available. Their schemas are stable, and future updates are backward compatible.

![Sidebar in HXL playground with components](https://developer.salesforce.com/docs/media/playground-sidebar.png '{"class": "image-xs"}')

## Component Support Level

A component can render in many channels, such as Agentforce, Slackbot, ChatGPT, and Claude. A GA component can have a different support level for a channel, such as beta, coming soon, limited, or planned. For example, the `tile/text` component is GA but has a beta support level for Microsoft Teams. A lower support level means that the component has limitations in that channel. Similarly, a non-GA component can have a GA support level for a channel. This happens when the component is stable in that channel, or when its limitations don't affect how it works there.

## Inspect and Preview a Component

To load a component in the workspace, select the component from the sidebar.

- The editor panel shows the component's configuration as declarative JSON. When you edit the component's configuration, the preview refreshes automatically.
- The preview panel shows a live rendering of the component. Use the preview toggle at the top of the preview panel to see how the same component definition renders natively in each channel, such as Agentforce and Slackbot.

For the full property reference for each component, see the [HXL Components Reference](https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/).

## Review Common Component Patterns

Each component page includes examples that show common composition patterns. Explore the available variants and sizes to understand how they render in each channel. To speed up development and ensure consistency, reuse the patterns in your widget bundles.
