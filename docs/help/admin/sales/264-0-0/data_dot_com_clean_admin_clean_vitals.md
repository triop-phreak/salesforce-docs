---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0ec1265d5e59abf5759474a290107f07c60705edbb70bf938e9648a73c64bd62
title: Check the Match Rates for a Data Service
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/data_dot_com_clean_admin_clean_vitals.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.data_dot_com_clean_admin_clean_vitals.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bd79c2cd25fd4fce2b0da0b17d5cb41c417cb0f56e35f5f8a73e4199e3d4fede
description: Monitor the percentage of your records that data integration rules have matched to a record in data services. When records are matched, the data service can update them.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Check the Match Rates for a Data Service

Monitor the percentage of your records that data integration rules have matched to a record in data services. When records are matched, the data service can update them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d4494e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4494e66 ">To check match rates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4494e66 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. In Setup, use the Quick Find box to find **Data Integration Metrics**.
2. ![Match rates for a data integration rule (Bombora Purchase Intent Information)](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-data_quality-264-0-0-production-enus/98dab415-998c-4450-88be-9b47e8e33be5/data_quality/images/data_integration_discovery_match_rates.png)
    
    On the Match Rates tab (1), select a data service from the dropdown menu (2).
    
    Match rates are displayed 24 hours after you activate a rule. After that, match rates are aggregated and updated nightly.
    
    The Errors column shows the number of errors that occurred when the rule ran. An error occurs if a trigger, workflow rule, duplicate rule, or validation rule prevents a record from being updated. To download a file that includes the ID of each record with an error and the associated error message, click the number of errors. Only the most recent error for a record is available. The Errors column includes a maximum of 10,000 errors per data integration rule.