---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d39818aa8773fe583e64b7c04a124ebe2bbc0cad3fce4f8ee1c17c936032e0a0
title: Creating Custom Perspectives in the Log Inspector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/code_dev_console_perspectives_creating.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.code_dev_console_perspectives_creating.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 53ce9385cedee7ad01929949589e2632ac9b0c41df6115424062e2e4d5155a16
description: Every developer has a different style. You can use one of our out-of-the box perspectives, create a custom perspective, or modify an existing perspective.
products:
  - Salesforce Platform
release: "264"
---
# Creating Custom Perspectives in the Log Inspector

Every developer has a different style. You can use one of our out-of-the box perspectives, create a custom perspective, or modify an existing perspective.

For a list of out-of-the box perspectives, see [Log Inspector](https://help.salesforce.com/s/articleView?id=platform.code_dev_console_view_system_log.htm&release=264.0.0&type=5 "The Log Inspector is a context-sensitive execution viewer in the Developer Console. It shows the source of an operation, what triggered the operation, and what occurred next. Use this tool to inspect debug logs that include database events, Apex processing, workflow, and validation logic.").

1. In the Developer Console, open a log in the Log Inspector.
2. Click **Debug** | **View Log Panels** and select the panels you want to include in the perspective.
    
    For a list of available panels, see [Log Inspector](https://help.salesforce.com/s/articleView?id=platform.code_dev_console_view_system_log.htm&release=264.0.0&type=5 "The Log Inspector is a context-sensitive execution viewer in the Developer Console. It shows the source of an operation, what triggered the operation, and what occurred next. Use this tool to inspect debug logs that include database events, Apex processing, workflow, and validation logic."). If you modify a perspective, an \* is appended to the perspective name until it is saved.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_code-264-0-0-production-enus/789bc523-706b-4ae4-8fe9-be6322e38b6b/images/icon_tip.png)
    
    Tip If you create a perspective that includes the **Execution Log** panel, you may want to include the **Source** panel.
3. To save your changes, click **Save Perspective**. To create a new perspective, click **Save Perspective As** and enter a new name.

#### See Also

- [Log Inspector](https://help.salesforce.com/s/articleView?id=platform.code_dev_console_view_system_log.htm&release=264.0.0&type=5 "The Log Inspector is a context-sensitive execution viewer in the Developer Console. It shows the source of an operation, what triggered the operation, and what occurred next. Use this tool to inspect debug logs that include database events, Apex processing, workflow, and validation logic.")
- [Managing Perspectives in the Log Inspector](https://help.salesforce.com/s/articleView?id=platform.code_dev_console_perspectives_working.htm&release=264.0.0&type=5 "A perspective is a predefined layout of panels in the Log Inspector.")