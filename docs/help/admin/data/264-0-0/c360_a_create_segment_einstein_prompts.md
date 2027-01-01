---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b03ef03266a06a47041c8c6ad94cc0186c1ad5d692478ca00213174c1692dcdf
title: How to Write a Good Prompt for Einstein Segments in Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_create_segment_einstein_prompts.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_create_segment_einstein_prompts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 856d0a87ec2a5a2deda6c558e21bb1519779e09fe5dcf7e7d27bbc6d9b2e1488
description: When creating a segment, use certain formats and language to get the best results possible. Provide descriptive names for data model objects (DMOs) and attributes to ensure that generative AI can understand them. OpenAI was trained on data that leans toward the United States, which influences Einstein’s responses. If you require a specific country, enter the name of the country in the prompt.
products:
  - Data 360
release: "264"
---
# How to Write a Good Prompt for Einstein Segments in Data 360

When creating a segment, use certain formats and language to get the best results possible. Provide descriptive names for data model objects (DMOs) and attributes to ensure that generative AI can understand them. OpenAI was trained on data that leans toward the United States, which influences Einstein’s responses. If you require a specific country, enter the name of the country in the prompt.

## Writing Good Prompts

Here are some examples to help you improve your results. The generative AI model isn’t always consistent when answering requests, so you might get different results when entering the same prompt.

  
| Best Practice | Not Recommended Prompt | Recommended Prompt |
| --- | --- | --- |
| Use custom field names in the prompt. | Create a segment of all Northern Trail Customers | Create a segment of all Brand="Northern Trail" customers |
| Make the prompt specific, not general. | Customers who live in the UK | Customers who live in the UK who engaged with my product in the past 60 days |
| When requesting brand data, specify it. | Customers who engaged with my website | Customers who engaged with the website "mywebsite.com" |
| Use “and” instead of commas. | Customers who like running, cycling, swimming | Customers who like running and cycling and swimming |
| Don’t use one-word prompts. | Fishermen | Customers who enjoy fishing |
| Be explicit, not implicit. | Top customers | 10% highest paying customers |
| Avoid complex date filters | Customers with cases closed in the last week of every month | Customers with cases that closed this past month |

## Supported Operators

When you write a prompt, enter accurate descriptive text. Use these operators to specify information. When writing prompts, you can’t use the OR and Exclude operators.

Text

- Equal
- Not Equal
- In
- Not In
- Has Value
- Has No Value

Numbers

- Equal
- Not Equal
- Less Than
- Less Than Or Equal
- Greater Than
- Greater Than Or Equal
- Between
- Has Value
- Has No Value
- Is Not Between

Dates

- Is Anniversary Of
- Is Not Anniversary Of
- Day Of Month
- Is Yesterday
- Is Today
- Is Tomorrow
- Before Day Of Month
- After Day Of Month
- Not Day Of Month
- Day of Week
- Equal
- Between
- Month Of Year