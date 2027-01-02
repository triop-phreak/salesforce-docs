---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9c3a59db73351130217478b4393869a83f1de9bcf6126b15ab91b9ce1dd58d80
title: Develop a Lightning Web Component Quick Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/quickstart/quickstart-lwc-action.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/quickstart-lwc-action.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 63afed6a3ff814168cb065e16fd2a819ba5797f89a1b0db47465721a23de60e9
products:
  - Mobile App
---

# Develop a Lightning Web Component Quick Action

Welcome to developing quick actions using Lightning web components (LWCs) in the Salesforce Field Service (SFS) mobile app. With custom quick actions, you can tailor your Field Service mobile app users’ experience to have easier access to viewing and updating information relevant to them.

This quick start guides you through the basic steps to create a custom record-specific quick action. It’s a hands-on tutorial, intended to guide you through the steps, developing your “muscle memory” for a specific development lifecycle. While you _can_ just read it, you’ll get more out of it if you follow along on your own development system.

- **[Prerequisites](https://developer.salesforce.com/docs/platform/mobile-offline/guide/quickstart-lwc-action-prerequisites.md)**


    Ensure you’re ready for this tutorial by verifying that you have the right software installed and configured, and your org has Lightning web components enabled for mobile users.

- **[Field Service Org Setup](https://developer.salesforce.com/docs/platform/mobile-offline/guide/quickstart-lwc-action-org-setup.md#field-service-org-setup)**


    Create a permission set with the `Lightning SDK for Field Service Mobile` permission, and assign this permission set to users who develop for or use Lightning web components in the mobile app.

- **[iOS Simulator Setup](https://developer.salesforce.com/docs/platform/mobile-offline/guide/quickstart-lwc-action-ios-setup.md#ios-simulator-setup)**


    During development it’s convenient to test your code in a virtual device. Use Xcode to create a device simulator, and install the virtual device build of your mobile app into it.

- **[Android Emulator Setup](https://developer.salesforce.com/docs/platform/mobile-offline/guide/quickstart-lwc-action-android-setup.md#android-emulator-setup)**


    During development it’s convenient to test your code in a virtual device. Use Android Studio to create a device emulator, and install the virtual device build of your mobile app into it.

- **[Workspace Setup](https://developer.salesforce.com/docs/platform/mobile-offline/guide/quickstart-lwc-action-workspace-setup.md)**


    Set up your development environment, create a project to develop your LWC in, and connect your project to Salesforce.

- **[Create and Configure a Lightning Web Component](https://developer.salesforce.com/docs/platform/mobile-offline/guide/quickstart-lwc-action-create-lwc.md#create-and-configure-a-lightning-web-component)**


    In this section, you’ll create a basic component named `demoLWCAction` that displays a “Hello World!” message on the screen.
