---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 86a5b93e5fcefc3ac6fabd32171a269c7a573b29f8cd538db7f81e511423c44a
title: Starter Prompts to Try in Builder Central
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/builder_central_starter_prompts.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.builder_central_starter_prompts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 497dac2d48f099d60dc984465d45f4ec172f6bf3ca3d51c6ec3526b7b26c49a4
description: For concrete starting points, try one of these prompts, and then adapt it to your needs.
products:
  - Platform
release: "264"
---
# Starter Prompts to Try in Builder Central

For concrete starting points, try one of these prompts, and then adapt it to your needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Partner Developer</strong> Editions</td></tr></tbody></table>

## Example 1: Self-service Customer Support Portal

To build a portal where customers can look up the status of accounts, orders, and cases, try this prompt.

```
Build a React site where logged-in customers can view their account details, recent orders, and open support Cases in one place, with an embedded agent that can answer questions and create a new Case if needed
.
```

## Example 2: Customer Onboarding App

To build an app that guides customers through setup steps, try this prompt.

```
Build a React app that walks a new customer through onboarding tasks: complete profile, schedule kickoff call, configure settings, and confirm go-live, with a progress bar and the ability for a CSM to mark steps done on the customer's behalf.
```

## Example 3: Customer Support Agent

To build an agent that answers billing questions, manages cases, and escalates to a human when necessary, try this prompt.

```
Create an Agentforce agent that answers customer questions about billing and account status using Knowledge Articles and Case history. If it can't resolve the issue, create a Case with the conversation summary and hand off to a live agent.
```

## Example 4: Churn Risk Alert Agent

To build an agent that flags at-risk accounts and suggests actions to take, try this prompt.

```
Create an Agentforce agent that reviews accounts with declining usage, rising case volume, or a lapsed renewal date, flags them as at-risk, and suggests a save action (check-in call, discount offer, or escalation) for the account owner to take.
```

#### See Also

- [Builder Central Best Practices](https://help.salesforce.com/s/articleView?id=platform.builder_central_describe_app_best_practices.htm&release=264.0.0&type=5 "Get better results from Builder Central: describe what you want clearly, keep your data private, and refine effectively when a result isn't what you want.")
- [Build an App or Agent in Builder Central](https://help.salesforce.com/s/articleView?id=platform.builder_central_build_first_app.htm&release=264.0.0&type=5 "Here's the fastest way to see how Builder Central works. Follow these steps to build, preview, test, and deploy your first app or agent.")