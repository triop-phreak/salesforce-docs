---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e5d5942dc091705fe2e4e58e57ee1943d46c6d924b96856f1a1d36182baa835f
title: DevOps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_devops.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_devops.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7fc934132225e3326b82f6aa96e1a455ccdd7f330add1223489bbed0ede3691f
description: Salesforce DevOps brings best practices to development teams, empowering developers and builders to collaborate and deliver high-quality applications. By using a repeatable and scalable process aligned with Application Lifecycle Management (ALM) principles, your teams can accelerate innovation.
products:
  - Cross Cloud
release: "262"
---
# DevOps

Salesforce DevOps brings best practices to development teams, empowering developers and builders to collaborate and deliver high-quality applications. By using a repeatable and scalable process aligned with Application Lifecycle Management (ALM) principles, your teams can accelerate innovation.

- **[Automate DevOps Center Workflows with Reusable AI Skills](https://help.salesforce.com/s/articleView?id=release-notes.rn_deployment_devops_center_skills.htm&release=262.0.0&type=5)**  
    Use DevOps Center skills to help AI coding tools set up pipelines, manage work items, and promote changes based on your team's standards. Each skill runs the required Git and Salesforce CLI commands, so you can skip describing every step or command. Use the skills in conversational interfaces, IDEs, and headless environments to automate release workflows from end-to-end.
- **[Set Coding Agent Guardrails with DevOps Center Governance (Developer Preview)](https://help.salesforce.com/s/articleView?id=release-notes.rn_deployment_devops_center_governance.htm&release=262.0.0&type=5)**  
    Six predefined policies are available out of the box. They cover critical risks such as SOQL injection, unauthorized data access, destructive commands, and direct deployments to production.
- **[Replace Expired or Refreshed Environments to Maintain Pipeline Integrity](https://help.salesforce.com/s/articleView?id=release-notes.rn_deployment_devops_center_replace_environment.htm&release=262.0.0&type=5)**  
    Connect new sandboxes or scratch orgs to your pipeline when existing environments expire, are deleted, or refresh. DevOps Center automatically restores the complete branch state, including metadata and configuration data. Your new environment stays in sync while stage activities pause to prevent promotion conflicts.
- **[Migrate Your DevOps Center Projects to the Next-Generation Experience (Developer Preview)](https://help.salesforce.com/s/articleView?id=release-notes.rn_deployment_devops_center_migration.htm&release=262.0.0&type=5)**  
    Move your DevOps Center (Managed Package) projects, pipelines, environments, and eligible work items into the next-generation DevOps Center. This automated migration preserves your managed package data, ensuring a smooth transition so that your team can continue releasing changes without interruption. You can run the migration multiple times to capture new data while automatically skipping previously migrated items to prevent duplicates.
- **[Agentforce Skills for DevOps Center Testing](https://help.salesforce.com/s/articleView?id=release-notes.rn_deployment_devops_center_testing_agentforce_skills.htm&release=262.0.0&type=5)**  
    Four new Agentforce skills bring AI-assisted test management directly into your DevOps Center workflow—from configuring providers and quality gates to running suites, analyzing failures, and tracking fixes.
- **[Keep Release Pipelines Moving by Marking Work Items as Never](https://help.salesforce.com/s/articleView?id=release-notes.rn_deployment_devops_center_never_status.htm&release=262.0.0&type=5)**  
    When project plans change or a work item conflicts with another promotion, mark the unpromoted work item as Never. This action removes the work item from the active release path. Keep your projects and pipelines focused on work that can still move forward to reduce dependency issues. If the original task no longer fits the plan, create a work item.
- **[Run Quality Tests at Every DevOps Center Pipeline Stage](https://help.salesforce.com/s/articleView?id=release-notes.rn_deployment_devops_center_testing.htm&release=262.0.0&type=5)**  
    Enforce quality standards on your release changes and minimize production downtime with DevOps Center Testing. Integrated directly into DevOps Center pipelines, DevOps Center Testing evaluates changes before they reach production. Automated test evaluation streamlines application lifecycle management (ALM) by giving your development and quality assurance teams visibility throughout the release cycle, reducing manual effort and improving production stability.
- **[Track Agentforce Vibes Usage with the Agentic Development Dashboard (Developer Preview)](https://help.salesforce.com/s/articleView?id=release-notes.rn_devops_agentic_development.htm&release=262.0.0&type=5)**  
    Now, you can track and analyze Agentforce Vibes data from across your orgs with the Agentic Development dashboard. To access this dashboard, turn on the Analytics tab of DevOps Center. Previously, this data was only available as a CSV file download.