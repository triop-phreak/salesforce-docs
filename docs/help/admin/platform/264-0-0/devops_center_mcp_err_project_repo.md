---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fd2034ed082b528e32f6e0519d83243fe836105fef70ea961246965123808f8c
title: "Lifecycle Center MCP Tools Error: No Project Repository Found"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_center_mcp_err_project_repo.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_center_mcp_err_project_repo.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f6972e75c23a1c1535ae974a301dcc6191792236a66dd150858c3df791ad4c24
description: When you try to use the Lifecycle Center MCP tools, you receive an error message that no project repository is connected to your workspace.
products:
  - Salesforce Platform
release: "264"
---
# Lifecycle Center MCP Tools Error: No Project Repository Found

When you try to use the Lifecycle Center MCP tools, you receive an error message that no project repository is connected to your workspace.

**Cause**

This error occurs when your IDE is open but isn’t connected to a Git-based project repository. The tool needs access to the repository associated with your Lifecycle Center project to analyze conflicts.

**Action**

1. In your IDE, open the Command Palette by pressing Cmd+Shift+P (macOS) or Ctrl+Shift+P (Windows/Linux).
2. Enter Git: Clone and select it.
3. Paste the URL for your project’s Git repository and press **Enter**.
4. Select a location on your local drive to store the project.
5. After the project is cloned, click **Open** in the notification window to open the repository in your workspace.

#### See Also

- [Agentforce Vibes IDE: Supported Editions](https://developer.salesforce.com/docs/platform/code-builder/guide/codebuilder-supported-editions.html)