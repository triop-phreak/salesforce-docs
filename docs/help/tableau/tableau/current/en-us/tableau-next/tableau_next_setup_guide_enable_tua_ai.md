---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fc2be19691f42b682b8a76879cc8f5102a6d7ab5d0a617749f83037e01a5d225
title: "Step 4: Enable Tableau Next AI Features"
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/tableau-next/tableau_next_setup_guide_enable_tua_ai.md
canonical_url: https://help.tableau.com/current/tableau-next/en-us/tableau_next_setup_guide_enable_tua_ai.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 19536d0e85f022c2ca3ba08ebf965512872e2a08a5e831260166706643b0adeb
description: "Step 4 of Tableau Next setup: enable Tableau Next AI features and Agentforce for Analytics."
products:
  - Tableau Next
---
[Skip to main content](#main-content)

# Step 4: Enable Tableau Next AI Features

> [!WARNING]
> 
> As of October 14, 2025, Data Cloud has been rebranded to Data 360. During this transition, you may see references to Data Cloud in our application and documentation. While the name is new, the functionality and content remains unchanged.

**Who does this step?** Tableau Next Admin, Slack Admin

**About this step:** While optional, these features are integral to Tableau Next.

## Set up Agentforce for Analytics

**Why:** Agentforce for Analytics includes multiple useful features. Data Pro helps you create and refine calculated fields in Tableau Next. Semantic Model Curation helps you get relationship suggestions and create relationships in Tableau Semantics. Concierge: Analytics Q&A lets you ask questions to explore your data in the Agentforce panel (in a metric details page or in a dashboard view). For a more in-depth overview of Agentforce for Analytics and setup, see [Agentforce for Analytics](https://help.salesforce.com/s/articleView?id=analytics.tua_ai.htm) in Tableau Next help.

This step has four parts.

How to do it

### Activate Agentforce for Analytics

1. From Setup, in the Quick Find box, type `Tableau Next`, and select Tableau Next Features.
2. Turn on Agentforce for Analytics.
3. Turn on agent capabilities:
    
    1. Concierge: Analytics Q&A: Includes the Data Analysis subagent
    2. Data Pro - Semantic Model Creation: Includes the Data Pro - Preparation and Modeling subagent
    3. Inspector: Proactive Alerts: Includes the Data Alert Management subagent

### Create an Agent with the Analytics and Visualization Template

The Tableau Next Admin needs to create this agent only once.

1. Add the permission set to the Tableau Next Admin user.
    
    1. From Setup, in the Quick Find box, type and select Users.
    2. Select a user and click Permission Set Assignments.
    3. Click Edit Assignments.
    4. Select a Tableau Next permission set for that user. For information about Tableau Next permissions sets, see [Assign Data 360 and Tableau Next permission sets to users](https://help.tableau.com/current/tableau-next/en-us/tableau_next_setup_guide_configure_data_cloud.htm#Assign).
    5. Select the Data Cloud Architect permission set and click Add.
    6. Select the Tableau Next Admin permission set and click Add.
    7. Save your work.
2. Create an Analytics and Visualization Agent and add Data Analysis and Semantic Model Curation subagents.
    
    1. From Setup, in the Quick Find box, type Agent, and select Agentforce Agents.
    2. Click New Agent.
    3. Select Create from a Template, select the Analytics and Visualization template, and then click Next.
    4. Review the agent's subagents and actions that come with your template.
    5. Add subagents:
        
        1. Data Analysis: Includes the Analyze Data action
        2. Data Pro - Preparation and Modeling: Includes the Create Calculated Field and Create Semantic Data Model actions
        3. Data Alert Management: Includes the Create Data Alert action
        
        The subagents you’ve added are assigned to your agent and visible on the Subagents panel in Agentforce Builder.
    6. Click Next.
    7. Define your agent's settings, such as [system messages](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_system_messages.htm) and [language settings](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_tone.htm). These settings determine how agents behave and present themselves in conversations.
    8. Select a data source to ground your agent's responses with the Answer Questions with Knowledge action, and then click Create. See [Assign a Data Library to Your Agent](https://help.salesforce.com/s/articleView?id=ai.agent_setup_data_sources.htm) for more information.
    9. Test your agent in Agentforce Builder to confirm that your agent performs as expected and [meets your security standards](https://help.salesforce.com/s/articleView?id=ai.service_agent_secure_actions.htm).
    10. When you're ready, [activate your agent](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_activate_deactivate.htm).
3. Create a new permission set or profile for Agent access.
    
    You can create permission sets or profiles to control which users can access your new Analytics and Visualization agent. If you already have a permission set that will work for the Analytics and Visualization Agent, you don't need to create a new one.
    
    To create a new permission set:
    
    1. From Setup, in the Quick Find box, type and then select Permission Sets.
    2. Click New.
    3. Enter your permission set information.
    4. Add the required permissions and settings to the permission set. For more information, see [Create Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_create.htm) and [Configure Permissions and Access in Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_permissions_access.htm) in Salesforce Help.
4. Give access to the agent.
    
    1. From Setup, in the Quick Find box, type `Agents`, and then select Agentforce Agents.
    2. On the Agentforce Agents Setup page, click the name of your agent to open its Details page.
    3. From the Agent Details page, select the Agent Access tab.
    4. The Agent Access tab appears only for Agentforce Employee agents.
    5. In Permission Sets with Agent Access, click Add.
    6. Search for the permission set you created in the previous step.
    7. Click Add.

The agent is assigned to the selected permission sets. You can now view the updated access in the Agent Access tab.

For more information, see [Manage Employee Agent Access](https://help.salesforce.com/s/articleView?id=ai.agent_manage_aea_access.htm). For the full list of agentic capabilities, including optional semantic layer features, see the Activate Agentforce for Analytics section in [Set Up Agentforce for Analytics](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_agentforce_templates.htm).

With those steps complete, users can Select Agent and choose the new agent from Agentforce in Tableau Next.

![The Einstein Copilot dropdown is open, and the Select Agent menu has Analytics and Visualization highlighted.](/tableau/current/en-us/tableau-next/en-us/Img/tabnext_select_agent.png)

Learn more: [Set up Agentforce for Analytics](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_agentforce_templates.htm)

## Enable Semantics AI

Why: Required for AI-assisted modeling in Tableau Semantics, which includes Create a Calculated Field Action with Agentforce.

How to do it

1. In Tableau Next, click Administration, and then click Settings.
2. On the General page, enable one or more of the following:
    
    - Semantic Built-In AI: This accelerates and streamlines semantic model creation and maintenance.
    - Semantic Model AI Optimization (Beta): This enables automated checks on semantic data models to detect optimization opportunities. This tool surfaces issues with guided resolutions to improve model quality and reliability for AI-powered agents and analytics.
    - Semantic Description Generator (Beta): This drafts descriptions for your semantic model entities with AI. Accurate descriptions boost agent response accuracy. Be sure to review and edit suggestions before saving.
    - Q&A Calibration (Beta): You can access this tool in the Tableau Next menu to test questions in Concierge, and then verify and calibrate results.

## You’re done!

Congratulations! You've configured Tableau Next with powerful Agentic features for analysis in the flow of your work.

_Continue to_ [Step 5: Set up and Manage Slack and Metric Insight Summaries](https://help.tableau.com/current/tableau-next/en-us/tableau_next_setup_guide_slack_insights.htm)

## Resources

- [Set Up Agentforce for Analytics](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_agentforce_templates.htm)
- [Create an Agent from an Agentforce Employee Agent Template](https://help.salesforce.com/s/articleView?id=ai.agent_employee_agent_setup.htm)
- [Create a calculated field with Einstein](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_calc_fields_create_ai.htm)
- [Relationship Suggestions](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_suggest_rel.htm)
- Concierge: Analytics Q&A in Tableau Next [Limitations](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_analytics_qa_limitations.htm) and [Best Practices](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_analytics_qa_bp.htm)
- [Manage Employee Agent Access](https://help.salesforce.com/s/articleView?id=ai.agent_manage_aea_access.htm)