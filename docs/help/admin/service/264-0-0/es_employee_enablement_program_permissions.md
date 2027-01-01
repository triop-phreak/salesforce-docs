---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9eb6bd2f83ff090d83335fa18c6c19fd38550306dc5e0219066ddcd3651a5481
title: Employee Enablement Program Permission Set Groups, Permission Sets, and Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/es_employee_enablement_program_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.es_employee_enablement_program_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1d86c62ad56a67e0abac94fcdb30699714e677888b870b78f85942bfc51fe43f
description: Employee Enablement Program includes default permission set groups based on team member roles. The permission set groups include default permission sets based on tasks that people in those roles complete. The permission sets include individual user permissions and object permissions.
products:
  - Service Cloud
release: "264"
---
# Employee Enablement Program Permission Set Groups, Permission Sets, and Permissions

Employee Enablement Program includes default permission set groups based on team member roles. The permission set groups include default permission sets based on tasks that people in those roles complete. The permission sets include individual user permissions and object permissions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

## Enablement Admin

The HRServiceWorkspaceUserPSG permission set group includes these default permission sets and permissions for managing programs and accessing in-app guidance.

- Manage Enablement Essentials default permission set—Users can build, assign, track, and take employee enablement programs in Employee Portal. For programs in Lightning Experience, enablement admins can add exercises that reference either existing standard surveys or create new ones. This default permission set uses the Enablement permission set license and includes these permissions.
    - Design and Deliver Enablement Programs
    - Take employee enablement programs
    - Read on Accounts
    - Read on Surveys
    - Create and Read on Survey Invitations, Survey Subjects, and Survey Responses
- To view Employee Enablement Program analytics, you must have sharing access or Enablement permission on the Employee Enablement Program Reports and Employee Enablement Program Dashboards root folders.
- Use Custom Walkthroughs default permission set—Employees can view and complete custom walkthroughs in Lightning Experience. This default permission set uses the Walkthroughs permission set license and includes the Take Custom Walkthroughs permission.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)

Note The Enablement Admin permission set group doesn’t include permissions for creating prompts and walkthroughs outside of employee enablement programs.

## Enablement Resources Manager

The Enablement Resources Manager permission set group includes these default permission sets and permissions for managing in-app guidance outside of employee enablement programs in Lightning Experience.

Manage In-App Guidance default permission set—Users can create, edit, and delete prompts and walkthroughs in Lightning Experience. This default permission set uses the Enablement Resources permission set license and includes these permissions.

- Design and Deliver In-App Guidance
- View All Profiles
- View Roles and Role Hierarchy
- View Setup and Configuration

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)

Note In-app guidance in Lightning Experience can be used only outside of employee enablement programs.

## Enablement User

The EmployeeHubUserPSG permission set group includes these default permission sets and permissions for taking programs and accessing in-app guidance in Lightning Experience.

- Use Enablement Programs default permission set—Users can view and complete employee enablement programs in Employee Portal, including programs that reference surveys. This default permission set uses the Enablement permission set license and includes these permissions.
    - Take Enablement Programs
    - Read on Accounts
    - Read on Surveys
- Use Custom Walkthroughs default permission set—Users can view and complete custom walkthroughs in Lightning Experience. This default permission set uses the Walkthroughs permission set license and includes the Take Custom Walkthroughs permission.

## Employee Enablement Program Community User

The Employee Enablement Program Community User permission set group includes these default permission sets and permissions for taking programs and accessing in-app guidance in Employee Portal.

- Use Partner Enablement Programs default permission set—Users can view and complete employee enablement programs in Employee Portal. This default permission set uses the Enablement permission set license and includes the Take Partner Enablement Programs permission.
- Use In-App Guidance for Partners default permission set—Users can view and complete prompts and walkthroughs in Employee Portal. This default permission set uses the Walkthroughs permission set license and includes the Take In-App Guidance for Partners permission.

## In-App Guidance Manager

No permission set group exists for users who manage in-app guidance for employees, but a default permission set is available.

- Manage In-App Guidance for Partners default permission set—Users can create, edit, and delete prompts and walkthroughs in Employee Portal. This default permission set uses the Enablement Resources permission set license and includes these permissions.
    - Design and Deliver In-App Guidance for Partners
    - Take In-App Guidance for Partners
    - View All Profiles
    - View Roles and Role Hierarchy
    - View Setup and Configuration

#### See Also

- [Assign Permissions to Your Employee Enablement Program Team](https://help.salesforce.com/s/articleView?id=service.es_enablement_setup_assign_perms.htm&language=en_US)
- [Employee Enablement Program Team Roles and Responsibilities](https://help.salesforce.com/s/articleView?id=service.es_employee_enablement_program_roles.htm&language=en_US)
- [Managing Employee Enablement Programs](https://help.salesforce.com/s/articleView?id=service.es_managing_employee_enablement_programs.htm&language=en_US)
- [Permissions for Creating and Accessing In-App Guidance](https://help.salesforce.com/s/articleView?id=sales.customhelp_lex_wt_license.htm&language=en_US)