---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: debbd41cb35fb49c3ceb90730af293b0126bdc0198091bd082ca5346aa61e4fb
title: Build and Enhance Agentforce Actions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/genai/agentforce/guides/agentforce/get-started-actions.md
canonical_url: https://developer.salesforce.com/docs/ai/agentforce/guide/get-started-actions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 327a1e63e3fe566271b566625eabe712799b744ba76ca2f5262cf3c8f9cf9a83
products:
  - Agentforce
---
# Build and Enhance Agentforce Actions

Actions are the building blocks that enable your Agentforce agents to perform tasks and interact with data. You can create custom actions to extend your agent's capabilities and enhance the user experience with rich interfaces and detailed responses.

| Feature or API                                                                    | Description                                           | Create Actions | Enhance Actions |
| --------------------------------------------------------------------------------- | ----------------------------------------------------- | -------------- | --------------- |
| [Apex REST Actions](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-apex/agent-apex.md)                                   | Create actions from Apex REST classes                 | Yes            |                 |
| [AuraEnabled Actions](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-auraenabled/agent-auraenabled.md)                   | Create actions from Apex controller methods           | Yes            |                 |
| [Named Query Actions](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-namedquery/agent-namedquery.md)                       | Create custom SOQL queries and expose them as actions | Yes            |                 |
| [Apex Invocable Method Actions](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-invocablemethod/agent-invocablemethod.md) | Create custom actions using Apex InvocableMethod      | Yes            |                 |
| [Lightning Types](https://developer.salesforce.com/docs/ai/agentforce/guide/lightning-types/lightning-types-get-started.md)               | Improve UI for complex inputs and outputs             |                | Yes             |
| [Global Copy](https://developer.salesforce.com/docs/ai/agentforce/guide/global-copy.md)                                                   | Enhance copy functionality in custom components       |                | Yes             |
| [Apex Citations](https://developer.salesforce.com/docs/ai/agentforce/guide/citations.md)                                                  | Extend custom actions with citations                  |                | Yes             |

## Create Actions

- **[Create Actions with Apex REST Agent Actions](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-apex/agent-apex.md)** - Use generative AI to quickly create an OpenAPI document for your Apex REST class and activate the API for use in Agentforce. Deploy the class, the OpenAPI document, and associated metadata to your org's API catalog. Then use Agentforce Builder to create an agent action based on the methods in the class.
- **[Create Actions from Apex Controller Methods](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-auraenabled/agent-auraenabled.md)** - Use generative AI to quickly create an OpenAPI document for your Apex controller methods and activate the API for use in Agentforce. Deploy the class, the OpenAPI document, and associated metadata to your org’s API catalog. Then create an agent action in Agentforce Builder in your org that’s based on methods in the class.
- **[Create Actions from Named Query APIs](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-namedquery/agent-namedquery.md)** - Create custom SOQL queries (named queries) in Setup, and then expose them as agent actions in Agent Creator.
- **[Create Custom Actions Using Apex Invocable Method](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-invocablemethod/agent-invocablemethod.md)** - Create custom actions for your agents using Apex classes with the `@InvocableMethod` annotation. This approach allows you to extend agent capabilities by integrating your custom Apex logic directly into Agentforce.

## Enhance Actions

- **[Enhance the Agent UI with Custom LWCs and Lightning Types](https://developer.salesforce.com/docs/ai/agentforce/guide/lightning-types/lightning-types.md)** - Improve the user interface of custom actions for agents in Lightning Experience. Custom Lightning types are particularly effective for handling complex inputs and outputs.
- **[Provide Global Copy to Action Responses](https://developer.salesforce.com/docs/ai/agentforce/guide/global-copy.md)** - Provide a consistent way for users to copy information from UI components in Agentforce responses, enhancing usability and saving time.
- **[Cite Agent Responses with Apex](https://developer.salesforce.com/docs/ai/agentforce/guide/citations.md)** - Extend custom actions with citations Apex classes. Create inline citations with custom labels for knowledge articles, data from PDF files, and external URLs.

## See Also

- _Salesforce Help_: [Agent Actions](https://help.salesforce.com/s/articleView?id=ai.copilot_actions.htm)
