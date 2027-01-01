---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8b8793712236537e1bfddecd4e19c0afe516abec18eb857b3d5974ca2cf13c9c
title: Manage Jeopardy (Service Level Agreements)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_manage_jeopardyservice_level_agreements__238386.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_manage_jeopardyservice_level_agreements__238386.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9745760a58390d0f749ff7ee4d6778f31bcdb8c5da2e51e4325d2d1877dd539e
description: Industries Order Management can inform you when an order is at risk of missing its assigned service level agreement (SLA). The jeopardy status appears on Order Items, Orchestration Items, Orders, Fulfillment Requests and Fulfillment Request Lines.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Manage Jeopardy (Service Level Agreements)

Industries Order Management can inform you when an order is at risk of missing its assigned service level agreement (SLA). The jeopardy status appears on Order Items, Orchestration Items, Orders, Fulfillment Requests and Fulfillment Request Lines.

You can set up a Salesforce queue to contain cases that are in jeopardy. See: [Set Up Jeopardy Status Notifications](https://help.salesforce.com/s/articleView?id=ind.comms_t_set_up_jeopardy_status_notifications_238512.htm&release=264.0.0&type=5 "You can set up Industries Order Management to populate a queue with cases that are in jeopardy of missing a due date. That way, you can check that queue, rather than having to look at individual orders to see whether they're in jeopardy.")

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)

Note

For jeopard management to work, you must start the Schedule Jeopardy Management job. See [Start the Schedule Jeopardy Management Job](https://help.salesforce.com/s/articleView?id=ind.comms_t_start_the_schedule_jeopardy_management_job_238795.htm&release=264.0.0&type=5 "Before Order Management checks whether items or orders are in jeopardy, you must go to the XOM Admin Panel, and click the Start button next to SCHEDULE JEOPARDY MANAGEMENT JOB.")

A jeopardy condition is a situation where there is a high chance of missing a deadline for an order or a certain milestone. For example, an order could be delayed due to construction work preventing customer line installation, no equipment in stock, or external partner performance.

The order is considered to be in jeopardy if the planned completion date may miss a deadline specified for an order, given the current state of Orchestration Plan execution and the timing of tasks to execute.

Similarly, you can define a jeopardy condition for an Orchestration Item, such as manual task, for an appointment with a customer. Depending on jeopardy severity, an order can have the following status:

- RED: Based on the progress of orchestration plan execution, a service provider is likely to miss the due date, such as a delivery date requested by a customer. Some corrective actions, such as escalation or re-prioritization, are required to prevent missing the due date.
- YELLOW: Based on the progress of orchestration plan execution, there is a manageable risk that the service provider will miss the due date, such as a delivery date requested by a customer. Some preventive actions, such as escalation or re-prioritization, are required to prevent missing the due date.
- GREEN: Order fulfillment is on track and is expected to be completed on time. No actions are required, and the order is processed according to standard operations flow.

Vlocity Jeopardy Manager estimates the due date throughout the fulfillment process and sets jeopardy status on tasks and orders.

![A chart showing the greed, yellow, and red statuses.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_jeopardy_concept.png)

Order Management automatically calculates the Earliest Completion Date and Expected Completion Date of a plan (Earliest Completion Date + Jeopardy Interval). This is useful in cases where Order Management needs to respond to a CRM with the amount of time required for a field task, such as a truck roll.

- **[Jeopardy Dates](https://help.salesforce.com/s/articleView?id=ind.comms_t_jeopardy_dates_238414.htm&release=264.0.0&type=5)**  
    Jeopardy dates and time intervals for Orders are:
- **[Set the Requested Completion Date for an Order or Orchestration Item](https://help.salesforce.com/s/articleView?id=ind.comms_t_set_the_requested_completion_date_for_an_order_or_orchestration_item_238469.htm&release=264.0.0&type=5)**  
    The requested completion date is the date that you expect an order or orchestration item to complete. OM uses this date to determine the jeopardy of missing a target date.
- **[Set Up Jeopardy Status Notifications](https://help.salesforce.com/s/articleView?id=ind.comms_t_set_up_jeopardy_status_notifications_238512.htm&release=264.0.0&type=5)**  
    You can set up Industries Order Management to populate a queue with cases that are in jeopardy of missing a due date. That way, you can check that queue, rather than having to look at individual orders to see whether they're in jeopardy.
- **[Configuring a Calendar for Manual Tasks in Order Management](https://help.salesforce.com/s/articleView?id=ind.comms_t_configuring_a_calendar_for_manual_tasks_in_order_management_238694.htm&release=264.0.0&type=5)**  
    You can set up a calendar with standard operating hours for each work day or special holiday. When you create a manual task, you can then specify the number of work days the task is expected to take.
- **[Configuring Plan Scheduling](https://help.salesforce.com/s/articleView?id=ind.comms_t_configuring_plan_scheduling_238755.htm&release=264.0.0&type=5)**  
    In Order Management Standard jeopardy management, you can access the configuration for plan scheduling in Custom Settings > XOM Setup.
- **[Start the Schedule Jeopardy Management Job](https://help.salesforce.com/s/articleView?id=ind.comms_t_start_the_schedule_jeopardy_management_job_238795.htm&release=264.0.0&type=5)**  
    Before Order Management checks whether items or orders are in jeopardy, you must go to the XOM Admin Panel, and click the **Start** button next to SCHEDULE JEOPARDY MANAGEMENT JOB.