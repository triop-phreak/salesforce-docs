---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 94c94883c68aa5d18fc5f5d5e607ee5783f10e3f74e7a73be3c83ef9d929e101
title: Define Skills, Preferences, Objectives, and Work Types for Home Health
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_home_health_define_skills_and_work_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_define_skills_and_work_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 451d6cff2ebf1088a475859d9683fcd29477d31876e8e2558d0b8e307d3cc63b
description: Home Health assigns field resources to visits based on patient preferences and the skills required for each type of service. Use the Work Type and Skill objects, and related objects, to record these preferences and skills.
products:
  - Health
release: "264"
---
# Define Skills, Preferences, Objectives, and Work Types for Home Health

Home Health assigns field resources to visits based on patient preferences and the skills required for each type of service. Use the Work Type and Skill objects, and related objects, to record these preferences and skills.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and the Home Health Add-on license</td></tr></tbody></table>

Work Type represents the different types of services offered by your organization, and specifies details about those services. Define skills and preferences in the Skill metadata type, and group them in terms of their type using the Skill Type metadata. Use the Service Resource Skill object to assign skills to service resources and the Skill Requirement object to assign skills to work types.

- **[Define Skills and Skill Types for Home Health](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_define_skills.htm&release=264.0.0&type=5)**  
    Different types of services require different skills from the caregivers who perform them. Additionally, patients often have different preferences for their caregivers. Use the Skills page in Setup to define both caregiver skills and patient preferences.
- **[Add Skills to Home Health Care Resources](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_create_service_resource_skill.htm&release=264.0.0&type=5)**  
    Add skills to care resources by assigning service resource skills from the Related tab of service resources.
- **[Create Work Types for Home Health](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_create_work_type.htm&release=264.0.0&type=5)**  
    Create work type records to represent the different types of home health services that your organization provides. After you create work types, you can relate skills to the work types.
- **[Add Required Skills to Work Types for Home Health](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_create_skill_requirement.htm&release=264.0.0&type=5)**  
    Create service resource skill records to specify which skills are required for the different home health services your organization offers.
- **[Set Up Service Objectives for Home Health](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_service_objective.htm&release=264.0.0&type=5)**  
    Service objectives indicate your scheduling goals and help in efficient resource assignment. First, verify that all required user profiles use the Skill Preference record type and page layout as the default for the Service Objective object. Then, create service objectives for each skill type that you have set up for your home health agency.
- **[Add Service Objectives to Home Health Scheduling Policy](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_service_objective_scheduling_policy.htm&release=264.0.0&type=5)**  
    After you create service objectives for each skill type, add the objectives to Home Health’s default scheduling policy and specify the weight. This configuration helps Home Health to consider the weight defined for each skill and assign the most suitable care resource to patients.