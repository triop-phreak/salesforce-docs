---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 291fd9cb6213d0993407ef8eeb39a7accb4160c0165939148f8749efde78fb10
title: High-Level Tasks and Roles in Route Optimization
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/salesforce_maps_advanced_concepts_tasks_and_roles.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_advanced_concepts_tasks_and_roles.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 947e126e9ae5a78d014b817223b9a33a7641e6d16f4722563b1b315c625dffe1
description: Learn about roles in Salesforce Maps Advanced for sales and service managers and the field reps that they manage. And understand the tasks that managers and reps complete.
products:
  - Sales Cloud
  - Salesforce Maps
release: "264"
---
# High-Level Tasks and Roles in Route Optimization

Learn about roles in Salesforce Maps Advanced for sales and service managers and the field reps that they manage. And understand the tasks that managers and reps complete.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_editions.htm&amp;release=264.0.0&amp;type=5" title="Identify supported Salesforce editions, user interfaces, and product areas.">View supported editions</a>.</td></tr></tbody></table>

Managers set up the product and visit plans, which are the templates for routes. Field reps generate their routes automatically, providing input, such as their days off and shift times.

![Arrows showing four main tasks and whether they're performed by managers or field reps](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-salesforce_maps-264-0-0-production-enus/470e31c4-9f37-44e3-aa22-ccb28226cfc9/salesforce_maps/images/mapsadvanced_overall.png)

  
| High-Level Task | Details | Example |
| --- | --- | --- |
| Install and set up | Typically, sales and service managers use their knowledge of company business rules and processes to set up Salesforce Maps Advanced. | A service manager sets up the product to give access to all service reps. The service manager creates a custom routable object called ServiceAccount to use for location data for the routes. |
| Create a visit plan | Before field reps can generate their routes, managers create a visit plan, or template. The visit plan contains the data, users, and criteria to optimize routes as much as possible, including visit windows. | A retail sales manager creates a visit plan for store account reps that includes account and location data, weekly visit frequency, and a custom visit window between 10:00 AM and 12:00 PM. |
| Generate routes | After providing their calendar and schedule information, field reps generate their routes. Visit plans then determine the best-fitting routes. | A restaurant sales rep decides to take off Friday, but the rep must fulfill the weekly visit target. When the rep generates the route, the product schedules account visits Monday through Thursday, avoiding the day off on Friday. |
| Use best practices | During the route generation lifecycle, managers identify areas to maintain and optimize in Salesforce Maps Advanced. | To keep Salesforce data up to date, a sales operations manager schedules periodic data sync batch jobs. In another example, a restaurant sales manager updates a visit plan to accommodate a Restaurant Week promotional period. |