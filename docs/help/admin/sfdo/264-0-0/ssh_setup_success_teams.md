---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 18b1a2bdb4c8aeba1300a2c72f7112be4a010b4ee5322d89561d0f6604c874c9
title: Set Up Success Teams
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ssh_setup_success_teams.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_success_teams.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ceb9d752521d0e25dc40f0b1ee8f3f6d63be9f206d5fc649b8d99ee588540ba0
description: Complete these tasks to get success teams up and running in your Student Success Hub org.
products:
  - Nonprofit
  - Education
release: "264"
---
# Set Up Success Teams

Complete these tasks to get success teams up and running in your Student Success Hub org.

- **[Success Teams Release Information](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_success_teams.htm&release=264.0.0&type=5)**  
    Success teams were released with Student Success Hub 1.0, and have been enhanced in subsequent releases.
- **[Set or Verify Object and Field Permissions for Success Teams](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_success_teams.htm&release=264.0.0&type=5)**  
    Success teams leverage the Case, Contact, and User objects. For the required permissions, see these articles.
- **[Configure Sharing Settings for Success Teams](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_success_teams.htm&release=264.0.0&type=5)**  
    Verify your default organization-wide sharing settings for the Case, Contact, and User objects.
- **[Bulk Upload Success Team Data](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_success_teams.htm&release=264.0.0&type=5)**  
    If you want to transfer success team assignments from an external system or upload large numbers of teams and assignments, you can use the Salesforce Bulk API to define success teams. If you're an advanced administrator, integrator, or developer who is proficient with Salesforce APIs and bulk data uploads, define your success teams in CSV or other formats and then use your data loader tool of choice to quickly create success teams.
