---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c437df171efa2a65f45ef64c91b4bd240fca75179569532b67743c38207c122d
title: "Order Management Standard: Settings for Automatic Purging of Orchestration Data"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_order_management_standardsettings_for_automatic_purging_of_orchestrationdata_240277.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_order_management_standardsettings_for_automatic_purging_of_orchestrationdata_240277.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ebe1afd4af2db03e0924deeba9c675f1862d733b4c884c434f8378682b9fd2c7
description: Administrators in OM Standard can schedule routines in Order Management to automatically purge old orchestration data from the records. This overview discusses the settings that you will configure when scheduling purges.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Order Management Standard: Settings for Automatic Purging of Orchestration Data

Administrators in OM Standard can schedule routines in Order Management to automatically purge old orchestration data from the records. This overview discusses the settings that you will configure when scheduling purges.

For instructions on how to configure the scheduled purges, see [Order Management Standard: Automatic Purging of Orchestration Data](https://help.salesforce.com/s/articleView?id=ind.comms_t_order_management_standardautomatic_purging_of_orchestration_data_240173.htm&release=264.0.0&type=5 "Administrators in OM Standard can schedule jobs in Order Management to automatically purge old orchestration data from the records. You can set how often the data is purged, how old data should be before being purged, and other details.").

The following data is purged when the purge job runs:

- Orchestration items
- Orchestration Item Source objects (that is, links between orders and their related orchestration items)
- Orchestration item dependencies
- Orchestration plans

The following settings (in XOM Custom Settings) control the purge job:

- **DataPurgeJobFrequencyHours**: The frequency that the purge job runs, in hours. For example, if you want the purge job to run daily, then you set the value to 24. The default is 0 (that is, the purge job does not run at all by default).
- **DataPurgeRetentionPeriodDays**: The age in days of the data to be purged. For example, if you want to purge only data that is older than one year, then you set the value to 365. The default is 1825 (5 years).
- **DataPurgeMaxRuntimeMins**: The maximum number of minutes that the purge job runs each time that it runs. For example, if you want the job to stop running after two hours, then you set the value to 120. The default is 240.
    
    This setting keeps the job from running longer than you want. The job stops purging after the set number of minutes has passed, and any unpurged data will be in the queue to purge the next time that the job runs.
- **DataPurgeJobBatchSize**: This setting determines the number of records that can be picked for deletion in a batch. The default value is 2000 records per batch.

- **[Check the Status of the Purge Job](https://help.salesforce.com/s/articleView?id=ind.comms_t_check_the_status_of_the_purge_job_240315.htm&release=264.0.0&type=5)**  
    Check the status of a purge job from the Vlocity XOM Administration panel. You can also stop all purge jobs or schedule purge jobs, though first you have to set the `DataPurgeJobFrequencyHours` on the Custom Settings page.