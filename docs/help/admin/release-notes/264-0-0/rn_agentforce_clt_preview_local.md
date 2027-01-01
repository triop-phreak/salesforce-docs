---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9d190398875c8723d81b19bc89abb826d14d3712320adde9fcaa67226be41738
title: Preview Custom Lightning Types in Agentforce Builder with Fewer Steps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_agentforce_clt_preview_local.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_agentforce_clt_preview_local.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cbaf5cb166e4f083b3b72ad76388cd1597e62c5d0acf4ae3ca96ed970b6f3a98
description: Preview Custom Lightning types (CLTs) in Agentforce Builder for actions you create or customize directly in an agent. CLTs are used to customize the UI for agent action inputs and outputs for a more branded, interactive experience. Previously, CLTs didn't render in preview for actions created or customized in an agent in Agentforce Builder. You had to recreate the action in the asset library. You also had to commit your agent before CLTs rendered at all. Now, CLTs render for actions in preview no matter where you created or modified them, or whether your agent is in a draft or committed state.
products:
  - Cross Cloud
release: "264"
---
# Preview Custom Lightning Types in Agentforce Builder with Fewer Steps

Preview Custom Lightning types (CLTs) in Agentforce Builder for actions you create or customize directly in an agent. CLTs are used to customize the UI for agent action inputs and outputs for a more branded, interactive experience. Previously, CLTs didn't render in preview for actions created or customized in an agent in Agentforce Builder. You had to recreate the action in the asset library. You also had to commit your agent before CLTs rendered at all. Now, CLTs render for actions in preview no matter where you created or modified them, or whether your agent is in a draft or committed state.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer Editions with Foundations or Agentforce 1 Editions. Setup for AI agents is available on the desktop site.

**When:** This change is available in Salesforce orgs upgraded to Winter ’27 starting the week of September 21, 2026. Go to [trust.salesforce.com](http://trust.salesforce.com) for exact dates.

**How:** Add a CLT to your agent action. You can create an action in your agent in Agentforce Builder or modify an existing action and add a CLT to it. You can still add a CLT to an action in the asset library and add the action to an agent.

From the Preview panel in Agentforce Builder, start a preview conversation with your agent in live test mode. Your agent can be in a draft or committed state.

To preview CLTs for Agentforce Service agents, add the Enhanced Chat v2 connection to your agent. Then in the Preview panel, from the Preview Mode dropdown, select Enhanced Chat v2.

![Preview mode panel with the Enhanced Chat v2 connection selected](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/rn_agentforce_clt_preview_local.png)

#### See Also

- [_Salesforce Help_: Agentforce Builder Considerations](https://help.salesforce.com/s/articleView?id=ai.agent_considerations.htm&language=en_US)
- [_Agentforce Developer Guide_: Customize the Agent Action UI with Lightning Types](https://developer.salesforce.com/docs/ai/agentforce/guide/lightning-types.html)