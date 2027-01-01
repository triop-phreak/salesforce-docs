---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 50f17ea0d413ef57cb32d506b97445991148dba7dd8d919a8368be6c3e15f01a
title: Overview of Data in Intelligence Reports
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_dat_data_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_dat_data_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d7f146b955db0e996c2b64c0fce2593ddad184c16dd80fc32f1d3b027714fb92
description: Intelligence Reports for Engagement displays both Email, Push, and Journey campaign-level data. Intelligence Reports for Engagement doesn’t display subscriber-level data or event-level data. However, subscriber-level data can be used to generate campaign-level analytics. With Intelligence Reports for Engagement you can see how many emails or messages were opened, delivered, and clicked. The data that is displayed is daily aggregated metrics. For example, you can see the number of send and open rates per day, during the last 90 days, for a specific campaign.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Overview of Data in Intelligence Reports

Intelligence Reports for Engagement displays both Email, Push, and Journey campaign-level data. Intelligence Reports for Engagement doesn’t display subscriber-level data or event-level data. However, subscriber-level data can be used to generate campaign-level analytics. With Intelligence Reports for Engagement you can see how many emails or messages were opened, delivered, and clicked. The data that is displayed is daily aggregated metrics. For example, you can see the number of send and open rates per day, during the last 90 days, for a specific campaign.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Intelligence Reports and Intelligence Reports Advanced</td></tr></tbody></table>

## Important Information about Data in Intelligence Reports

- Data retention — The first time you activate Intelligence Reports for Marketing Cloud Engagement, up to 90 days of historical data is available. From that point on, historical data is retained for 2 years. The 2 years is according to the event date, meaning any event that happens after 2 years doesn’t appear.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/images/icon_note.png)
    
    Note Data older than 90 days can’t be processed. To avoid this limitation, open a support ticket as soon as you notice missing data.
- Data refresh — Data is refreshed every 24 hours. Each account has its own time for daily refresh, and it can’t be set.
- Data retrieval — If a failure in data retrieval from Marketing Cloud Engagement to Intelligence Reports occurs, the process retries every few hours. Any other data is reprocessed the following day. Such failures are monitored internally. The user isn’t notified of an error. However, even with an error, you can keep using Intelligence Reports and retrieve reports based on existing data.
- Data deletion — When you delete a contact record for one or more subscribers within Marketing Cloud Engagement, personal information for those contacts is removed from Intelligence Reports within 90 days. Also, when your Intelligence Reports subscription is terminated, your customer data is deleted in accordance with the Marketing Trust and Compliance Documentation.
- Data migration— Data migration between stacks isn’t supported in Intelligence Reports. If you must migrate, support can help with the migration; however historical data won’t be brought over. Contact your Salesforce account executive for more information.
- Time zone — Daily data is presented (aggregated) according to the time zone set in your enterprise’s business unit settings. All business units that belong to the enterprise reflect the enterprise’s time zone.
    - If you change the time zone, it doesn’t affect past data, only data collected after the change.
    - If you log into Intelligence Reports for Engagement after the change, the time zone is updated automatically. However, if you don’t log in right after the change, then it can take up to 7 days for the change to take place.

## Available Data Elements

There are two types of data elements available: dimensions and measurements.

- Dimensions — Qualitative non-numerical data that you can't count, for example campaign name and campaign ID.
- Measurements — Quantitative numerical data that you can count, for example, number of clicks and emails opened.

If you’re using Advanced Intelligence Reports, you can also create calculated data element fields:

- Calculated Dimensions — Non-numerical fields or dimensions that you can create on top of your existing data. These queries can be referenced to from reports and pivot tables, and they can support a variety of functions and logical conditions.
- Calculated Measurements — Numerical custom calculations that you can create on top of your existing data. You can reference dimensions and measurements along with a number of different functions and operators.

For a full list of all the measurements and dimensions that are available, see [Dimensions and Measurements](https://help.salesforce.com/s/articleView?id=mktg.mc_dat_dimensions_and_measurements.htm&release=264.0.0&type=5 "Dimensions and measurements are included when viewing dashboards, pivot tables, and reports. Use categories to find the data that’s most relevant to you.").

Measurements are associated with dimensions of the same time. For example, opens are associated with the business unit name according to that same day. If you change the name of the business unit, the new data is associated with the new business unit name. And, you could see split data with the old name as well. When you assign an email to a campaign, this campaign assignment only picks up for new sends. It doesn’t pick up retroactive sends.