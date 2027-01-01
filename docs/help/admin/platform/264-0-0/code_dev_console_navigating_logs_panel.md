---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 84202adc01215a32ec1ae3ff22af9f34119b7f5cb3d66eb6049697f3deced2dc
title: "Developer Console User Interface: Logs, Tests, and Problems Panel"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/code_dev_console_navigating_logs_panel.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.code_dev_console_navigating_logs_panel.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5015fe599cb25ad59a85e81b32d38656809936997507264b59447e73d193f848
description: The lower panel in the Developer Console includes a collection of useful tabs.
products:
  - Salesforce Platform
release: "264"
---
# Developer Console User Interface: Logs, Tests, and Problems Panel

The lower panel in the Developer Console includes a collection of useful tabs.

- The **Progress** tab displays all asynchronous requests in real time. To see only the operations that are in progress, select **Hide Finished Runs**. To terminate any deployments that haven’t finished, click **Cancel All Deployments**. When you terminate a deployment, a residual polling thread appears in the Progress tab with a short delay. Partial deployments are not possible. To clear the polling task immediately, refresh the Developer Console.
- The **Problems** tab shows the details of compilation errors in the Source Code Editor. Changes you make are compiled and validated in the background. While you’re editing code, an error indicator displays beside lines that contain errors. Click a row in the **Problems** tab to jump to the line of code that caused the error.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_code-264-0-0-production-enus/789bc523-706b-4ae4-8fe9-be6322e38b6b/images/icon_note.png)

Note

After twenty minutes of inactivity, the Developer Console stops polling for new logs, test runs, and checkpoints. To resume updates, click **Debug** | **Resume Updating**.

- **[Checkpoints Tab](https://help.salesforce.com/s/articleView?id=platform.code_dev_console_tab_checkpoints.htm&release=264.0.0&type=5)**  
    The **Checkpoints** tab displays a list of saved checkpoints that preserve a snapshot of the state of objects in memory at the time the checkpoint was reached.
- **[Logs Tab](https://help.salesforce.com/s/articleView?id=platform.code_dev_console_tab_browser_logs.htm&release=264.0.0&type=5)**  
    Use the Logs tab in the Developer Console to access logs that include database events, Apex processing, workflow, callouts, and validation logic.
- **[View State Tab](https://help.salesforce.com/s/articleView?id=platform.code_dev_console_tab_view_state.htm&release=264.0.0&type=5)**  
    The **View State** tab in the Developer Console allows you to examine the view state for a Visualforce page request.
- **[Tests Tab](https://help.salesforce.com/s/articleView?id=platform.code_dev_console_tab_tests.htm&release=264.0.0&type=5)**  
    Use the Developer Console to set up test runs, run tests, and check Apex code coverage.