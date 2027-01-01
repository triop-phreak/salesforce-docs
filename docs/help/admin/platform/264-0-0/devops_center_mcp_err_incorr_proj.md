---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9978f4782705ba99df86879f9b32c7bd7a5ee926464b6cd23b9a58c254a13c39
title: "Lifecycle Center MCP Tools Error: Incorrect Project or Org Is Active"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_center_mcp_err_incorr_proj.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_center_mcp_err_incorr_proj.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c5d1d016f174f16e6349cc0e12d92d20a0067547e2997d1feb0ac8817c2f3ccd
description: You enter a command for a specific work item, but the tool responds with an error that the item can’t be found.
products:
  - Salesforce Platform
release: "264"
---
# Lifecycle Center MCP Tools Error: Incorrect Project or Org Is Active

You enter a command for a specific work item, but the tool responds with an error that the item can’t be found.

**Cause**

This error can occur if you have a different project open in your IDE than the one related to the work item that you’re trying to resolve, or if your IDE is connected to the wrong Salesforce org.

**Action**

1. Make sure that you have the correct project open in your IDE. If not, from the File menu, select Open Folder and go to the correct repository.
2. From the status bar of your IDE, select the Salesforce org where your Lifecycle Center is installed.

#### See Also

- [Agentforce Vibes IDE: Supported Editions](https://developer.salesforce.com/docs/platform/code-builder/guide/codebuilder-supported-editions.html)