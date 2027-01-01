---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bdde0b2675d8eee8d6e525a69228945ac9bec058f61694d0e7ec7fb2a1e7f698
title: Ground Help Agents on Web Pages and Connected Apps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_service_web_connected_apps.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_service_web_connected_apps.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fe518ab9350b60aae2316c375e7739daf3f735c210fb7d841ef06467a5a7801a
description: During quick setup, ground a Help Agent on content from public websites or connected apps. Website content is scanned and re-indexed every 24 hours so the agent stays updated with your latest published pages. Connected apps support a variety of data sources, including Enterprise Knowledge, Google Drive, Confluence, Box, and Jira. You can assign one knowledge source per agent.
products:
  - Cross Cloud
release: "264"
---
# Ground Help Agents on Web Pages and Connected Apps

During quick setup, ground a Help Agent on content from public websites or connected apps. Website content is scanned and re-indexed every 24 hours so the agent stays updated with your latest published pages. Connected apps support a variety of data sources, including Enterprise Knowledge, Google Drive, Confluence, Box, and Jira. You can assign one knowledge source per agent.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, and Unlimited editions with Einstein for Service, Agentforce for Service, and Agentforce 1 editions. The Help Agent add-on license is required.

**How:** On the Give Your Agent Context page during Help Agent setup, select your grounding sources. To ground the agent's responses on the content of web pages, select **Website Content**, enter one or more web URLs, and click **Sync**. Alternatively, to ground the responses on an existing connected app, select **Connected App**, click **Add Content**, select a data model object, and click **Use this Connector**. To update the object in the connected app, click **Switch**. To remove the integration, click **Disconnect**. Ensure that you upload public information only.

![Give Your Agent Context page to upload knowledge source content](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/help_agent_guided_config_give_your_agent_context.png)

#### See Also

- [_Salesforce Help_: Build a Help Agent in Minutes with Quick Service Agent Configuration](https://help.salesforce.com/s/articleView?id=service.service_agent_quick_configuration.htm&language=en_US)