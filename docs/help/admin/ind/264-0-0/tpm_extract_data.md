---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 358fcdf0823a2c349cba551f6a188aae4b0efae7819679885e08f4a6586e8d94
title: Export KPIs for Third-Party Systems
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_extract_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_extract_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dc1ef5381c94c526b01c5cd0b922f00574c51cf2a70ac865c01c02094d82df08
description: To use TPM data in downstream systems, such as Trade Promotion Effectiveness, or to store TPM data as backup in a data lake outside of CG Cloud Processing Service, export KPIs as CSV files.
products:
  - Consumer Goods
release: "264"
---
# Export KPIs for Third-Party Systems

To use TPM data in downstream systems, such as Trade Promotion Effectiveness, or to store TPM data as backup in a data lake outside of CG Cloud Processing Service, export KPIs as CSV files.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
              Cloud is enabled</p>
          </td>

        </tr>
      </tbody>
    </table>

Create configuration files (dimensions and metadata) by using the RTR Report Configuration object, and then download the file through the integration API endpoints. Include the KPIs that you want to export in the Reporting KPI set and add the KPIs when you create the relevant metadata file.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_warning.png)

Warning The RTR Report Configuration object is used for creating configuration files for both KPI exports and real-time reports (RTR). However, depending on whether the configuration file is created for KPI export or RTR, the usage of the configuration files is different. Make sure that you select the correct usage when you create the configuration files.

If a week spans across two business years, the promotion period in a promotion P&L shows the standard week labels. Also, because KPIs exports run for an entire business year, when you export the KPIs for a business year, the KPIs for the weekdays that fall on the requested business years are exported as per the standard week configuration.

For example, your business year starts on Jan 1, 2024, and ends on Dec 31, 2024. Dec 23, 2024 to Dec 29, 2024 is the week 52 of the year. The last two days of 2024 fall on the first standard week of 2025, so the week is labeled as 1/25.

When you export the KPIs for 2024, the data for the entire 2024 business year is exported, including the last two days that fall in the first week of 2025. So, the last column of the KPI export data is labeled as 1/25.

The system can compare the current data and a previously committed export. The values in the Modified Column in an exported file indicate whether a record was inserted (i), was updated (u), or existed previously (d).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note Real-Time Reporting (RTR) is version-controlled. A new version is created each time you save, even if no changes are made. Saving overwrites the last version, triggers a new delta export, and syncs the latest confirmed configuration with the Processing Service. To prevent unnecessary delta exports, only save RTR settings after validating changes.

See [Exporting the KPIs from Hyperforce](https://developer.salesforce.com/docs/atlas.en-us.cgcloud_rtr_dev_guide.meta/cgcloud_rtr_dev_guide/kpi_export.htm).