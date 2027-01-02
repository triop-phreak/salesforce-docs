---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 79a4c7722487175c3403f2b16a5a251262c951769c54e388264f75c8d51c7d1a
title: Model Selection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/agentforcevibes/guides/files/afv-model-selection.md
canonical_url: https://developer.salesforce.com/docs/platform/agentforcevibes/guide/afv-model-selection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: db6fc8cfbac63cb6724072193506d2bfecc47a0d95d4e3c053f70dc54374692f
products:
  - Agentforce
---
# Model Selection

Agentforce Vibes lets you choose which AI model handles your requests. The models you see depend on which AI provider your organization has configured.

## Switch Models

Click the model name in the bottom-left corner of the Chat interface (for example, "Opus 4.6") to open the model selector. Available models appear grouped by provider. Select a model to start using it immediately.

The model selection persists across your session until you change it again. You can switch models mid-conversation without losing context.

## When to Switch Models

Models generally fall into three tiers. The models in each tier change as providers release updates, so check the model selector for what's currently available.

**Most capable**: Best for complex multi-file tasks, architectural planning, and debugging subtle issues. These models reason more deeply, but they respond more slowly and use more tokens.

**Balanced**: Best for everyday development tasks where you need quality output at reasonable speed.

**Fastest**: Best for quick questions, simple code generation, and explanations. These models respond quickly, but they can produce less thorough output on complex tasks.

Choose the tier that matches your current task. You don't need the most capable model for every interaction.

For the models that are currently available, see [Large Language Model Support](https://help.salesforce.com/s/articleView?id=ai.generative_ai_large_language_model_support.htm&type=5).

## Considerations

- The models available to you depend on your AI provider configuration and license type.
- Different models consume tokens at different rates. More capable models typically use more tokens per response.
- Switching models doesn't reset your conversation or context.
