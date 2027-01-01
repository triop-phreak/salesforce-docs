---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 802eba320421d3b04243bdc38e40f24facefc0d1f907996e619cf77e94836b9b
title: Import Data for CRM Analytics Dashboards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_admin_analytics_emission_forecasts_whatif_import_csv.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_admin_analytics_emission_forecasts_whatif_import_csv.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 672b15714e7816b7c74a1d961744030c0e6c3551fdeb480b347e3e0b37c2f5de
description: Import data for the CRM Analytics dashboards for Net Zero Cloud to see relevant metrics and insights.
products:
  - Net Zero
release: "264"
---
# Import Data for CRM Analytics Dashboards

Import data for the CRM Analytics dashboards for Net Zero Cloud to see relevant metrics and insights.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions where <span>Net Zero Cloud</span> is enabled</td></tr></tbody></table>

To begin, create the required .csv files with precise column names and the specified column order. When the files are ready, use the Net Zero guided setup flow to set up the analytics app. During the guided setup process, you will upload the .csv files, and then the app will add the metrics to relevant dashboards. For more information, see [Upload a CSV File to Create a Dataset](https://help.salesforce.com/s/articleView?id=analytics.bi_dataset_create.htm&type=5&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_admin-264-0-0-production-enus/1726c75b-77a9-4106-8aee-36caf5d19b05/images/icon_note.png)

Note Use only a UTF-8-compliant text editor to create and open CSV files. Opening CSV files in non-compliant text editors, such as Microsoft Excel, reformats and makes the files unusable in CRM Analytics. To review the file format requirements, such as date formats, see [CRM Analytics External Data Format Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_ext_data_format.meta/bi_dev_guide_ext_data_format/bi_ext_data_schema_overview.htm).

Salesforce cancels the data upload if it encounters errors in the .csv file. Failed records, with the reason for failure, are linked to the Received Document record. To troubleshoot upload problems, look at the number of records processed and the error details. After resolving the errors, upload the file again.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_admin-264-0-0-production-enus/1726c75b-77a9-4106-8aee-36caf5d19b05/images/icon_note.png)

Note Ensure to import at least the [business metric data](https://help.salesforce.com/s/articleView?id=ind.netzero_admin_analytics_emission_forecasts_whatif_import_csv.htm&type=5&language=en_US) to install Net Zero Analytics app with the Emissions Forecast and What-If Analysis dashboard.

- **[CSV File Format for Importing Business Metrics Data](https://help.salesforce.com/s/articleView?id=ind.netzero_admin_analytics_whatif_import_business_data.htm&release=264.0.0&type=5)**  
    Create a .csv file to import business metrics data into the Emission Forecasts and What-If Analysis dashboard.
- **[CSV File Format for Importing Efficiency Factor Data](https://help.salesforce.com/s/articleView?id=ind.netzero_admin_analytics_whatif_import_efficiency_factor_data.htm&release=264.0.0&type=5)**  
    Create a .csv file to use to import efficiency factor data into the Emission Forecasts and What-If Analysis dashboard.
- **[CSV File Format for Importing Renewable Energy Data](https://help.salesforce.com/s/articleView?id=ind.netzero_admin_analytics_whatif_import_renewable_energy_data.htm&release=264.0.0&type=5)**  
    Create a .csv file to use to import business metrics data into the Emission Forecasts and What-If Analysis dashboard.
- **[CSV File Format for Importing Initiative Savings Data](https://help.salesforce.com/s/articleView?id=ind.netzero_admin_analytics_whatif_import_initiative_savings_data.htm&release=264.0.0&type=5)**  
    Create a .csv file to use to import initiative savings data into the Emission Forecasts and What-If Analysis dashboard.
- **[CSV File Format for Importing Employee Data](https://help.salesforce.com/s/articleView?id=ind.netzero_admin_analytics_dei_import_csv.htm&release=264.0.0&type=5)**  
    Import data from an external source to show relevant metrics in the Employee Insights dashboard.