---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4f455a156b495846f530668eef60d3f031b76a9ca975e154852d815bcf4001bd
title: Set Up Queues
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/queues_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.queues_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 949b2af2d2749590e18f6156d8c6f5bedcde84b5572ad9a49d9f1848286aaca9
description: Prioritize, distribute, and assign records to teams who share workloads. Access queues from list views. Queue members can jump in to take ownership of any record in a queue. They’re available for cases, contact requests, leads, orders, custom objects, service contracts, and knowledge article versions.
products:
  - Service Cloud
release: "264"
---
# Set Up Queues

Prioritize, distribute, and assign records to teams who share workloads. Access queues from list views. Queue members can jump in to take ownership of any record in a queue. They’re available for cases, contact requests, leads, orders, custom objects, service contracts, and knowledge article versions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

You can manually add a record to a queue by changing the record’s owner to the queue. Or, an assignment rule can add cases or leads to a queue based on specific record criteria. Records remain in a queue until they’re assigned an owner. Any queue members or users higher in a role hierarchy can take ownership of records in a queue.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_example.png)

Example

- Create a task queue with members who are sales reps following up on pending opportunities.
- Create a lead queue with members who are sales reps assigned to a specific sales territory.
- Create a case queue with members who are support reps assigned to different service levels.
- Create a contact request queue with members who are support reps to resolve customer issues.
- Create a knowledge article version queue with members who are users that can translate new versions of articles into a specific language.

- **[Create Queues](https://help.salesforce.com/s/articleView?id=service.setting_up_queues.htm&release=264.0.0&type=5)**  
    Prioritize and assign records to teams that share workloads. There’s no limit to the number of queues you can create, and you can choose when queue members receive email notifications.
- **[Manage Queue Membership in the User Access Summary](https://help.salesforce.com/s/articleView?id=service.queues_membership_summary.htm&release=264.0.0&type=5)**  
    View and manage a user’s queue membership from the user access summary.
- **[Create Routing Configurations for Your Queues](https://help.salesforce.com/s/articleView?id=service.service_presence_create_routing_configuration.htm&release=264.0.0&type=5)**  
    Routing configurations determine how work items are routed to service reps. Use them to prioritize the relative importance and size of work items from your queues. That way, the most important work items are handled accordingly, and work is evenly distributed to your service reps. To start routing work items to service reps, create routing configurations and assign them to queues.
- **[Associate Routing Configurations and Service Reps with Queues](https://help.salesforce.com/s/articleView?id=service.service_presence_associate_routing_configuration_with_queue.htm&release=264.0.0&type=5)**  
    Queues are a classic element of Salesforce that help your teams manage leads, cases, contact requests, and custom objects. Omni-Channel supercharges your queues to be able to route work items to your service reps in real time. Service reps don’t have to select work items manually from queues because Omni-Channel routes work items to service reps automatically and in real time!
- **[Monitor Queue Members with Reports](https://help.salesforce.com/s/articleView?id=service.queues_membership_reporting.htm&release=264.0.0&type=5)**  
    See all users, roles, public groups, and territories added to your queues. Create a custom report type before building reports on queue members.