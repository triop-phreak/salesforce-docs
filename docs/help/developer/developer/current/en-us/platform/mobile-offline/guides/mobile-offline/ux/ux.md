---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 08b4fb6e0615031d3ceafcd9b406994f7358f3b8f8b45f571f0b3b6adc3ce135
title: Create Mobile-Ready Components
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/ux/ux.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/ux.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2a3c40bcc5852f6f53245ff8b68a852e1cd5ffbe2da2199c989254432f1b5c72
products:
  - Mobile App
---

# Create Mobile-Ready Components

Build components that perform well across mobile experiences. These guidelines are best practices, not universal rules. Consider them carefully, but don’t be afraid to go your own way if there are compelling reasons in specific situations.

- **[Understand Mobile Development for Lightning Web Components](https://developer.salesforce.com/docs/platform/mobile-offline/guide/ux-learning.md)**


    The best way to start building mobile-ready components is to deep dive into Lightning Web Components first.

- **[Use Built-In Mobile Tools and Features](https://developer.salesforce.com/docs/platform/mobile-offline/guide/ux-intro.md)**


    Before you write code for your users on mobile devices, configure your environment and use built-in mobile-ready tools and features.

- **[Minimize Bandwidth Usage](https://developer.salesforce.com/docs/platform/mobile-offline/guide/ux-bandwidth.md)**


    Since mobile users have network constraints, consider bandwidth on mobile devices when building your components.

- **[Create Responsive Layouts](https://developer.salesforce.com/docs/platform/mobile-offline/guide/ux-layout.md)**


    For a responsive, mobile-first app, create layouts using the grid system.

- **[Follow Accessible Mobile Design Guidelines](https://developer.salesforce.com/docs/platform/mobile-offline/guide/ux-a11y.md)**


    Before you build and test your components on a mobile screen, follow best practices for making your designs accessible.

- **[Disable Pull-to-Refresh in the Salesforce Mobile App](https://developer.salesforce.com/docs/platform/mobile-offline/guide/ux-disable-pull-to-refresh-in-the-mobile-app.md)**


    Disable pull-to-refresh on pages where accidentally triggering it can cause loss of data in the Salesforce mobile app. Disabling pull-to-refresh is as simple as firing a `CustomEvent`. Fire this event in your own components, or create a component you can use throughout your Salesforce org.