- **[Customize or Create Case Team Roles](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_success_teams.htm&release=264.0.0&type=5)**  
    Every success team member must have a specific role. Roles determine more than just the type of membership—they determine whether the member has read, write, or no access to student data (notwithstanding access that may be allowed by any sharing rules and the member's profile).
- **[Create Predefined Case Teams](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_success_teams.htm&release=264.0.0&type=5)**  
    If support staff often assign the same set of individuals to a success team, you can create predefined case teams. A predefined case team can be assigned to a success team in a single action, with support roles for each case team member already specified. In orgs with student users and a portal, predefined case teams are also used with unassigned Support Pools. When a predefined case team's membership is updated, the changes are reflected on the success teams and Support Pools that use it, so data stays up-to-date when personnel changes.
- **[Assign Individual Success Team Members](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_success_teams.htm&release=264.0.0&type=5)**  
    After you've defined case team roles, you and your support staff can assign individual Users and Contacts to student success teams.
- **[Assign Predefined Case Teams to Success Teams](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_success_teams.htm&release=264.0.0&type=5)**  
    If you've created predefined case teams, you and your support staff can assign a predefined case team as a member of a success team. This assignment associates both the individual case team members as well as the predefined case team with the Student Record Case. When you make the assignment, you don't have to specify roles for the team members because the roles are specified in the predefined case team itself.

## Success Teams Release Information

Success teams were released with Student Success Hub 1.0, and have been enhanced in subsequent releases.

To get success teams up and running, complete the tasks in this article. Unless otherwise noted at the beginning of the task, all setup tasks are required regardless of the version of Student Success Hub that you originally installed. If you don't know which version you started with, see [Check Your Student Success Hub Version History](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_keep_up_to_date.htm&release=264.0.0&type=5 "Stay informed about Salesforce.org product updates and release schedule.").

## Set or Verify Object and Field Permissions for Success Teams

Success teams leverage the Case, Contact, and User objects. For the required permissions, see these articles.

## Configure Sharing Settings for Success Teams

Verify your default organization-wide sharing settings for the Case, Contact, and User objects.

For details, see [Configure Sharing Settings](https://help.salesforce.com/s/articleView?id=sfdo.ssh_sharing_settings.htm&release=264.0.0&type=5 "Review and edit the org-wide default sharing settings for the objects that Student Success Hub uses.").

## Bulk Upload Success Team Data

If you want to transfer success team assignments from an external system or upload large numbers of teams and assignments, you can use the Salesforce Bulk API to define success teams. If you're an advanced administrator, integrator, or developer who is proficient with Salesforce APIs and bulk data uploads, define your success teams in CSV or other formats and then use your data loader tool of choice to quickly create success teams.

Here's how Salesforce objects correspond to the entities related to success teams, and how you can create them via API.

- **CaseTeamRole**—Create case team roles.
- **CaseTeamMember**—Create a User's or Contact's membership in the success team associated with a specified Case (Student Record). References existing User or Contact records, Case records, and CaseTeamRole records.
- **CaseTeamTemplate**—Create predefined case teams.
- **CaseTeamTemplateMember**—Assign a User or Contact to an existing predefined case team, with a specified CaseTeamRole. References existing User or Contact records, CaseTeamTemplate records, and CaseTeamRole records.
- **CaseTeamTemplateRecord**—Associate a predefined case team with a specified Case. The CaseTeamTemplateMembershipRecord object type references existing CaseTeamTemplate records and Case records.

For reference, here's a diagram of the success team entities.

![Entity relationship diagram showing how User, Contact, and Case make success teams](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/student_success_hub/images/ssh_erd_case.png)

For details on the object fields, relationships, and values, see the [Object Reference for Salesforce and Lightning Platform](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_concepts.htm). For details on creating records, see the [Bulk API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api_asynch.meta/api_asynch/asynch_api_intro.htm) or your data import tool documentation.

## Customize or Create Case Team Roles

Every success team member must have a specific role. Roles determine more than just the type of membership—they determine whether the member has read, write, or no access to student data (notwithstanding access that may be allowed by any sharing rules and the member's profile).

In orgs with student users and a portal, case team roles also determine whether the member is visible to students in the portal, and are used to associate support staff members with the appointment Topics they're available to meet about.

In K-12 orgs, Student Success Hub includes four default case team roles: Counselor, Principal, Social Worker, and Teacher. You can use them as is, rename them, clone them, or create additional custom case team roles that make sense for your school.

In higher ed orgs, create case team roles manually. We recommend you create five roles: Academic, Career, Financial Aid, Health, and Housing.

1. From Setup, search for and then select **Case Team Roles**.
2. (K-12 orgs) Review the default case team roles: Click any Member Role Name or the **Edit** action for any role to change its name or settings.
3. To create a custom case team role, click **New**.
4. Enter a Member Role Name, such as Academic or Career, and specify the role's Case Access to the Student Record Case and related data, if any: Private (user can't access the record), Read Only (user can view the record and add associated records to it but can't edit the record or add notes or attachments), or Read/Write (user can view and edit the record and add associated records, notes, and attachments to it).
5. Save the role and create others as needed.

## Create Predefined Case Teams

If support staff often assign the same set of individuals to a success team, you can create predefined case teams. A predefined case team can be assigned to a success team in a single action, with support roles for each case team member already specified. In orgs with student users and a portal, predefined case teams are also used with unassigned Support Pools. When a predefined case team's membership is updated, the changes are reflected on the success teams and Support Pools that use it, so data stays up-to-date when personnel changes.

In K-12 orgs, Student Success Hub includes a default predefined case team: Student Success Team. You can add team members to this predefined case team and use it for your school, or create your own custom predefined case team.

In higher ed orgs, create your predefined case teams manually.

1. From Setup, search for and then select **Predefined Case Teams**.
2. (K-12 orgs) Click the **Edit** action for the Student Success Team to change its name, description, or members.
3. To create a custom predefined case team, click **New**.
4. Enter a short Team Name. Each predefined case team name must be unique.
5. Optionally, enter a Description.
    
    Both the Team Name and Description are visible in student portals.
6. Select either Users or Contacts as team members, and assign each person a Member Role.
7. If your org has a student portal, select **Visible in Customer Portal** to make team members visible to students in the portal.
8. Save your changes.

## Assign Individual Success Team Members

After you've defined case team roles, you and your support staff can assign individual Users and Contacts to student success teams.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/images/icon_important.png)

Important Orgs using appointments must configure appointment Topics before assigning success team members to students. The three Topic objects—Topic, Role Topic Settings, and User Topic Settings—combine to organize and surface who is available to meet with students on which support topics. Complete the configuration described in [Set Up Appointment Topics](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_appt_topics.htm&release=264.0.0&type=5 "Complete these tasks to get appointment topics up and running in your Student Success Hub org.") and then come back and continue setting up your success teams.

1. In the Student Success Hub app, go to the student's Student Record Case.
2. Go to the Team related list, and then click **Add Member**. You might need to click **More** first.
3. Begin typing the name of the User or Contact to add.
4. Select the User or Contact, then choose the member's Case Team Role.
5. Save your changes.

## Assign Predefined Case Teams to Success Teams

If you've created predefined case teams, you and your support staff can assign a predefined case team as a member of a success team. This assignment associates both the individual case team members as well as the predefined case team with the Student Record Case. When you make the assignment, you don't have to specify roles for the team members because the roles are specified in the predefined case team itself.

1. In the Student Success Hub app, go to the student's Student Record Case.
2. Go to the Team related list, and then click **Add Member**.
3. Begin typing the name of the predefined case team to add.
4. Select the predefined case team.
5. Save your changes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/images/icon_note.png)

Note In addition to manually assigning case teams, you can use Process Builder or flows to automate assignment. For advanced cases, Process Builder can run Apex classes that have [invocable](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_classes_annotation_invocablemethod.htm) methods.