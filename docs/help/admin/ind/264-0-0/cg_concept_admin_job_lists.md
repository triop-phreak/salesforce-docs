---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e5e6a5d8ba7944164352d5803a4ef6a996f6ce2b5f209f53ab0d77f8ecbea945
title: Job Lists
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_concept_admin_job_lists.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_job_lists.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 257de90374007375fd0b023704a4d63e0f8c4da02475c97388151f3be66b1a61
description: Job lists are a group of questions and surveys that are associated with a product and are applicable for a period. For event-driven activities, job lists are created using a batch process. You can use job lists to plan and to create visits.
products:
  - Consumer Goods
release: "264"
---
# Job Lists

Job lists are a group of questions and surveys that are associated with a product and are applicable for a period. For event-driven activities, job lists are created using a batch process. You can use job lists to plan and to create visits.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

When you add a customer or a customer set to an activity, the job list created for the activity is applicable to all the customers.

The automatic activity-activation process updates job lists after every modification of an activity. The process considers the managers who have active management relation with the customer if the management validity period overlaps with the activity validity period. The consideration of managers depends on the setting of the Default Management Type and User Policy options in the relevant activity.

A new job list is added to visits if these conditions are met:

- The visit date falls within the validity period of the activity.
- The user assigned to a job list is the same as the user responsible for the visit.
- The visit template in the job list is the same as the visit template that's used for creating the visit.
- The customer assigned to a job list is the same as the customer for whom the visit is created.

The job lists that aren’t added to any visit can be used by supervisors and sales reps for visit planning. Unlike standard activities where questions and surveys of an activity can be answered multiple times during the validity period of the activity, questions and surveys added in a job list can be answered only one time.

- **[Update Job Lists](https://help.salesforce.com/s/articleView?id=ind.cg_task_user_update_job_lists.htm&release=264.0.0&type=5)**  
    After you create an event-driven activity, you can manually add the job list to scheduled visits. If no scheduled visits exist, you can use the job lists to plan and to create future visits.
- **[Demagnetize Job Lists](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_job_lists_demagnetize.htm&release=264.0.0&type=5)**  
    Demagnetization is the disassociation of a job list from a visit.