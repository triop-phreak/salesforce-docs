---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5677d8c13300c975cbc135f2fb6cdaeaf012bccaa75e1f5f41c9f9d4a03f3b39
title: View and Classify Results with Data Detect Legacy-Managed Package
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/einstein_data_detect_view_results.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.einstein_data_detect_view_results.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fd19cd66e563a3efd88b40d25afc45a1835f8a1e169299043818be8324d45875
description: You can view the aggregate results of completed scans and see a breakdown of the results by object and field. Results also include data classification assignments, which help you better understand your organization’s data governance posture. See which fields aren’t categorized and add or adjust a field’s category based on the data detected. Data classifications are useful for reporting as well as creating Transaction Security and Shield Platform Encryption policies.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# View and Classify Results with Data Detect Legacy-Managed Package

You can view the aggregate results of completed scans and see a breakdown of the results by object and field. Results also include data classification assignments, which help you better understand your organization’s data governance posture. See which fields aren’t categorized and add or adjust a field’s category based on the data detected. Data classifications are useful for reporting as well as creating Transaction Security and Shield Platform Encryption policies.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d192367e75">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d192367e75 ">To use Data Detect:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d192367e75 ">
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

1. In the Data Detect managed package app, select the **Results** tab.
2. Find the scan you want to see the results for. From the action menu, select **View.**
    
    The Scan Results page opens with a dashboard showing the aggregated results of all objects and fields included in the policy.
3. To see aggregated results of all objects scanned, select **Aggregate Usage Report** .
    
    The Usage Report dashboard shows how many objects, fields, and records were included in the policy’s last scan. It also displays breakdowns of the patterns detected and how many fields have assigned compliance categories and field owners. Categories are based on [Data Classification metadata](https://help.salesforce.com/articleView?id=xcloud.data_classification_metadata_fields.htm&type=5&language=en_US) values previously assigned to those fields.
4. To view results for each object, select an object from the panel.
5. Select a field from the panel.
    
    A dashboard opens with field metrics, a list of detected patterns, and data classification sections.
    
    If patterns are detected, the top 50 results are listed in the Data Patterns section. The record ID appears along with the pattern type that was found in the selected field. The table shows a portion of the sensitive value found along with the surrounding characters for context.
6. To view the record detail page for records, click the record ID.
    
    A new tab opens, displaying information you can use to act on the sensitive data.
    
    ![Einstein Data Detect Scan Results page, showing field metrics and detected patterns.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/edd_scan_result_field_patterns.png)
7. Expand the Data Classification section.
    
    If the field has existing data classification assignments, those assignments appear. You can edit data classification assignments in this section, including assigning a field owner or changing compliance categories or sensitivity levels.
    
    ![Editable data classification section of the Einstein Data Detect scan results page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/edd_data_classification.png)