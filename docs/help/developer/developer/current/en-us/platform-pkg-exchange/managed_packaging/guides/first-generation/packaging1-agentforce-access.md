---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: baf9ec01687a270065cdf92d1d5820e30dccef699c9e71db9178d69c332faf7c
title: Get Access to Agentforce in Your 1GP Packaging Org
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/managed_packaging/guides/first-generation/packaging1-agentforce-access.md
canonical_url: https://developer.salesforce.com/docs/platform/pkg1-dev/guide/packaging1-agentforce-access.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9849a5a3ca0363ecdda142c176b75e2f53c878dd8608b393dbe0f0857f82408d
products:
  - AppExchange
---

# Get Access to Agentforce in Your 1GP Packaging Org

Agentforce is a set of tools to create and customize AI agents that are deeply and securely integrated with customers' data and apps. Agentforce brings together humans with agents to transform the way work gets done.

## Before You Begin

To enable Agentforce Extensibility for ISVs on a 1GP packaging org, you must log a case with [Salesforce Partner Support](https://partners.salesforce.com/). In the case details, list your packaging org ID and request Agentforce Extensibility for ISVs be provisioned. Only 1GP development orgs created from Environment Hub can have Agentforce provisioned.

| Feature Name     | Component Type in Package Manager | Available in …              | More Information                                                                                                                                                       |
| ---------------- | --------------------------------- | --------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Agent Actions    | Generative AI Function Definition | Managed 2GP and Managed 1GP | [Agent Action](https://developer.salesforce.com/docs/atlas.en-us.pkg2_dev.meta/pkg2_dev/packaging_packageable_components.htm#mdc_genaifunction)                        |
| Agent Topics     | Generative AI Plugin Definition   | Managed 2GP and Managed 1GP | [Agent Topic](https://developer.salesforce.com/docs/atlas.en-us.pkg2_dev.meta/pkg2_dev/packaging_packageable_components.htm#mdc_genaiplugin)                           |
| Prompt Templates | Generative AI Prompt Template     | Managed 2GP and Managed 1GP | [Generative AI Prompt Template](https://developer.salesforce.com/docs/atlas.en-us.pkg2_dev.meta/pkg2_dev/packaging_packageable_components.htm#mdc_genaiprompttemplate) |

**See Also**

- [Get Access to Scratch Orgs That Have Agentforce](https://developer.salesforce.com/docs/atlas.en-us.pkg2_dev.meta/pkg2_dev/dev2gp_scratch_orgs_agentforce.htm)
- [_Salesforce Help_: Considerations for Packaging Prompt Templates](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_considerations_packaging.htm)
- [_Trailhead_: Quick Start: Build Your First Agent with Agentforce](https://trailhead.salesforce.com/content/learn/projects/quick-start-build-your-first-agent-with-agentforce)
- [_Salesforce Help_: Agentforce: Agents](https://help.salesforce.com/s/articleView?id=ai.copilot_intro.htm&type=5)
- [_Salesforce Help_: The Building Blocks of Agents](https://help.salesforce.com/s/articleView?id=ai.copilot_building_blocks.htm&type=5)
- [_Salesforce Help_: Customize Your Agents with Topics and Actions](https://help.salesforce.com/s/articleView?id=ai.copilot_topics_actions.htm&type=5)
- [_Salesforce Help_: Considerations for Agents](https://help.salesforce.com/s/articleView?id=ai.copilot_considerations.htm&type=5)
- [_Salesforce Help_: AI Project Success](https://help.salesforce.com/s/articleView?id=ai.generative_ai_plan_project.htm&type=5)
