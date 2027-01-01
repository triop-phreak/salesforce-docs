---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cdd7e6a0057750d6e311f32f8785507e1232b6e294aaeb639f4baa3a933a0a5d
title: Queue Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_queue_types_233153.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_queue_types_233153.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e3a08c39256c7492d500c9b5a1ec188470fb278eb48160c23196ce69c4a4874a
description: "There are three queue types that determine the algorithm for distributing tasks to users and queues: Attributes-Based, Round Robin, and Least Loaded. Choose a queue type when defining manual queues and manual tasks."
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Queue Types

There are three queue types that determine the algorithm for distributing tasks to users and queues: Attributes-Based, Round Robin, and Least Loaded. Choose a queue type when defining manual queues and manual tasks.

- **Attributes-Based**: Assigns tasks based on assignment rules that you set. Note: Before the Fall '19 release, Order Management Standard ignored this value. For more information, see [Attributes-Based Queues](https://help.salesforce.com/s/articleView?id=ind.comms_t_attributes_based_queues_233199.htm&release=264.0.0&type=5 "Attributes-based queues allow you to set up rules that determine how tasks are assigned.").
- **Round Robin**: Assigns the task to members of the work group in sequence. Order Management finds a membership pointing to the given manual queue and selects the next user account.
- **Least Loaded**: Assigns the task to the person with the fewest number of tasks in their queue. Order Management finds a member pointing to the given manual queue and selects the user account with the least amount of active tasks assigned. The Least Loaded rule considers the number of tasks within the given manual queue only and ignores other tasks assigned to the same user in other queues.

![A chart with examples of each of the three kinds of queue types.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om__manual__queue__type__examples.png)