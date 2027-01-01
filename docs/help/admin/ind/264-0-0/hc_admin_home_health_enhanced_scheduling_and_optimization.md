---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 96ea811500613675afdea75e583b15ef783fd68ecb636f0638815e011e2cd508
title: Enhanced Scheduling and Optimization for Home Health
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_home_health_enhanced_scheduling_and_optimization.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_enhanced_scheduling_and_optimization.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1e6d6a700b8aea394903cf6c3bbb98574bb7767d7ae106d7c56e4c1005e9acb6
description: Because Home Health is built over Salesforce Field Service, it can use the Enhanced Scheduling and Optimization feature to optimize visit assignments for your org. You can configure the Enhanced Scheduling and Optimization jobs that you set up to run every day and reassign visits for optimal field resource utilization. The goal of this optimization is to use point-to-point predictive routing so that your field resources spend more time in appointments and less time traveling between them.
products:
  - Health
release: "264"
---
# Enhanced Scheduling and Optimization for Home Health

Because Home Health is built over Salesforce Field Service, it can use the Enhanced Scheduling and Optimization feature to optimize visit assignments for your org. You can configure the Enhanced Scheduling and Optimization jobs that you set up to run every day and reassign visits for optimal field resource utilization. The goal of this optimization is to use point-to-point predictive routing so that your field resources spend more time in appointments and less time traveling between them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and the Home Health Add-on license</td></tr></tbody></table>

The links below show how you can get started with setting up Enhanced Scheduling and Optimization. Note that it may already be turned on in your org. Verify this by going to Field Service Settings in the Field Service Admin app, and then clicking **Get Started** under **Enhanced Scheduling and Optimization is here**.

- [Enable Enhanced Scheduling and Optimization](https://help.salesforce.com/s/articleView?id=service.pfs_enhanced_setup_enable.htm&type=5&language=en_US)
- [Set Up Enhanced Optimization for Service Territories](https://help.salesforce.com/s/articleView?id=service.pfs_enhanced_optimization_per_territory.htm&type=5&language=en_US)

- **[Update the Field Service Integration Permission for Home Health](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_eso_permission.htm&release=264.0.0&type=5)**  
    To use Enhanced Scheduling and Optimization, you must update the Field Service Integration permission set. This permission set gives Field Service access to the data needed for optimization, automatic scheduling, and service appointment bundling.
- **[Enable Point-to-Point Routing for Home Health](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_eso_enable_ptp_routing.htm&release=264.0.0&type=5)**  
    Home Health uses Enhanced Scheduling and Optimization to execute point-to-point routing and optimize field resource utilization. You must enable point-to-point routing in your org first before this optimization can happen.
- **[Exclude Visits from Optimization in Home Health](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_eso_exclusions.htm&release=264.0.0&type=5)**  
    Not every visit has to go through optimization and reassignment. For instance, your org could have visits that have been canceled, completed, or put on hold. Changing assignments for these visits could lead to wasted resources and other complications. So, we recommend excluding visits with certain statuses from the optimization logic.
- **[Set Up Recurring Jobs for Enhanced Scheduling and Optimization](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_configure_eso_job.htm&release=264.0.0&type=5)**  
    Set up Enhanced Scheduling and Optimization jobs that run every day and optimize your field resource utilization. We recommend scheduling these jobs to run after business hours or right before the business day starts so that the optimization accounts for last-minute changes in scheduling.

#### See Also

- [_Field Service_: Manage Scheduled Jobs](https://help.salesforce.com/s/articleView?id=service.pfs_set_up_jobs_enhanced.htm&type=5&language=en_US)