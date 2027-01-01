---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 647c2ed516aa25c9e17a3afa9db329304bb9aa6c3019a16a6c991100b005a06f
title: Scan for Patterns with Data Detect Legacy-Managed Package
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/einstein_data_detect_scan.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.einstein_data_detect_scan.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 83dbaa8be0fe0e38351ec8602f0e8b6f72a9e8b9498c49c742f3be81dc412712
description: Data Detect legacy-managed package scans data based on your Data Detect policy settings. You can scan data in activated policies at any time.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Scan for Patterns with Data Detect Legacy-Managed Package

Data Detect legacy-managed package scans data based on your Data Detect policy settings. You can scan data in activated policies at any time.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d54953e75">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d54953e75 ">To use Data Detect:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d54953e75 ">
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

1. On the Policy page, in the action menu for the policy you want to scan, click **Edit**.
2. On the policy’s page, click **Activate Policy**.
3. Click **Scan**.
    
    Data Detect looks for patterns specified by your policy. When the scan is finished, you can view the results on the Scan Results page.
4. To run another scans on the same policy, click **Deactivate Policy**. Then reactivate it and click **Scan**.