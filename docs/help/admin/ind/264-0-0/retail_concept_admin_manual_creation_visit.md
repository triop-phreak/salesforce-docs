---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8a338ef3495ecfe085bb61a214bc56ab1304ea46de2b2bf0434181942ad890c9
title: Create Visits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/retail_concept_admin_manual_creation_visit.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.retail_concept_admin_manual_creation_visit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0040f4781e4f617cca5a438295477561fcf391a520c70325e44b08f672d94e08
description: A visit is an act where a field rep goes to a retail store and performs certain tasks.
products:
  - Consumer Goods
release: "264"
---
# Create Visits

A visit is an act where a field rep goes to a retail store and performs certain tasks.

### Required Editions

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_user-264-0-0-production-enus/c8918d09-ee7d-44b4-96bc-a8b9cd3faea6/images/icon_note.png)

Note

If you use the Consumer Goods Cloud Enhanced Platform Data Model, or you aren't sure which data model your org uses, see [Understand Retail Execution Data Models](https://help.salesforce.com/s/articleView?id=ind.cg_concept_understand_re_models.htm&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

- **[Manually Create Visits](https://help.salesforce.com/s/articleView?id=ind.retail_task_admin_create_visit.htm&release=264.0.0&type=5)**  
    A visit can be customer-related or non-customer related. Supervisors can create calls for any sales reps in the team, but sales reps can create visits only for themselves.
- **[Create Visits Automatically](https://help.salesforce.com/s/articleView?id=ind.cg_admin_create_calls_automatically.htm&release=264.0.0&type=5)**  
    A planning algorithm creates visits based on visit settings. You can create and assign visits to any of your sales reps automatically if you're a manager.
- **[Create Visits by Using Job Lists](https://help.salesforce.com/s/articleView?id=ind.cg_admin_create_calls_job_lists.htm&release=264.0.0&type=5)**  
    Create visits for customers who are specified in the job list.
- **[Create Visits by Using Trip Lists](https://help.salesforce.com/s/articleView?id=ind.cg_admin_create_calls_trip_lists.htm&release=264.0.0&type=5)**  
    You can plan visits in automatic mode according to a customer sequence in the trip list. Depending on the trip list customer setting, you can plan multiple visits for a customer during a day.
- **[Create Multiple Visits](https://help.salesforce.com/s/articleView?id=ind.cg_admin_create_multiple_calls.htm&release=264.0.0&type=5)**  
    You can create multiple visits for several customers and assign the visit to any sales rep from the team.
- **[Change the Visit Page Layout](https://help.salesforce.com/s/articleView?id=ind.retail_task_admin_assoc_apt_visitpage.htm&release=264.0.0&type=5)**  
    To use action plans for visits, add Action Plans List Lightning component to the visit record page.
- **[Associate an Action Plan Template With a Visit](https://help.salesforce.com/s/articleView?id=ind.retail_task_admin_assoc_apt_visit.htm&release=264.0.0&type=5)**  
    Associate a visit for a store with an action plan template that has the tasks that field reps can perform at the store.
- **[Assessment Tasks](https://help.salesforce.com/s/articleView?id=ind.retail_concept_user_retailvisitkpi.htm&release=264.0.0&type=5)**  
    When you assign an action plan template to a visit, assessment tasks and retail visit KPIs are created. Assessment tasks are created based on the assessment task definitions in your action plan template and the retail visit KPIs are created based on retail store KPIs.
- **[Associate Delivery Task to Shipments](https://help.salesforce.com/s/articleView?id=ind.retail_task_admin_asso_dt_shipment.htm&release=264.0.0&type=5)**  
    When you assign an action plan template to a visit, delivery tasks records are created. Associate this delivery task to shipments to define the products that’re required to be delivered during the visit.