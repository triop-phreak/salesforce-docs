---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6ae778d1d2cabb8494d6c0fbc09caca6b4a82fce0e026b67f4df10b5a546c223
title: Development Tools and Processes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/dx/dx.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/dx.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e3dd85ee5d65beb3f21c3f3fcd793600c19617483f1ef0ea9e50b13b73780c48
products:
  - Mobile App
---

# Development Tools and Processes

Set up and use your development tools for the most efficient developer experience while building mobile and offline LWCs.

Developing LWCs and apps for use in Salesforce mobile apps uses all the same developer tools and processes that developing LWCs for desktop use. It also poses special challenges, especially in the areas of testing and debugging. This chapter describes a number of additional tools and processes designed specifically for developing mobile LWCs.

- **[Understand the Mobile Development Cycle](https://developer.salesforce.com/docs/platform/mobile-offline/guide/dx-understand-the-mobile-development-cycle.md)**


    Learn the basics of the development cycle for mobile components, including the essential tasks and tools that you need to be productive while building LWCs for use on mobile devices.

- **[Set Up Your Development Environment](https://developer.salesforce.com/docs/platform/mobile-offline/guide/dx-setup/dx-set-up-dev-environment.md)**


    Before you can create your first Lightning web component (LWC), or test a LWC in a mobile app, you must set up your development environment for mobile components.

- **[Preview Lightning Web Components on Mobile](https://developer.salesforce.com/docs/platform/mobile-offline/guide/dx-mobile-previews/dx-mobile-previews.md)**


    When you’re developing Lightning web components, it’s important to inspect your components’ presentation not only on the desktop, but also on mobile devices. To preview your components on virtual mobile devices and see changes as you code, use Local Dev. You can also download and run virtual device builds of the Salesforce mobile app to preview how your components coexist with other components in Salesforce.

- **[Validate Lightning Web Components for Offline Use](https://developer.salesforce.com/docs/platform/mobile-offline/guide/dx-validate-lwc-offline.md)**


    Use the Komaci Static Analyzer (or static analyzer for short) during component development to validate your Lightning web components for offline use. Using the static analyzer helps you ensure that code dependencies and data your component depends on can be primed when a network connection is available, making the component and its data available offline when the network has limited or no connectivity.

- **[LWC Offline Test Harness (Retired)](https://developer.salesforce.com/docs/platform/mobile-offline/guide/dx-harness-app/dx-harness-app.md)**


    The LWC Offline Test Harness app is being retired and is now unavailable. To preview, test, and debug your mobile Lightning web components, use virtual device builds of the Salesforce mobile app or Salesforce Field Service.

- **[Debug Your Components with Virtual Device Builds](https://developer.salesforce.com/docs/platform/mobile-offline/guide/dx-debug-mobile-components.md)**


    To debug your components, connect your desktop browsers to the Salesforce mobile app running on your virtual devices. Then use Safari (iOS) or Chrome (Android) developer tools to view and interact with HTML markup, step through JavaScript code, and see console logging and error messages.

- **[Customize the Offline Experience for the Salesforce Mobile App](https://developer.salesforce.com/docs/platform/mobile-offline/guide/dx-onboard-wizard.md)**


    Mobile Offline is an advanced runtime environment for Lightning web components. Available only for mobile devices, it replaces the standard Lightning components runtime and augments it with features designed specifically for mobile and offline use.

- **[Use MCP Tools for Mobile LWC and Offline Development (Beta)](https://developer.salesforce.com/docs/platform/mobile-offline/guide/dx-mobile-mcp-tools.md)**


    The Mobile Model Context Protocol (MCP) tools, which include the Mobile Offline tools and the Mobile Native Capabilities tools, help developers create Lightning web components that adhere to Mobile Offline design patterns and integrate with device-native features.

- **[Build Native Mobile Apps with Mobile Procode Skills](https://developer.salesforce.com/docs/platform/mobile-offline/guide/dx-mobile-skills.md)**


    Mobile Procode Skills are packaged, reusable AI agent capabilities that accelerate native mobile app development by using the Salesforce Mobile SDK and Agentforce SDK. By describing what you want in natural language, you can scaffold, configure, and extend production-quality iOS and Android apps without manually wiring up authentication, sync targets, or offline behavior.
