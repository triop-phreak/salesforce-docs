---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 444583886e9f016897ee978100a32bb736cad3158a48880faaf4cc09fcefcf24
title: Verify that the OM+ Status job is scheduled
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_verify_that_the_omstatus_job_is_scheduled_240732.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_verify_that_the_omstatus_job_is_scheduled_240732.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c72c95d0b4d3883071bc3316d2a7e18e8202d1a13347951957d1fe05e84d2804
description: After you've verified that OM Plus is properly connected to Salesforce, ensure that two custom settings have been set properly. This job is also known as the OM + Status job.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Verify that the OM+ Status job is scheduled

After you've verified that OM Plus is properly connected to Salesforce, ensure that two custom settings have been set properly. This job is also known as the OM + Status job.

For more information about this job, including running it and configuring it, see [Configuring or Running the OM Plus Status Job](https://help.salesforce.com/s/articleView?id=ind.comms_t_configuring_or_running_the_om_plus_status_job_242133.htm&release=264.0.0&type=5 "The OM Plus Status job checks that OM Plus components are running and properly connected to Salesforce. If the job finds that OM Plus is offline, then it sets the status appropriately and new orders are placed in a queue.").

1. Return to the XOM Administration panel and click the **Start** button on the line named **CHECK OM PLUS ENVIRONMENT STATUS**. The OM+ Status job runs, and checks that OM Plus components are running and properly connected to Salesforce.
2. Verify that the state is **Operational** and that the OM+ Status job is running. The possible statuses are listed here:
    
    - Operational: Working as expected. Sync Delta Objects for the initial full catalog sync have been generated. The system can send orders, unless there are pending Sync Delta Objects.
    - Empty or OMPLState record does not exist: Connectivity is configured but Full Catalog Sync has not been done yet. You can run a sync by clicking the **Start** button on the **SYNCHRONIZE CATALOG WITH OM PLUS** row on the XOM Administration page.
    - Version Mismatch: There is a version mismatch between OM Plus and Salesforce, or between different OM Plus components.
    - Partially Offline: Some components are not available.
    - Offline: The cluster is not reachable.
    
    ![OM+ Environment Status with a running Job and Operational Status](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/ompl_status_running.png)
3. Verify that there's a number in the **Checking Interval (mins)** field. This field set how many minutes pass before each time that the OM+ Status job runs. The default is five minutes.
4. If the job is shown as **Not Running** or **Suppressed**, click **Schedule OM+ Status Jobs**. The OM+ Status job is scheduled to begin again.