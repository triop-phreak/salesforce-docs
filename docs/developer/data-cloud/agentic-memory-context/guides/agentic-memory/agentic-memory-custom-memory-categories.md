---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3beaadfedc1a121467fa7506723648e9926211127e22dfcce876079a937870e2
title: Custom Memory Categories
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/agentic-memory-context/guides/agentic-memory/agentic-memory-custom-memory-categories.md
canonical_url: https://developer.salesforce.com/docs/data/agentic-memory-context/guide/agentic-memory-custom-memory-categories.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d6aed75b2e2206b99b7fe5b3c45da360f4e1928ca6f1c66dfa75592a1ceacc89
products:
  - Data 360
---
# Custom Memory Categories

Capture domain-specific knowledge from agent conversations with custom memory categories. Standard memory extraction produces profile facts and preferences. Custom categories capture the industry-, role-, or company-specific details that standard categories don't cover, such as risk signals, care plan details, or deal blockers.

> **Note:** You can create and manage custom memory categories only through the API.

| User Permissions Needed             |                                     |
| ----------------------------------- | ----------------------------------- |
| To manage custom memory categories: | Data Cloud Architect Permission Set |

## How Custom Memory Categories Work

You define custom categories at the data space level and subscribe agents to them. When a subscribed agent has a conversation, the extraction pipeline runs the category's curation prompt alongside standard extraction. You don't write code or build external pipelines.

Each custom category has these components.

- **Lifetime:** Decaying memories expire after a duration that you set. Durable memories persist indefinitely. Categories are decaying by default.
- **Curation prompt:** Free-text instructions that tell the extraction pipeline what to capture, what to exclude, and what good output looks like. The quality of custom memories depends on this prompt, so include positive criteria, exclusions, granularity rules, and examples.
- **Agent subscriptions:** Only subscribed agents extract and read memories in a category. Different agents can subscribe to different categories.

Custom memories are scoped to an individual. Any subscribed agent that interacts with that person can access them.

## Example Use Cases

- **Risk Signal (financial services):** A wealth management firm tracks mentions of competitor products, dissatisfaction with portfolio returns, and transfer inquiries. When a client mentions exploring options at another firm, the agent extracts that signal. The next advisor who speaks with the client sees the risk flag and can address the client's concerns.
- **Care Plan Context (healthcare):** A healthcare provider extracts symptoms, current medications, caregiver relationships, and mobility constraints from patient conversations. When a patient mentions a new symptom or a medication change, every member of the care team sees it.
- **Deal Blocker (sales):** A B2B software company captures objections such as "budget stuck with CFO," "concerned about migration effort," and "current contract doesn't expire until Q3." Every sales agent who interacts with the customer sees the accumulated blockers.

## Set Up a Custom Memory Category

Set up custom memory categories with the Connect REST API.

1. Create the category. Send a `POST` request to `/services/data/v{version}/ssot/agentic/memory-category` with `memoryCategoryName`, `label`, and `decayDurationSeconds`. To create a durable category, set `lifetime` to `DURABLE` and `decayDurationSeconds` to `0`.
2. Create a curation prompt. Send a `POST` request to `/services/data/v{version}/ssot/agentic/memory-category/prompts` with `label`, `dataspaceName`, and `promptContent`. The label can't contain spaces. New prompts are inactive.
3. Associate the prompt with the category, and activate it. Send a `PATCH` request to `/services/data/v{version}/ssot/agentic/memory-category/prompts/{promptId}`. Set `memoryCategory.name` to the category name and `isActive` to `true`.
4. Subscribe agents to the category. Update each agent's registration to add the category to the agent's `memoryCategories` array.

To pause extraction for a category without deleting anything, set `isActive` to `false` on the prompt. To resume, set `isActive` to `true`.

See [Memory Category APIs](https://developer.salesforce.com/docs/data/agentic-memory-context/references/agentic-memory-context-api-ref/agentic-memory-api-memory-category-apis.html) and [Memory Category Prompt APIs](https://developer.salesforce.com/docs/data/agentic-memory-context/references/agentic-memory-context-api-ref/agentic-memory-api-memory-category-prompt-apis.html).

## Considerations

- Each data space supports up to 10 custom categories.
- Category names can contain only letters, numbers, and underscores. A name must start with a letter, can't end with an underscore, and can't contain two consecutive underscores. Names can't start with `sys_`, which is reserved for standard categories.
- Category labels can contain up to 80 characters.
- You can't change a category's name, lifetime, or decay duration after you create it. To change them, delete the category and create a new one. You can update the label and description.
- Custom categories are scoped to individuals. Org-level custom categories aren't supported.
- Creating a category doesn't change extraction behavior. An agent must subscribe to a category before it can read from or write to the category.
- To delete a category, first delete its associated prompt.
- For subscribed agents, the GetContext API returns custom category memories alongside standard memories.

## See Also

- [Memory Extraction](https://developer.salesforce.com/docs/data/agentic-memory-context/guide/agentic-memory-summary-generation.md)
- [Memory Management](https://developer.salesforce.com/docs/data/agentic-memory-context/guide/agentic-memory-memory-management.md)
- [Memory Category APIs](https://developer.salesforce.com/docs/data/agentic-memory-context/references/agentic-memory-context-api-ref/agentic-memory-api-memory-category-apis.html)
- [Memory Category Prompt APIs](https://developer.salesforce.com/docs/data/agentic-memory-context/references/agentic-memory-context-api-ref/agentic-memory-api-memory-category-prompt-apis.html)
