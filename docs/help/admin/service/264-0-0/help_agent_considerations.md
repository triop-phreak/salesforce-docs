---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7d9c188eab93acf724ceeeab62250cc272c78005e87b53f5bade6d4fa8295dcc
title: Considerations and Limitations for Help Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/help_agent_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.help_agent_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7346c4fc6a01146af419e066dbbff9b8b034bec2489808489bd853c7d81c903b
description: Review these considerations and limitations before setting up, editing, or activating a Help Agent.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Considerations and Limitations for Help Agent

Review these considerations and limitations before setting up, editing, or activating a Help Agent.

## Considerations for Quick Service Agent Configuration Setup

- You can’t use Quick Service Agent Configuration to set up Help Agent in orgs enabled with Data Cloud One.
- To use Quick Service Agent Configuration in a sandbox, you must [manually set up Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&language=en_US&type=5), and then assign the Data Cloud permission sets to users.

## Considerations for Help Agent Creation and Activation

Sometimes the Help Agent isn’t created or activated. Here are some possible reasons why.

- Agentforce isn’t turned on, or agent services aren’t set up in the org. If either of these issues occur, you might see a generic error. Ask a Salesforce admin to turn on Agentforce or to set up agent services.
- The org doesn’t have an available agent-user license. To free up a license, delete an unused agent, or contact Salesforce Customer Support to request additional licenses.
- The agent-users permission set group is full. Remove a Help Agent from the group or create a new one.
- The org reached its maximum limit for active or total agents. To free up capacity, deactivate or delete an unused agent, or contact Salesforce Customer Support to increase the limit.
- You provided a duplicate or invalid name for the Help Agent. Enter a unique, valid name.
- You edited the agent script and made it invalid. If you edit the agent script and the version has compilation errors, fix the flagged lines, and then try again.

## Considerations for Conversation Escalation

- Before you can route escalated conversations to a rep, assign the reps to the queue. By default, no reps are assigned to the default queue. For details, see [Escalation Path in the Conversation Lifecycle](https://help.salesforce.com/s/articleView?id=service.help_agent_escalation.htm&release=264.0.0&type=5).
- To create a fallback support case, the customer must exist as a contact. If no contact record exists, the case isn't created. For details, see [Escalation Path in the Conversation Lifecycle](https://help.salesforce.com/s/articleView?id=service.help_agent_escalation.htm&release=264.0.0&type=5).
- If the escalation setup doesn’t finish after the agent activates, the agent can still answer customer questions. It just can’t escalate a conversation to a service rep. If needed, you can set up escalation later.

## Considerations for Help Agent Access

- Help Agent comes with default permissions that enable it to do specific tasks. To give the agent access to more features, such as prompt templates, create a custom permission set. Custom permission sets that you assign to the agent user must be associated with the Einstein Agent license and Einstein Agent User profile. For a list of agent features and their required permissions, see [Best Practices for Agent Users](https://help.salesforce.com/s/articleView?id=ai.agent_user.htm&language=en_US&type=5).

## Considerations for Sources

Review these considerations before you import a source.

- Website content
    - The site must be public, be reachable, and use HTTPS. The import fails for pages that require a login, render content using only JavaScript, or have unreachable URLs. If the import fails, try using another public page or upload files instead.
    - Imports for large sites or slow connections can time out or stall, leaving the data library with an incomplete set of pages. If this occurs, try importing the site again.
    - Importing an entire site can fail due to Data Cloud or search-index issues, leaving the agent without complete or updated knowledge. Common causes include reaching the org's search index limit, lacking Data Cloud access, full-site import being unavailable, Data Cloud rejecting the URL, or the import being configured for a different website. Depending on the error message, start over with a different URL or try again.
    - Full-site imports support only one website per setup. To import content from a different URL, start a new import. Multi-site merging into a single data library is not supported.
    - If the user who initiated the import becomes inactive, subsequent updates fail until an active user retries the import.
- File Upload
    - A data library can hold up to 400 MB and up to 1,000 files. The upload accepts PDF, TXT, and HTML. Ignore the message that lists PDF, DOCX, and TXT.
    - Password-protected files aren’t supported.
- Data library provisioning
    - A new data library isn’t available as a knowledge source until provisioning finishes. If provisioning takes longer than usual, try again in a moment. If the library can’t be created, refresh the page and upload files instead.
    - If the retriever action can’t be created, the agent can still use the library through an action that you create in Agentforce Builder.
- Error handling
    - On the Help Agent Home Sources subtab, a failed knowledge or file source shows one data-library error at a time. Resolve that error to see the next one.

## Considerations for Channels

- All channels
    - If the messaging channel is already attached to another queue, agent, or flow, confirming the override detaches those existing connections and attaches this agent instead.
- SMS or WhatsApp channel
    - SMS and WhatsApp require a messaging license. Without it, the channel type stays disabled.
    - Attaching a Help Agent to an SMS or WhatsApp channel fails for these reasons if the channel is modified or deleted before attachment is complete.
        - The channel isn’t an active Enhanced Messaging channel. To resolve, activate an Enhanced Messaging channel in Setup, and then try again.
        - The channel has no fallback queue. Without one, an escalated conversation has nowhere to land if the escalation flow can't route it to a rep. Add a fallback queue to the channel, and then try again.
        - The messaging channel was deleted or can’t be found while you’re attaching it. To resolve, try again. If the channel’s routing changes during the attachment, reload the page and try again.
        - There's no active Help Agent version to attach. To resolve, if you just saved changes, wait a moment and try again. If that doesn’t work, activate the agent version first. Lastly, verify that the agent’s configuration is valid. If the attachment still fails, contact Salesforce Customer Support.
- Voice channel
    - You can’t create a voice channel until Salesforce Voice with Telephony Providers is set up in the org.
- Help Portal channel
    - Creating the help portal can fail because the org is busy with another metadata operation, the site name is invalid or already used, or the platform deploy fails. If the org is busy, try again in a few minutes. If the site name is invalid, fix the name. If creation still fails, try again, and if it continues, contact Salesforce Customer Support. The portal isn’t available until creation succeeds.

## Considerations for Optimization and Analytics

- Optimize can show “This agent version has compilation errors. Fix the errors, then try again” when there’s a script error or during an outage. The product can’t tell these two cases apart. To resolve, fix the flagged lines only when the version actually has compilation errors. If the service is down, editing the script doesn’t restore it and can leave the agent with a broken script. If the failure isn’t a script error, contact Salesforce Customer Support.
- Missing resolution analytics doesn’t change the agent’s answers. It just means that you can’t see how the agent is performing. If the resolution analytics are missing, what to do depends on the cause.
    - If Resolution Analytics was never turned on, turn it on in Setup.
    - If Resolution Analytics is turned on, but the Resolution Analytics page fails to load, reload the page. If it still fails, contact Salesforce Customer Support.
    - If the Help Agent Analytics install fails, turn Agentforce Session Tracing off and back on to retrigger the Agentforce Analytics Foundations data kit installation. See [Set Up Agentforce Session Tracing](https://help.salesforce.com/s/articleView?id=ai.generative_ai_session_trace_setup.htm&language=en_US).

![Agentforce Session Tracing turned on in Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/help_agent/help_agent_session_tracing.png)

#### See Also

- [Considerations for Agentforce Service Agent](https://help.salesforce.com/s/articleView?id=ai.service_agent_considerations.htm&language=en_US)
- [Best Practices for Agent User Permissions](https://help.salesforce.com/s/articleView?id=ai.agent_user.htm&language=en_US)