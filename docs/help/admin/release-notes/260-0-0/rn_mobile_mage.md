---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1f53a1be5b8816f84c793e5edf7c08523fc412b9f705d8710f546afc2d285ef4
title: Generate Salesforce Mobile Native Apps with MAGE (Developer Preview)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_mobile_mage.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_mobile_mage.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3db6f7c9b7f25919cddbaa9d7745eb8f1734a11d8733f250a0942b571cbcd863
description: The Mobile App Generation Ecosystem (MAGE) is a suite of pro-code tools designed to automate the creation of Salesforce native mobile applications. By using the Model Context Protocol (MCP), it allows developers to generate production-ready iOS and Android project scaffolds directly through a chat interface.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Generate Salesforce Mobile Native Apps with MAGE (Developer Preview)

The Mobile App Generation Ecosystem (MAGE) is a suite of pro-code tools designed to automate the creation of Salesforce native mobile applications. By using the Model Context Protocol (MCP), it allows developers to generate production-ready iOS and Android project scaffolds directly through a chat interface.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/images/icon_note.png)

Note Mobile App Generation Ecosystem (MAGE) is available as a developer preview. Feature isn’t generally available unless or until Salesforce announces its general availability in documentation or in press releases or public statements. All commands, parameters, and other features are subject to change or deprecation at any time, with or without notice. Don't implement functionality developed with these commands or tools.

**How:** The MAGE suite of tools bridges the gap between natural language requirements and complex mobile development configurations, specifically handling the Salesforce Mobile SDK and Agentforce Mobile SDK integrations.

![Screenshot demonstrating Agentforce Service chat app preview](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/salesforce_release_notes/images/rn_mobile_mage.png)

Developing native mobile apps that integrate with Salesforce often involves complex setup procedures, including authentication configuration, SDK version management, and platform-specific project structures. MAGE simplifies this process by:

- Accelerating setup by instantly generating a "steel thread" application (a working skeleton) for iOS or Android, saving hours of manual bootstrapping.
- Automates the implementation of the Salesforce Mobile SDK (authentication, data access) and Agentforce Mobile SDK (embedded AI service agents).
- Generates code by using modern templates and automatically handles tricky platform-specific tasks, such as correctly adding files to Xcode projects to prevent compilation errors.

For more information on developing Salesforce mobile apps with MAGE, see [Salesforce Mobile Native App Generation (Developer Preview)](https://developer.salesforce.com/docs/atlas.en-us.mobile_offline.meta/mobile_offline/dx_mobile_mage.htm)

#### See Also

- [_Github_: Mobile MCP Tools](https://github.com/forcedotcom/mobile-mcp-tools/blob/main/docs/5_mobile_native_app_generation.md)
- [_NPM_: Mobile Native MCP Server Release Package](https://www.npmjs.com/package/@salesforce/mobile-native-mcp-server/v/0.0.4)
- [_Salesforce Developers_: Get Started with Agentforce](https://developer.salesforce.com/workshops/agentforce-workshop/agents/1-get-started)
- [_Salesforce Developers_: Mobile SDK Developer Guide](https://https://developer.salesforce.com/docs/platform/mobile-sdk/overview/workshops/agentforce-workshop/agents/1-get-started)