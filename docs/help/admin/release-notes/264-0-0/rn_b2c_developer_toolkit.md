---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8fce67eb6710e9d3b082f9f2aa79b4768cefd1cb7585b952c3f97065062d5785
title: Build and Manage B2C Commerce with the Agentic B2C Developer Toolkit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_b2c_developer_toolkit.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_b2c_developer_toolkit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 98c6c7e80a13b9b7252edf6ad6827d15d24e93e32f6da7825e85cd1fd1f7c3d2
description: Build storefronts, deploy code, investigate issues, and manage your B2C sites in your AI assistant. The Agentic B2C Developer Toolkit includes a Model Context Protocol (MCP), agent skills, a CLI, and an IDE extension. Agent skills add curated guidance for storefront development, CLI workflows, and incident investigation directly to your AI assistant.
products:
  - Cross Cloud
release: "264"
---
# Build and Manage B2C Commerce with the Agentic B2C Developer Toolkit

Build storefronts, deploy code, investigate issues, and manage your B2C sites in your AI assistant. The Agentic B2C Developer Toolkit includes a Model Context Protocol (MCP), agent skills, a CLI, and an IDE extension. Agent skills add curated guidance for storefront development, CLI workflows, and incident investigation directly to your AI assistant.

**Where:** This change applies to B2C Commerce, Storefront Next, Composable Storefront, and SFRA.

**When:** Agentic B2C Developer Toolkit version 2.0 is available starting September 15, 2026.

**Why:** Use the Agentic B2C Developer Toolkit for B2C administrative and developer tasks by typing prompts in your AI assistant.

- Deploy cartridges, manage code versions, run jobs, configure SLAS and eCDN, and manage Managed Runtime environments and On-Demand Sandboxes.
- Build B2C components, such as custom B2C Commerce API (SCAPI) endpoints and Page Designer components.
- Debug your code with AI assistance. Investigate live cartridge execution.
- Use built-in GitHub Actions for automating B2C Commerce operations in your CI/CD pipelines.
- Develop Commerce Apps with agent skills.
- Search the B2C Commerce documentation.

**How:** Install the B2C MCP as a plugin in Claude, Codex, VS Code, Cursor, OpenCode, or Gemini, or configure it manually by adding `npx -y @salesforce/b2c-dx-mcp@latest` to your MCP server settings. Connected tasks use your B2C Commerce credentials and account permissions. To use agent skills without the MCP, install them through the plugin marketplace in your AI coding environment.

#### See Also

- [_Agentforce B2C Developer Toolkit_](https://salesforcecommercecloud.github.io/b2c-developer-tooling/)
- [_Agentforce B2C Developer Toolkit: Model Context Protocol (MCP)_](https://salesforcecommercecloud.github.io/b2c-developer-tooling/mcp/)
- [_Agentforce B2C Developer Toolkit: Agent Skills_](https://salesforcecommercecloud.github.io/b2c-developer-tooling/guide/agent-skills.html)
- [_Agentforce B2C Developer Toolkit: B2C CLI_](https://salesforcecommercecloud.github.io/b2c-developer-tooling/cli/overview.html)
- [_Agentforce B2C Developer Toolkit: B2C Commerce IDE Extension_](https://salesforcecommercecloud.github.io/b2c-developer-tooling/vscode-extension/)