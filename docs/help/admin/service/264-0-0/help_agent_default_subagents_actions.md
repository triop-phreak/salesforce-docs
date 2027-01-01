---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8e0485903ee7211a667ad2ba9f51d52721d0497d0cf0ae5dd450a3413d810f9d
title: Default Subagents and Actions for a Help Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/help_agent_default_subagents_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.help_agent_default_subagents_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 73e8fea24de2ff4e7eaff4521db757c9624dcde39b9fc0cf16079566aa6f758f
description: The Help Agent template includes preconfigured subagents and actions designed to address common customer requests.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Default Subagents and Actions for a Help Agent

The Help Agent template includes preconfigured subagents and actions designed to address common customer requests.

The Help Agent comes with these subagents and actions.

- **Ambiguous Question subagent**. Redirects conversation to relevant topics when the user request is too ambiguous.
    - No actions.
- **Case Management subagent**. Handles customer inquiries and actions related to support cases, including providing case information, updating existing cases, and creating new cases.
    - **Create Case with Enhanced Data action**. Create a case for the customer that's transferred from the AI agent to a service rep. The case includes all information gathered from the customer, a summary of the progress made by the AI agent, a link to the conversation, and any attachments.
    - **Get Cases For Verified Contact action**. Returns a list of cases related to a given Contact ID.
    - **Get Case By Verified Case Number action**. Returns a case associated with a given contact ID and case number.
    - **Add Case Comment action**. Let a customer add a comment to an existing case.
    - **Answer Questions with Knowledge action**. Answers questions about company policies and procedures, troubleshooting steps, or product information.
- **Customer Verification subagent**. Verifies the customer's identity before granting access to sensitive data.
    - **Send Email with Verification Code action**. Sends a generated verification code to the user's email address.
    - **Verify Customer action**. Verifies whether the verification code entered by the user matches the code sent to the user's email address.
- **Escalation with Feedback subagent**. Connects the user with a rep and collects feedback about the AI agent experience before escalating.
    - **Submit Conversation Feedback action**. Records the user's feedback about whether their issue was resolved and returns a success or failure status.
- **Feedback Manager subagent**. Captures the user's feedback indicating if their issue was resolved.
    - **Submit Conversation Feedback action**. Records the user's feedback about whether their issue was resolved and returns a success or failure status.
- **General FAQ subagent**. Helps to answer customer's questions by searching through the knowledge articles and providing information from those articles.
    - **Answer Questions with Knowledge action**. Answers questions about company policies and procedures, troubleshooting steps, or product information. For example: 'What is your return policy?' 'How do I fix an issue?' or 'What features does a product have?'
- **Off Topic subagent**. Redirects the conversation to relevant topics when the user request goes off-topic.
    - No actions.