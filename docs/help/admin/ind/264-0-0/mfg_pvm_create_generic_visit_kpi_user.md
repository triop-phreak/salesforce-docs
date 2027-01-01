---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 89aaae1c97d96c2bd7072bde3f9f3216e9a39483311b76055ca85fb82d6d3eca
title: Compare Targets and Actuals with Generic Visit Key Performance Indicators
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_pvm_create_generic_visit_kpi_user.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_pvm_create_generic_visit_kpi_user.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3d8d0606727d8493eda8fe026216c49686819622229474be31c3596d7c4357f0
description: Create Generic Visit Key Performance Indicator records to associate an assessment indicator definition to a visit task context. These records help sales managers compare expected versus actual values for metrics captured for a particular task.
products:
  - Manufacturing
release: "264"
---
# Compare Targets and Actuals with Generic Visit Key Performance Indicators

Create Generic Visit Key Performance Indicator records to associate an assessment indicator definition to a visit task context. These records help sales managers compare expected versus actual values for metrics captured for a particular task.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d61105e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d61105e66 ">To create generic key performance indicators:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d61105e66 ">
              <ul>
                <li>Partner Visit Management permission set</li>

                <li>Create access on Generic Visit Key Performance Indicator</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

For example, a visit task context Sales Agreement Renewals can be associated with an assessment indicator definition Number of Sales Agreements to Renew. The sales manger can review the sales agreements with a specific partner account that are expected to be renewed in the next six months and define the expected value. During the visit, a field rep can check with the distributor and capture the actual value based on how many the dealer wants to actually renew. The sales manger can find this information for both expected and actual values on a Generic Visit Key Performance Indicator record and take next steps.

1. From the App Launcher, find and select **Generic Visit Key Performance Indicators**, and then click **New**.
2. Search for and select a **Visit Task Context** record.
3. Search for and select an **Assessment Indicator Definition** record.
4. Based on the field type of the assessment indicator, define the **Expected Value**.
5. Save your changes.
    
    ![A generic visit task context](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/pvm_generic_visit_key_performance_indicator.png)

After a visit task is completed, the actual value for the assessment indicator is populated.