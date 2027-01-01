---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6a718036841b11eba150a1a60cf01773ee6603587255b5f21d597ee988f05f33
title: Metering for Agentforce and Generative AI Usage
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/generative_ai_usage_metering_logic.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage_metering_logic.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 22926daa83af74b630c976e0e82954eab13ffa4d2b6c8df4378654b99412553d
description: Generative AI usage for Agentforce features is typically metered and consumes credits.In some cases, when required conditions are met, usage can be unmetered and doesn’t consume credits.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Metering for Agentforce and Generative AI Usage

Generative AI usage for Agentforce features is typically metered and consumes credits.In some cases, when required conditions are met, usage can be unmetered and doesn’t consume credits.

## Unmetered Usage

Usage is unmetered when it meets specific conditions such as to user type, assigned permissions, and the execution context. There are two categories of unmetering.

Use the [AI Agent Generative AI Usage Data Model](https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage_data_model.htm&release=264.0.0&type=5 "Use the AI Agent Generative AI Usage data model object (DMO) to analyze Agentforce and generative AI consumption patterns in Data 360.") to query, view, and monitor and audit your usage. The usage data model captures all generative AI and Agentforce usage including unmetered usage, reason for unmetering and token usage.

- Global Unmetering: Product-agnostic logic based on whether AI usage meets general organizational and user-level conditions.
- Product-Based Unmetering: Applies to a specific list of products when used with designated licenses and permissions.

Key Conditions for Global Unmetering an Agentforce Action or AI feature

- The user must have the Standard user type. See the paragraph below.
- The user must have the Unmetered User-Based AI permission.
- The action or AI feature use must be executed as the current user with the above unmetered permissions, and not as an automated process user or any other identity.
- Unmetered usage is limited to a maximum of 30 LLM calls per minute per user. This limit is not currently technically enforced in the product.

Unmetering AI usage requires, among other conditions, that the user type is Standard. Salesforce admins can't set [user type](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-profile.html#usertype) directly. User type is a read-only attribute on the user profile, and Salesforce sets it automatically based on the base user license on that profile. [Base user licenses](https://help.salesforce.com/s/articleView?id=platform.users_license_types_available.htm&type=5&language=en_US) that result in the Standard user type include, but aren't limited to, Salesforce, Knowledge Only User, and Salesforce Integration. Agentforce licenses, such as Agentforce for Service, don't affect user type because they're add-on licenses layered on top of the base user license. A custom profile keeps the user type of the profile it was cloned from.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note If the feature uses other services like Data 360, credits can be still consumed for those services even if the AI usage is unmetered.

## Unmetering Logic for Global Unmetering

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_important.png)

Important Usage is unmetered only when all conditions specified for the type of AI usage are met, otherwise, it is metered. A type of AI usage or a use case cannot be guaranteed as unmetered by a high-level description alone. The same type of AI usage may be metered or unmetered depending on whether the specific set of conditions are met.

This table lists the conditions and the type of metering for Agentforce features. When AI usage is driven by certain features such as Agentforce Grid, the usage is always metered regardless of the type of AI usage or whether the conditions listed in the table are met.

     
| Type of AI usage | Agent Type | User Type | unmetered User-based AI permission | Agent Action or Prompt Run as current user | metering behavior |
| --- | --- | --- | --- | --- | --- |
| Features that are never metered. For example, certain Trust and Guardrail features. Note:Using additional services, including Data 360, can consume credits. | Not applicable | Not applicable | Not applicable | Not applicable | Unmetered |
| Prompt-based, non-agentic AI usage. For example, a flow running a prompt template. | Not applicable | Standard | Yes | Yes | Unmetered |
| Agentforce Agent Action | Employee Agent | Standard | Yes | Yes | Unmetered |
| Agentforce Agent Action | Sales Coach | Standard | Yes | Yes | Unmetered |
| Agentforce Agent Action | Service Rep Assistant | Standard | Yes | Yes | Unmetered |

## Examples of Metered and Unmetered Scenarios

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_important.png)

Important The list below is to be used only as examples for illustrative purposes. Any use case could be metered or unmetered depending on the use case implementation. For a use case to be unmetered, it must satisfy all of the specific unmetering conditions outlined in the previous section.

  
| Example | Metering status | Reason |
| --- | --- | --- |
| A user clicks a button in the UI to launch a prompt template. | Unmetered | Executed as current user with appropriate permissions. |
| A Flow launches from a record update and runs as the Automated Process User. | Metered | Execution context is not the current user. |
| A Flow launches from a record update and runs as the current user. | Unmetered | Executed as current user with appropriate permissions. |
| Scheduled Apex jobs or batch processes running in the background. | Metered | Automated execution without direct user interaction. |
| An Agentforce agent runs on a schedule to summarize cases. | Metered | Scheduled execution context. |

## Product-Based Unmetering

Generally, when a logged-in user with appropriate permissions interacts with an AI feature or agent, usage of certain features can be unmetered. Product-based unmetering is currently available only with a limited set of Agentforce Add-ons.

- Only specific Agentforce and embedded AI features are unmetered, excluding them from consuming Flex, Conversation, or Einstein Requests. If AI usage triggers underlying services such as Data 360, other credits including Flex Credits are still consumed for such underlying services.
- Unmetered usage is limited to a maximum of 30 Large Language Model (LLM) calls per minute per user. This usage limit isn’t currently technically enforced within the product interface.

## Metered Usage

Usage that does not meet the unmetering conditions consumes either Flex Credits or Einstein Requests. If AI usage triggers services like Data 360, those specific credits are still consumed even if the AI call itself is unmetered.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note If an organization has the ErFlexFungibility, all metered usage is charged as Flex Credits.

#### See Also

- [Configure User Permissions for Unmetered Licenses](https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage_unmetered_considerations.htm&release=264.0.0&type=5 "To enable unmetered AI usage, first assign the appropriate permission set license to the user where available. Create a permission set for the license, and then finally assign the permission to the user.")