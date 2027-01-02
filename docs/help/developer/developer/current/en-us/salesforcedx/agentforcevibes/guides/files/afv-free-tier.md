---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1b119683e3550fc327c2b44f41456d83a033c259df299497301582ecfeac81eb
title: Build Every Day for Free with Agentforce Vibes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/agentforcevibes/guides/files/afv-free-tier.md
canonical_url: https://developer.salesforce.com/docs/platform/agentforcevibes/guide/afv-free-tier.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 516b7015010274bbceb5dd8ba4c27ac86d9eb0399861ba77880a3c2a9378ecbd
products:
  - Agentforce
---
# Build Every Day for Free with Agentforce Vibes

Daily Free lets you use Agentforce Vibes chat at no additional cost in eligible Salesforce orgs. Everyone in the same org shares up to 60 requests or 1,200,000 tokens per day, whichever limit the org reaches first. The allowance resets daily.

## Check Your Access

Connect Agentforce Vibes to the Salesforce org where you want to use Daily Free. If you can't access it, ask your Salesforce admin to check the org's setup. For supported editions and regions, see [Set Up Agentforce Vibes for Your Org](https://developer.salesforce.com/docs/platform/agentforcevibes/guide/afv-admin-settings.md).

Developer Edition orgs include ongoing Daily Free access for development and experimentation.

## Use the Free Daily Allowance

Eligible chat requests use your org’s daily allowance first. Salesforce makes a model available through Daily Free, including in Developer Edition orgs. See [Billing and Licensing](https://developer.salesforce.com/docs/platform/agentforcevibes/guide/afv-admin-billing.md) for available model.

- **Metered access**: The model selector shows a model as free while your org has free usage left.  
- **Unmetered access**: When your org reaches its daily free limit, Agentforce Vibes continues with the default model for unmetered access.

Each LLM request counts toward the request limit, and the tokens it uses count toward the token limit. A request with large files or a long chat history can use up the token allowance before your org reaches the request limit.

The request and token limits apply at the same time. A request that includes large files or a long chat history can use up the token allowance before your org reaches the request limit.

## Continue After Reaching a Limit

Agentforce Vibes shows a notice when your org reaches the daily limit. What happens next depends on your access.

| Your Access | What Happens When You Reach the Daily Limit |
| :---- | :---- |
| Daily Free only | Chat pauses until the next daily reset. Check the notice for reset details. In Developer Edition, chat resumes automatically after the reset. |
| Metered access | Agentforce Vibes switches to Flex Credits automatically, including for the request that reaches the daily limit. The model selector then shows the available metered model option. |
| Unmetered access | You can continue under your assigned license. Requests to a premium model count against its monthly allowance. |

Check the usage notice before sending another request. In a Salesforce org without paid access, you can view access requirements in the usage notice. Select it to see any missing setup and recheck your access. When you return to chat, your unsent draft is still there.

For details on paid access and model limits, see [Usage and Billing for Agentforce Vibes](https://developer.salesforce.com/docs/platform/agentforcevibes/guide/afv-admin-billing.md).

## Considerations

- If your org reaches the daily limit during a reply, and you don't have the right access to continue, the reply can stop.
