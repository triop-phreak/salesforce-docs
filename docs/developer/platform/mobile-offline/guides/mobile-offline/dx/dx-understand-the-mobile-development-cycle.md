---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 742fc653e2fc456ad26cf69ee44f344c4f0f48ce6d8cc33800792da506b7c725
title: Understand the Mobile Development Cycle
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/dx/dx-understand-the-mobile-development-cycle.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/dx-understand-the-mobile-development-cycle.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 395d7cf858cd045b80809ee23ed9eb260cea2767157b0afde512c475452bafb5
products:
  - Mobile App
---

# Understand the Mobile Development Cycle

Learn the basics of the development cycle for mobile components, including the essential tasks and tools that you need to be productive while building LWCs for use on mobile devices.

Everyone’s development process is different, in ways large and small. But no matter how different, there are common aspects of the active development cycle — the “lather, rinse, repeat” — that every productive developer uses. Developing mobile components is no different in that regard, but there are some differences in the details. In particular, there are unique challenges in examining code during development that require some specialized tools and techniques.

![The active development cycle for mobile developers: Code, Preview, Test, Debug](https://developer.salesforce.com/media/mobile-offline/dx_active_dev_cycle.png "The Active Development Cycle")

## Code

You know what this part is. Actually writing code in your development editor of choice. Coding is the fun part of every developer’s job, and the more time you can spend doing it, the happier you are (usually). For LWC developers working on mobile apps, the editor of choice is VS Code. Salesforce provides multiple extensions for VS Code to make your mobile dev work easier, including Salesforce DX extensions, mobile extensions, and code validation.

- [Visual Studio Code](https://developer.salesforce.com/docs/platform/lwc/guide/get-started-editor-linter-org.html)
- [Salesforce DX](https://developer.salesforce.com/docs/atlas.en-us.sfdx_setup.meta/sfdx_setup/sfdx_setup_install_cli.htm)
- [Salesforce Extensions for VS Code](https://marketplace.visualstudio.com/items?itemName=salesforce.salesforcedx-vscode)
- [Salesforce Mobile Extensions](https://developer.salesforce.com/docs/platform/mobile-offline/guide/dx-setup/mobile-extensions-setup.md)
- [Code Validation](https://developer.salesforce.com/docs/platform/mobile-offline/guide/dx-validate-lwc-offline.md)

## Preview

Get the current version of your code into a container that can run it. Previews need to be a fast, lightweight process, not a release ceremony. Salesforce mobile extensions for VS Code make this happen, whether you want to preview your components in development in a local preview environment or in an official Salesforce mobile app on a virtual or physical device.

- [Preview Lightning Web Components on Mobile](https://developer.salesforce.com/docs/platform/mobile-offline/guide/dx-mobile-previews/dx-mobile-previews.md)
- [Salesforce Extensions for VS Code](https://marketplace.visualstudio.com/items?itemName=salesforce.salesforcedx-vscode)
- [Salesforce Mobile Extensions](https://developer.salesforce.com/docs/platform/mobile-offline/guide/dx-setup/mobile-extensions-setup.md)

## Test

Testing is an overloaded term in software development. There are many different kinds of testing. For your daily, interactive development work, the focus is on manually testing the behavior of the code you just added or changed. Once your component is in a preview environment, being able to tap on the app, navigate the user interface, and interactively play with your component or app is straightforward.

- [Virtual Device Builds](https://developer.salesforce.com/docs/platform/mobile-offline/guide/dx-debug-mobile-components.md)
- [Salesforce Mobile App Betas](https://help.salesforce.com/s/articleView?id=000382422&type=1)

## Debug

“Where did it all go wrong?” is a question every developer asks, usually many times a day. Debugging is how you answer that question.

“Why doesn’t _X_ happen when I do _Y_?” and “What _does_ happen when I do _Y_?” are questions you need real debugging tools to help answer. LWC developers depend on standard debugging tools like Chrome DevTools and Safari Web Inspector to look inside their components to understand behavior. Mobile developers can use these same tools but, because LWC Offline code runs inside a mobile app instead of a web browser, it’s a bit trickier to attach a JavaScript console to the web view. Virtual device builds of the Salesforce mobile app give you a debuggable web view, so you can attach these tools and inspect the behavior of your component code while it runs.

- [Debug Lightning Web Components](https://developer.salesforce.com/docs/platform/mobile-offline/quickstart/quickstart-lwc-debugging.md)
- [Virtual Device Builds](https://developer.salesforce.com/docs/platform/mobile-offline/guide/dx-debug-mobile-components.md)
- [Chrome DevTools](https://developer.chrome.com/docs/devtools/)
- [Safari Web Inspector](https://developer.apple.com/safari/tools/)
