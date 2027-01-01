---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d470fca2bff8ca5475f65c5e76c9933ca31de1b3502b94c98dd1bfabeefccf23
title: Manage Service Appointment Bundling as a Dispatcher
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/pfs_bundling_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.pfs_bundling_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eefa62703283faa1ac00441bb1c039fc6698d63275ae0ef8d60badce9526eae6
description: Service appointment bundling lets you group multiple service appointments that make sense to be performed together and to define them as one unit, called a bundle. For example, you can bundle several visits at the same customer location or utility meter readings—or package deliveries—at an apartment complex. By creating and scheduling a bundle, you can make sure the component appointments, called bundle members, are scheduled, rescheduled, and executed together as one unit.
products:
  - Field Service
release: "264"
---
# Manage Service Appointment Bundling as a Dispatcher

Service appointment bundling lets you group multiple service appointments that make sense to be performed together and to define them as one unit, called a bundle. For example, you can bundle several visits at the same customer location or utility meter readings—or package deliveries—at an apartment complex. By creating and scheduling a bundle, you can make sure the component appointments, called bundle members, are scheduled, rescheduled, and executed together as one unit.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

Learn how to manage bundles from the Classic Dispatch Console or how to [Set Up Automatic Bundling](https://help.salesforce.com/s/articleView?id=service.fs_set_up_bundling_automatic.htm&release=264.0.0&type=5 "Use automatic bundling to create and update bundles instead of managing them manually. Automatic bundling includes two modes: Automated Bundling and Live Bundling. The automatic bundling process looks for service appointments in a particular service territory and then looks at the priority of the bundle policy. After the bundles are created, they appear in the work list with the status None and can be scheduled.").

- **[Create a Field Service Bundle Manually](https://help.salesforce.com/s/articleView?id=service.pfs_bundling_create.htm&release=264.0.0&type=5)**  
    Create a bundle manually in the Field Service Classic Dispatch Console.
- **[Schedule a Field Service Bundle](https://help.salesforce.com/s/articleView?id=service.pfs_bundling_schedule.htm&release=264.0.0&type=5)**  
    After you bundle service appointments, then schedule the bundle appointment to a service resource.
- **[Add Members to a Field Service Bundle](https://help.salesforce.com/s/articleView?id=service.pfs_bundling_add_members.htm&release=264.0.0&type=5)**  
    After bundling appointments together, you can still add appointments as bundle members to a bundle from the Field Service Classic Dispatch Console.
- **[View or Modify a Field Service Bundle](https://help.salesforce.com/s/articleView?id=service.pfs_bundling_modify.htm&release=264.0.0&type=5)**  
    To view, remove, or modify appointments that are members of a bundle appointment, access the details of a bundle from the appointment list in the Field Service Classic Dispatch Console.
- **[Unbundle a Field Service Appointment Bundle](https://help.salesforce.com/s/articleView?id=service.pfs_bundling_unbundle.htm&release=264.0.0&type=5)**  
    After bundling appointments together, you can unbundle the appointments so that each appointment can be scheduled separately.

#### See Also

- [Agentforce for Field Service Dispatchers](https://help.salesforce.com/s/articleView?id=service.fs_einstein_agentforce_dispatchers_parent.htm&release=264.0.0&type=5 "Supercharge the efficiency of your dispatchers by using Agentforce.")