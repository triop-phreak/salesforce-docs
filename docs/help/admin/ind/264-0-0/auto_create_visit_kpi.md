---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4409156ecaabf6f3ca3b0c8d220cc0385a45373cd9875c693fe8ecee5a1da1ea
title: Create Dealer Visit Key Performance Indicators
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_create_visit_kpi.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_create_visit_kpi.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6cccbb3ca0ca331151e3815734170d19846f2a80196b62b4b41d548b7ab7140d
description: Create Generic Visit Key Performance Indicator records to relate an assessment indicator definition to a visit task context. For example, a visit task, Quarterly Product Recalls, can be related to an assessment indicator definition, Number of Damaged Spare Parts. The sales manager can estimate an expected value based on the average number of damaged spare parts reported by dealers over the past few years per visit. During the visit, the district manager or evaluation officer can check with the dealer and capture the actual value based on how many damaged spare parts exist in a showroom. The sales manager can then find the information for both expected and actual values on the Generic Visit Key Performance Indicator record.
products:
  - Automotive
release: "264"
---
# Create Dealer Visit Key Performance Indicators

Create Generic Visit Key Performance Indicator records to relate an assessment indicator definition to a visit task context. For example, a visit task, Quarterly Product Recalls, can be related to an assessment indicator definition, Number of Damaged Spare Parts. The sales manager can estimate an expected value based on the average number of damaged spare parts reported by dealers over the past few years per visit. During the visit, the district manager or evaluation officer can check with the dealer and capture the actual value based on how many damaged spare parts exist in a showroom. The sales manager can then find the information for both expected and actual values on the Generic Visit Key Performance Indicator record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d90402e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d90402e63 ">To create generic key performance indicators:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d90402e63 ">
              <ul>
                <li>Partner Visit Management permission set</li>

                <li>Create access on Generic Visit Key Performance Indicator</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Generic Visit Key Performance Indicators**, and then click **New**.
2. Search for and select a Visit Task Context record.
3. Search for and select an Assessment Indicator Definition record.
4. Based on the field type of the assessment indicator, define the expected value.
5. Save your changes.
    
    ![A visit key performance indicator record.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/automotive/images/auto_visits_kpi.png)

After a visit task is completed, the actual value for the assessment indicator is populated.