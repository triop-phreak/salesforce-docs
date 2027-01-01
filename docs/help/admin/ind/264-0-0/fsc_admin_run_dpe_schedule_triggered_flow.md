---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 981e1879b93e6ad0875aa87c31b11cdf6f48b293ba95e7680ff6f46d7eaea241
title: Use a Schedule-Triggered Flow to Run a Data Processing Engine Definition (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_run_dpe_schedule_triggered_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_run_dpe_schedule_triggered_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 37a291b445d6e913d5a789566d020174ed48590a0e27cbb945f016e4cb067d8e
description: Associate a Data Processing Engine definition with a schedule-triggered flow. Then specify the date, time, and frequency to run the flow. You can clone and use the provided Schedulable Data Processing Sample flow or create a flow according to your requirements.
products:
  - Financial Services
release: "264"
---
# Use a Schedule-Triggered Flow to Run a Data Processing Engine Definition (Managed Package)

Associate a Data Processing Engine definition with a schedule-triggered flow. Then specify the date, time, and frequency to run the flow. You can clone and use the provided Schedulable Data Processing Sample flow or create a flow according to your requirements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/fsc_managedpackage_icon.png) _This is a Financial Services Cloud managed package feature._

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Open the Schedulable Data Processing Sample flow.
    
    ![Image showing the Schedulable Data Processing Sample flow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/rollups_managed_package/fsc_admin_run_dpe_schedulable_flow.png)
3. In the Start node, specify the date, time, and frequency to run the flow.
4. Double-click the Run Data Processing Job node to open it.
5. In the Category section, select **Data Processing Engine**.
6. In the Action field, select the data processing engine definition that you want to run.
7. Enter appropriate values for the input variables.
8. Click **Done**.
9. Save your changes, and then activate the flow.
    
    The flow runs according to the set schedule.

#### See Also

- [_Salesforce Help_: Run a Data Processing Engine Definition](https://help.salesforce.com/articleView?id=task_data_processing_engine_run.htm&language=en_US)