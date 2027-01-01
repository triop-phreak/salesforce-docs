---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6d623618d5dee7d140a1b54f3cb60050fa19f2fa355467d760d67719953cc1b8
title: DevOps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_deploy.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_deploy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7973295fdc3651f78ef7314762c014e000e09b920f96ed7c9bf4be2b54afc684
description: Salesforce DevOps brings best practices to development teams, empowering developers and builders to collaborate and deliver high-quality applications. By using a repeatable and scalable process aligned with Application Lifecycle Management (ALM) principles, your teams can accelerate innovation.
products:
  - Cross Cloud
release: "264"
---
# DevOps

Salesforce DevOps brings best practices to development teams, empowering developers and builders to collaborate and deliver high-quality applications. By using a repeatable and scalable process aligned with Application Lifecycle Management (ALM) principles, your teams can accelerate innovation.

- **[Deploy Apps to Other Orgs Without Leaving Builder Central](https://help.salesforce.com/s/articleView?id=release-notes.rn_builder_central_deploy_other_orgs.htm&release=264.0.0&type=5)**  
    Deploy your app or agent to another sandbox or to a production org from the same place where you build it. Ask the agent in the chat or use the Publish menu, and Builder Central deploys your published changes without you leaving your org.
- **[Review Previous Deployments in DX Inspector Without Reselecting Components](https://help.salesforce.com/s/articleView?id=release-notes.rn_deployment_review_dx_inspector.htm&release=264.0.0&type=5)**  
    Use Review and Redeploy to open a previous metadata deployment, update its component selections, and redeploy the changes to a target org. DX Inspector retains the components from that deployment, whether it succeeded or failed. Review and Redeploy supports metadata deployments only. It doesn’t support data deployments.
- **[Validate Metadata Changes Through DX Inspector Before Deployment](https://help.salesforce.com/s/articleView?id=release-notes.rn_deployment_validate_dx_inspector.htm&release=264.0.0&type=5)**  
    You can validate changes against a target org without deploying them right away. Identify deployment issues, and then deploy your changes within 10 days of a successful validation without repeating the process. You can select which Apex tests to run as part of the validation. Validate-only deployments support metadata, not configuration data.
- **[Move to Lifecycle Center Without Rebuilding Your DevOps Center Projects (Generally Available)](https://help.salesforce.com/s/articleView?id=release-notes.rn_lifecycle_center_migration_ga.htm&release=264.0.0&type=5)**  
    Move your DevOps Center managed package projects, pipelines, environments, and eligible work items to Lifecycle Center in one automated migration. Rerun the migration any time to move recent changes without duplicating what you already moved.
- **[Save Time by Importing Jira Work Items into Lifecycle Center](https://help.salesforce.com/s/articleView?id=release-notes.rn_lifecycle_center_jira_integration.htm&release=264.0.0&type=5)**  
    Connect your Jira workspace to import Jira work items into Lifecycle Center, removing the need to manually reenter work details. Once connected, search, filter, and bulk-import work items while retaining their original summaries and descriptions. Lifecycle Center creates corresponding work items that maintain a permanent reference back to their original Jira work items, ensuring full traceability between systems.
- **[Manage Change, Releases, and AI Governance in One Place with Lifecycle Center](https://help.salesforce.com/s/articleView?id=release-notes.rn_lifecycle_center_rebrand.htm&release=264.0.0&type=5)**  
    Next Generation DevOps Center is now Lifecycle Center. Bring governance, change and release management, and real-time analytics together in one place to manage your application lifecycle. Your existing projects, pipelines, environments, and work items continue to work as before under the new name.
- **[Govern Coding Agents at Scale with Lifecycle Center Governance (Beta)](https://help.salesforce.com/s/articleView?id=release-notes.rn_lifecycle_center_governance_beta.htm&release=264.0.0&type=5)**  
    Lifecycle Center Governance includes predefined policies organized by category. Policies are defined and managed in Lifecycle Center, then applied to coding agents in Agentforce Vibes. Each policy groups rules that define and monitor coding agent behavior. Each rule maps to enforcements—such as Code Analyzer checks—that apply automatically when enabled. Enable or disable individual rules to tailor enforcement to your org's needs.
- **[Track Agentforce Vibes Usage in DevOps Center with Agentic Development (Developer Preview)](https://help.salesforce.com/s/articleView?id=release-notes.rn_devops_agentic_development.htm&release=264.0.0&type=5)**  
    Use the Agentic Development dashboard to track and analyze Agentforce Vibes data from across your orgs. To access the dashboard, turn on the Analytics tab of DevOps Center. In the latest release of Agentic Development, you can access more granular data on model usage. Also, you can enable Developer-Level Insights (Developer Preview) in DevOps Center to see individual user analytics.
- **[Catch Deployment Errors Early with Validate-Only Deployment](https://help.salesforce.com/s/articleView?id=release-notes.rn_lifecycle_center_validate_only_deployment.htm&release=264.0.0&type=5)**  
    Run a validate-only deployment to find deployment errors, Apex test failures, and code coverage issues before you promote your changes to the target org. Validate-only deployment doesn't modify the target org or merge branches, so you can investigate and fix problems risk-free. When a validation succeeds and stays eligible, complete the promotion within 10 days without rerunning Apex tests.