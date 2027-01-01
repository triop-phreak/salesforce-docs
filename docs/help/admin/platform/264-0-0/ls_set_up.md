---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 08fa083ec269c71fbdba34daae91fd40b715ebc823dd361ff02e3b4dec2246e5
title: Manage Business Information in Salesforce Scheduler
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_set_up.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_set_up.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 69e76b91e70145cf29fa3e06c15107db964799cb11ed8b1ff1b0a71eadf55c6f
description: Manage information related to your business and stakeholders, such as service locations, resources, skills, topics, and appointment templates. To use your company’s terminology, change tab names and field names.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Manage Business Information in Salesforce Scheduler

Manage information related to your business and stakeholders, such as service locations, resources, skills, topics, and appointment templates. To use your company’s terminology, change tab names and field names.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_tip.png)

Tip When you’re ready to set up things, go to the [Guidance Center](https://help.salesforce.com/s/articleView?id=platform.admin_guidancecenter_ov.htm&type=5&language=en_US) for personalized help right inside the app. Then, look for Manage Salesforce Scheduler.

1. **[Launch the Salesforce Scheduler Setup App](https://help.salesforce.com/s/articleView?id=platform.ls_assign_ls_setup_app.htm&release=264.0.0&type=5)**  
    The Salesforce Scheduler Setup app provides all the Salesforce Scheduler resources in one place (in the form of object tabs) and makes it easier for administrators to create, configure, and manage those resources. Assign the Salesforce Scheduler Setup app to the user profile of your admin who will create and manage Salesforce Scheduler resources.
2. **[Explore the Salesforce Scheduler Setup Assistant (Optional)](https://help.salesforce.com/s/articleView?id=platform.ls_setup_assistant.htm&release=264.0.0&type=5)**  
    The Salesforce Scheduler Setup app includes a Salesforce Scheduler Setup Assistant tool that you can use to perform key setup tasks, including assigning permission sets, creating appointment resources, and embedding appointment scheduling into leads and referrals, cases, opportunities, and accounts. Alternatively, you can perform these tasks from Setup and object tabs in the Salesforce Scheduler Setup app.
3. **[Configure Related Lists for Salesforce Scheduler Object Page Layouts](https://help.salesforce.com/s/articleView?id=platform.ls_admin_config_related_lists.htm&release=264.0.0&type=5)**  
    Configure related lists for Salesforce Scheduler objects so that Salesforce Scheduler users can easily access more details related to an object record. For example, after you create a service territory, from the Service Territory Members related list, you can assign a service resource to the service territory. And from the Service Territory Work Types related list, you can assign a work type to the service territory.
4. **[Set Up Service Territories in Salesforce Scheduler](https://help.salesforce.com/s/articleView?id=platform.ls_set_up_st.htm&release=264.0.0&type=5)**  
    Create and configure service territories to organize your service resources and ensure that they’re assigned to appointments near their home branch.
5. **[Create Skills in Salesforce Scheduler](https://help.salesforce.com/s/articleView?id=platform.ls_create_skills.htm&release=264.0.0&type=5)**  
    To get started with skills for Salesforce Scheduler, create basic skills in your org. When you assign skills to service resources or mark them as required on work types, you can add details like skill level and duration.
6. **[Set Up Service Resources in Salesforce Scheduler](https://help.salesforce.com/s/articleView?id=platform.ls_set_up_service_resources.htm&release=264.0.0&type=5)**  
    Create service resources to represent your employee attendees.
7. **[Set Up Work Type Groups and Work Types in Salesforce Scheduler](https://help.salesforce.com/s/articleView?id=platform.ls_set_up_wtg_wt.htm&release=264.0.0&type=5)**  
    Streamline appointment scheduling by creating work type groups (appointment topics) and work types (appointment templates).
8. **[How Work Types, Work Type Groups, and Service Territories Work Together](https://help.salesforce.com/s/articleView?id=platform.ls_how_work_types_work_type_groups_and_service_territories_work_together.htm&release=264.0.0&type=5)**  
    Work types are appointment templates that define key parameters, such as appointment duration, preparation and wrap-up buffers, and availability time frame. Work types also map skill requirements for work type groups to ensure that users can create appointments only with service resources who have the necessary skills. A work type links service territories (branch or office locations) to work type groups (appointment topics).
9. **[Customize Default Appointment Types in Salesforce Scheduler](https://help.salesforce.com/s/articleView?id=platform.ls_add_picklist_wt.htm&release=264.0.0&type=5)**  
    Customize the default appointment types that are available when users create appointments in Salesforce Scheduler.
10. **[Change Labels in Flow Screens](https://help.salesforce.com/s/articleView?id=platform.ls_change_labels_in_flow_screens.htm&release=264.0.0&type=5)**  
    To use your company's terminology, change the tab names and field names of Service Resource, Service Territory, Service Appointments, Work Type Group, and Work Type.
11. **[Manage Objects’ Data Translations](https://help.salesforce.com/s/articleView?id=platform.ls_manage_data_translations.htm&release=264.0.0&type=5)**  
    You can manage data translation for Work Type Group, Service Territory, and Service Resource objects. Use data translation to build Scheduler’s appointment booking experience in multiple languages. For example, you can translate the work type group names and their description to Spanish for a customer who uses the website in Spanish to schedule appointments.
12. **[Example of How to Isolate Data Between Partners](https://help.salesforce.com/s/articleView?id=platform.ls_isolate_data_between_partners.htm&release=264.0.0&type=5)**  
    This example shows how to set up partners such that they’re unable to access each other’s data.
13. **[Set Up Payments in Salesforce Scheduler](https://help.salesforce.com/s/articleView?id=platform.ls_set_up_payments.htm&release=264.0.0&type=5)**  
    Streamline appointment bookings with the ability to pay for service appointments. Salesforce Scheduler uses Salesforce Payments to integrate payments into inbound and outbound appointment booking flows.
14. **[Set Up Agentforce for Scheduler](https://help.salesforce.com/s/articleView?id=platform.ls_agentforce_setup.htm&release=264.0.0&type=5)**  
    Agentforce gives you an easy way to manage appointments within Scheduler with natural language interactions.