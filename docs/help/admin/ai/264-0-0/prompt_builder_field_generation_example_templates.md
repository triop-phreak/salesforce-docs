---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0efeef5770bd23bfb72efd86e11bea7d1a9f2d911f85d52b47a4133e80ef0b47
title: Field Generation Example Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/prompt_builder_field_generation_example_templates.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.prompt_builder_field_generation_example_templates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8f2ffe090e4af650ef8634a5ce5c6838d6162204e00a41ef7666bd1870ae465f
description: These example prompt templates cover typical use cases for field generation.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Field Generation Example Templates

These example prompt templates cover typical use cases for field generation.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_important.png)

Important The example templates contain placeholder text for prompt template resources. Before previewing the model’s response to an example template, replace each placeholder with a merge field.

## Draft an Account Description

Prompt Template Type: Field Generation

Object: Account

Object Field: Account Description

This prompt template contains placeholder text for these merge fields.

- `<User.CompanyName__Merge_Field>`
- `<account.Name__Merge_Field>`

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_example.png)

Example

```
You’re a copywriter at <User.CompanyName__Merge_Field> and you need to
create an account description for <account.Name__Merge_Field>.

When I ask you to create the account description, you must strictly follow my instructions below.

Instructions:
"""
Write a description no longer than 500 characters.
"""

Now create the account description.
```

## Summarize Open Cases for an Account

Prompt Template Type: Field Generation

Object: Account

Object Field: Open Case Summary (Custom Field)

This prompt template contains placeholder text for a merge field.

- `<account.Id__Merge_Field>`
- `<Get_Open_Cases_for_Account__Prompt_Flow>`. See [Add Flow Merge Fields Without Data Cloud Objects to a Field Generation Prompt Template](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_add_flow_without_data_cloud_field_gen.htm&release=264.0.0&type=5 "Create and preview an example field generation prompt template that uses a flow without Data Cloud objects.").

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_example.png)

Example

```
You’re a support representative, and you need to create a short summary of all open cases
for account <account.Id__Merge_Field>.
When I ask you to summarize the open cases, you must strictly follow my instructions below.

Instructions:
"""
Summarize the open cases in one paragraph no longer than 500 characters. Mention how many open cases there are and what the case issues are.
Use clear, concise, and straightforward language using the active voice and strictly avoiding the use of filler words and phrases and redundant language. 
Use the following information to write the summary: <Get_Open_Cases_for_Account__Prompt_Flow>. 
Do not attribute any positive or negative traits in the summary.
"""

Now create the summary.
```

## Summarize Account Activity

Prompt Template Type: Field Generation

Object: Account

Object Field: Description

This prompt template contains placeholder text for these merge field.

- `<account.Name__Merge_Field>`
- `<Get_History_For_Account__Prompt_Flow>`

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_example.png)

Example

```
You’re a sales representative who needs to create a short summary of the account history for <account.Name__Merge_Field>. 
When I ask you to summarize the account history, you must strictly follow my instructions below.

Instructions: 
"""
Summarize the account activity history in one paragraph no longer than 1000 characters.
Use clear, concise, and straightforward language using the active voice and strictly avoiding the use of filler words and phrases and redundant language. 
Use the following information to write the summary: <Get_History_For_Account__Prompt_Flow>. 
Do not attribute any positive or negative traits in the summary.
"""

Now create the summary.
```

#### See Also

- [Salesforce AI Use Case Library](https://www.salesforce.com/artificial-intelligence/use-cases/)