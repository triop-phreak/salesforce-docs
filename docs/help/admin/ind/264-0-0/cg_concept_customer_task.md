---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 73d9e80245b28ff80fee28ac4063ba7fce45f39f7bcba1ccb42bb85bebe76a25
title: Customer Tasks
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_concept_customer_task.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_concept_customer_task.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cfa9064f7bd6e3e66af8f9f86dd82444fd578cfb110d4748bda50593aebcc212
description: Sales reps can either review the customer tasks that their supervisor created or create customer tasks during visits. They can see all existing customer tasks in the Customer Task Overview module. For the customer tasks that they create, they can specify a due date for the task and associate a customer to the task. Sales reps can use multiple options to filter their customer task search results and copy customer tasks.
products:
  - Consumer Goods
release: "264"
---
# Customer Tasks

Sales reps can either review the customer tasks that their supervisor created or create customer tasks during visits. They can see all existing customer tasks in the Customer Task Overview module. For the customer tasks that they create, they can specify a due date for the task and associate a customer to the task. Sales reps can use multiple options to filter their customer task search results and copy customer tasks.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

Here’s a typical workflow for customer tasks.

- Sales reps either review customer tasks that their supervisor or head office creates or create customer tasks based on visits. When created, the status of a task is Initial.
- Next, sales reps assign priorities and due dates to customer tasks. Priority and due date ensure that important customer issues are solved quickly and improve customer satisfaction.
- Next, sales reps complete customer tasks as part of a visit, and release those tasks. The statuses of these tasks change from Initial to Released.
- Finally, supervisors can close these tasks. The status of the task changes from Released to Closed.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_user-264-0-0-production-enus/c8918d09-ee7d-44b4-96bc-a8b9cd3faea6/images/icon_note.png)

Note A sales rep can cancel a task if the status of the task is Initial. And a supervisor can cancel a task if its status is Released. In both cases, the status to the task changes to Canceled.

You can edit only the customer tasks that you created. You can’t edit customer tasks that are in either Complete or Canceled state. The edited data is saved automatically.

The first sync of the day removes a task if a supervisor or admin changes the task status to Closed, Completed, or Canceled in Salesforce. Regular syncs don't update the task status if it's already a final status (Closed, Completed, or Canceled).

From the Main tab in the Customer Task module, view the details of a task. From the Attachments tab, you can view attachments including images and PDFs that give additional information about a customer task. You can capture an image by using your device, and add it as an attachment. The preview indicator shows the number of available attachments.

- **[Create Customer Tasks](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_create_customer_task.htm&release=264.0.0&type=5)**  
    Use the Consumer Good Cloud offline mobile app to create customer tasks during visits. Supervisors can also create tasks for their sales reps to be performed during visits.
- **[Release Customer Tasks](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_release_customer_task.htm&release=264.0.0&type=5)**  
    Release a customer task after the task is complete. A supervisor can close a task only if the task is released.
- **[Complete Customer Tasks](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_complete_customer_task.htm&release=264.0.0&type=5)**  
    As a sales rep, you can complete a customer task only if the workflow that's assigned to your task allows you to do so.