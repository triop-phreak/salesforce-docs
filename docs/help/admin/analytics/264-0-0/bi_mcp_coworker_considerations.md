---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3299240b71cdbba2a736d2c644b775657172b38a108305e593c4c420b1fe4fa6
title: Considerations and Troubleshooting for CRM Analytics in Coworker
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_mcp_coworker_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_mcp_coworker_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ad2043bcfa5cfc8f00cc335d1b376600210e4438906abec8c45a278f777e0fbd
description: Review the access, security, and billing considerations for asking CRM Analytics questions in Agentforce Coworker, and find fixes for common problems.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Considerations and Troubleshooting for CRM Analytics in Coworker

Review the access, security, and billing considerations for asking CRM Analytics questions in Agentforce Coworker, and find fixes for common problems.

## Important Considerations

- **Read-only access.** The `crma-beta` server provides 10 read-only tools. The agent refuses requests to create, update, delete, run, or schedule anything.
- **Per-user security.** Queries run as the Coworker user, so CRM Analytics field-level security, row-level security, and sharing all apply. The agent can see only the assets that the user can see.
- **Billing.** Calls to CRM Analytics MCP server and Coworker interactions use Flex Credits.

## Troubleshooting

If something doesn't work, consult this table. For the setup steps, see [Set Up Agentforce Coworker to Query CRM Analytics Data (Beta)](https://help.salesforce.com/s/articleView?id=analytics.bi_mcp_coworker_setup.htm&release=264.0.0&type=5 "Turn on CRM Analytics MCP server, and connect it to Agentforce Coworker through a dedicated agent so that your users can ask CRM Analytics questions.").

 
| Issue | Resolution |
| --- | --- |
| Coworker gives a generic answer and never calls CRM Analytics. The agent isn't turned on for Coworker's channel or it's still a draft. | Activate and commit the `crma_mcp` agent, and turn it on for all relevant channels (step 4 in the setup task). |
| The agent can't call the tools or actions return errors. The `crma-beta` server isn't active or it isn't registered in the Agentforce Registry. | Complete steps 1 and 2 in the setup task. The registry must show `analytics.crma-beta` as Active. |
| Results are empty for assets that you know exist. The running user doesn't have CRM Analytics access or sharing for those assets. | Assign the user the CRM Analytics permission set and share the app with them. |
| The agent invents dataset or field names. The agent skipped the discovery-first flow. | Keep the subagent instructions intact. They require `list_datasets`, then `get_dataset` or `get_xmd`, and then `execute_query`. |
| SAQL queries return errors. The query uses the wrong `currentVersionId` or the wrong case for field names. Field names are case-sensitive. | Have the agent run `get_dataset` or `get_xmd` again before it runs `execute_query`. |