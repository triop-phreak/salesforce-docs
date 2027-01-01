---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f89b639395a914e4c7b5730ea71386a87894fc7af7ef2e5b57379523394ebc50
title: Report On Usage by Feature With Digital Wallet
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/wallet_report_usage_by_feature.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.wallet_report_usage_by_feature.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9cdd5585c0a961e2ce6dcf7dd5229738b586183620de2963c9f0697c67ddfa4e
description: To gain deeper insights into your consumption for specific features, you can build a custom report to monitor and analyze usage patterns. For a streamlined setup, you can base your new report on the out-of-the-box Consumption by Feature report found in the Consumption Insights dashboard. Optionally, to boost the readability of your report, you can swap the cryptic developer (API) feature name for the customer-facing feature name by creating a batch data transform.
products:
  - Cross Cloud
  - Data 360
release: "264"
---
# Report On Usage by Feature With Digital Wallet

To gain deeper insights into your consumption for specific features, you can build a custom report to monitor and analyze usage patterns. For a streamlined setup, you can base your new report on the out-of-the-box Consumption by Feature report found in the Consumption Insights dashboard. Optionally, to boost the readability of your report, you can swap the cryptic developer (API) feature name for the customer-facing feature name by creating a batch data transform.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d6679e69">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6679e69 ">To access Digital Wallet:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6679e69 ">View Consumption</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6679e69 ">To transform data:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6679e69 ">Data Cloud Architect permission set</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6679e69 ">To create Data 360 reports:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6679e69 ">Create and Customize Reports</td>

        </tr>
      </tbody>
    </table>

If you want to add more dimensions to your custom report, see [TenantEnrichedUsageEvent Data Lake Object](https://help.salesforce.com/s/articleView?id=xcloud.wallet_teue_reference.htm&release=264.0.0&type=5 "The TenantEnrichedUsageEvent Data Lake Object (DLO) is an enriched version of the TenantBillingUsageEvent DLO, specifically created and optimzed for consumption reporting. In addition to capturing raw usage data, it contains standard consumption tags that provide metadata alongside billing usage to enable further slicing and dicing for more advanced insights. This DLO fuels the data provided in the Digital Wallet out-the-box-reports and dashboards, and enables you to build your own custom reports. And best of all, you can create reports directly from it, and you don’t incur any costs when building a report based on it.") for a list of fields you can add for futher slicing and dicing.

- **[Create a Report from the Consumption by Feature Report](https://help.salesforce.com/s/articleView?id=xcloud.wallet_report_usage_by_feature_create.htm&release=264.0.0&type=5)**  
    Leverage the existing Consumption by Feature report in the Consumption Insights dashboard to quickly build a custom report to track and monitor specific features of interest. This method is the quickest and easiest way to build a consumption report by feature.
- **[Digital Wallet Report by Feature Examples](https://help.salesforce.com/s/articleView?id=xcloud.wallet_report_usage_by_feature_examples.htm&release=264.0.0&type=5)**  
    After you create your own version of a Consumption by Feature report, you can decide which features you want to track consumption for in this report. Here are some example feature reports for some popular Salesforce features.
- **[Display User-Friendly Feature Names in Your Report](https://help.salesforce.com/s/articleView?id=xcloud.wallet_report_usage_by_feature_transform.htm&release=264.0.0&type=5)**  
    To increase readability of your Digital Wallet feature report, you can swap cryptic Feature Developer (API) Names for the customer-facing feature name. You accomplish this goal by creating a batch data transform that maps the feature developer name to the user-friendly provisioned feature name.