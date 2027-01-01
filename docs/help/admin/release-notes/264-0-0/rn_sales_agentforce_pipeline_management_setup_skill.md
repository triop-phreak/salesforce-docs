---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5033ca219379e5fce72ebb3b630d96ae43e38dc35efb64606e1d8860bfa4dd01
title: Set Up Pipeline Management Faster with the Pipeline Management Configuration Skill
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_sales_agentforce_pipeline_management_setup_skill.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sales_agentforce_pipeline_management_setup_skill.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b5deeb11c9fe2367fa298786bba1c38e26b101b49333b907b59b888d4394d2e1
description: A configuration skill for Agentforce Pipeline Management transforms the manual setup navigation with natural-language prompts. Tell the skill which text fields you want configured on opportunities, and it handles the required setup steps for you—getting your sales teams to AI-driven opportunity updates faster. Reps can review and approve suggestions in Pipeline Inspection, or admins can turn on autonomous mode so the agent applies updates on its own.
products:
  - Cross Cloud
release: "264"
---
# Set Up Pipeline Management Faster with the Pipeline Management Configuration Skill

A configuration skill for Agentforce Pipeline Management transforms the manual setup navigation with natural-language prompts. Tell the skill which text fields you want configured on opportunities, and it handles the required setup steps for you—getting your sales teams to AI-driven opportunity updates faster. Reps can review and approve suggestions in Pipeline Inspection, or admins can turn on autonomous mode so the agent applies updates on its own.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions with the Agentforce for Sales add-on, and in Agentforce 1 Sales Edition.

**Who:** Admins need View Setup and Modify Metadata, Manage AI Agents, Manage Agentforce Employee Agents, and Assign Permission Sets permissions to set up the agent. Sales reps who use the agent's suggestions need access to Pipeline Inspection.

**How:** Invoke the `sales-agentforce-pipeline-management-configure` skill from the [public Git repository](https://github.com/forcedotcom/sf-skills/tree/main/skills/sales-agentforce-pipeline-management-configure). Prompt the skill by entering a prompt in your AI coding assistant describing what you want to set up. For example: "Configure Agentforce Pipeline Management for my Sales org for Next Step and Risk fields." The skill walks through the required setup steps and applies the configuration for you.