---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2e641d3487e40860221d05eab325260a9f72398c6d93b6a0a5f699a139654765
title: Debug Apex
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-dev/guides/sfdx-dev/develop/sfdx-dev-develop-apex-debugger.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-develop-apex-debugger.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 175ee83feb76ab2ed55e20e923558999a9fa3b2b75052a9b5db8aad07826ad2c
products:
  - Salesforce Platform
---

# Debug Apex

If you use Salesforce Extensions for Visual Studio Code (VS Code) for your development tasks, you have a choice of Apex Debugger extensions. Whichever debugger you chose, you set breakpoints in your Apex classes and step through their execution to inspect your code in real time to find bugs. You can run Apex tests in VS Code or on the command line.

## Apex Replay Debugger

Apex Replay Debugger is available for use without any additional licenses. To configure and use it, see [Apex Replay Debugger](https://developer.salesforce.com/docs/platform/sfvscode-extensions/guide/replay-debugger.html).

## Apex Interactive Debugger

You must have at least one available Apex Debugger session in your Dev Hub org. To purchase more sessions for an org, contact your System Admin to [open a case](https://help.salesforce.com/articleView?id=000314082&type=1&mode=1).

- Performance Edition and Unlimited Edition orgs include one Apex Debugger session.
- Apex Debuggers sessions aren’t available in Trial and Developer Edition orgs.
- You can purchase Apex Debugger sessions for Enterprise Edition orgs.

Enable the Apex Debugger in your scratch orgs by adding the `DebugApex` feature to your scratch org definition file:

```nolang
"features": "DebugApex"
```

To configure and use it, see [Apex Interactive Debugger](https://developer.salesforce.com/docs/platform/sfvscode-extensions/guide/interactive-debugger.html).

## ISV Customer Debugger (Salesforce Extensions for VS Code Only)

ISV Customer Debugger is part of the Apex Interactive Debugger (`salesforcedx-vscode-apex-debugger`) extension, so you don’t have to install anything other than the Salesforce Extension Pack and its prerequisites. You can debug only sandbox orgs.

See [ISV Customer Debugger](https://developer.salesforce.com/docs/platform/sfvscode-extensions/guide/isv-debugger.html) in Salesforce Extensions for VS Code for details.

**See Also**

- [Visual Studio Marketplace: Apex Replay Debugger extension](https://marketplace.visualstudio.com/items?itemName=salesforce.salesforcedx-vscode-apex-replay-debugger)
- [Visual Studio Marketplace: Apex Interactive Debugger extension](https://marketplace.visualstudio.com/items?itemName=salesforce.salesforcedx-vscode-apex-debugger)
