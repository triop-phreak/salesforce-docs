---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 482b7ef9696af5f9fbb6187b13cfc691d8540b5678e0976c9b655e8b9ccea182
title: Put a System Interface into Offline Status
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_put_a_system_interface_into_offline_status_236030.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_put_a_system_interface_into_offline_status_236030.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 37848e67214ed8687567aa096bd225e27cc122bc834d663129ba47df9a9b9ac3
description: When a fulfillment system is down, you can set the status for that system interface to Offline. Doing so moves all callouts that call that system to the On Hold status.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Put a System Interface into Offline Status

When a fulfillment system is down, you can set the status for that system interface to **Offline**. Doing so moves all callouts that call that system to the On Hold status.

When the system is back online, change the status back to **Online**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)

Note

For Offline and Online status to work, your org must be running in PlatformEvents mode. See [OM Standard: Platform Events for Orchestration](https://help.salesforce.com/s/articleView?id=ind.comms_t_om_standardplatform_events_for_orchestration_241449.htm&release=264.0.0&type=5 "Starting with the Spring '21 release, new Order Management Standard customers use the PlatformEvents mode by default, instead instead of BatchApex mode. Customers using (or upgrading from) earlier versions have to make a few changes.")

1. Open the system interface record that contains the interface that's down. See [View or Edit a System Interface](https://help.salesforce.com/s/articleView?id=ind.comms_t_view_or_edit_a_system_interface_236070.htm&release=264.0.0&type=5 "You can view a system interface record from its related system record.")
2. From the **Status** option, choose **Offline**.
    
    ![Image of the Details section of a System Interface record, with the Status field and the Offline item highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_sys_interface_offline.png)
3. Save the system interface.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)
    
    Note
    
    **Online** and **None** are identical to each other. They both take the system interface back online. Only the **Offline** option takes the system interface offline.

All callouts using that system interface are moved to the On Hold status until you change the status back to Online (or None).

[Schedule the Integration Retry Job in Order Management Standard](https://help.salesforce.com/s/articleView?id=ind.comms_t_schedule_the_integration_retry_job_in_order_management_standard_237098.htm&release=264.0.0&type=5 "Start the Schedule Integration Retry Job from the Vlocity Order Management Admin Panel. After you've scheduled this job, it runs according to its custom settings. This job is relevant to retrying failed callouts, as well as moving a system interface to Online status.")