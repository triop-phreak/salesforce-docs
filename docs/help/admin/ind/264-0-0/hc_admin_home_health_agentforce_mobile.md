---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cb0a8b83bf08c321b4ca2f2e470fe8af162b2143682b738fc00bbe5b12764881
title: Set up Agentforce for Home Health Care Resources
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_home_health_agentforce_mobile.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_agentforce_mobile.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c988544ccef3a2f9487208dcd3bd255e3f5d21119942e64e5d9d747b4587c546
description: Set up Agentforce so care resources can manage the assistive agent capabilities for home healthcare in the Field Service mobile app.
products:
  - Health
release: "264"
---
# Set up Agentforce for Home Health Care Resources

Set up Agentforce so care resources can manage the assistive agent capabilities for home healthcare in the Field Service mobile app.

**Prerequisites**:

- [Get Your Org Ready to Use Home Health](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_get_your_org_ready.htm&type=5&language=en_US)
- [Get Your Home Health Org Ready to Use Agentforce](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_agentforce_enable.htm&language=en_US&type=5)
- Make sure that you have the Einstein Field Service User permission set.
- [Assign these permissions](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&type=5&language=en_US) to your care resources.
    - Einstein Field Service User
    - Home Health Assistive Agent
    - [Configure Unmetered User Based AI Permissions](https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage_unmetered_considerations.htm&language=en_US&type=5) and assign the permission set.

- **[Home Healthcare Visit Summaries](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_agentforce_visit_summary.htm&release=264.0.0&type=5)**  
    Care resources access comprehensive summaries before and after patient visits by using the Field Service mobile app. These summaries improve operational productivity, ensure safe transit, and maintain continuity of care across different resources.
- **[Clone and Activate the Get Home Healthcare Visit Details Flow](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_agentforce_visit_details_flow.htm&release=264.0.0&type=5)**  
    Streamline the preparation and follow-up of home healthcare visits by setting up the Get Home Healthcare Visit Details flow. The flow retrieves home healthcare visit details used to generate the pre-visit and post-visit summaries for care resources. Improve care coordination and visit readiness by cloning the latest version of the flow and activating it.
- **[Configure the Work Order Page Layout for Home Healthcare Visit Summary](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_agentforce_workorder_page.htm&release=264.0.0&type=5)**  
    Add the Pre-Work Brief Prompt Template ID and Post-Work Summary fields to the Work Order page so users can view and manage the pre-visit and post-visit summary respectively.
- **[Configure the Prompt Template and Flow for Home Healthcare Pre-Visit Summary](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_agentforce_previsit_setup.htm&release=264.0.0&type=5)**  
    Equip your care resources with a pre-visit audio briefing that summarizes the patient's history, preferences, and upcoming visit details. Care resources use the Field Service mobile app to listen hands-free and safely absorb critical clinical information while driving to the home visit. Clone, activate, and establish the link between the Generate Home Healthcare Pre-Visit Summary prompt template and the Set Prompt Template for Pre-Visit Home Healthcare Summary flow.
- **[Create an Agent for Home Healthcare Post-Visit Summary](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_agentforce_postvisit_agent.htm&release=264.0.0&type=5)**  
    Create an agent based on the Agentforce Employee Agent template to quickly automate post-visit home healthcare summaries. Complete the setup by integrating the subagent, adding recommended actions, and providing access to care resources. Reduce manual paperwork and accelerate the documentation process by empowering your care team to focus their valuable time on patient care rather than administrative tasks.
- **[Create a Permission Set for Home Healthcare Post-Visit Summary](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_agentforce_permission_set_summary.htm&release=264.0.0&type=5)**  
    Create a permission set and add permissions for using the agent that you created for Home Health post-visit summary. Assign this permission set to the care resources to help them use the agent for generating the post-visit summary.