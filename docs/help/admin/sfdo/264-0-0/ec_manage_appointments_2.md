---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 852be6801505612aceac89d081310344e2a64e6263ba8e79f87ce9bcb9c7746c
title: Appointment Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_manage_appointments_2.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_manage_appointments_2.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9d8d910f491758b886aef33ae8849a3e26e48d4316f2868784823f44c5c3b402
description: Education Cloud provides a central self-service system for managing appointments. Learners have visibility over your staff's availability in any department, based on their configured location and appointment channels. They can view and schedule appointments, and if you set up the virtual appointments feature, they can also join virtually. Your staff can also schedule appointments on behalf of learners from their records. Unifying all departments on a single scheduling tool increases your learners' ability to use all of your services.
products:
  - Education
release: "264"
---
# Appointment Management

Education Cloud provides a central self-service system for managing appointments. Learners have visibility over your staff's availability in any department, based on their configured location and appointment channels. They can view and schedule appointments, and if you set up the virtual appointments feature, they can also join virtually. Your staff can also schedule appointments on behalf of learners from their records. Unifying all departments on a single scheduling tool increases your learners' ability to use all of your services.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Editions Needed"><caption>Editions Needed</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)

Note Starting in March 2023, Salesforce offers Salesforce for Education, which includes integrated platform solutions and managed packages. This article provides information about Education Cloud, a platform solution. For information about managed package products, see [Admissions Connect](https://help.salesforce.com/s/articleview?id=sfdo.admissions_connect.htm), [Education Data Architecture](https://help.salesforce.com/s/articleview?id=sfdo.education_data_architecture.htm), or [Student Success Hub](https://help.salesforce.com/s/articleview?id=sfdo.student_success_hub.htm&type=5). If you're not sure which version your institution uses, check with your Salesforce administrator.

Education Cloud includes an initial 1,000 appointments per month, plus an additional:

- 150 per month per CRM user for the Enterprise Edition.
- 200 per month per CRM user for the Unlimited Edition.

If you need more appointments, contact your account executive.

The Appointment Scheduling data model defines the objects and relationships that power Salesforce Scheduler. Use these objects to configure topics, assign staff, and manage availability. For more information, see [Appointment Scheduling Data Model](https://developer.salesforce.com/docs/platform/data-models/guide/appointment-scheduling.html).

- **[Set Up Salesforce Scheduler for Education Cloud](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_scheduler.htm&release=264.0.0&type=5)**  
    Enable Salesforce Scheduler for Education Cloud, and configure sharing and permissions settings. Then, create the supporting data types for appointment data modeling.
- **[Set Up Your Org for Appointment Topics and Availability in Education Cloud](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_manage_appointment_components.htm&release=264.0.0&type=5)**  
    Get clear guidance at every stage to quickly set up appointment topics, assign staff, and set up their availability. These components significantly reduce the configuration time and potential errors.
- **[Appointment Scheduling](https://help.salesforce.com/s/articleView?id=sfdo.ec_appointment_scheduling.htm&release=264.0.0&type=5)**  
    System administrators have clear guidance at every stage to quickly set up appointment scheduling topics, assign staff, and complete all prerequisite steps.
- **[Manage Advisor Availability](https://help.salesforce.com/s/articleView?id=sfdo.ec_manage_advisor_availability.htm&release=264.0.0&type=5)**  
    Quickly manage your working hours and set vacation or time off for yourself or colleagues. This streamlines scheduling workflows and reduces dependency on administrators.
- **[Manage the Appointment Experience in Education Cloud](https://help.salesforce.com/s/articleView?id=sfdo.ec_manage_appt_exp.htm&release=264.0.0&type=5)**  
    Many staff members and learners prefer the control and convenience of booking their appointments online rather than working through a call center. Configure your Experience site to enable them to find time slots and book appointments on their own, on desktop or mobile.
- **[Set Up Virtual Appointments With AWS Chime](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_virtual_appt_aws.htm&release=264.0.0&type=5)**  
    After you configure Salesforce Scheduler for Education Cloud, set up virtual appointments with Amazon Web Services (AWS) Chime SDK to add audio and video capabilities to the learners' portal.