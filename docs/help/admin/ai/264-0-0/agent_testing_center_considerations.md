---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b640011d72851b23c1345d47e389697f85c7a516fb717de43d75fed6d3623d80
title: Considerations for Testing Center
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_testing_center_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_testing_center_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a5be31e80b25f0478e1c9a400739218fcf532083898a09dc2e47291dc53bc0d9
description: To use Testing Center, consider supported functionality, usage, limitations and allowances, limits, and other issues.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Considerations for Testing Center

To use Testing Center, consider supported functionality, usage, limitations and allowances, limits, and other issues.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;release=264.0.0&amp;type=5" title="Learn about agent types and default templates for specific clouds and common use cases.">Required add-on licenses vary by agent type.</a></td></tr></tbody></table>

## Testing Center Language and Locale Support

Testing Center supports the languages and locales supported on the Salesforce generative AI platform, as described in [Einstein Generative AI Supported Languages and Locales](https://help.salesforce.com/s/articleView?id=ai.generative_ai_platform_languages.htm&type=5&language=en_US).

## Testing Center Region Support

Testing Center supports the geo-aware models supported on the Salesforce generative AI platform, as described in [Geo-Aware LLM Request Routing on the Einstein Generative AI Platform](https://help.salesforce.com/s/articleView?id=ai.generative_ai_platform_geo_aware_routing.htm&type=5&language=en_US).

## Testing Center and Einstein Requests Usage

As of Summer '26, testing in Agentforce Testing Center is unmetered and doesn't consume Einstein Requests or Flex Credits. Unmetered testing applies to all test types, all agent types, test creation, agent actions from test execution, and result evaluation. Data 360 queries from Agentforce Testing Center are still metered. To learn more about generative AI usage, see [Generative AI Billable Usage Types](https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage.htm&language=en_US).

Only tests that you run from Agentforce Testing Center are unmetered. If you open a test suite in Agentforce Grid and run it there, that consumes Einstein Requests or Flex Credits. To avoid usage charges, run and review your test suites in Agentforce Testing Center.

## Conversation-Level Testing Considerations

- Conversation-level testing doesn't support: Mocked Data, Agentforce Employee Agents, custom scorers, and Generate Test Cases from Knowledge.
- Voice simulated responses are in English only, regardless of the agent's configured language.
- In beta, conversation-level testing supports a maximum of 3 concurrent test suites and 20 turns per conversation. You can generate up to 20 test cases from an LLM or upload up to 1,000 test cases from a CSV file.
- Audio recordings are stored as JSON in org Files. If the file is deleted, audio playback breaks.
- If your agent gets stuck in an authentication or verification loop, specify bypass details in the topic instructions and test objective.
- Escalation isn't supported. If an escalation is triggered during a conversation-level test, the conversation ends with "User requested transfer to agent."