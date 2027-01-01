---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aff7fad2cbf9a74d73d4236bb740e8c31201c561af10dbd5bb06298a1cccde9b
title: Email
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_email.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_email.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f03c02cca14e6eb57965b6269c9a7782a667c3bac1590807a10836544d5c398e
description: Enhancements include new and updated features for Service Email.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Email

Enhancements include new and updated features for Service Email.

- **[Email Across Languages with Real-Time Translations](https://help.salesforce.com/s/articleView?id=release-notes.rn_email_translation.htm&release=260&type=5)**  
    Let service reps translate Service Email conversations, expanding customer support across languages. A rep can translate an end user’s email into the rep’s language, as well as translate their response into the end user’s language before sending. Previously, a Service Email rep had to speak the same language as an end user in order to assist.
- **[Agent Session Continuity is Improved for Case-Related Email Threads](https://help.salesforce.com/s/articleView?id=release-notes.rn_email_session.htm&release=260&type=5)**  
    An Agentforce Agent session now remains associated with a case and all of its related emails over a three-day period. This preserves crucial information and context variables, such as the variables set by previous actions. Previously, a new session was opened for every inbound email, causing AI to lose conversation history and requiring repeated reinterpretation of earlier interactions.
- **[Inbound Limit for Service Agent Emails is Extended](https://help.salesforce.com/s/articleView?id=release-notes.rn_inbound_limit.htm&release=260&type=5)**  
    Inbound emails handled by the Service agent count against your Agentforce for Service on Email daily transaction limit, which is 5,000 by default. You can ask Salesforce Customer Support to raise this limit. Previously, this checked against the org's single email limit, which is shared with Apex and flow emails.
- **[Email Composer is Modernized with New Button Colors](https://help.salesforce.com/s/articleView?id=release-notes.rn_email_composer.htm&release=260&type=5)**  
    As part of a TinyMCE upgrade, the email composer button icons changed from grey to blue. This brings the composer up to our Salesforce Lightning Design System standards.
- **[Access Email Context with Agentforce Service Agent Variables](https://help.salesforce.com/s/articleView?id=release-notes.rn_email_access_email_context_with_agentforce_service_agent_variables.htm&release=260&type=5)**  
    Use new context variables to pass information from the Service Email Connection directly to your agent. You can reference specific variables in topics and actions for more precise control over your implementation. Admins can now avoid relying on plain text instructions to obtain context.