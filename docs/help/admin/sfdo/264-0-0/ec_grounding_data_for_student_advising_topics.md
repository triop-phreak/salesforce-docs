---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f4e8a8fb09653f401edd6d0e42def3959600ce777608740b59316480b7cd0699
title: Grounding Data for Student Advising Subagents
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_grounding_data_for_student_advising_topics.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_grounding_data_for_student_advising_topics.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d3555091074aac3eb8665187a3977ec9dfe51d9ccf132a1dfbea72f092c30730
description: Create data and knowledge articles that align with the student advising subagents to ground agent responses. The more information available to the agent, the better it performs.
products:
  - Education
release: "264"
---
# Grounding Data for Student Advising Subagents

Create data and knowledge articles that align with the student advising subagents to ground agent responses. The more information available to the agent, the better it performs.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud and the applicable Agentforce add-on license.</td></tr></tbody></table>

Depending on the user's query, the agent:

- Uses the Answer Questions with Knowledge action to find information on campus policy. [Create knowledge articles](https://help.salesforce.com/s/articleView?id=service.knowledge_article_create.htm&language=en_US) on policy guidance to get accurate responses from the agent.
- Uses an Einstein search retriever to find information on campus resources. Ensure that data is available and accessible to the agent through data streams configured for Salesforce objects and external objects as needed.

See Also:

- [Ground Agentforce in Your Data](https://help.salesforce.com/s/articleView?id=ai.agent_parent_data.htm&language=en_US)
- [Create a Knowledge Base with Salesforce Knowledge](https://help.salesforce.com/s/articleView?id=service.knowledge_whatis.htm&language=en_US)
- [Agent Action: Answer Questions with Knowledge](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_answer_questions_with_knowledge.htm&language=en_US)