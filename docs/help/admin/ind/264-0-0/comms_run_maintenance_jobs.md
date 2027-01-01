---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cd3ebbb89f09d7d89e5e7fae176e259f5bf60a6b8c1794f9722a4d751fcefb1a
title: Run Maintenance Jobs for Enterprise Sales Management (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_run_maintenance_jobs.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_run_maintenance_jobs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 51399dafafa6d33626379a5fa7aa20a83e1124d36a6a2b08083bd89c0c30fd98
description: After you make all the required updates to various configurations, run these maintenance jobs to ensure that your configurations are implemented.
products:
  - Communications
release: "264"
---
# Run Maintenance Jobs for Enterprise Sales Management (Managed Package)

After you make all the required updates to various configurations, run these maintenance jobs to ensure that your configurations are implemented.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

1. From the App Launcher, find and select **Vlocity CMT Administration**.
2. Under Admin Console, click **Maintenance Jobs**.
3. Run the following maintenance jobs sequentially and wait for each job to complete before starting the next job.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)
    
    Note For more information on running maintenance jobs, see [Running Maintenance Jobs for the CME Managed Package](https://help.salesforce.com/s/articleView?id=ind.comms_running_maintenance_jobs.htm&language=en_US).
    
    1. ACCOUNT HIERARCHY MAINTENANCE
        
        This maintenance job adds any missing root account fields for hierarchical accounts.
    2. INTERFACE IMPLEMENTATION MAINTENANCE (MERGE)
        
        This maintenance job merges existing interfaces and implementations with the default Vlocity interfaces and interface implementations.
    3. CLEAR MANAGED PLATFORM CACHE
        
        This maintenance job clears the org cache in the CPQPartition platform cache. The job doesn't affect other cache partitions.
    4. PRODUCT HIERARCHY MAINTENANCE
        
        This maintenance job builds a streamlined version of the product hierarchies in the Data Store sObjects, enabling the (formerly ) and Refresh Platform Cache (Incremental) jobs to use the hierarchy data.
    5. REFRESH PLATFORM CACHE (FULL) or REFRESH PLATFORM CACHE (INCREMENTAL)
        
        The Refresh Platform Cache (Full) job copies product hierarchy data to the platform cache and rebuilds the product attribute cache. The Refresh Platform Cache (Incremental) job copies changes in the product hierarchy to the platform cache. This job doesn't delete any existing data in the platform cache. Run the Product Hierarchy Maintenance job before running Refresh Platform Cache (Incremental) in order for changes in product bundles to be reflected in your implementation
    6. PRODUCT HIERARCHY MAINTENANCE
        
        Run this job again after you've refreshed the platform cache.