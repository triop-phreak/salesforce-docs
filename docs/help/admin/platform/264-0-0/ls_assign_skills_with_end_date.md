---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e2bb917067e06f2aa82a967dba57337def1d85292ab16f0f5e92789e872cc651
title: Assign Skills with Start and End Dates to Service Resources
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_assign_skills_with_end_date.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_assign_skills_with_end_date.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eb8e74d56d8dc169e10f644686bea8a1110e5601ff4a38940d5905de22d8f8e5
description: Assign skills with both start and end dates to service resources to track their certifications and areas of expertise.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Assign Skills with Start and End Dates to Service Resources

Assign skills with both start and end dates to service resources to track their certifications and areas of expertise.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

1. On a service resource record page, on the Skills related list, click **New**.
2. From the **Skills** list, select a skill.
3. Enter a skill level from 0 to 99.99 based on how your business measures skill level.
4. Enter a start date and an end date. For example, if a service resource must be recertified in a particular skill every six months, you can enter an end date that’s six months later than the start date.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png)
    
    Note If the same skill is added with different sets of start and end dates, Salesforce Scheduler takes the first instance of the skill and calculates time slots.
5. Click **Save**. The service resource’s skill now appears in their Skills related list.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_tip.png)

Tip To make it easier to track a service resource’s skills, upload photos of licenses and certifications in the Files related list on the service resource record page.