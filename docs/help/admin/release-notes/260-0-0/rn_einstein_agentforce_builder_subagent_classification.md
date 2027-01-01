---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b67adcc73e30dc132c49f8d55c0b034c4e3e3e6ae440cb7e82f93f42abed5ba4
title: Improve Subagent Classification with HyperClassifier
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_einstein_agentforce_builder_subagent_classification.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_einstein_agentforce_builder_subagent_classification.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bd97de0fc5ef1dfd04ff4387279b35f611bd9b5b62d44321a6651ecc81fe18b2
description: New agents created from the default Agentforce Service agent and Agentforce Employee agent templates in the new Agentforce Builder now use the Salesforce-owned HyperClassifier model for subagent classification. The HyperClassifier model outperforms standard LLMs in speed and precision, particularly when following complex instructions or adhering to negative instructions.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Improve Subagent Classification with HyperClassifier

New agents created from the default Agentforce Service agent and Agentforce Employee agent templates in the new Agentforce Builder now use the Salesforce-owned HyperClassifier model for subagent classification. The HyperClassifier model outperforms standard LLMs in speed and precision, particularly when following complex instructions or adhering to negative instructions.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/images/icon_note.png)

Note Beginning in April 2026, agent topics are now called subagents. There are no changes to functionality. During this transition, you may see a mix of the new and previous terms in our documentation.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions with Foundations or Agentforce 1 editions.

**When:** This change is available starting the week of April 6, 2026.

**How:** New agents created from the default Agentforce Service agent and Agentforce Employee agent templates use HyperClassifier automatically so there's nothing for you to do.

Customize the model used in any subagent block by using the `model_config` property in Agent Script. You can't customize the model in the Agent Router in Canvas view.

This `start_agent` block in Agent Script configures HyperClassifier for subagent classification.

```
start_agent agent_router:
    description: "Welcome the user and determine the appropriate topic/subagent based on user input"
    model_config:
       model: "model://sfdc_ai__DefaultEinsteinHyperClassifier"
```

If you remove `model_config`, your agent defaults for subagent classification to the model option selection for Agentforce in Setup.

For more details, see [Model Config Block](https://developer.salesforce.com/docs/ai/agentforce/guide/ascript-blocks.html#model-config-block-optional) in the Agentforce Developer Guide.

#### See Also

- [_Salesforce Help_: Subagent Classification and Routing](https://help.salesforce.com/s/articleView?id=ai.agent_topics_routing.htm&language=en_US)
- [_Salesforce Help_: Select Agentforce Model Option](https://help.salesforce.com/s/articleView?id=ai.agent_setup_select_model_provider.htm&language=en_US)
- [_Salesforce Help_: Salesforce-Owned Models](https://help.salesforce.com/s/articleView?id=ai.generative_ai_llm_salesforce_owned.htm&language=en_US)
- [_Agentforce Developer Guide_: Start Agent Block](https://developer.salesforce.com/docs/ai/agentforce/guide/ascript-blocks.html#start-agent-block)