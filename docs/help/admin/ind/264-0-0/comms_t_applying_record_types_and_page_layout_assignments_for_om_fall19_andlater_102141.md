---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c4646d2e0b18d05871f23cb3e4802f7b87ae2041bfaf51c56aa33fac03a8171c
title: Applying Record Types and Page Layout Assignments for OM Fall '19 and Later
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_applying_record_types_and_page_layout_assignments_for_om_fall19_andlater_102141.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_applying_record_types_and_page_layout_assignments_for_om_fall19_andlater_102141.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0abe0e75fac7301b419fdeb8b9d1dcf5b7c879491d38a2bd85734c8eebfcfda8
description: When you install Industries Order Management, you must apply record types and page layout assignments. Doing so configures or restores Order Management record type visibility and page layouts.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Applying Record Types and Page Layout Assignments for OM Fall '19 and Later

When you install Industries Order Management, you must apply record types and page layout assignments. Doing so configures or restores Order Management record type visibility and page layouts.

In Vlocity Insurance, some objects and page layouts have different names:

- Manual Queues = Work Queue (Manual)
- Orchestration Dependencies = Work Dependencies
- Orchestration Dependency Definitions = Work Dependency Templates
- Orchestration Items = Work
- Orchestration Item Definitions = Work Templates
- Orchestration Plan Definitions = Workstream Templates
- Orchestration Plans = Work Projects
- Orchestration Queues = Work Queue (System)
- Orchestration Scenarios = Work Scenarios
- Orchestration Scheduler Implementations = Work Scheduler
- System Interface = Work System Interface

To apply record types and page layout assignments:

1. Go to the Vlocity XOM Administration tab.
2. Next to Apply Record Types and Page Layout Assignments, click Open. The **Apply Record Types and Page Layout Assignments** page opens, showing a list of profiles.
3. In Spring '22, for each profile that a fulfillment designer uses, click the profile name to open a list of objects. Select every object that you want to apply up-to-date layouts for (or select **Select All**). If you have a layout set up the way you want, then you can leave an object unselected.
    
    In orgs before Spring '22, the process is a little different. Select **XOM Admin** in any profile used by Fulfillment designers
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)
    
    Note
    
    The difference between the System Administrator profile and the base profile is the range of objects to which the layouts are applied. Users assigned to the Admin profile have full access to Vlocity Order Management functionality. They can design and manage fulfillment processes, including order decomposition and orchestration.
4. Click Update.