---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 647bb89e16f70be01a9adb0ddd9766cdb89a7877e160d40a60bf25a624c0a864
title: Create a Report Metadata
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_rtr_concept_acc_report_metadata.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_rtr_concept_acc_report_metadata.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 58e19d6546cf64de40e4882157425144390510cefaa28cfcb228d75b700ba7c2
description: Create an RTR Report Configuration record and enter a JSON configuration that defines the datasources, attributes, filters, and UI mapping used to filter, aggregate, and display report data.
products:
  - Consumer Goods
release: "264"
---
# Create a Report Metadata

Create an RTR Report Configuration record and enter a JSON configuration that defines the datasources, attributes, filters, and UI mapping used to filter, aggregate, and display report data.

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
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d40868e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d40868e66 ">To configure a report metadata:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40868e66 ">CGCloud Real-Time Reporting Admin</td>

          </tr>
        </tbody>
      </table>

Report metadata is a configuration JSON that controls the behavior of the report.

Configure report metadata to define how data is filtered, aggregated, and shown in a report. The components of a report metadata JSON are datasources, attributes, filters, and UIMapping.

1. From the App Launcher, enter RTR, and then select **RTR Report Configurations**.
2. Click **New**.
3. Enter the name of the configuration.
4. For Usage, select **Report Metadata**.
5. To show KPI values in the report, select a reporting KPI set.
6. Select the sales organization that the report is created for.
7. Save your changes.
8. Enter a JSON configuration, and then click **Save**.

- **[JSON for Report Metadata](https://help.salesforce.com/s/articleView?id=ind.tpm_rtr_concept_json_report_metadata.htm&release=264.0.0&type=5)**  
    Datasources, attributes, filters, and UIMapping are the components of the JSON structure of report metadata.
- **[Properties of a Filter](https://help.salesforce.com/s/articleView?id=ind.tpm_rtr_concept_json_filters.htm&release=264.0.0&type=5)**  
    Define the properties of a filter to determine the capability of the filter.
- **[Components of UIMapping](https://help.salesforce.com/s/articleView?id=ind.tpm_rtr_concept_json_uimapping.htm&release=264.0.0&type=5)**  
    A report can either be shown as a flatlist, scorecard, or chart.
- **[Reports for Custom Months and Quarters](https://help.salesforce.com/s/articleView?id=ind.tpm_rtr_enable_custom_monthly_reports.htm&release=264.0.0&type=5)**  
    If you set up custom months and quarters for your sales organization, you can create reports for custom weeks by default. However, you must update the report metadata JSON to view reports for the custom months and quarters.
- **[Preconfigured Report Metadata](https://help.salesforce.com/s/articleView?id=ind.tpm_rtr_concept_preconfigures_report_def.htm&release=264.0.0&type=5)**  
    You can use preconfigured report metadata to create reports, however you must create the app page and include the report in TPM. To see KPIs of your org in a report, modify a preconfigured report metadata and replace its KPIs with your org’s KPIs.
- **[Examples: JSON for Report Metadata](https://help.salesforce.com/s/articleView?id=ind.tpm_rtr_concept_json_structure_described_rep.htm&release=264.0.0&type=5)**  
    Here are a few examples of report configurations.