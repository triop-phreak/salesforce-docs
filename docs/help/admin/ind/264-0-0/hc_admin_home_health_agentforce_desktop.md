---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 57e524db2129eaa795cd55c3f86e25d4b5405a779da9bad68b04d32f8762212d
title: Set up Agentforce for Home Health Schedulers and Care Coordinators
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_home_health_agentforce_desktop.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_agentforce_desktop.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 25526b38ad1216f4a745bac4bc85ea5dc39c357ab8eaad441961c9225814d776
description: Set up Agentforce so schedulers and care coordinators can manage the assistive agent capabilities for home healthcare.
products:
  - Health
release: "264"
---
# Set up Agentforce for Home Health Schedulers and Care Coordinators

Set up Agentforce so schedulers and care coordinators can manage the assistive agent capabilities for home healthcare.

**Prerequisites**:

- [Get Your Org Ready to Use Home Health](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_get_your_org_ready.htm&type=5&language=en_US)
- [Get Your Home Health Org Ready to Use Agentforce](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_agentforce_enable.htm&language=en_US&type=5)

- **[Create an Agent for Home Healthcare Management](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_agentforce_topics.htm&release=264.0.0&type=5)**  
    Help your care coordinators use Agentforce for home healthcare by creating an agent based on the Agentforce Employee Agent template. Add the Home Health specific subagents from the asset library to the agent. Apply contextual filters to make sure that the agent uses the right subagent on the Account and Voice Call record pages.
- **[Create an Agent for Home Healthcare Visit Scheduling](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_create_agent_for_home_hlthcr_vst_schd.htm&release=264.0.0&type=5)**  
    Help your schedulers use Agentforce to schedule and manage home healthcare visits by creating an agent based on the Home Healthcare Visit Scheduling template.
- **[Set Up Auto Scheduling for Open-Ended Recurring Visits](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_set_up_auto_scheduling_open_ended_recurring_visits.htm&release=264.0.0&type=5)**  
    Set up auto scheduling so that schedulers can schedule open-ended recurring home visits through the Home Healthcare Visit Scheduling agent. A scheduled batch job automatically schedules the next set of visits when current visits are near completion.
- **[Set Up a Data Library for Home Health](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_agentforce_data_library.htm&release=264.0.0&type=5)**  
    Create a data library with information on home healthcare services and assign the library to your agent. A data library is a trusted data source that personalizes answers and improves your agent’s response accuracy. Agentforce uses the data library as the source and provides patient-centric, real-time recommendations for home healthcare services to care coordinators.
- **[Create a Permission Set for Home Health Agent](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_agentforce_permission_set.htm&release=264.0.0&type=5)**  
    Create a permission set and add permissions for using the agent that you created for Home Health. Assign this permission set to the care coordinators to help them use the agent for home healthcare services.
- **[Set Up Salesforce Voice for Home Health](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_agentforce_service_cloud_voice.htm&release=264.0.0&type=5)**  
    Salesforce Voice (formerly Service Cloud Voice) leverages the power of Amazon Connect telephony to give care coordinators a seamless service experience interacting with patients. Turn on Salesforce Voice and configure a contact center to enable care coordinators to receive voice calls from patients.
- **[Customize the Voice Call Record Page Layout](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_agentforce_voice_call_page.htm&release=264.0.0&type=5)**  
    Improve the user experience of your care coordinators by updating the template of the Voice Call record page to Header and Left Sidebar. This customization shows the voice call transcript on the left panel and helps your care coordinators to easily view the transcript while interacting with an agent in the Agentforce panel on the right.