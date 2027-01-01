---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1c0b9dea110723dafda90236e07dc27593580c25db562d69e09ef0cec1b685a6
title: Data Detect Legacy-Managed Package
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/data_detect_managed_package.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.data_detect_managed_package.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8ec55d88ab45d9b063d31ef04412c635afcbf16c59017dace8f03de5acfd8f40
description: Data Detect legacy-managed package helps you identify sensitive data within your org so you can take steps to protect it. It uses native platform-native technology so that you don’t rely on third-party services or port your data outside of Salesforce. Use Data Detect legacy-managed package to expedite data categorization by aligning data sensitivity levels and categories to actual field data.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Data Detect Legacy-Managed Package

Data Detect legacy-managed package helps you identify sensitive data within your org so you can take steps to protect it. It uses native platform-native technology so that you don’t rely on third-party services or port your data outside of Salesforce. Use Data Detect legacy-managed package to expedite data categorization by aligning data sensitivity levels and categories to actual field data.

### Required Editions

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note The Data Detect legacy-managed package is unavailable for Summer '26. If you enabled Data Detect legacy-managed package before Summer '26, it remains available in your Salesforce org. We recommend that you use the new Salesforce Data Detect app instead. The new Data Detect app is now part of the Shield app. See [Data Detect End of Support](https://help.salesforce.com/s/articleView?id=005132108&type=1&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and
              <strong>Developer</strong> Editions.
            </p>
            <p style="margin-bottom:0;">Requires the Salesforce Shield add-on subscription or
              the Data Detect add-on license.</p>
          </td>

        </tr>
      </tbody>
    </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:100%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d196106e77">Compatibility</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Compatibility" class="slds-cell-wrap" style="vertical-align:top;" headers="d196106e77 ">
            <p>Data Detect managed package is compatible with:</p>
            <ul>
              <li>AppExchange applications</li>

              <li>Sales Cloud</li>

              <li>Salesforce Industries</li>

              <li>Salesforce Platform</li>

              <li>Service Cloud</li>

              <li>Work.com</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>

- **[Data Detect Legacy-Managed Package Glossary](https://help.salesforce.com/s/articleView?id=xcloud.einstein_data_detect_glossary.htm&release=264.0.0&type=5)**  
    Familiarize yourself with common Data Detect terms.
- **[Install and Configure the Data Detect Legacy-Managed Package](https://help.salesforce.com/s/articleView?id=xcloud.einstein_data_detect_install_package.htm&release=264.0.0&type=5)**  
    You can install the Data Detect legacy-managed package in production and sandboxes. After you install the package, configure access controls to make sure that users can access it.
- **[Create a Data Detect Legacy-Managed Package Policy](https://help.salesforce.com/s/articleView?id=xcloud.einstein_data_detect_policy.htm&release=264.0.0&type=5)**  
    Data Detect legacy-managed package policies look for data patterns across fields and objects that you select. You can create multiple policies that help you find sensitive data that users inadvertently enter into fields across your org.
- **[Scan for Patterns with Data Detect Legacy-Managed Package](https://help.salesforce.com/s/articleView?id=xcloud.einstein_data_detect_scan.htm&release=264.0.0&type=5)**  
    Data Detect legacy-managed package scans data based on your Data Detect policy settings. You can scan data in activated policies at any time.
- **[View and Classify Results with Data Detect Legacy-Managed Package](https://help.salesforce.com/s/articleView?id=xcloud.einstein_data_detect_view_results.htm&release=264.0.0&type=5)**  
    You can view the aggregate results of completed scans and see a breakdown of the results by object and field. Results also include data classification assignments, which help you better understand your organization’s data governance posture. See which fields aren’t categorized and add or adjust a field’s category based on the data detected. Data classifications are useful for reporting as well as creating Transaction Security and Shield Platform Encryption policies.
- **[Review Data Detect Legacy-Managed Package Scan Logs](https://help.salesforce.com/s/articleView?id=xcloud.einstein_data_detect_run_logs.htm&release=264.0.0&type=5)**  
    Data Detect legacy-managed package scan logs offer insight into whether scans completed successfully. If a scan encountered an error or aborted unexpectedly, logs contain the error message and details about the issue.