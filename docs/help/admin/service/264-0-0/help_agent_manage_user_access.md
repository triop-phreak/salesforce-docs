---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0a61a137b184eb237b7603f7d34545b5f23611e59fdc416d91a73e474e49348b
title: Manage User Access to Help Agents
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/help_agent_manage_user_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.help_agent_manage_user_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b71397f387261286d97e7c2f0f0314e9e35d9bb308d3c01e942cb441eb13091c
description: To build a Help Agent, you must be assigned the Help Agent Configuration permission set license and the corresponding Quick Service Agent Configuration permission set. To turn on Data Cloud, which is a prerequisite for building a Help Agent, you must be assigned the Data Cloud permission set license and the corresponding Data Cloud Architect permission set. The user who turns on Help Agent is automatically assigned both permission set licenses and permission sets.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Manage User Access to Help Agents

To build a Help Agent, you must be assigned the Help Agent Configuration permission set license and the corresponding Quick Service Agent Configuration permission set. To turn on Data Cloud, which is a prerequisite for building a Help Agent, you must be assigned the Data Cloud permission set license and the corresponding Data Cloud Architect permission set. The user who turns on Help Agent is automatically assigned both permission set licenses and permission sets.

You can manage these licenses and permission sets from the Help Agent Salesforce Go page. The page lists the number of assigned and available permission set licenses. If you need more licenses, reach out to your Salesforce account executive.

- **[Determine the Number of Help Agent Configuration Licenses](https://help.salesforce.com/s/articleView?id=service.help_agent_configuration_licenses.htm&release=264.0.0&type=5)**  
    Review the number of available Help Agent Configuration permission set licenses to ensure users can build and configure Help Agents.
- **[Let Users Build Help Agents](https://help.salesforce.com/s/articleView?id=service.help_agent_let_users_build.htm&release=264.0.0&type=5)**  
    By default, only the Salesforce admin can build Help Agents. To let another user build Help Agents and have edit access to the Help Agents tab, assign the Help Agent Configuration permission set license and Quick Service Agent Configuration permission set.
- **[Let Users View Help Agents](https://help.salesforce.com/s/articleView?id=service.help_agent_let_users_view.htm&release=264.0.0&type=5)**  
    To let a user access the Help Agents tab, view agent details, and open related links, assign the View Help Agents permission set. To view resolution analytics, also assign the Data Cloud User permission set.