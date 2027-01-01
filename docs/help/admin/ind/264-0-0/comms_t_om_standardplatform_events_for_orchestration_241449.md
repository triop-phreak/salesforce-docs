---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 571d86bb4e991ac3deba1d291d1e43fb84f2765c1101e11f168e1d8267cb6c90
title: "OM Standard: Platform Events for Orchestration"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_om_standardplatform_events_for_orchestration_241449.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_om_standardplatform_events_for_orchestration_241449.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 56da897528abf69398c79408d2916998b46db75547de66d7e6c9410b7fe9bd75
description: Starting with the Spring '21 release, new Order Management Standard customers use the PlatformEvents mode by default, instead instead of BatchApex mode. Customers using (or upgrading from) earlier versions have to make a few changes.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# OM Standard: Platform Events for Orchestration

Starting with the Spring '21 release, new Order Management Standard customers use the PlatformEvents mode by default, instead instead of BatchApex mode. Customers using (or upgrading from) earlier versions have to make a few changes.

The main difference in performance between the default BatchApex mode and PlatformEvents mode is how they perform when orchestrating callouts and autotasks.

- BatchApex mode: Uses Batch Apex jobs, which means that no more than five jobs can be executed at the same time.
- PlatformEvents mode: Uses `Asynchronous Apex` methods, so there's no reasonable technical limit to the number of jobs that can be run, though there are daily and hourly allowances provided by Salesforce.

Platform events work to orchestrate callouts and autotasks. For each callout and for each autotask, Order Management generates one platform event and one asynchronous Apex method.

- Learn about considerations to take into account when considering PlatformEvents mode: See [OM Standard: Considerations about PlatformEvents Mode](https://help.salesforce.com/s/articleView?id=ind.comms_t_om_standardconsiderations_about_platformevents_mode_241474.htm&release=264.0.0&type=5 "PlatformEvents mode improves performance in OM orchestration. When deciding whether to run PlatformEvents mode, there are a few things to consider, such as Salesforce allowances for certain methods or events.")
- Set up PlatformEvents mode in Order Management: See [Order Management Standard: Set Up Platform Events](https://help.salesforce.com/s/articleView?id=ind.comms_t_order_management_standardset_up_platform_events_241504.htm&release=264.0.0&type=5 "If you aren't already using Platform Events, and you want to, then you'll first configure the platform event settings, then schedule the Orchestration Recovery job. For certain versions of OM, there's one extra step, as explained in the following steps.")
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)
    
    Note
    
    New customers as of Spring '21: you do not need to switch to PlatformEvents mode, unless you have previously switched from PlatformEvents to BatchApex.
- Learn how Order Management handles errors in platform events: See [Order Management Standard: Platform Event Error Handling](https://help.salesforce.com/s/articleView?id=ind.comms_t_order_management_standardplatform_event_error_handling_241692.htm&release=264.0.0&type=5 "In Platform Event mode, when items are throttled, or ready without being in the Event Queue, Order Management takes the actions described here.")

- **[OM Standard: Considerations about PlatformEvents Mode](https://help.salesforce.com/s/articleView?id=ind.comms_t_om_standardconsiderations_about_platformevents_mode_241474.htm&release=264.0.0&type=5)**  
    PlatformEvents mode improves performance in OM orchestration. When deciding whether to run PlatformEvents mode, there are a few things to consider, such as Salesforce allowances for certain methods or events.
- **[Order Management Standard: Set Up Platform Events](https://help.salesforce.com/s/articleView?id=ind.comms_t_order_management_standardset_up_platform_events_241504.htm&release=264.0.0&type=5)**  
    If you aren't already using Platform Events, and you want to, then you'll first configure the platform event settings, then schedule the Orchestration Recovery job. For certain versions of OM, there's one extra step, as explained in the following steps.
- **[Order Management Standard: Platform Event Error Handling](https://help.salesforce.com/s/articleView?id=ind.comms_t_order_management_standardplatform_event_error_handling_241692.htm&release=264.0.0&type=5)**  
    In Platform Event mode, when items are throttled, or ready without being in the Event Queue, Order Management takes the actions described here.