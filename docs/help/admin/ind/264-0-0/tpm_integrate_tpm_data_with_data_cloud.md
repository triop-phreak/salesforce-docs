---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 404379d5ce071feeeb6e2a640598ac4e131adce824f8cdda63fb8e6244a4aa6f
title: Integrate Trade Promotion Management Data with Data 360 for Enhanced Insights
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_integrate_tpm_data_with_data_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_integrate_tpm_data_with_data_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d9043f4475a5f2ed3f097a5cea382b954b19861191263d78eaecb2f87548c825
description: Centralize Trade Promotion Management writeback KPIs in Data 360 to analyze them alongside other business data and build reports and dashboards without manual CSV exports.
products:
  - Consumer Goods
release: "264"
---
# Integrate Trade Promotion Management Data with Data 360 for Enhanced Insights

Centralize Trade Promotion Management writeback KPIs in Data 360 to analyze them alongside other business data and build reports and dashboards without manual CSV exports.

### Required Editions

Centralize your Trade Promotion Management (TPM) writeback KPIs from package objects and the offcore processing service into Data 360 to enhance visibility and decision-making.

This integration offers a holistic view of product sales, promotional effectiveness, and business trends across various brands, categories, and account hierarchies.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, <strong>Einstein 1</strong>, and <strong>Agentforce 1</strong> Editions with Consumer Goods Cloud Trade Promotion Management and Data 360</td></tr></tbody></table>

With this approach, you can analyze both B2B and B2C data alongside TPM data to uncover consumer behavior patterns and assess how demographics and geography influence sales performance. This unified data access supports strategic initiatives, such as launching new products, entering new markets, and identifying emerging business trends. It also supports proactive decision-making by highlighting areas requiring corrective actions.

By consolidating TPM data within Data 360, you can streamline the creation of reports, dashboards, and actionable insights, eliminating the need for cumbersome CSV exports or KPI extracts. You can easily access and validate writeback KPI data in Data 360, and simplify integration with downstream systems for demand planning and sales operations.

- **[Considerations and Limitations for Data 360 Integration](https://help.salesforce.com/s/articleView?id=ind.tpm_considerations_for_integ_data_cloud.htm&release=264.0.0&type=5)**  
    When centralizing your Trade Promotion Management (TPM) data into Data 360 , be aware of these considerations and limitations.
- **[Data Lake Object Structure](https://help.salesforce.com/s/articleView?id=ind.tpm_dlo_structure.htm&release=264.0.0&type=5)**  
    See the field structure of the Promotion Measures and Account Plan Measures data lake objects exported to Data 360, and how Data 360 matches data types when mapping to a DMO.
- **[Example of an Export to Data 360](https://help.salesforce.com/s/articleView?id=ind.tpm_measure_code_example.htm&release=264.0.0&type=5)**  
    See an example of how adding a measure code to your Data 360 export configuration resets the watermark and re-exports all data from the start date.
- **[Set Up Your Org](https://help.salesforce.com/s/articleView?id=ind.tpm_set_up_the_org.htm&release=264.0.0&type=5)**  
    Your org must have the necessary licenses, and both Data 360 and Trade Promotion Management must be set up and available.
- **[Create a Data Stream](https://help.salesforce.com/s/articleView?id=ind.tpm_create_a_data_stream.htm&release=264.0.0&type=5)**  
    Transfer data from the Consumer Goods Processing Service to Data 360 by configuring a data stream.
- **[Set the Data Cloud Enabled Flag in Custom Settings](https://help.salesforce.com/s/articleView?id=ind.tpm_set_flag_custom_settings.htm&release=264.0.0&type=5)**  
    The Consumer Goods Processing Service uses the Data Cloud Enabled field in Custom Settings to determine whether Data 360 is enabled.
- **[Add Usage Types to the RTR Report Configuration](https://help.salesforce.com/s/articleView?id=ind.tpm_add_usage_types.htm&release=264.0.0&type=5)**  
    Add usage types to the picklist values of the RTR Report Configuration object.
- **[Create Report Metadata](https://help.salesforce.com/s/articleView?id=ind.tpm_add_report_metadata.htm&release=264.0.0&type=5)**  
    Report metadata is a configuration JSON that controls the behavior of the report. Configure report metadata to define how data is filtered, aggregated, and shown in a report.
- **[Trigger Exports](https://help.salesforce.com/s/articleView?id=ind.tpm_trigger_exports.htm&release=264.0.0&type=5)**  
    You can trigger the export by making an Apex call.
- **[Check Export Status](https://help.salesforce.com/s/articleView?id=ind.tpm_check_export_status.htm&release=264.0.0&type=5)**  
    To check the status of the export, use this Apex call.
- **[Abort Export Process](https://help.salesforce.com/s/articleView?id=ind.tpm_abort_export.htm&release=264.0.0&type=5)**  
    When an export process is running for a longer duration than expected, it consumes resources and blocks the scheduling of new exports. The following Abort Export code snippet unblocks the scheduling by aborting the export process.