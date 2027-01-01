---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: efb4df302664c571784d8ad8138065726a2ecb3cb87d739f35eccde284039197
title: CLI Command to Import Contracts to a Modeler Workspace
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_installation_import_contracts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_installation_import_contracts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fbfd6f59cbe04a6a8f7c12e72f23ef81f0638fb71cfad11dde807ddee6e5d8b4
description: After you’ve created your Modeler workspace, clone the contracts to your Modeler workspace by using the importContracts CLI command.
products:
  - Consumer Goods
release: "264"
---
# CLI Command to Import Contracts to a Modeler Workspace

After you’ve created your Modeler workspace, clone the contracts to your Modeler workspace by using the importContracts CLI command.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

Use this command to import core or custom contracts from a Modeler Content Package (MCP) zip generated in Windows Server based Modeler, or design contracts from a VS Code based Modeler DesignContracts.zip to $workspace/src in your Modeler workspace. A valid Modeler workspace is a prerequisite to use this command.

`sf modeler workspace utils importContracts -i <value> [--json] [-p <value>] [-c]`

Here are the descriptions of the command parameters.

 
| Parameter | Value |
| --- | --- |
| `-i` | Required. Specifies the path to MCP.zip or DesignContracts.zip. |
| `-p` | Optional. Specifies the path to the `src` directory in your Modeler workspace. If the path is unspecified, the working directory is considered as the workspace. |
| `-c` | Optional. Use the flag to import only the core contracts (.core.xml) from a custom Modeler Content Package (MCP) zip. If this flag is set, custom contracts are skipped during import. If this flag is not set, only the custom contracts (\*.xml) are imported from the custom MCP.zip and core contracts are skipped. |
| `--json` | Optional. Specifies that JSON is the output format. |

During the import of contracts, these transformations occur:

- When you import contracts from MCP.zip to $workspace/src, the system converts all business logic XML files to JavaScript (bl.js) files.
- When you import contracts from DesignContracts.zip to $workspace/src, the system modifies the .core.xml files to .xml files.