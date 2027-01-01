---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2464a196625e1855dfa3d6ed68f1664185b2a5bc231aed4bc998a0a73a188194
title: Find Provider Details in Crisis Support Center Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/crisis_center_find_provider_details.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.crisis_center_find_provider_details.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ed0c17197c31ecdb8bd9ce48677da1f4dadaa1f09b833c5b8778bc2db08e9df7
description: Use the Provider Search component to search for healthcare providers based on criteria such as location and specialty. Then, select up to 50 provider records to share in an email or document, or generate a PDF report.
products:
  - Health
release: "264"
---
# Find Provider Details in Crisis Support Center Management

Use the Provider Search component to search for healthcare providers based on criteria such as location and specialty. Then, select up to 50 provider records to share in an email or document, or generate a PDF report.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d60997e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d60997e66 ">To use the Crisis Support Center Management app </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d60997e66 ">Manage Crisis Support Center Management App</td>

          </tr>
        </tbody>
      </table>

1. Search for a provider using **Provider Name**, **Facility Name**, or **Specialty**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note You can select one or more items from each dropdown list. The resulting search results include providers who meet at least one of those items, not all of them.
2. Provide the patient's address to see the distance from each provider's location.
3. Click **Search**.
4. Share results as needed.
    1. To copy and share a single result, click ![Copy button icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/bi_dashboards_copy_icon.png).
    2. To copy and share multiple results, select up to 50 records, then click ![Action dropdown](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/action_dropdown.png), and select **Copy Selected Records**.
    3. To generate a report, click ![Action dropdown](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/action_dropdown.png), and select **Generate Report**. Find the report in Files and in the Attachments related list on the relevant case record.

#### See Also

- [_Salesforce Help_: Enable Provider Search and Set Up Data for Crisis Support Center Management](https://help.salesforce.com/s/articleView?id=ind.admin_crisis_center_enable_provider_search.htm&type=5&language=en_US)