---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1fb09eb8cfd0466cdd5661babf4396ca0b603cd92514961b500625b8dc6a0b6e
title: Set Up Read KPIs to Use Monthly Writeback Values
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_read_kpi_monthly_writeback_value_set_up.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_read_kpi_monthly_writeback_value_set_up.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: afb2b9786655d23b13e727bd9f8c056c4721499476da219dde9c586d707e6efd
description: To make sure the Customer Business Plan (CBP) and Account Plan KPI grids read month-level values directly from the stored monthly writeback, configure a KPI system setting for Read KPIs with a monthly table.
products:
  - Consumer Goods
release: "264"
---
# Set Up Read KPIs to Use Monthly Writeback Values

To make sure the Customer Business Plan (CBP) and Account Plan KPI grids read month-level values directly from the stored monthly writeback, configure a KPI system setting for Read KPIs with a monthly table.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited Editions</strong> where Consumer Goods Cloud is enabled</td></tr></tbody></table>

Before you create this setting, make sure that you:

- Turn on View and Edit for Months and Quarters in the sales organization. If you turn off this setting, the `RWS_<KpiDefinitionName>` setting has no effect.
- Set the Monthly Table Name field in the KPI definition of the Read KPI to the appropriate value. For example, **Monthly Account Measure Result**.

When you turn on View and Edit for Months and Quarters in the sales organization, the KPI grid derives month-level values from weekly writeback data. The calculation splits each week proportionally between adjacent months. For a Read KPI that stores its own monthly writeback, these derived month values can appear shifted between adjacent months.

To make the KPI grid read the stored monthly value directly for a Read KPI, create the `RWS_<KpiDefinitionName>` Read Writeback Source system setting with a value of Monthly. Month-level columns then use the stored monthly value, and quarter-level columns aggregate from those monthly values.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_important.png)

Important Create this setting only for Read KPIs that store additive Volume-type values such as shipment units. You can’t use this setting for rate, price, and percentage KPIs. If you create the setting for a non-additive KPI, the system returns incorrect values at every time granularity. You won’t see an error or warning when you save this configuration.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note When you configure this setting, the system doesn't read the stored weekly writeback values for the KPI. Instead, the system uses the monthly value to derive the grid's week-level values based on the day-share profile of each week. If the stored weekly writeback has a non-uniform pattern, that pattern isn't reflected in the week view.

1. From Setup, in the Quick Find box, enter Custom Settings, and then select **Custom Settings**.
2. Click **Manage** next to System Setting.
3. Click **New**.
4. Provide these details.
    - In Name, enter RWS\_<KpiDefinitionName>where <KpiDefinitionName> is the definition name of the affected Read KPI. For example, for a KPI definition named AP\_LETotSmUtHl\_R, enter RWS\_AP\_LETotSmUtHl\_R.
    - In Value, enter Monthly. This value is case-sensitive.
5. Save your changes.
6. Repeat these steps for each affected Read KPI.
7. From the App Launcher, select **SF Data Sync**.
8. Select the System Setting, and then click **\>** to move it to the Selected Objects list.
9. Click **Sync**.