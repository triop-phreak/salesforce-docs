---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6e99d0532cd56a67d2809c0b147b4cb4b045fae10d3e80e010105cc6eda504bb
title: Use Workspace Extensions
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/public/desktop/tableau-studio-workspace-extensions.md
canonical_url: https://help.tableau.com/current/public/desktop/en-us/tableau-studio-workspace-extensions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cefc6229e06cd4c9af3dac4b28176eb4e5c82ed8bf6ef85e1d6830f51e15bb1d
description: Operating at the workspace level rather than within individual workbooks, Workspace Extensions allow you to customize Tableau Studio by adding side-pane applications
---
[Skip to main content](#main-content)

# Use Workspace Extensions

Operating at the workspace level rather than within individual workbooks, Workspace Extensions allow you to customize Tableau Studio by adding side-pane applications.

Unlike Dashboard and Viz Extensions, which apply to a single dashboard or worksheet, Workspace Extensions let you connect external tools to your workflow and add custom authoring features.

## Add a workspace extension

Workspace extensions can be imported as a collection of extensions or DataApp resources that are shared from other Tableau users as a Tableau Package file, or they can be added individually to your My Tableau Repository in the Extensions folder.

### A standalone workspace extension

1. Download the extension's .trex file into the Extensions folder in your My Tableau Repository.
2. In Tableau Studio, select Extensions, and then Add Workspace Extension.
3. Navigate to your My Tableau Repository folder, select the extension, and then press Open.

The extension loads into your workspace and an icon appears on the toolbar.

### A workspace extension as part of a package

Packages allow you to bundle web content alongside DataApps and extensions—such as workspace, viz, and dashboard extensions—directly inside a .tpkg file to simplify sharing.

1. Download the package file into your Tableau Repository folder.
2. In Tableau Studio, select File, and then Import Package.
3. Navigate to your Tableau Repository folder, select the package, and then press Open.

The package loads into your workspace and an icon appears on the toolbar.

## Manage workspace extensions

You can delete or disable your workspace extensions at any time.

1. In Tableau Studio, select Extensions, and then Manage Workspace Extensions.
2. In the dialog that opens, find the workspace extension.
3. To disable the extension, turn the enabled button to off, and then press OK.
4. To delete the extension, select the trash can icon to the right of the extension.
5. In the dialog confirmation window that appears, press Yes to confirm the deletion.

**Note**: Removing an extension from your workspace will not erase the .trex or .tpkg files stored in your Tableau Repository. To maintain an organized workspace, we suggest periodically reviewing and cleaning up the files in this folder.