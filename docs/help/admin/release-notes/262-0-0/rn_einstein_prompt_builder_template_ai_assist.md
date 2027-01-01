---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5d3e935b60a755c7dbc505a422e4b0c1251d722f8e012c8bc56af354d5849310
title: Create Prompt Templates with AI Assist (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_einstein_prompt_builder_template_ai_assist.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_einstein_prompt_builder_template_ai_assist.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9b7a61672f7c0d75cc814ae4c73cddf2f56bd861908c66f3dc96635ed800ed24
description: Build prompt templates faster using generative AI with AI Assist in Prompt Builder. Describe what you want your prompt to accomplish in natural language, and AI Assist creates a structured Jinja-based prompt template with recommended inputs and grounding data.
products:
  - Cross Cloud
release: "262"
---
# Create Prompt Templates with AI Assist (Beta)

Build prompt templates faster using generative AI with AI Assist in Prompt Builder. Describe what you want your prompt to accomplish in natural language, and AI Assist creates a structured Jinja-based prompt template with recommended inputs and grounding data.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, and Unlimited editions with Foundations and the Agentforce for Sales or Service add-on, or included in Agentforce 1 Editions. Generative AI is available in Lightning Experience.

Note: This release is in preview. Features described in this document don't become generally available until the latest general availability date that Salesforce announces for this release. Before then, and where features are noted as beta, pilot, or developer preview, we can't guarantee general availability within any particular time frame or at all. Make your purchase decisions only on the basis of generally available products and features.

**When:** This feature is available starting the week of June 29, 2026.

**Why:** Creating effective prompts requires understanding best practices, proper formatting, and domain expertise. Many users struggle with where to start when building a new prompt template. AI Assist gets you into the builder faster by creating structured prompts based on your description, eliminating the need to manually set up inputs or start from scratch. The AI-created prompts serve as a starting point that you can customize.

**How:** From Prompt Builder, click **New Prompt Template**, and then select **Draft with AI**. Describe what you want your prompt to do — for example, _Draft a summary for my account_. You can also add resources like Account directly in the composer, which automatically creates template inputs. Click **Next**, and then click **Draft with AI** to create your prompt.

Review the draft in the canvas and click the checkmark at the bottom to accept all changes, or use **Draft with AI** to provide additional instructions — for example, _Make the tone casual_. Changes appear with green highlighting for additions and red for removals. Accept or discard changes using the controls at the bottom of the screen.

#### See Also

- [_Salesforce Help_: Use AI Assist in Prompt Builder](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_ai_assist.htm&language=en_US)