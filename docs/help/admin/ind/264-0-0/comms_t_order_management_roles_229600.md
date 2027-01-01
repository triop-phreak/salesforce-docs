---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e42fc27c3b3890af9281f6d46dc744cdddd8e2fa8aa28f9fd91a267cbfd677e5
title: Order Management Roles
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_order_management_roles_229600.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_order_management_roles_229600.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 89f8922d99e7131a4d64a2937985b4338b16f4b1d428a0998aca0a1f0d399110
description: "The following types of people work with Order Management systems:"
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Order Management Roles

The following types of people work with Order Management systems:

- System Administrator: Responsible for installation and setup of Order Management (including release management and patch deployment). Can step in to address non-standard situations.
- Fulfillment Designer: Responsible for creating Order Management design-time configurations, including modeling of technical products, services and resources, and modeling decomposition and orchestration rules. This person understands the runtime operations of Order Management, including testing, quality assurance, and production support. If technical integrations have to be created to external fulfillment systems, the Fulfillment Designer often works with an Integration Specialist.
- Fulfillment Manager: The manager of a queue who is responsible for the allocation of work to their team as well as receiving escalations from queue members. Also takes care of operational analytics and reporting to senior leaders of an organization.
- Fulfillment Operator: Responsible for addressing manual tasks during runtime operations of Order Management. This person is responsible for monitoring one or more manual task queues and addressing tasks in a timely manner so that SLAs are respected.
- Fallout Operator: Responsible for addressing any fallout that occurs during the regular course of fulfillment processing. This person is responsible for monitoring one or more error handling queues and addressing errors in a timely manner. If necessary, this person helps correct the data in external fulfillment systems, as well as oversees retrying or skipping failed tasks.
- Integration Specialist: Responsible for creating technical configurations to external fulfillment systems at design time. This person works closely with Fulfillment Designers to consume the data required by fulfillment systems. They interpret and generate the appropriate responses back to Order Management after the interactions are complete.
- Agent / Partner / Customer: The person or organization buying the product or service that's offered by the Telco service provider. Customers place orders (creating, configuring, reviewing, submitting). Customers want to stay up to date with their orders and any issues that come up. Customers can place orders directly (for example, using and online shop or self-serve portal) or with help of customer agents (assisted ordering).
- System or API: Not a human, but an internal or external API that executes business logic in Order Management.