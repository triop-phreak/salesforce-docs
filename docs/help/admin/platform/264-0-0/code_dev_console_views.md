---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1608cfb05a6a3c7954ed058e8c59adbc228d88d2aa080091e20d7283aa5efb29
title: "Developer Console User Interface: Workspace"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/code_dev_console_views.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.code_dev_console_views.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 794c969a9220514cdb79d4fddba2a9514313d267747006a8bd14987189e79b95
description: A workspace is a collection of resources represented by tabs in the main panel of the Developer Console. The detail view or editor shown in each tab is determined by the type of resource open in the tab. For example, source code opens in the Source Code Editor, logs open in the Log Inspector, and so on.
products:
  - Salesforce Platform
release: "264"
---
# Developer Console User Interface: Workspace

A workspace is a collection of resources represented by tabs in the main panel of the Developer Console. The detail view or editor shown in each tab is determined by the type of resource open in the tab. For example, source code opens in the Source Code Editor, logs open in the Log Inspector, and so on.

You can create a workspace for any group of resources that you use together to keep your work organized. For example, you can create one workspace for source code and another for debug logs, switching between them as you code and test.

The **Workspace** menu includes all the necessary links:

- **Switch Workspace**: Allows you to select from your org’s saved workspaces.
- **New Workspace**: Creates a new workspace. Enter a name for the workspace and click OK. Open the resources that you want in the workspace. The workspace will be saved when you switch to a different workspace or close the Developer Console.
- **Rename Current Workspace**: Overwrites the current workspace with the name you enter.
- **Workspace Manager**: Opens a popup window that allows you to browse, open, create, and delete your org’s workspaces.

You can open the following types of resources in the Developer Console workspace:

- Logs open in the Log Inspector.
- Checkpoints open in the Checkpoint Inspector.
- Apex classes and triggers, and Visualforce pages and components open in the Source Code Editor.
- Organization metadata and other non-code resources open in the Object Inspector.
- Query results listed on the Query Editory tab open in an editable Query Results grid.
- Finished test runs listed on the Test tab open in a Test Results view.

To collapse unused panels, use the ![Collapse down button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_code-264-0-0-production-enus/789bc523-706b-4ae4-8fe9-be6322e38b6b/extend_code/images/code_dev_console_button_collapse_down.png)![Collapse up button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_code-264-0-0-production-enus/789bc523-706b-4ae4-8fe9-be6322e38b6b/extend_code/images/code_dev_console_button_collapse_up.png)![Collapse right button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_code-264-0-0-production-enus/789bc523-706b-4ae4-8fe9-be6322e38b6b/extend_code/images/code_dev_console_button_collapse_right.png)![Collapse left button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_code-264-0-0-production-enus/789bc523-706b-4ae4-8fe9-be6322e38b6b/extend_code/images/code_dev_console_button_collapse_left.png) buttons. When collapsed, you can click a panel to temporarily reveal and use it. When your cursor moves out of the panel, it collapses automatically.

When you switch to a different workspace or close the Developer Console, the state of the tabs (and the panels within the tabs) in the current workspace is saved. If you have not created a workspace, the configuration is saved as the Default workspace.

## Navigating Between Tabs

To move left and right through tabs in the workspace, click the appropriate tab or use the following keyboard shortcuts:

- Left: CTRL+Page Up
- Right: CTRL+Page Down

## Navigating View History

To move backward and forward through your view history, click the ![Tab history buttons](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_code-264-0-0-production-enus/789bc523-706b-4ae4-8fe9-be6322e38b6b/extend_code/images/code_dev_console_history_buttons.png) buttons or use the following keyboard shortcuts:

- Backward: CTRL+,
- Forward: CTRL+.

Clicking ![back button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_code-264-0-0-production-enus/789bc523-706b-4ae4-8fe9-be6322e38b6b/extend_code/images/code_dev_console_history_button_back.png) (or CTRL+) moves through the previously viewed tabs in the order that you viewed them. The ![forward button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_code-264-0-0-production-enus/789bc523-706b-4ae4-8fe9-be6322e38b6b/extend_code/images/code_dev_console_history_button_forward.png) button only becomes active when you are viewing your history.

#### See Also

- [The Developer Console User Interface](https://help.salesforce.com/s/articleView?id=platform.code_dev_console_navigating.htm&release=264.0.0&type=5 "The Developer Console includes a collection of useful tools for coding, debugging, and testing applications.")
- [Source Code Editor](https://help.salesforce.com/s/articleView?id=platform.code_dev_console_view_code_editor.htm&release=264.0.0&type=5 "The Developer Console includes a Source Code Editor with a collection of features for editing Apex and Visualforce code.")