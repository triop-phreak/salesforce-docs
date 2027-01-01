---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0d18c223fa75aa234e905aae2e47a2baefe90f1ecb94ed2fa21b621cd04629c4
title: Write Effective Brief Criteria
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/executive_briefs_prompt.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.executive_briefs_prompt.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: caed333d4f74db5373f9f1742bcffbc5848c0ec377fa0edcc5a4c6296b742469
description: When you create an Executive Brief, you enter brief criteria as free-form text. This text guides how the brief's narrative summary gets written. This topic gives you tips for writing brief criteria that produces a clear, useful brief.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Write Effective Brief Criteria

When you create an Executive Brief, you enter brief criteria as free-form text. This text guides how the brief's narrative summary gets written. This topic gives you tips for writing brief criteria that produces a clear, useful brief.

## How Brief Criteria Works

Brief criteria isn't a search filter with fixed syntax. Instead, it's an instruction that shapes how each brief's summary gets written for its subscribers. Write it the way you'd explain to a team member: state what you want the summary to focus on and why.

## Tips for Writing Brief Criteria

- **Be specific about focus.** Instead of general guidance such as "summarize sales calls," describe the angle you want, such as "focus on deal blockers and any customer pushback on pricing."
- **Name the audience or use case.** Mentioning who reads the brief helps set the right tone. For example, "Written for a VP of Sales who reviews this weekly to spot deals at risk."
- **Call out what to prioritize.** If certain signals matter more than others, say so directly, such as "prioritize mentions of competitors over general sentiment."
- **Keep it to a few sentences.** Short, direct criteria produce more consistent summaries than long, multi-topic instructions. If you want to cover several distinct angles, consider creating separate briefs instead.
- **Avoid conflicting instructions.** Don't ask for both a high-level summary and a detailed, line-by-line breakdown in the same brief. Pick one level of detail.

## Example Brief Criteria

**Broad brief for a sales rep**: "Summarize the most important deal risks and customer feedback from this team's calls this week. Call out any deal blockers or pricing objections by name."

**Focused brief for a specific insight type**: "Highlight any product feedback from customer calls, including which product was named and the context of the mention."

## What to Check After You Save

After you save a brief, review the first scheduled delivery to confirm the summary reflects the focus you intended. If the brief doesn't match what you expected, revise the brief criteria and save your changes. Updated criteria apply starting with the next scheduled delivery.

#### See Also

- [_Salesforce Help_: Prompt Template Best Practices](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_best_practices.htm&language=en_US)
- [_Salesforce Help_: Ingredients of a Prompt Template](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_template_ingredients.htm&language=en_US)
- [_Salesforce Help_: Organize Complex Prompts](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_organize_complex_prompts.htm&language=en_US)