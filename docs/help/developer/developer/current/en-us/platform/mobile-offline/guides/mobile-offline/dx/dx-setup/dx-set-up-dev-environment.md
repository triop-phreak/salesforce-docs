---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ffec5fbd2b8c0c165d846ea55ad57a18d108aa2e64b5d7af63e8bd923c7fd0b6
title: Set Up Your Development Environment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/dx/dx-setup/dx-set-up-dev-environment.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/dx-set-up-dev-environment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5b88aa63cfc061f46afcf533391feca0315cd79363b1a0d084ef95b6e968325f
products:
  - Mobile App
---

# Set Up Your Development Environment

Before you can create your first Lightning web component (LWC), or test a LWC in a mobile app, you must set up your development environment for mobile components.

The complete development environment for building Lightning web components for offline-enabled apps includes the following elements.

- Salesforce CLI (SFDX)
- Visual Studio Code (VS Code)
- Salesforce Extensions for VS Code
- Android Studio and a virtual device emulator
- Apple Xcode and a virtual device simulator
- Salesforce Mobile Extensions
- A virtual device build for the relevant mobile app

While you can eventually choose to replace or add tools to this list, start with these and add to them as you become more experienced.

**note:** Don’t let Android Studio or Xcode intimidate you. You only need to use it to provision a device emulator (Android) or simulator (iOS). You don’t _need_ both Android Studio and Xcode. If you want both, great. If not, pick the one you’re most comfortable with.

## Installation Instructions

We recommend the following installation sequence. Each link provides complete details for installing and configuring each of the different tools.

- [Install and configure Android Studio](https://developer.salesforce.com/docs/platform/mobile-offline/guide/mobile-extensions-setup-android-studio.md)
- [Install and configure Xcode](https://developer.salesforce.com/docs/platform/mobile-offline/guide/mobile-extensions-setup-ios-xcode.md)
- [Install the Salesforce CLI](https://developer.salesforce.com/docs/platform/lwc/guide/get-started-cli.html)
- [Install the Mobile Extensions](https://developer.salesforce.com/docs/platform/mobile-offline/guide/mobile-extensions-setup.md)
- [Install VS Code](https://code.visualstudio.com/)
- [Install Salesforce Extensions for VS Code](https://developer.salesforce.com/tools/vscode/en/vscode-desktop/install)
- Download the latest virtual device build for the mobile app

  - For the Salesforce mobile app, use the standard virtual device builds, as described in [Preview Components in the Salesforce Mobile App](https://developer.salesforce.com/docs/platform/mobile-offline/dx-mobile-previews/dx-mobile-previews-salesforce-app.md).

    **note:** Your org must be enabled for LWC Offline before you can see or use LWC Offline features.

  - For the Field Service mobile app, the download link is posted in the [Trailblazer Community](https://trailblazers.salesforce.com/_ui/core/chatter/groups/GroupProfilePage?g=0F94S000000GwNL).

- [Install a virtual device build](https://developer.salesforce.com/docs/platform/mobile-offline/dx-mobile-previews/dx-mobile-previews-salesforce-app.md#install-ios-and-android-virtual-device-builds) into a configured Android emulator or iOS simulator instance

The [Develop a Lightning Web Component Quick Action](https://developer.salesforce.com/docs/platform/quickstart/quickstart-lwc-action.md) quick start provides hands-on instructions for setting up your development environment, and also for creating, deploying, and running your first LWC.

- **[Install Mobile Extensions](https://developer.salesforce.com/docs/platform/mobile-offline/guide/mobile-extensions-setup.md)**


    To use Mobile Extensions, install the `lwc-dev-mobile` Salesforce CLI plug-in. After it’s installed, use it to check for the required Android and iOS configurations. If the plug-in finds problems, the command output gives you hints for how to fix your environment. After your environment is set up, preview your components from the command line or from Visual Studio Code.

- **[Set Up Xcode](https://developer.salesforce.com/docs/platform/mobile-offline/guide/mobile-extensions-setup-ios-xcode.md)**


    Before you run previews in iOS simulators, make sure that the latest version of Xcode is properly installed and configured. After you install Xcode, test your environment with the Mobile Preview `setup` command. If you’re using an existing Xcode installation, run the `setup` command to verify that your installed environment meets Mobile Extensions requirements.

- **[Set Up Android Studio](https://developer.salesforce.com/docs/platform/mobile-offline/guide/mobile-extensions-setup-android-studio.md)**


    Before you run previews in Android emulators, make sure that Android Studio is properly installed and configured. After you install Android Studio, test your environment with the `setup` command. If you’re using an existing Android Studio installation, run `setup` to verify that your installed environment meets Mobile Extensions requirements.
