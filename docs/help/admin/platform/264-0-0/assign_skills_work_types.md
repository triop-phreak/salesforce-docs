---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 38f7caa511746b1b77d983477bb80f0687b11b115d0fe278e9602fe0d6490c7d
title: Add Skill Requirements for Work Types in Salesforce Scheduler
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/assign_skills_work_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.assign_skills_work_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 70b62ff804037c68bf27a5da32a29855a8c4bf156846a19d416769b268435ed5
description: Define skill requirements for work types to ensure that an appointment is assigned to a service resource with the right skills. A service resource can be assigned to an appointment only if the resource has all the skills that are required for the work type associated with that appointment. Adding skill requirements to work types saves you time and keeps your business processes consistent.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Add Skill Requirements for Work Types in Salesforce Scheduler

Define skill requirements for work types to ensure that an appointment is assigned to a service resource with the right skills. A service resource can be assigned to an appointment only if the resource has all the skills that are required for the work type associated with that appointment. Adding skill requirements to work types saves you time and keeps your business processes consistent.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

1. On a work type record page, on the Skill Requirements related list, click **New**.
2. In the Skill Required field, select a skill.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png)
    
    Note You must [create a skill](https://help.salesforce.com/s/articleView?id=platform.ls_create_skills.htm&release=264.0.0&type=5 "To get started with skills for Salesforce Scheduler, create basic skills in your org. When you assign skills to service resources or mark them as required on work types, you can add details like skill level and duration.") before you can add it as a requirement to a work type.
3. Enter a skill level from 0 to 99.99 based on how your business measures skill level.
4. Click **Save**. The skill now appears in the Skill Requirements related list on the record page.

#### See Also

- [Create Skills in Salesforce Scheduler](https://help.salesforce.com/s/articleView?id=platform.ls_create_skills.htm&release=264.0.0&type=5 "To get started with skills for Salesforce Scheduler, create basic skills in your org. When you assign skills to service resources or mark them as required on work types, you can add details like skill level and duration.")
- [Assign Skills to Service Resources in Salesforce Scheduler](https://help.salesforce.com/s/articleView?id=platform.ls_assign_skills.htm&release=264.0.0&type=5 "Assign skills to service resources to indicate their areas of expertise. Service resources are assigned appointments based on their skills.")