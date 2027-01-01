---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4d79f9f4508f022ba5b29aa554b93bd60f1ff9fcf674715dbe9a2d8fafd026ae
title: Ground Agent Answers in Your Data with Retriever Actions (Generally Available)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_einstein_retriever_actions_ga.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_einstein_retriever_actions_ga.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 33b218462cbf8fc4283ff0b7226ad578c1e993c7e87ed296c64ff0018025cef4
description: Retriever actions, now generally available, bring a retriever into a subagent as an action, without a prompt template. Choose any individual retriever created in Data 360 or a retriever created for an express library. Ground your agent in Knowledge, CRM data, Data 360 information, and more. Add multiple retriever actions and tell your agent which one to use for a specific context or question, so it finds the right data source quickly.
products:
  - Cross Cloud
release: "264"
---
# Ground Agent Answers in Your Data with Retriever Actions (Generally Available)

Retriever actions, now generally available, bring a retriever into a subagent as an action, without a prompt template. Choose any individual retriever created in Data 360 or a retriever created for an express library. Ground your agent in Knowledge, CRM data, Data 360 information, and more. Add multiple retriever actions and tell your agent which one to use for a specific context or question, so it finds the right data source quickly.

**Where:** This change applies to Lightning Experience in Enterprise and Unlimited editions with the Einstein for Sales, Einstein for Platform, or Einstein for Service add-on.

**When:** This feature is available on a rolling basis in Salesforce orgs upgraded to Winter '27 starting the week of December 14, 2026.

**How:** In Agentforce Builder, add a custom retriever action to a subagent. Or, in Agentforce Assets, create a custom retriever action in the asset library. From the Reference Action Type dropdown, select **Retriever**, and then select your retriever. Only individual retrievers or retrievers created for express libraries are shown.

Add one or more retriever actions to your agent, and include instructions that tell the agent which action to use for each context or question.