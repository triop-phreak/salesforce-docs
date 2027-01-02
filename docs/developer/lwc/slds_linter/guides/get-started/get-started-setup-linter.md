---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 188ad8cfecbda6f8699f09edde4200db8a1b238b5c34e28878948052c34029ce
title: Set Up SLDS Linter
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/slds_linter/guides/get-started/get-started-setup-linter.md
canonical_url: https://developer.salesforce.com/docs/platform/slds-linter/guide/get-started-setup-linter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f7b7ea412a2d04e8174bf1920b89d9556212f839b736460545b5a882ce5d6636
products:
  - Salesforce Platform
---
# Set Up SLDS Linter

To get started with SLDS Linter, follow these steps.

## Complete these prerequisites:

- Install [Visual Studio (VS) Code](https://code.visualstudio.com/).
- Install the [SARIF Viewer](https://marketplace.visualstudio.com/items?itemName=MS-SarifVSCode.sarif-viewer) VS Code extension.  
  With this extension you can view reports containing the issues identified by SLDS Linter.
- Install [Node.js](https://nodejs.org/).  
  The minimum supported version is v18.4.0. We recommend using the latest [Active Long Term Support](https://nodejs.org/en/about/previous-releases) (LTS) version of Node.js.

## Install SLDS Linter

1. Open your project in VS Code.
2. Open Terminal in VS Code.
3. Run any SLDS Linter command.

   ```
   npx @salesforce-ux/slds-linter@latest lint
   ```

4. If SLDS Linter isn’t installed, you’re asked to install the SLDS Linter package. Type `y`.

   The SLDS Linter package installs in a temporary location on your system.

   For more information about SLDS Linter commands, run this command.

   ```
   npx @salesforce-ux/slds-linter@latest --help
   ```

## See Also

[SLDS Linter Commands](https://developer.salesforce.com/docs/platform/slds-linter/reference/reference-commands.md)
