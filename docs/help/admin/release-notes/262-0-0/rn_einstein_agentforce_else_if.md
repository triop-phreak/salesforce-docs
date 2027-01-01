---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4e9198b4b9d2173f48fb8be1705319b21aa90d68796c4cdc17007eafd98654aa
title: Cover More Cases in a Condition with Else If Branches
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_einstein_agentforce_else_if.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_einstein_agentforce_else_if.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 65fb41cd35beabc33b30a6529b2903d8dbfdb8b8b25e0be60895f7eb04eaf7a5
description: Guide your agent down unique paths for different cases in a single condition. Previously, you could only add If and Else branches to a condition statement. Now, you also add one or more Else If branches, and the agent follows the first branch that applies.
products:
  - Cross Cloud
release: "262"
---
# Cover More Cases in a Condition with Else If Branches

Guide your agent down unique paths for different cases in a single condition. Previously, you could only add If and Else branches to a condition statement. Now, you also add one or more Else If branches, and the agent follows the first branch that applies.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions with Foundations or Agentforce 1 editions.

**When:** This change is available starting the week of July 13, 2026.

**How:** In Agentforce Builder, open an agent and then select a subagent. In the subagent's reasoning instructions, enter / and select **If/Else (Conditional)**. Add an Else If branch for each case, and an Else branch to catch the cases that none of the branches cover.

![A condition with an If branch, two Else If branches, and an Else branch in Canvas view.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/rn_einstein_agentforce_else_if.png)

#### See Also

- [_Salesforce Help_: Building Agents in Canvas View](https://help.salesforce.com/s/articleView?id=ai.agent_canvas.htm&language=en_US)