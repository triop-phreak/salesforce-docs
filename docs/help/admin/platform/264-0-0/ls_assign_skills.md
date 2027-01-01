---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8e2bcc59395aae83ba77e7f102c81ed4df18f93cc272fb561b2d33594e7ef685
title: Assign Skills to Service Resources in Salesforce Scheduler
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_assign_skills.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_assign_skills.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7b55e6b5d8174403c7841039df18b71b6a66e5a619116683bf8e9ad1933a2227
description: Assign skills to service resources to indicate their areas of expertise. Service resources are assigned appointments based on their skills.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Assign Skills to Service Resources in Salesforce Scheduler

Assign skills to service resources to indicate their areas of expertise. Service resources are assigned appointments based on their skills.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

1. On a service resource record page, click **Assign Skills**.
2. Select one or more skills.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_important.png)
    
    Important Ensure that you select all the necessary skills. A service resource can be assigned to an appointment only if the resource has all the skills that are required for the work type associated with that appointment.
3. Click **Next**.
4. Enter a skill level from 0 through 99.99 based on how your business measures skill level.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_important.png)
    
    Important Omni-Channel doesn’t consider a skill value beyond 10. If you use the same resource for Salesforce Scheduler and Omni-Channel, then specify a value less than 10 for skills that are common to both products.
5. Enter a start date.
6. Save your changes.
    
    The assigned skills now appear in the Skills related list tab on the service resource record page.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_tip.png)

Tip To track a service resource’s skills easily, upload photos of licenses and certifications in the Files related list on the service resource record page.

#### See Also

- [Select Scheduling Policy Rules to Enforce](https://help.salesforce.com/s/articleView?id=platform.ls_scheduling_policies_in_flows.htm&release=264.0.0&type=5 "If you don’t create and use a custom scheduling policy in your flows or API calls, the Default Appointment Scheduling Policy is used. You can edit the Default Appointment Scheduling Policy and select the rules that you want to enforce during appointment scheduling.")
- [Scheduling Policy Rules in Salesforce Scheduler](https://help.salesforce.com/s/articleView?id=platform.ls_scheduling_policies.htm&release=264.0.0&type=5 "Understand the scheduling policy rules that are available in Salesforce Scheduler.")
- [Create Skills in Salesforce Scheduler](https://help.salesforce.com/s/articleView?id=platform.ls_create_skills.htm&release=264.0.0&type=5 "To get started with skills for Salesforce Scheduler, create basic skills in your org. When you assign skills to service resources or mark them as required on work types, you can add details like skill level and duration.")
- [Add Skill Requirements for Work Types in Salesforce Scheduler](https://help.salesforce.com/s/articleView?id=platform.assign_skills_work_types.htm&release=264.0.0&type=5 "Define skill requirements for work types to ensure that an appointment is assigned to a service resource with the right skills. A service resource can be assigned to an appointment only if the resource has all the skills that are required for the work type associated with that appointment. Adding skill requirements to work types saves you time and keeps your business processes consistent.")