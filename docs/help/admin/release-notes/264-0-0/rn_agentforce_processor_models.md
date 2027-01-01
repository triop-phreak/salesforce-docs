---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 39992dad51c27bb0d684c6a18074cbf360cf11dc9047abf00f3aa01b1530addd
title: Configure Smaller Models for Agent Script Background Processes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_agentforce_processor_models.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_agentforce_processor_models.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d8ba89f8af9510fb7c4a1d88b14c0e4ff86152604e4f9534101048ee7389b203
description: Use the processors block to give an agent's background processes smaller, faster models that can reduce latency and cost. Background processes run before and after a subagent’s reasoning loop, and can often use smaller models than the agent's reasoning model.
products:
  - Cross Cloud
release: "264"
---
# Configure Smaller Models for Agent Script Background Processes

Use the `processors` block to give an agent's background processes smaller, faster models that can reduce latency and cost. Background processes run before and after a subagent’s reasoning loop, and can often use smaller models than the agent's reasoning model.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions with Foundations or Agentforce 1 editions.

**When:** This change is available on a rolling basis in Salesforce orgs upgraded to Winter '27 starting the week of November 30, 2026.

**How:** In your Agent Script, add a `processors` block. Configure a default model for every background process, or configure a model for a specific process. This example sets Claude45Haiku for all background processes. Then, the groundedness check process is configured to use GPT4 and a temperature of `50`.

```
processors:
    model_config:
        model: "model://sfdc_ai__DefaultBedrockAnthropicClaude45Haiku"
    output:
        groundedness:
            model_config:
                model: "model://sfdc_ai__DefaultGPT4"
                params:
                    temperature: 50
```

For more information, see [Configure Background Process Models in Agent Script](https://developer.salesforce.com/docs/ai/agentforce/guide/ascript-processor-models.html).