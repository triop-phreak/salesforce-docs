---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6c97136bda5448d9669b01eebab261b60e8b401a889e3790fb31092765f5a70b
title: Dynamically Generated Workflows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_dynamically_generated_workflows_231033.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_dynamically_generated_workflows_231033.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 697370f9f395a9b543ff2f87fc8d0d169a1616c7164437bafc5d307ae9d29428
description: Industries Order Management workflows are entirely dynamically assembled to provide optimal support for the many types and combinations of products that can be present on communications orders.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Dynamically Generated Workflows

Industries Order Management workflows are entirely dynamically assembled to provide optimal support for the many types and combinations of products that can be present on communications orders.

This removes the need to statically generate what would otherwise be very complex flows at design-time, as well as eliminates the complexities that would come with debugging these orders at runtime. In short, Industries Order Management examines every incoming order and, based on rules, generates the exact workflow needed to fulfill the products on each order. This significantly streamlines the process of fulfillment and any associated fallout that may occur.

Dynamic aspects for workflow generation include:

- Orchestration items through orchestration item instantiation rules
- Orchestration item dependencies that control the sequence in which tasks execute
- Orchestration scenarios through orchestration scenario conditions