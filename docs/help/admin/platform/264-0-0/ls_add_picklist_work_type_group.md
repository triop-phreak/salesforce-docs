---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 348ae9e169528bcccf0f1bd001f5dade21977472ab6b0e712dd0991b17acba57
title: Customize Appointment Subtopics in Salesforce Scheduler
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_add_picklist_work_type_group.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_add_picklist_work_type_group.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 147a6ca64fd0bc33779bed8a1eb54ebf4b89b51c0a5db17544030a0a87a363f9
description: Customize the appointment subtopics that users see below an appointment topic when creating appointments in Salesforce Scheduler.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Customize Appointment Subtopics in Salesforce Scheduler

Customize the appointment subtopics that users see below an appointment topic when creating appointments in Salesforce Scheduler.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

Add picklist values to the Additional Information field on the Work Type Group object.

1. From Setup, open **Object Manager**.
2. Select **Work Type Group**.
3. Select **Fields & Relationships**, then **Additional Information**.
4. In the Additional Information Picklist Values section, click **New**.
5. Enter the values, such as Checking or Savings Account, Credit Card, and Personal Loan. Each value must be on its own line.
6. Save your changes.
    
    ![Image showing the picklist values in the Additional Information field](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/scheduler/images/ls_work_type_group_additional_info.png)

When creating or editing a work type group, you can select one or more additional information values. Users see those values when they select the work type group during appointment scheduling.