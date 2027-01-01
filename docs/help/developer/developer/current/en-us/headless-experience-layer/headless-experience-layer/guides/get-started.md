---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d99baea4a0999c4c96b9f35dcd19430dae9232b2b0eb6a064e01996d262d5be9
title: Get Started with Headless Experience Layer
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/headless-experience-layer/headless-experience-layer/guides/get-started.md
canonical_url: https://developer.salesforce.com/docs/platform/hxl/guide/get-started.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5170d8caed6c35260464de0aef31627c3c29fb295a16350e02d816e146742090
products:
  - Salesforce Platform
---
# Get Started with Headless Experience Layer

Headless Experience Layer (HXL) is a unified experience engine and platform designed to deliver consistent, portable, and rich user experiences across various surfaces. HXL is a UI technology-agnostic platform that enables developers to “write once and run anywhere.”

![How HXL works](https://developer.salesforce.com/docs/media/HXLhowItWorks3.png '{"class": "image-xl"}')

Use HXL to build widgets for interactive and rich content, such as a dashboard that summarizes your data or a table with action buttons. Build a widget once and deploy it to Agentforce on desktop and the Salesforce mobile app, Enhanced Chat v2, ChatGPT, Claude, Microsoft Teams (Beta), and Slackbot. By using HXL widgets, agent responses and conversational UI can render natively on any target surface without requiring developers to rebuild features for each channel.

## Key HXL Advantages

- **Operational agility:** Build logic once; deploy to any surface using the same HXL widgets. Widgets provide interactive and reusable UI blocks that decouple your business logic from presentation.

- **Deterministic governance:** Ground all AI interactions in the same metadata and follow the same deterministic business rules via centrally managed AI guardrails no matter where they occur.

- **Reduced integration tax:** Define every interaction with Custom Lightning Types, eliminating the need for custom API bridges between your Salesforce org and external UI surfaces.

- **Inherited security:** Every experience automatically inherits Salesforce’s native permissions and sharing models ensuring secure interactions.

## Build Rich UI with HXL Widgets

To get started, review the [prerequisites](https://developer.salesforce.com/docs/platform/hxl/guide/prerequisites.md). Set up your development environment and enable HXL in your org. Then continue your journey by:

- Learning about HXL components and build widgets in the [HXL Playground](https://www.headlessexperiencelayer.com/playground/).
- Experimenting with mock data, refining your custom code, and copying the resulting widget definitions to use in your agentic HXL app.
- Learning about branding and theming your widgets in [Widget Themes and Brands](https://developer.salesforce.com/docs/platform/hxl/guides/build-rich-ui/hxl-widget-themes-brands.md).

**note:** Widget owners are responsible for the accessibility of their widget's rendition. For more information about accessibility in Salesforce, see [Salesforce Well-Architected Framework](https://architect.salesforce.com/docs/architect/well-architected/guide/fairness-accessibility-patterns.html#visual-design-and-contrast).

Alternatively, speed up development by vibe coding widgets with [Agentforce Vibes](https://developer.salesforce.com/docs/platform/agentforcevibes/guide/afv-get-started.html).

## See Also

- [HXL Quick Start](https://developer.salesforce.com/docs/platform/hxl/guide/quickstart/hxl-quickstart.md)
- [_Salesforce Developers Blog_: Building Interactive UI with Headless Experience Layer](https://developer.salesforce.com/blogs/2026/10/building-interactive-ui-with-hxl)
