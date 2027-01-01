---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 48e695bdd78fb667d94505baa6d725838fc40de2283c61078dabeb154eac6bfa
title: Stage Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/stage_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.stage_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 211be8d14de76283e44c34a0b6b5622d114fb2a855b73bbb368980654104e234
description: With Stage Management, you can simplify the implementation of complex business processes with greater visibility and control. Define stage transition criteria, and create a transition plan for each stage of the business process workflow. Use a declarative approach to control parent object stage transitions based on child object criteria, effectively modeling dependent business processes. Your users can have a comprehensive view of the record stage progress by using the Record Stage Overview Lightning web component.
products:
  - Manufacturing
release: "264"
---
# Stage Management

With Stage Management, you can simplify the implementation of complex business processes with greater visibility and control. Define stage transition criteria, and create a transition plan for each stage of the business process workflow. Use a declarative approach to control parent object stage transitions based on child object criteria, effectively modeling dependent business processes. Your users can have a comprehensive view of the record stage progress by using the Record Stage Overview Lightning web component.

- **[Stage Management Editions Permissions](https://help.salesforce.com/s/articleView?id=ind.stage_management_editions_permissions.htm&release=264.0.0&type=5)**  
    Review the supported products and editions for Stage Management. Then learn about how your product handles permissions and how to assign them.
- **[Stage Management Basics](https://help.salesforce.com/s/articleView?id=ind.stage_management_basics.htm&release=264.0.0&type=5)**  
    Use Stage Management to automate and manage business process stages and gain control over the record stage progress.
- **[Considerations for Working with Stage Management](https://help.salesforce.com/s/articleView?id=ind.stage_management_considerations.htm&release=264.0.0&type=5)**  
    Stage Management has limits on conditions and transition plans, along with other limitations to consider when you set up stages and steps.
- **[Enable Stage Management](https://help.salesforce.com/s/articleView?id=ind.stage_management_enable_stage_management.htm&release=264.0.0&type=5)**  
    To create stage definitions for your business processes, enable the Stage Management setting.
- **[Create a Stage Definition](https://help.salesforce.com/s/articleView?id=ind.stage_management_create_stage_definition.htm&release=264.0.0&type=5)**  
    Stage definitions specify the object and field used to configure Stage Management. ‌Stage definitions form the foundation for Stage Management configurations. Create stage definitions for different record types by using templates.
- **[Configure Flexible Stage Progressions using Stage Definition Assignment and Stage Assignment Rule Criteria](https://help.salesforce.com/s/articleView?id=ind.stage_management_definition_asgnment.htm&release=264.0.0&type=5)**  
    Assign different stage definitions to the same object and record type based on rule-based conditions by using stage definition assignments. Customize stages dynamically, tailored to each record’s context. Instead of applying a static set of stages to all records of an object, configure multiple stage journeys and automatically apply the most relevant one using stage assignment criteria.
- **[Experience Cloud Site Access to Record Stage Overview](https://help.salesforce.com/s/articleView?id=ind.stage_management_customize_experience_cloud_page.htm&release=264.0.0&type=5)**  
    Guest users can access the Record Stage Overview component on the Experience Cloud site. Create a permission set that grants read-only access to the objects and assign it to the guest users. Establish sharing rules to make sure these users can access the records and step definitions defined in Stage Management.
- **[View Record Stage Progress with Stage Management](https://help.salesforce.com/s/articleView?id=ind.stage_management_record_stage_overview.htm&release=264.0.0&type=5)**  
    Add the Record Stage Overview Lightning Component to your record page or Experience Cloud Site to make it available to your external users. The component gives your users a comprehensive view of the business process stages and the tasks to be performed. Control who can view steps in the Record Stage Overview component by using permission sets and standard sharing rules.

#### See Also

- [_Salesforce Help:_ Example: Stage Management Plan for Dispute Resolution](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_chargeback_tdm_example_stage_management_plan_initiating_chargeback_reviewing_second_presentment.htm&language=en_US)
- [_Salesforce Help:_ Example: Stage Management Plan for Party Profile](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_example_stage_management_plan_for_party_profile.htm&language=en_US)