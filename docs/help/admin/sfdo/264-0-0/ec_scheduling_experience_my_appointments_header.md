---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7b402c2a896ca52fd80d9f910569bce8e7a7091f32c1475f74e6da790fbcdf6f
title: Appointment Scheduling Experience Using My Appointments Header
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_scheduling_experience_my_appointments_header.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_scheduling_experience_my_appointments_header.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4b1a89b24321c67f357e85620fe436860eae8ad3a2a488cedf83a7e042f752c1
description: Learners schedule appointments through your Education Portal. When you add the My Appointments Header to your portal, a student can check whether an advisor is available before selecting their preferred time slot to create the appointment.
products:
  - Education
release: "264"
---
# Appointment Scheduling Experience Using My Appointments Header

Learners schedule appointments through your Education Portal. When you add the My Appointments Header to your portal, a student can check whether an advisor is available before selecting their preferred time slot to create the appointment.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Required Editions"><caption>Required Editions</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

To schedule an appointment, learners click **Schedule Appointment** on your Education Portal.

![Schedule Appointment button in the My Appointments Header Lightning web component on the Education portal.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/education_cloud/images/ec_schedule_appointment.png)

The workflow guides the learner through a series of picklists that help determine the available teams and advisors.

![Schedule Appointment modal with callouts for the Success Team, Advisor, and Topic or Subtopic picklists, and the Check Availability button.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/education_cloud/images/ec_appointment_modal.png)

- This Success Team picklist (1) determines which advisors or teams are available for the student to select. It shows a consolidated list from these sources:
    - Assigned Advisors/Teams—All individuals and teams assigned to the student's active cases, but only if the case's record type is specified on an active Success Team record.
    - Bookable (Unassigned) Teams—Pre-defined teams that have the Can Self Schedule option checked on a Success Team record. A team will only appear here if the student has an active case with the record type specified on that same Success Team record.
- The Advisor picklist (2) shows the individual members of the selected success team. If permitted by Success Team record settings, you can also see a combined availability for all members of the team, and an auto-assign option.
- The Advisor picklist (2) shows the individual members of the selected success team. If permitted by Success Team record settings, you can also see a combined availability for all members of the team, and an auto-assign option.
- The Topic or Subtopic picklist (3) intelligently filters the appointment topics based on who the selected advisor(s) can help with. Search results show up to 4,000 appointment topics.
- The learner clicks **Check Availability** (4) to see if the selected advisors are available for appointments in the next 30 days. Shift records define availability for advisors.

## Topic and Subtopic Filtering Logic

Every topic is associated with at least one advisor role. Use Work Type Groups to define topics and Case Team Roles to define advisor roles.

- The system looks at the advisor's role across all active advising cases. It then shows topics that match that exact role for the assigned advisor.
- When the learner selects **All Members** or **Assign someone to me**, a topic appears in the list if at least one member of the team holds the required role to service that topic.
- The system uses the member's role within the predefined case team to find matching topics for a member of a bookable (unassigned) team.

Every topic is associated with at least one service territory. The topics returned by matching all roles are then filtered based on the service territory of the selected advisor.

- The system looks at the service territories covered by an assigned advisor. Then it shows available topics for those territories.
- When the learner selects **All Members** or **Assign someone to me**, a topic appears in the list if at least one member of the team services a territory for which the topic is available.

Only the topics which are linked to at least one engagement channel are displayed in the picklist.