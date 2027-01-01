---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 45ddce902d3dba215d86691a3083e336b240f61c6f0f5559d0d4369a8ec6463f
title: Allocations and Limits in Marketing Cloud Next
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_admin_limits_ref.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_limits_ref.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 22c90a46d0e6397862b97ad0d36f8f06f9e895b2c6df01f4c9607f479418a5d1
description: Some features have limits that impact how much of something you can store or how frequently you can do certain tasks.
products:
  - Marketing
release: "264"
---
# Allocations and Limits in Marketing Cloud Next

Some features have limits that impact how much of something you can store or how frequently you can do certain tasks.

[View supported editions](https://help.salesforce.com/s/articleView?id=mktg.mktg_editions.htm&release=264.0.0&type=5 "Marketing Cloud Next is available in Growth and Advanced editions, and requires Salesforce Enterprise or Unlimited editions. Some features are limited by edition or purchased add-on. All functionality is available in Lightning Experience only.").

## Campaigns and Flows

  
| Resource | GROWTH EDITION | ADVANCED EDITION |
| --- | --- | --- |
| Total active flows | 500 simultaneously active flows | 750 simultaneously active flows |
| Total saved flows | 50,000 saved flows | 50,000 saved flows |
| Versions per flow | 50 versions | 50 versions |

## Segments

For more information about limits that apply to segments, see [Data 360 Limits and Guidelines](https://help.salesforce.com/s/articleView?id=data.c360_a_limits_and_guidelines.htm&language=en_US).

To estimate your Data 360 consumption, see [Data 360 Pricing Calculator](https://www.salesforce.com/data/pricing/calculator/).

## Content and Messaging

For the latest information about message credits and rates, review [Multipliers for Salesforce Message Credits](https://www.salesforce.com/marketing/salesforce-message-credits/). This chart shows credits based on a yearly contract, but the total number of credits depends on the actual contract length. You can use credits at any time over the course of your contract.

SMS credits aren't included with any Marketing Cloud Next edition, but can be purchased as an add-on.

  
| Resource | GROWTH EDITION | ADVANCED EDITION |
| --- | --- | --- |
| Salesforce Message Credits - Email | 180,000 credits per year | 360,000 credits per year |
| CMS storage | 10 GB plus 2 GB per user | 10 GB plus 2 GB per user |

## Agentic Content

When limits are met, agentic generation features are turned off for all users in the org and are unavailable in the agentic content workspace UI. Usage limits reset on the first of every month at 12:00 AM in the org's local system time. Unused allocations from the previous month don't carry over. For more information, see [AI Usage Limits for Agentic Content](https://help.salesforce.com/s/articleView?id=mktg.mktg_ac_setup.htm&release=264.0.0&type=5).

To increase generation limits, contact your Salesforce representative to [upgrade to campaign agent](https://www.salesforce.com/marketing/agentic-marketing/ai-marketing-agents/).

  
| Resource | GROWTH EDITION | ADVANCED EDITION |
| --- | --- | --- |
| Content generation | 30 per org per month | 30 per org per month |
| Image generation | 10 per org per month | 10 per org per month |

Any generation or regeneration request of a complete message or part of a message counts as a single content generation. Any new image generation or regeneration request counts as a single image generation.

## Scoring and Data

  
| Resource | GROWTH EDITION | ADVANCED EDITION |
| --- | --- | --- |
| Fit scoring rules | 30 rules | 30 rules |
| Engagement scoring rules | 30 rules | 30 rules |
| Scoring models | 1 model | 2 models |

## Marketing Objects Limits

Additional Marketing Objects storage can be purchased as an add-on.

  
| Resource | GROWTH EDITION | ADVANCED EDITION |
| --- | --- | --- |
| Total Marketing Objects storage | 10 GB | 50 GB |
| Engagement scoring rules | 25 | 100 |

#### See Also

- [_Knowledge Article_: Tips for Managing Data Cloud Credit Consumption](https://help.salesforce.com/s/articleView?id=004633782&type=1&language=en_US)