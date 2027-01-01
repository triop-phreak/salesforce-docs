---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e88317ae2bd92f3fdff2b5bd18d89adeb4bfcda5642b748a1bc058389147e393
title: Schedule Appointments for Students
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_schedule_appointments_for_students.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_schedule_appointments_for_students.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7b5c53699e6aa8edcbc1ed45cf06f7e19e6006893db888938140240066c2a2d2
description: Schedule appointments with staff members for students from the account record page.
products:
  - Education
release: "264"
---
# Schedule Appointments for Students

Schedule appointments with staff members for students from the account record page.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Editions Needed"><caption>Editions Needed</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

 
| User Permissions Needed |   |
| --- | --- |
| To to schedule appointments in Education Cloud: | Education Cloud Full Access |

1. Before you schedule an appointment, complete these prerequisites.
    1. Make sure that users have at least Read access to the Resource Assignment Type field on the Success Team object. See [Schedule Appointments with My Appointments Header](https://help.salesforce.com/s/articleView?id=sfdo.ec_schedule_appointments_with_my_appointments_header.htm&release=264.0.0&type=5 "Use the My Appointments Header Lightning web component from Education Cloud to provide an alternative, more efficient workflow to replace the standard workflow for scheduling appointments on your learner portal.").
    2. Add the staff Appointment Scheduling component to your account record page. See [Set Up the Account Record Page](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_account_record_page.htm&release=264.0.0&type=5 "Configure record pages for the Account object in Education Cloud.").
2. On the learner's person account record page, select **Staff Scheduler**. If you don't see Staff Scheduler, click **More**.
    
    ![The location of the Staff Scheduler option on the person account record page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/education_cloud/images/ec_staff_scheduler.png)
3. Under Filters, enter this criteria.
    1. Search for and select the support staff member or team.
    2. Select a topic based on the selected support staff member or team.
    3. Select the channel.
4. Click **Search**.
5. To book a meeting with a staff member, select a time from the list of results. You can sort the list of results to show the earliest available appointments or the staff most recently seen by the learner.
6. Enter any comments and schedule the appointment.