---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1b38f92ec9470c1d39210daf40ab1444fad985f4727794051f00bcba3a15904c
title: Review Data Detect Legacy-Managed Package Scan Logs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/einstein_data_detect_run_logs.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.einstein_data_detect_run_logs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d46dfe0b56d1c01694c00d80b3fe4d06f64e423ffaa4ec8e8fd5da6b1f900e89
description: Data Detect legacy-managed package scan logs offer insight into whether scans completed successfully. If a scan encountered an error or aborted unexpectedly, logs contain the error message and details about the issue.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Review Data Detect Legacy-Managed Package Scan Logs

Data Detect legacy-managed package scan logs offer insight into whether scans completed successfully. If a scan encountered an error or aborted unexpectedly, logs contain the error message and details about the issue.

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
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d199516e75">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d199516e75 ">To use Data Detect:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d199516e75 ">
              <p>Modify All Data </p>
              <p>AND</p>
              <p>API Enabled</p>
              <p>AND</p>
              <p style="margin-bottom:0;">System
                Administrator</p>
            </td>

          </tr>
        </tbody>
      </table>

1. In the Data Detect app, select the **Scan Logs** tab.
    
    The page lists all scans.
2. To view a log, click a value in the Scan Log Number column.
    
    A detail view opens showing information about the scan including the run ID, the policy ID, and other information about the policy and scan results. The Messages section shows the scan status and any errors.
3. If the Error Message field in the Message section includes an error, you can find more information in the log’s related content.
    1. Select the **Related** tab.
        
        A list of the objects included in the policy appears.
    2. If the Status column next to an object contains a value other than Success, select the object.
        
        A detail page for the object opens, including a field for error messages.