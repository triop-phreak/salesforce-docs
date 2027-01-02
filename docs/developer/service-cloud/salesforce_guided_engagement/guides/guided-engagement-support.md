---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 83b525cf9e2d409049ef70aca35f0de0df83e214d7edd7207c9fa0ab7195e027
title: Supported Apps, Channels, Actions, and Objects in Lightning Flow for Service
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/salesforce_guided_engagement/guides/guided-engagement-support.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-guided-engagement/guide/guided-engagement-support.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 432b0a4c559bd1e1b3d9eb465c2c9296dd915d4165fffacbbd8ed3f294e994fa
products:
  - Service Cloud
---

# Supported Apps, Channels, Actions, and Objects in Lightning Flow for Service

Lightning Flow for Service is supported in Lightning console and standard navigation apps. You can set it up to work with Open CTI for phone integration, including support for unknown callers, and Chat in Lightning Experience for chat integration.

The component can include these types of actions.

- Active screen flows, field service mobile flows, and autolaunched flows

  **note:** Autolaunched flows run in the background without any user input. You can design an autolaunched flow to pause for a time interval or until a condition exists. When an autolaunched flow pauses, we show a message that the flow completed. When the flow resumes, however, it still has work to do.

- Quick actions that are available in the record page layout
- Recommendations that result from applying Next Best Action strategies

We support the Actions & Recommendations component on most Lightning pages, including custom Lightning pages. Custom sharing rules limit support for the component on a few Lightning pages. We don’t support the component on these pages, for example.

- ContentDocuments
- Events
- Knowledge
- Notes
- Scorecard Associations
- Scorecard Metrics
- Tasks

We haven’t validated the component with these objects.

- AiDataset
- AiVisionModel
- CustomPersonAccountChild\_\_p
- CustomPersonChild\_\_p
- CustomPerson\_\_p
- LiveAgentSession
- LiveChatVisitor
- OpportunityLineItem
- OpportunityLineItemSchedule
- OrderItem
- OrderItemTaxLineItem
- ProcessInstanceStep
- ProcessInstanceWorkitem
- ServiceResourceCapacity
- Shift

**See Also**

- [_Salesforce Help_: Salesforce Console in Lightning Experience](https://help.salesforce.com/articleView?id=console_lex_intro.htm)
- [_Salesforce Help_: Salesforce Call Center](https://help.salesforce.com/articleView?id=cti_overview.htm)
- [_Salesforce Help_: Chat](https://help.salesforce.com/articleView?id=live_agent_intro.htm)
