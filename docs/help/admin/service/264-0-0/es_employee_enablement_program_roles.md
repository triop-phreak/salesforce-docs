---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b43c7a697973c44df9cc79209da925e2617d96acfbcf62baa48c0ad3e346df4d
title: Employee Enablement Program Team Roles and Responsibilities
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/es_employee_enablement_program_roles.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.es_employee_enablement_program_roles.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 93a59cbdb99f1c81b74c0e575c6265e91588d6db8bf7d3692235619028de20a6
description: Multiple disciplines collaborate to define, build, and track employee enablement programs. Assign permissions appropriately to the employees who can take on these roles.
products:
  - Service Cloud
release: "264"
---
# Employee Enablement Program Team Roles and Responsibilities

Multiple disciplines collaborate to define, build, and track employee enablement programs. Assign permissions appropriately to the employees who can take on these roles.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

The complexity of your employee enablement program goals and size of your team determine how these roles work for you. In some cases, one person can fulfill multiple responsibilities. For others, a team of collaborators is needed. Not all of these roles are required to use Employee Enablement Program. But it can be nice to rely on these folks if they’re available.

## Channel Account Manager

This role helps plan content and experiences that support employees, who take programs, prompts, and walkthroughs on Employee Portal. They collaborate with Enablement admins and in-app guidance managers to identify content and activities that contribute to employee success.

This role isn’t required to build employee enablement programs or in-app guidance in Employee Portal, but you can give them permissions as needed.

## Salesforce Admin

This role can access Setup and manage Salesforce data, including these tasks.

- Set up features and customize Salesforce
- Assign permissions for other roles

Permissions for Salesforce admins can vary depending on the task. To find the appropriate permissions needed, search Salesforce Help for the specific task.

## Salesforce Developer

This role can extend Salesforce functionality with custom code that implements company-specific business rules, logic, and workflows. They collaborate with Salesforce admins and other roles to help build custom functionality that supports employee enablement programs.

This role isn’t required to build employee enablement programs, but you can give them permissions as needed.

## Site Developer

This role helps create, publish, and maintain Employee Portal. They use the Employee Enablement Program components and pages in supported site templates to build experiences where employees can take programs, prompts, and walkthroughs.

To ensure that site developers can access the Employee Enablement Program data, assign the Manage Enablement Essentials permission set to these users.

## Enablement Admin

This role leads, implements, and maintains employee enablement programs, including these tasks.

- Create, edit, delete, publish, and unpublish employee enablement programs in Employee Portal.
- Make programs available to employees, either by assigning programs directly or sharing programs so employees can self-enroll.
- View all Employee Enablement Program analytics.
- Customize prebuilt Employee Enablement Program reports and dashboard.
- Create reports and dashboard by using Employee Enablement Program report types.
- Optionally, view and take the programs that they create and maintain.
- View custom walkthroughs in Employee Portal that your company creates for onboarding employees.

Assign the Manage Enablement Essentials permission set to Enablement admins.

## Content Creator or Manager

This role adds and maintains links, surveys, videos, and rich text lessons for exercises in employee enablement programs. In many cases, the same person fulfills both the Enablement admin and content manager roles.

Assign the Content Manager contributor role in the Enablement workspace of the Digital Experiences app.

## Enablement Resources Manager

This role adds and maintains resources related to Employee Enablement Program other than content that employees directly consume as part of programs, such as prompts and walkthroughs in Lightning Experience that guide users through Salesforce features outside of programs.

This role isn’t required to build employee enablement programs in Salesforce. But, if you want to create in-app guidance alongside your programs, assign these permissions to Enablement resource managers.

## In-App Guidance Manager

This role adds and maintains prompts and walkthroughs for employees in Employee Portal, outside of programs.

Assign the Manage In-App Guidance for Partners permission set to these users.

## Enablement User

This role takes published programs that you assign to them or share with them so they can self-enroll. These users are employees who can take programs, prompts, and walkthroughs in Employee Portal.

Assign the Employee Enablement Program Community User permission set license to Enablement users.

#### See Also

- [Employee Enablement Program Permission Set Groups, Permission Sets, and Permissions](https://help.salesforce.com/s/articleView?id=service.es_employee_enablement_program_permissions.htm&language=en_US)
- [Assign Permissions to Your Employee Enablement Program Team](https://help.salesforce.com/s/articleView?id=service.es_enablement_setup_assign_perms.htm&language=en_US)
- [Managing Employee Enablement Programs](https://help.salesforce.com/s/articleView?id=service.es_managing_employee_enablement_programs.htm&language=en_US)
- [Permissions for Creating and Accessing In-App Guidance](https://help.salesforce.com/s/articleView?id=sales.customhelp_lex_wt_license.htm&language=en_US)