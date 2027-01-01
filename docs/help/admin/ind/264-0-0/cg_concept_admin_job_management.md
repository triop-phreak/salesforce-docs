---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c32a6d5dcd714a01d3004b47767aca2aa25a04c4b742e5167f32ce198a941c8e
title: Job Management for Retail Visits (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_concept_admin_job_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_job_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ea0adca3a10427280cd7db0a923a948f75f92603b770cd04901a3c953bbafac9
description: Jobs are activities that are executed by sales reps during visits. For example, checking the number of shelves in a store or verifying product placement in a store. Managing jobs ensures that important activities, such as promotional compliance checks, are conducted as required.
products:
  - Consumer Goods
release: "264"
---
# Job Management for Retail Visits (Enhanced Model)

Jobs are activities that are executed by sales reps during visits. For example, checking the number of shelves in a store or verifying product placement in a store. Managing jobs ensures that important activities, such as promotional compliance checks, are conducted as required.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png)

Note Check out this feature in Salesforce Go! Explore more content and discover related features. See [Discover and Set Up Features With Salesforce Go](https://help.salesforce.com/s/articleView?id=xcloud.setup_salesforce_go.htm&type=5&language=en_US).

Here’s a workflow of how activities are managed:

1. Business admins create a job template that defines the type of an activity. An activity can be either a question or a survey.
2. Business admins define a job using a job definition template. Admins can group multiple job definition templates to create an activity template. Grouping is done based on business logic. For example, separate activity templates can be created for sales reps and merchandisers, and for standard and event-driven jobs:
    - Standard Jobs: Common jobs that are executed during each customer visit.
    - Event Driven Jobs: Jobs that are tied to certain events such as a promotion and are executed for a specific period.
3. Sales managers create activities based on these activity templates. The activities are created for a specified period, customer set, product set, visit type, and management type. Visit templates are assigned to activities.
4. The system generates job lists for the even-driven activities. The job list contains the jobs definitions that are added in the activity template.
5. When a visit is created using the visit template assigned to an activity, standard jobs and job lists are assigned to the visit.
6. Sales rep and merchandisers execute the assigned activities during visits.

To set up job management, create the job and activity templates that drive this workflow.

- **[Create a Job Template for the Offline Mobile App (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_create_job_template.htm&release=264.0.0&type=5)**  
    Job templates define the behavior and display of the activities in the offline mobile app. Templates also define whether an activity is a question or a survey. Surveys are product-specific, but questions aren’t. You can use surveys to determine whether products are aptly placed in shelves, whether a product is offered at a special price, and more. You can use questions to confirm whether advertising material is placed in a store, to identify the total number of shelves available at a store, and more.
- **[Create a Job Definition Template (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_create_job_definition_template.htm&release=264.0.0&type=5)**  
    Job definition templates define the specific question that a sales rep or merchandiser evaluates when executing a visit. Depending on the job template used, the question defined in a job definition template can be a question or a survey. Each job definition template has a predefined answer format.
- **[Activity Templates in Retail Execution (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_activity_template.htm&release=264.0.0&type=5)**  
    Group job definition templates as activity templates. In activity templates, you can indicate whether activities created using the templates are standard or event-driven, and applicable to specific customers or customer sets, or products. For example, create an activity template and assign job definition templates that have standard jobs executed by sales reps or jobs executed by merchandisers.
- **[Create a POS Template (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_create_pos_template.htm&release=264.0.0&type=5)**  
    To create records of POS items of a store, first configure a POS template and assign it to an account.