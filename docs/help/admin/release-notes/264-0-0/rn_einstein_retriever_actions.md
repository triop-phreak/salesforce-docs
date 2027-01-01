---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4f0ecb5a5d0a0e744476f05d747b5529fb111f21582e81c3d4d40d87d74c9f2e
title: Ground Agent Answers in Your Data with Retriever Actions (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_einstein_retriever_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_einstein_retriever_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0bf3ae27bfdeb91ddde643d5e9718efcac9ff032f583c3449403e683d152d123
description: Use a retriever as an action directly in a subagent, without a prompt template. Choose any individual retriever created in Data 360 or a retriever created for an express library. Ground your agent in Knowledge, CRM data, Data 360 information, and more. Add multiple retriever actions and tell your agent which one to use for a specific context or question, so it finds the right data source quickly.
products:
  - Cross Cloud
release: "264"
---
# Ground Agent Answers in Your Data with Retriever Actions (Beta)

Use a retriever as an action directly in a subagent, without a prompt template. Choose any individual retriever created in Data 360 or a retriever created for an express library. Ground your agent in Knowledge, CRM data, Data 360 information, and more. Add multiple retriever actions and tell your agent which one to use for a specific context or question, so it finds the right data source quickly.

**Where:** This change applies to Lightning Experience in Enterprise and Unlimited editions with the Einstein for Sales, Einstein for Platform, or Einstein for Service add-on.

**When:** This feature is available on a rolling basis in Salesforce orgs upgraded to Winter '27 starting the week of November 2, 2026. Go to [trust.salesforce.com](https://trust.salesforce.com) for exact dates.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note

Retriever actions are a beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](http://salesforce.com) or a written Unified Pilot Agreement if executed by Customer. Use of this beta service is at the Customer's sole discretion.

**How:** In Agentforce Builder, add a custom retriever action to a subagent. Or, in Agentforce Assets, create a custom retriever action in the asset library. From the Reference Action Type dropdown, select **Retriever**, and then select your retriever. Only individual retrievers or retrievers created for express libraries are shown.

Add one or more retriever actions to your agent, and include instructions that tell the agent which action to use for each context or question.

#### See Also

- [_Salesforce Help_: Create a Custom Action](https://help.salesforce.com/s/articleView?id=ai.agent_actions_custom.htm&type=5&language=en_US)