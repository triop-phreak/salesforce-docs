---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6bb7eb2ab2ffa6948f1ea4ba7a972917d4e636885e12eeb177625612ee6d9acc
title: Employee Enablement Program Setup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/es_employee_enablement_program_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.es_employee_enablement_program_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f8defe95b7ee122f780b11430b0a0deca791bcbe0ffb6b324a0c567b8be6d7aa
description: Ensure employee success with Employee Enablement Program. Create programs targeted at various employee life events, such as onboarding and promotions. Employees can complete their assigned or self-enrolled enablement programs in Employee Portal. Before your employees can start creating and completing employee enablement programs, you must complete some setup steps. Review Employee Enablement Program roles, and assign appropriate permissions for building and completing programs.
products:
  - Service Cloud
release: "264"
---
# Employee Enablement Program Setup

Ensure employee success with Employee Enablement Program. Create programs targeted at various employee life events, such as onboarding and promotions. Employees can complete their assigned or self-enrolled enablement programs in Employee Portal. Before your employees can start creating and completing employee enablement programs, you must complete some setup steps. Review Employee Enablement Program roles, and assign appropriate permissions for building and completing programs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

- **[Enablement Data Model](https://help.salesforce.com/s/articleView?id=service.es_enablement_data_model.htm&release=264.0.0&type=5)**  
    Enablement objects define programs and exercises. These objects also track progress that employees make through a program and its exercises.
- **[Considerations for Employee Enablement Program](https://help.salesforce.com/s/articleView?id=service.es_employee_enablement_program_setup_considerations.htm&release=264.0.0&type=5)**  
    Review the considerations about Employee Enablement Program.
- **[Employee Enablement Program Team Roles and Responsibilities](https://help.salesforce.com/s/articleView?id=service.es_employee_enablement_program_roles.htm&release=264.0.0&type=5)**  
    Multiple disciplines collaborate to define, build, and track employee enablement programs. Assign permissions appropriately to the employees who can take on these roles.
- **[Employee Enablement Program Permission Set Groups, Permission Sets, and Permissions](https://help.salesforce.com/s/articleView?id=service.es_employee_enablement_program_permissions.htm&release=264.0.0&type=5)**  
    Employee Enablement Program includes default permission set groups based on team member roles. The permission set groups include default permission sets based on tasks that people in those roles complete. The permission sets include individual user permissions and object permissions.
- **[Assign Permissions to Your Employee Enablement Program Team](https://help.salesforce.com/s/articleView?id=service.es_enablement_setup_assign_perms.htm&release=264.0.0&type=5)**  
    Assign permissions to Employee Enablement Program team members and users for managing programs, managing content, and taking programs.
- **[Refresh the Employee Enablement Program Reports and Dashboard](https://help.salesforce.com/s/articleView?id=service.es_enablement_programs_analytics_refresh.htm&release=264.0.0&type=5)**  
    Employee Enablement Program includes prebuilt reports and dashboard for tracking program performance and progress. You can make sure that your Enablement team can access the latest version of prebuilt analytics by refreshing the reports and dashboard in Setup. If your Enablement team has customized any of the prebuilt reports or dashboard, take care that you don’t override those customizations.
- **[Manage Notifications for Employee Enablement Programs](https://help.salesforce.com/s/articleView?id=service.es_employee_enablement_program_notifications.htm&release=264.0.0&type=5)**  
    Help your company’s Employee Enablement Program rollout run smoothly by encouraging employees to take and complete programs on time. Notify employees when a program is assigned or when they self-enroll in a program. Remind employees when they haven’t started taking a program they enrolled in. Nudge users when a program is due soon.
- **[Designing Employee Enablement Programs](https://help.salesforce.com/s/articleView?id=service.es_employee_enablement_program_build_parent.htm&release=264.0.0&type=5)**  
    You can design and assemble your own employee enablement program from start to finish. Add your exercise content and organize your program in Program Builder. Review considerations and guidelines along the way.
- **[Managing Employee Enablement Programs](https://help.salesforce.com/s/articleView?id=service.es_managing_employee_enablement_programs.htm&release=264.0.0&type=5)**  
    Show employee enablement programs to employees in Employee Portal. Work with your site developer to build employee experiences that show employee enablement programs and exercises in Employee Portal.
- **[Launching Employee Enablement Programs](https://help.salesforce.com/s/articleView?id=service.es_enablement_publish_assign_parent.htm&release=264.0.0&type=5)**  
    After you develop programs and measures in a sandbox, deploy them to production. Make employee enablement programs available to employees by publishing programs, assigning programs to employees directly, and sharing programs so employees can self-enroll.
- **[Tracking Employee Enablement Program Progress](https://help.salesforce.com/s/articleView?id=service.es_enablement_analytics.htm&release=264.0.0&type=5)**  
    See how users are performing against an Employee Enablement Program’s exercises. Prebuilt dashboard and reports provide insights to help you analyze how well employee enablement programs are changing behaviors and improving business outcomes.
- **[Maintaining Employee Enablement Programs](https://help.salesforce.com/s/articleView?id=service.es_maintaining_employee_enablement_programs.htm&release=264.0.0&type=5)**  
    To manage the quality of your employee enablement programs over time, you can clone existing programs, remove users, unpublish programs, or edit programs you already published.
- **[Employee Enablement Program Limits](https://help.salesforce.com/s/articleView?id=service.es_employee_enablement_program_limits.htm&release=264.0.0&type=5)**  
    When creating employee enablement programs and making them available to employees, keep limits for programs and enrollment in mind. Employee Enablement Program doesn't support measures.
- **[Supported Languages for Employee Enablement Program](https://help.salesforce.com/s/articleView?id=service.es_employee_enablement_program_languages.htm&release=264.0.0&type=5)**  
    Most features for creating and taking employee enablement programs are available in all languages that Salesforce supports. But some records, content, and other items support only one language.
- **[Team Enablement Programs Tab Setup](https://help.salesforce.com/s/articleView?id=service.es_team_enablement_programs_tab_setup.htm&release=264.0.0&type=5)**  
    Managers track their direct reports' progress in employee enablement programs. For this they need access to the Team Enablement Programs tab of Employee Portal. To make this tab visible to the managers, use a sharing set to grant managers access to their direct reports' account and user records.