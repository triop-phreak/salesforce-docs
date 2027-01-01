---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0791c2b0b29169dfb8cc284cb1d3a6f0743cd8b3623660baf347edd4953b9b63
title: Review Your Registered Third-Party Agents
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/headless_toolkit_app_review_registered_agents.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_review_registered_agents.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 681b8167ae32a5f5d797a497d460cc73c855612256a4158ffd6fe0de53d5fb33
description: Check which third-party agents are registered in your org, how each one authenticates, who works with it, and what it reaches.
products:
  - Salesforce Platform
release: "264"
---
# Review Your Registered Third-Party Agents

Check which third-party agents are registered in your org, how each one authenticates, who works with it, and what it reaches.

Confirm that each agent has an accountable owner, the right users, and a scope that fits its job. In the Headless Toolkit App, Agent Identity brings all your registered agents together in one list. The list shows how each agent authenticates, how many users work with it, which scope limits it, and whether it's active. It also flags agents that aren't scoped, so that you limit what they reach before they act for your users.

## Agent Details

To see an agent's full registration, open the agent from the list. Its details page shows who manages the agent, how it authenticates, its assigned users and scopes, and who last changed it. From the list or the details page, edit, deactivate, or deregister the agent as your needs change. An agent's access never exceeds the access of the user that it works for, and a scope reduces that access further. See [Edit, Deactivate, or Remove an Agent](https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_edit_deactivate_remove_agent.htm&release=264.0.0&type=5 "Keep each registered agent's identity accurate as its job, owner, and users change. Deactivate an agent to pause it while you make changes, or remove agents that your company no longer uses.").