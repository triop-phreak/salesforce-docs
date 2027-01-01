---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6fd7ae87dc093b5da43ebc6cca1770328ca90b17606ba6a927ef3455d4634a94
title: Setup with Agentforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_setup_with_agentforce.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_setup_with_agentforce.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3853a26deb06280f66064e4582ad5bdea9f697b8d1fc716136c86c52ebd9d559
description: Simplify administrative tasks by using the new AI-powered agent in Setup.
products:
  - Cross Cloud
release: "262"
---
# Setup with Agentforce

Simplify administrative tasks by using the new AI-powered agent in Setup.

- **[Simplify and Speed Up Admin Tasks with Setup with Agentforce (Generally Available)](https://help.salesforce.com/s/articleView?id=release-notes.rn_setup_with_agentforce_ga.htm&release=262.0.0&type=5)**  
    Work with an AI agent to complete tasks, manage your Salesforce org, and troubleshoot issues directly in Setup. Setup with Agentforce makes you more productive by streamlining tasks and reducing clicks. Instead of navigating to multiple Setup pages and researching best practices, simply chat with the Setup agent to get guidance and help completing your work. This feature, now generally available, includes improved agent responses and more supported tasks since the initial beta release.
- **[Manage Access to Setup with Agentforce with a Standard Permission Set](https://help.salesforce.com/s/articleView?id=release-notes.rn_setup_with_agentforce_perm_set.htm&release=262.0.0&type=5)**  
    To allow users to enable and use Setup with Agentforce, assign them the Use Setup with Agentforce permission set, which includes the identically named Use Setup with Agentforce user permission. This standard permission set simplifies the configuration process, as you previously were required to create a custom permission set that included this permission.
- **[The Use Setup with Agentforce Permission Is Required for Enablement](https://help.salesforce.com/s/articleView?id=release-notes.rn_setup_with_agentforce_permission.htm&release=262.0.0&type=5)**  
    For easier permissions management, the Use Setup with Agentforce permission is required to turn on Setup with Agentforce. Previously, the Customize Application permission was sufficient to enable Setup with Agentforce, and the Use Setup with Agentforce permission was required only to use the feature.
- **[The Legacy Agent for Setup Can No Longer Be Enabled](https://help.salesforce.com/s/articleView?id=release-notes.rn_setup_with_agentforce_legacy.htm&release=262.0.0&type=5)**  
    Setup with Agentforce (beta) has replaced the Agent for Setup that was previously released in March 2025. Setup with Agentforce supports many more Setup tasks and is updated automatically with new functionality. The Agent for Setup is no longer being updated and can’t be enabled in new Salesforce orgs. For orgs that previously enabled Agent for Setup, the agent is still available, but we recommend that you start using Setup with Agentforce when possible.
- **[View Item Details in an Expanded Agentforce Side Panel](https://help.salesforce.com/s/articleView?id=release-notes.rn_setup_with_agentforce_drill_in.htm&release=262.0.0&type=5)**  
    View full record details without leaving your current Setup page. Instead of opening a new Setup tab, expand the Setup with Agentforce side panel to review details in context. If you need more space to view details, you can open the conversation in a new Setup page.
- **[Get More Org Health and Usage Metrics (Beta)](https://help.salesforce.com/s/articleView?id=release-notes.rn_setup_with_agentforce_health_usage.htm&release=262.0.0&type=5)**  
    With the Org Health and Usage dashboards you can monitor even more of your Salesforce org's health and performance metrics. Track the performance of your Lightning Experience sites and discover how to improve it. Identify custom component errors and review user access health and optimization opportunities. Review and take action on release updates that affect your org.
- **[Manage More Record Access Features in Setup with Agentforce](https://help.salesforce.com/s/articleView?id=release-notes.rn_setup_with_agentforce_more_sharing.htm&release=262.0.0&type=5)**  
    You can now create criteria-based sharing rules on accounts as well as ones that grant access to roles. The agent also provides information on existing sharing sets in your Salesforce org when you ask questions such as “Give me a list of all sharing sets.”
- **[Compare Permissions and Assignments of Users More Easily Using Setup With Agentforce](https://help.salesforce.com/s/articleView?id=release-notes.rn_setup_with_agentforce_compareusers.htm&release=262.0.0&type=5)**  
    You can troubleshoot user access differences faster with enhanced comparison tools in Setup with Agentforce. Compare permissions for any two users, profiles, permission sets, or permission set groups, including object and user permissions. User-to-user comparisons also show differences in permission set groups, permission sets, public groups, and queue assignments. For two users, we support assignment comparison. For all other combinations, we support permission comparison only. The enhanced comparison capabilities provide actionable insights to reduce administrative time spent diagnosing access discrepancies.
- **[Query More Objects in Setup with Agentforce](https://help.salesforce.com/s/articleView?id=release-notes.rn_setup_with_agentforce_objects1.htm&release=262.0.0&type=5)**  
    Use natural language to get information about 18 more Setup objects via the Setup agent, making it faster to audit your org’s settings and understand relationships between different Setup components. For example, ask the Setup agent about connected apps, permission sets, or bot configurations without navigating through multiple Setup pages.
- **[Access More Objects in Setup with Agentforce](https://help.salesforce.com/s/articleView?id=release-notes.rn_setup_with_agentforce_objects2.htm&release=262.0.0&type=5)**  
    Use natural language with the Setup agent to get details on nine more Setup objects.
- **[Start Setup Tasks Faster with the Prompt Library](https://help.salesforce.com/s/articleView?id=release-notes.rn_setup_with_agentforce_prompt_library.htm&release=262.0.0&type=5)**  
    Browse ready-made prompts for Setup areas such as user access, flows, and org health, to quickly start a conversation with the Setup agent. Select a prompt to add it to your conversation instead of writing your own request from scratch, and then send it as-is or customize it first.