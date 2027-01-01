---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1244d92adfb9d9d198ff56b72bcd7da123078f4433f2974ec629a2a419933c6c
title: Enable Custom Time Zones
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_setup_time_zone_support.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_setup_time_zone_support.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c1fc501d2319dd75e0237289d95951d7bcb396d362ac0bd00c72ea4884446a14
description: Time zone support lets you view time-specific data on dashboards in a time zone that you specify for your org. By default, Analytics datasets are in GMT. When you enable time zone support, Analytics converts date-time values in your datasets to the time zone selected. You can then create time zone enabled dashboards to display these converted date-time values.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Enable Custom Time Zones

Time zone support lets you view time-specific data on dashboards in a time zone that you specify for your org. By default, Analytics datasets are in GMT. When you enable time zone support, Analytics converts date-time values in your datasets to the time zone selected. You can then create time zone enabled dashboards to display these converted date-time values.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Salesforce Classic and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Also available in: <a href="https://help.salesforce.com/articleView?id=bi_tutorials.htm&amp;language=en_US" target="_blank"><strong>Developer</strong> Edition</a></td></tr></tbody></table>

- **[What Happens When You Enable Time Zone Support](https://help.salesforce.com/s/articleView?id=analytics.bi_setup_time_zone_support_what_happens.htm&release=264.0.0&type=5)**  
    This table summarizes what happens when you enable time zone support, the actions you must take to update assets or stop using the feature.
- **[Custom Time Zone Considerations](https://help.salesforce.com/s/articleView?id=analytics.bi_setup_time_zone_support_limitations.htm&release=264.0.0&type=5)**  
    Keep these considerations in mind when working with custom time zones.

#### See Also

- [Time Zone Date Functions](https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-functions-timezone.html)

## Enable Time Zone Support

1. From Setup, enter Analytics in the Quick Find box, then select **Settings**.
2. Select Enable CRM Analytics Time Zones.
3. From the **Org Supported Timezone** picklist, select the time zone for CRM Analytics. CRM Analytics converts date-time values in your datasets from GMT to the time zone that you select.
    
    The Internal Time Zone, GMT, is the assumed time zone for date-time values before conversion.
4. From the **Default Dashboard Timezone** picklist, select the time zone to use for date-time values in time zone enabled dashboards. You can choose between the CRM Analytics supported time zone or GMT.
5. Select GMT if you don’t want to convert date-time values in time zone enabled dashboards.
6. To have all new dashboards and lenses default to the time zone enabled date syntax, select **Enable new date version for dashboard or lens**.
    
    Existing dashboards and lenses must be recreated to use the new date syntax. See the [considerations](https://help.salesforce.com/s/articleView?id=analytics.bi_setup_time_zone_support_limitations.htm&release=264.0.0&type=5 "Keep these considerations in mind when working with custom time zones.") before enabling this setting.
7. Click **Save**.

## Sync Connected Objects and Refresh Datasets

1. Run a full Data Sync of your connected objects after you enable time zone support. This data refresh ensures that datasets created from these objects in dataflows and recipes are time zone enabled. See [Run Data Sync Manually](https://help.salesforce.com/articleView?id=bi_integrate_run_replication.htm&language=en_US).
2. To refresh the datasets created from recipes, run your recipes. See [Run a Recipe Manually](https://help.salesforce.com/articleView?id=bi_integrate_job_recipe_run.htm&language=en_US).
3. To refresh the datasets created from dataflows, run your dataflows. See [Run a Dataflow Manually](https://help.salesforce.com/articleView?id=bi_integrate_dataflow_run.htm&language=en_US).
4. Replace the data in datasets created from .csv files. See [Edit a Dataset](https://help.salesforce.com/articleView?id=bi_dataset_edit.htm&language=en_US).
    
    Date values in .csv data is assumed to be GMT unless you select a different source time zone when you upload the file. See Set a Source Time Zone for .CSV Data. To learn more about custom time zone support, see [Handle Custom Time Zone Values](https://help.salesforce.com/articleView?id=bi_integrate_timezone_handling.htm&language=en_US).