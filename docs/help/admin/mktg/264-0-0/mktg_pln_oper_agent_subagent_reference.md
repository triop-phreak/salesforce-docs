---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a24a19b40fcfa3bb481c41eb42ea4ed4cc9f2c8882e6d815568d84341ee45c77
title: Marketing Planning and Operations Subagent Reference
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_pln_oper_agent_subagent_reference.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_pln_oper_agent_subagent_reference.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6824f1bedffe964297358ac19d4ebe38cced5590a7e71cc37d5b4689f0adce18
description: A subagent defines an agent's range of capabilities for a specific job. Subagents help the agent identify the type of request, determine its scope, make decisions, and perform actions. The Marketing Planning and Operations agent contains standard subagents that create marketing programs and goals and look up your planning hierarchy setup.
products:
  - Marketing
release: "264"
---
# Marketing Planning and Operations Subagent Reference

A subagent defines an agent's range of capabilities for a specific job. Subagents help the agent identify the type of request, determine its scope, make decisions, and perform actions. The Marketing Planning and Operations agent contains standard subagents that create marketing programs and goals and look up your planning hierarchy setup.

- **[Subagent: Goal Hierarchy](https://help.salesforce.com/s/articleView?id=mktg.mktg_pln_oper_agent_subagent_goal_hierarchy.htm&release=264.0.0&type=5)**  
    The Goal Hierarchy subagent creates marketing goals and builds multilevel hierarchies of goals under a marketing program. It links each goal to its parent program or goal as it creates them.
- **[Subagent: Hierarchy Definitions](https://help.salesforce.com/s/articleView?id=mktg.mktg_pln_oper_agent_subagent_hierarchy_definitions.htm&release=264.0.0&type=5)**  
    The Hierarchy Definitions subagent looks up your planning hierarchy setup and the fields that you can set on a program or goal. Use it to select the right group, level, and field values before you create a work.
- **[Subagent: Program Hierarchy](https://help.salesforce.com/s/articleView?id=mktg.mktg_pln_oper_agent_subagent_program_hierarchy.htm&release=264.0.0&type=5)**  
    The Program Hierarchy subagent creates marketing programs and places them in the planning hierarchy. It creates a program at the hierarchy group and level you name, and links new goals to the program as it creates them.