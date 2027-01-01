---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 83d8a50426a5dd8edb49c3ad40c921435c1edd97d85f7b7709b7fe800236aaa7
title: Schedule a Calculated Insight in Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_schedule_a_calculated_insight_in_data_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_schedule_a_calculated_insight_in_data_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 513eedeafcc7c71c3ba47d0c0795e47183cf16bf5eaca79da107748ea15822f3
description: Schedule runs of a calculated insight to keep it up to date with data and process new changes in Data 360.
products:
  - Data 360
release: "264"
---
# Schedule a Calculated Insight in Data 360

Schedule runs of a calculated insight to keep it up to date with data and process new changes in Data 360.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank">Data 360 edition availability</a>.</td></tr></tbody></table>

When you create a calculated insight, you can specify the schedule, start date and time, and end date. You can automatically process a calculated insight every 1, 6, 12, or 24 hours. To run a calculated insight manually, select the “Not Scheduled” option and publish the insight from the list view.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_tip.png)

Tip If you created a calculated insight before the availability of the schedule feature, it runs on the previous system schedule of four times a day.

1. In Data Cloud, on the Calculated Insights tab, click **New**.
2. Select a data space. The data space defines the available objects. Only data spaces you have access to are visible in this list.
3. Select how you want to create the calculated insight.
    - Create with Builder
        
        1. Select the required objects.
        2. Add the aggregate node and measure.
        3. Apply the aggregate node.
        4. Click Save and Run.
        5. Enter the calculated insight name, and click Next.
            
            Note: This doesn’t start a run of the calculated insight.
    - Create with SQL
        
        1. Enter the new insight SQL expression.
        2. Click Activate.
4. In Schedule, select how often you want the insight to run.
    
    Note: If a run doesn’t complete before the next scheduled run, the calculated insight skips the next scheduled run.
5. Select the start date and time of the schedule.
    
    Note: If you select a 15-minute time increment, Data 360 updates it to the next 30-minute increment. For example, 4:15 becomes 4:30.
    
    Note: The user's time zone determines the calculated insight schedule.
6. (Optional) Select an end time.
7. Click Enable.

- **[Edit a Calculated Insight Schedule](https://help.salesforce.com/s/articleView?id=data.c360_a_edit_a_calculated_insight_schedule.htm&release=264.0.0&type=5)**  
    In Data 360, you can change the schedule of calculated insights that are created with a SQL and the builder.