---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 284a6acccc09802d4337418c5301278eaa9583ad042b09b1eb2483f6992c873b
title: Check the Status of the Purge Job
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_check_the_status_of_the_purge_job_240315.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_check_the_status_of_the_purge_job_240315.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bd3df3b85103ad9c4e1ae40377a34d898ae1fa7462cd000ba9c8bc9e53234eaa
description: Check the status of a purge job from the Vlocity XOM Administration panel. You can also stop all purge jobs or schedule purge jobs, though first you have to set the DataPurgeJobFrequencyHours on the Custom Settings page.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Check the Status of the Purge Job

Check the status of a purge job from the Vlocity XOM Administration panel. You can also stop all purge jobs or schedule purge jobs, though first you have to set the `DataPurgeJobFrequencyHours` on the Custom Settings page.

For instructions on how to configure the scheduled purges, see [Order Management Standard: Automatic Purging of Orchestration Data](https://help.salesforce.com/s/articleView?id=ind.comms_t_order_management_standardautomatic_purging_of_orchestration_data_240173.htm&release=264.0.0&type=5 "Administrators in OM Standard can schedule jobs in Order Management to automatically purge old orchestration data from the records. You can set how often the data is purged, how old data should be before being purged, and other details.").

1. In Lightning Experience, click the App Launcher: ![Lightning App Launcher icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/iom-app_launcher_icn.png)
2. Begin to type XOM Administration until **Vlocity XOM Administration** appears in the list.
3. Click **Vlocity XOM Administration**.
4. In the Vlocity XOM Administration panel, next to Orchestration Data Purge Job, click **Show Status**.
    
    ![The Vlocity XOM Administration window, with a box around the Orchestration Data Purge Job list item.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_purge_xom_panel.png)
    
    The Vlocity XOM Administration panel. The options in this image sometimes look different from the ones in your org.

The **Orchestration Data Purge Job** section expands and shows the status of the purge job.