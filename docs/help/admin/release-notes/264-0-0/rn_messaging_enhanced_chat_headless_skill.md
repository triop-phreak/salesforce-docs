---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f24fb3b97d1f6e10b455d5aa019bd32fc2a99c09aca0fb2b558f2f6c3cc08987
title: Create and Deploy an Enhanced Chat Channel with AI Skills
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_messaging_enhanced_chat_headless_skill.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_messaging_enhanced_chat_headless_skill.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b53468689ede34ad365dbac3804a36e24b7c1cb11e55412e49e685bb79021057
description: Use two new AI Skills in Claude to create, update and deploy a headless Enhanced Chat channel from natural-language instructions, without using the UI setup wizard. The service-digital-engagement-channel-configure skill reads your channel details, including routing, verification, and pre-chat fields, from the prompt and deploys the channel to your org. The service-digital-engagement-deployment-configure skill then generates the Embedded Service Deployment and a starting embed code snippet for your website or app.
products:
  - Cross Cloud
release: "264"
---
# Create and Deploy an Enhanced Chat Channel with AI Skills

Use two new AI Skills in Claude to create, update and deploy a headless Enhanced Chat channel from natural-language instructions, without using the UI setup wizard. The service-digital-engagement-channel-configure skill reads your channel details, including routing, verification, and pre-chat fields, from the prompt and deploys the channel to your org. The service-digital-engagement-deployment-configure skill then generates the Embedded Service Deployment and a starting embed code snippet for your website or app.

**Where:** This change applies to Enhanced Chat in Service Cloud. [View required editions](https://help.salesforce.com/s/articleView?id=service.messaging_editions.htm&language=en_US&type=5).

**When:** The skills are available in the Salesforce Skills repository as of September 2026.

**Who:** To use these skills, you need Claude with access to the Salesforce Skills repository and admin access to deploy metadata. Digital Engagement must be enabled in your org.

**How:** In Claude with access to the Salesforce Skills repository, use the service-digital-engagement-channel-configure skill and provide your channel details. The skill generates and deploys the MessagingChannel metadata and activates the channel. It can also be used to update an existing channel. Then, use the service-digital-engagement-deployment-configure skill to generate the Embedded Service Deployment and get an embed code snippet. Before going live, publish the deployment, complete agent permissioning, and test the channel end to end.

#### See Also

- [_Salesforce Skills GitHub repo_: Salesforce Skills repository](https://github.com/forcedotcom/sf-skills/tree/main/skills)