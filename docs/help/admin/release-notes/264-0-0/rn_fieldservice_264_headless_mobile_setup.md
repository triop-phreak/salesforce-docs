---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2889fd7feef6a6ac09fdaf656fc3aee055920865e4b2605e8d61b54e985d21ca
title: Ease Field Service Mobile Experience Setup with Your Coding Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_fieldservice_264_headless_mobile_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_fieldservice_264_headless_mobile_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: da8ebd971c54dc6ad9f70e84df90d13da22b5179e7d6e16a830cfab1f6a3c02a
description: Configure the mobile experience for your technicians using conversational prompts, with no manual setup required. Accelerate deployment and simplify setup by applying custom branding, turning on AI features, and creating or migrating Data Capture forms in minutes, saving significant time.
products:
  - Cross Cloud
release: "264"
---
# Ease Field Service Mobile Experience Setup with Your Coding Agent

Configure the mobile experience for your technicians using conversational prompts, with no manual setup required. Accelerate deployment and simplify setup by applying custom branding, turning on AI features, and creating or migrating Data Capture forms in minutes, saving significant time.

**Where:** This change applies to the Field Service mobile app in Android and iOS.

**How:** Connect your coding agent to the Salesforce Hosted MCP Server, and install the Salesforce Development plugin. Then try prompts such as these.

- Branding: “Apply our brand colors to the mobile app.” The coding agent checks accessibility standards as well as brand colors.
- AI features: “Set up Pre-Work Brief for my mobile workers.” and “Enable voice input on our Data Capture forms.” (requires Agentforce for Field Service license)
- Forms: “Build a form from this inspection checklist PDF”, “Deploy this form and attach it to Work Orders”, and “Add a signature field to my safety form.”
- Legacy flows: “Migrate my legacy inspection flow to Data Capture.” The agent deploys the migrated flow as a draft, and you activate it.

#### See Also

- [_Salesforce Developer Guide_: Headless 360 MCP Server](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/headless-360-mcp.html)
- [_Salesforce Developer Guide_: Overview of the Salesforce Development Plugin](https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/salesforce-development-overview.html)
- [_Salesforce Help_: Accelerate Field Service Setup and Mobile Operations with Your Coding Agent](https://help.salesforce.com/s/articleView?id=service.fs_headless_setup.htm&language=en_US)