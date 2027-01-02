---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7c872489b1cb38d85a11cf6a241f1cc386fb0f41358cc70c7acd0a4869abe5df
title: Change or Open Your Default Org
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfvscode/guides/extension-pack-features/default-org.md
canonical_url: https://developer.salesforce.com/docs/platform/sfvscode-extensions/guide/default-org.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 612533adabebabaf62a5440a7ff00b3deab7af5ccb59bb98d4bd0e303fff24a1
products:
  - Salesforce Platform
---
# Change or Open Your Default Org

Salesforce Extensions for VS Code and Agentforce Vibes IDE runs commands against your default org. In the package development model, your default org is typically a scratch org. In the org development model, it’s usually a sandbox, a Developer Edition (DE) org, or a Trailhead Playground.

To set or change the org that you’re developing against, in the VS Code footer, click the org’s name or the plug icon ( ![plug icon](https://developer.salesforce.com/media/vscode/plug-icon-16.png '{"class": "image-icon-sm"}') ). Then, select a different org, or choose **SFDX: Set a Default Org** to authorize a new org. Or, open the Command Palette and run **SFDX: Authorize an Org** or **SFDX: Create a Default Scratch Org**.

To open your default org so that you can test your changes or use declarative tools, click the browser icon ( ![plug icon](https://developer.salesforce.com/media/vscode/browser-icon-16.png '{"class": "image-icon-sm"}') ) in the footer. Or, open the Command Palette and run **SFDX: Open Default Org**.

To log out of the default org, run **SDFX: Log Out from Default Org**.
