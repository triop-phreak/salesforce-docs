---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5edbaeb19002459b9a8e3d99905e155728ed825e73c300cc68902ba48da9f004
title: Use Built-In Mobile Tools and Features
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/ux/ux-intro.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/ux-intro.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7f5cd68219aeb607b799d5a668aed9ffa004852ace89c60baddabff36abc9f46
products:
  - Mobile App
---

# Use Built-In Mobile Tools and Features

Before you write code for your users on mobile devices, configure your environment and use built-in mobile-ready tools and features.

To develop Lightning web components that are optimized for mobile, follow these prerequisites and processes.

- [Set up your development environment](https://developer.salesforce.com/docs/platform/lwc/guide/install-setup-develop.html)

  We recommend setting up the VS Code editor and the Salesforce DX tools for an end-to-end development experience. You’ll also want to set up a local development server and other tools that can help with mobile development.

- [Install the mobile extensions plug-in for VS Code](https://developer.salesforce.com/docs/platform/lwc/guide/mobile-extensions.html)

  Inspect and preview your components on virtual mobile devices before you deploy them to mobile users.

- [Install SLDS Linter](https://www.lightningdesignsystem.com/2e1ef8501/p/012d73-slds-linter)

  SLDS Linter is the latest code analysis tool that helps to prepare your components for use in SLDS 2. SLDS Linter analyzes your code against SLDS 2 rules. It offers suggestions on how to improve your code and make it more future-proof. SLDS Linter can also automatically fix your code and apply those suggestions in bulk across your repository.

After you create a Lightning web component:

- [Validate the component in mobile preview environments](https://developer.salesforce.com/docs/platform/lwc/guide/mobile-extensions-preview-options.html)

  The preceding list of prerequisites prepares your environment for mobile previews, which helps you validate your visual changes and other basic mobile behavior.

- [Configure your component for Lightning App Builder](https://developer.salesforce.com/docs/platform/lwc/guide/use-config-for-app-builder.html)

  Configuring your component for Lightning App Builder allows an admin or business user to use the component when they create or customize Lightning app pages and record pages. Alternatively, you can [surface your Lightning web component via a custom tab](https://developer.salesforce.com/docs/platform/lwc/guide/use-config-custom-tab.html) instead.

- [Create a Lightning app page and add the component to your mobile navigation](https://trailhead.salesforce.com/en/modules/lightning_app_builder/units/lightning_app_builder_apphome)

  Enable your components for Lightning App Builder to allow admins to create Lightning pages with your components. Lightning app pages and record pages are supported for mobile experiences, such as the [Salesforce mobile app](https://help.salesforce.com/articleView?id=salesforce_app.htm) and [custom mobile apps](https://developer.salesforce.com/docs/atlas.en-us.mobile_sdk.meta/mobile_sdk/intro.htm). If you surface your component in a custom tab instead, make it available to the mobile app via [App Manager](https://developer.salesforce.com/docs/platform/lwc/guide/use-config-custom-tab-lex.html) or [Salesforce Navigation](https://help.salesforce.com/articleView?id=salesforce_app_customize_nav_menu.htm) in Setup.

* **[Validate Your Base Component References](https://developer.salesforce.com/docs/platform/mobile-offline/guide/ux-extensions-base-component-validation.md)**


    Base components help you develop apps quickly. However, not all base components are designed for mobile environments. SLDS Linter or SLDS Validator for VS Code can help you determine the mobile readiness of the base components you use.

- **[Use Mobile Validation with Salesforce Lightning Design System](https://developer.salesforce.com/docs/platform/mobile-offline/guide/ux-extensions-slds-validation.md)**


    SLDS Linter and SLDS Validator check your code for SLDS mobile guidelines adherence as you type. If they find a potential issue, both tools provide a warning with suggested improvements. These warnings apply to HTML and CSS code. SLDS Linter also automatically fixes your code and applies those suggestions in bulk across your repository.
