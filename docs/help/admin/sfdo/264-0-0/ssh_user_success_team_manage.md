---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d8bac52891281d3398da5baa942106fe773e4793d9e84a58145946f969fca08b
title: Manage Success Teams (Support Staff)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ssh_user_success_team_manage.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ssh_user_success_team_manage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 367d67951e82663599a17c46681b93e7bc53f155e6b453937fdb848c3d1704ad
description: Learn how to add and remove people from a student's success team.
products:
  - Nonprofit
  - Education
release: "264"
---
# Manage Success Teams (Support Staff)

Learn how to add and remove people from a student's success team.

- **[What's a Success Team?](https://help.salesforce.com/s/articleView?id=sfdo.ssh_user_success_team_manage.htm&release=264.0.0&type=5)**  
    Everyone who serves in a support role is considered to be part of a student's success team. For students, knowing who to ask for help removes a big barrier to seeking support. For support staff and departments, having visibility into and easy access to other success team members helps you maintain a strong, informed support network for every student.
- **[Add a Success Team Member](https://help.salesforce.com/s/articleView?id=sfdo.ssh_user_success_team_manage.htm&release=264.0.0&type=5)**  
    Add a member or predefined team of support staff to a student's success team.
- **[Considerations for Removing Success Team Members](https://help.salesforce.com/s/articleView?id=sfdo.ssh_user_success_team_manage.htm&release=264.0.0&type=5)**  
    Review some considerations before you remove individual members or predefined teams from a student’s success team.

## What's a Success Team?

Everyone who serves in a support role is considered to be part of a student's success team. For students, knowing who to ask for help removes a big barrier to seeking support. For support staff and departments, having visibility into and easy access to other success team members helps you maintain a strong, informed support network for every student.

Members of a student's success team can be individuals—such as teachers, counselors, academic advisors, and administrators—or predefined teams—such as teams dedicated to chronic absenteeism or college readiness (in K-12) or Career Services or Financial Aid offices (in higher ed).

You play a part in managing the membership of success teams by keeping individual support staff information up-to-date as your students' needs evolve or your school's personnel changes. Your Student Success Hub administrator creates predefined success teams and manages their membership.

Individual success team members are either Users or Contacts.

- Users are involved with day-to-day success planning and represent a student's core of support. Users can log in to Student Success Hub and, in orgs with student users and portals, can schedule appointments with students.
- Contacts are in secondary support roles, such as peer advising, mentoring, or tutoring. They are represented in Student Success Hub, but can't log in to Student Success Hub. In addition, Contacts aren't eligible for certain actions that Users are. For example, you can assign Tasks and Success Plans to a User, but not to a Contact.

Predefined teams of support staff can include both Users and Contacts.

## Add a Success Team Member

Add a member or predefined team of support staff to a student's success team.

1. In Student Success Hub, open the student record.
2. From the **Team** tab, click **Add Member**.
3. Search for and then select a User, Contact, or a predefined team to add as a member.
4. For a User or a Contact, select the Support Team Role (K-12) or Case Team Role (higher ed) that the member fulfills.
5. Save your changes.

The Team related lists on the student record show the names of the team members, their roles, and, if the team member is a User, their title. Using the action menu, you can create Tasks for team members who are Users (but not for members who are Contacts). If you use appointments, the Last Meeting column shows the date of the student's last appointment with the team member.

![The action menu on the Student Success Team related list, showing two options: Create Task and Remove Member](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/student_success_hub/images/ssh_user_success_teams_member_add.png)

## Considerations for Removing Success Team Members

Review some considerations before you remove individual members or predefined teams from a student’s success team.

- When you remove a member from the student's success team, they no longer appear on the Assigned tab of the Scheduling Wizard.
- Removing a predefined team from a success team removes both the team and all of its members.
- When someone belongs to multiple predefined teams on the same success team:
    - They only appear on the Team tab of the student's record under the first predefined team that they were added to. If you remove the other predefined teams that don’t show that member, then that member remains on both of those predefined teams and the success team. In addition, students can still see that support staff member on the Recent tab of the Scheduling Wizard and schedule time with them.
    - To remove them completely from the success team, do so for all of their predefined teams. They then appear on the Recent tab of the Scheduling Wizard as Not Available, and students can't schedule time with them.

### Remove a Success Team Member or Predefined Team

Remove an individual member or a predefined team of support staff from a student's success team.

1. In Student Success Hub, open a student record.
2. Click the **Team** tab.
3. To remove a member, click the action menu for the member, then select **Remove Member**. To remove a predefined team, click **Remove Team**.
4. Click **Yes, Remove**.