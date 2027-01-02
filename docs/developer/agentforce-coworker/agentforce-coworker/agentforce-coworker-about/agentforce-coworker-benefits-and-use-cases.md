---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 000a5a71bdedbcce0f241feaf951161fafb4e9ab845069c8856938c5172d60a8
title: Agentforce Coworker Benefits, Use Cases, and Starter Prompts
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/agentforce-coworker/agentforce-coworker/agentforce-coworker-about/agentforce-coworker-benefits-and-use-cases.md
canonical_url: https://developer.salesforce.com/docs/data/agentforce-coworker/guide/agentforce-coworker-benefits-and-use-cases.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e916784c9b9f75505195dd85832a1071abc75e446c01b687d71caea85186b3aa
products:
  - Agentforce
---
# Agentforce Coworker Benefits, Use Cases, and Starter Prompts

See common use cases and how Agentforce Coworker can streamline your work.

## Benefits

Use Agentforce Coworker to:

- **Ask anything, get answers:** Ask any question and get one synthesized answer. No more switching between apps to piece together information.
- **Connect to your data, wherever it lives:** Works immediately with Salesforce CRM. Also make Slack and Data 360 objects searchable.
- **Direct Agentforce Coworker to act on your behalf:** Ask Agentforce Coworker to create or update a record, and it automatically evaluates your permissions, identifies fields for modification, validates picklist entries, and presents a proposed record creation or update for your review.
- **Automatic request routing:** As needed, Agentforce Coworker automatically routes your requests to the right Agentforce agent — your single entry point for getting work done. Delegated agents with customized response formats can return interactive cards. See [Search Agent and Agent Delegation in Agentforce Coworker](https://developer.salesforce.com/docs/data/agentforce-coworker/agentforce-coworker-manage-experience/agentforce-coworker-customize-delegate-agent.md#search-agent-and-agent-delegation-in-agentforce-coworker).
- **Enterprise-grade governance from day one:** Permission-based access control, source-level permissions, automatic data classification, and dynamic data masking keep your data secure and compliant. Learn more about [Einstein Generative AI and Your Data](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_overview.htm&type=5) and [Geo-Aware Routing for Agentforce Coworker](https://developer.salesforce.com/docs/data/agentforce-coworker/guide/agentforce-coworker-geo-residency.md#geo-aware-routing-for-agentforce-coworker).

## Use Cases

Need inspiration on how to use Agentforce Coworker? See these use cases.

### Use Case 1: Unblock a Stalled Opportunity

**Scenario:** Ursa Major Solar has a stalled sales opportunity with a client, Edge Communications. Here's how to use Agentforce Coworker to unblock the opportunity.

1. **Discover:** In Salesforce Lightning, the sales rep asks Agentforce Coworker, "What's going on with Edge Communications?" Agentforce Coworker reveals relevant data from connected sources, showing the deal is at risk due to new pricing concerns in a specific deck.
2. **Research:** To dig deeper, the sales rep asks, "Tell me more about the pricing concerns." Agentforce Coworker details Edge Communications' concerns about ramp-up and training costs, preferring a one-year agreement. It also mentions that a rep from inside sales has an early meeting next week to follow up.
3. **Act:** The sales rep asks Agentforce Coworker for coaching on how to handle the pricing concerns. Agentforce Coworker automatically routes to the Sales Coach Agent, which gives the rep personalized coaching on the opportunity before the meeting.

### Use Case 2: Resolve a Recurring Support Issue

**Scenario:** Ursa Major Solar notices a spike in login-related support tickets. Here's how to use Agentforce Coworker to identify what's causing the login issues and how to resolve them.

1. **Discover:** In the Agentforce Coworker search bar, a service rep types, "What's going on with login issues this week?" Agentforce Coworker explains that there has been a 30% spike in login-related tickets across North America.
2. **Research:** To investigate further, the rep asks, "Have we seen this issue before?" Agentforce Coworker reviews past documents and conversations about login issues and confirms that a similar spike happened last quarter after a configuration update. Agentforce Coworker also provides the relevant Jira ticket and customer email template used previously.
3. **Act:** The rep asks Agentforce Coworker to suggest a resolution. Agentforce Coworker automatically routes to the Sales Support Agent, which searches knowledge articles and past case data and recommends a fix before a new case is logged.

### Use Case 3: Log a Call

**Scenario:** A sales executive wants to update their records and follow up with Ursa Solar after an important pitch meeting. Here's how Agentforce Coworker does that.

**note:** Currently, Agentforce Coworker can update or modify only Salesforce CRM records.

1. **Discover:** A sales executive logs in to their Sales console. In the Agentforce Coworker search bar, they type, "Can you look up my notes from the Ursa Solar meeting?" Agentforce Coworker fetches the meeting details from Google Calendar, the notes in Slack shared by colleagues and the Ursa Solar account, and the opportunity details from CRM.
2. **Prepare:** The executive adds their updates to the opportunity. Then they type, "Prepare a thank you note for Ursa Solar about the meeting, and share the relevant marketing collateral I promised in the meeting." Agentforce Coworker returns with a draft summary and links to all the relevant marketing and product materials from the meeting actions.
3. **Act:** The sales executive now asks Agentforce Coworker to log this call information into CRM and types "Update my call log with meeting details and the response we shared with them." Agentforce Coworker finds the opportunity and the event from CRM, and proposes to create a new task with meeting details. The executive confirms, and Agentforce Coworker logs the call instantly.

## Starter Prompts

For more ideas on how Agentforce Coworker can help you, check out the starter prompts and use cases in
[25 Practical Jobs Organizations are Giving Agentforce Coworker to Complete Right Now](https://www.salesforce.com/blog/agentforce-coworker-practical-jobs/)
