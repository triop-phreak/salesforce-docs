---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f6e12f44fdf9f89d66a787c0cf3bfa4a3d043b462a6d96aed47ba0c7ac7ab9f9
title: Troubleshoot SLDS Linter
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/slds_linter/guides/support/support-troubleshoot.md
canonical_url: https://developer.salesforce.com/docs/platform/slds-linter/guide/support-troubleshoot.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b52cf53633e514719830ba761a9cdae99fdb47b7547fd0250c0361f9f6f49ee2
products:
  - Salesforce Platform
---
# Troubleshoot SLDS Linter

If you experience an issue with SLDS Linter, take a look at these common issues and learn how to fix them.

## Unable to Locate the Code Containing an Error or Warning

If you ‌select an error or warning in the report, the SARIF viewer doesn’t automatically go to the line of code. In such cases, follow these steps in VS Code.

1. In the SARIF viewer window, select **Locate**.
2. In your File Explorer or code editor, locate the file.
3. Select the errors in the SARIF viewer to go directly to the relevant line of code.

## Error Due to Unsupported Node.js Version

If the Node.js version is lower than v18.4.0, this error is displayed.

`SLDS Linter CLI works best with Node.js version v18.4.0 or later.`  
 `We recommend using the latest [Active LTS](https://nodejs.org/en/about/previous-releases) version of Node.js.`

To resolve this error, upgrade to the latest [Active Long Term Support](https://nodejs.org/en/about/previous-releases) (LTS) version of Node.js.
