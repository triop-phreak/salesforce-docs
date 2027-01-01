---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 62bc0d49bebd113286e116f1ff6b9f299a2b04a27d9aabfc73283b1aa31043f5
title: Add Benefit Mappings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/user_rebates_adv_add_benefit_mappings.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.user_rebates_adv_add_benefit_mappings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 70f4fa30176b4267baa1297204f4ed452e41a9b3d0d8a5ef739f0f1d547d1816
description: Create qualifying criteria for your benefits to differentiate them by product category, region, and other business-specific dimensions. To introduce the criteria into the benefit structure, map similar fields in the Program Rebate Type Benefit and the Transaction Journal objects.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Add Benefit Mappings

Create qualifying criteria for your benefits to differentiate them by product category, region, and other business-specific dimensions. To introduce the criteria into the benefit structure, map similar fields in the Program Rebate Type Benefit and the Transaction Journal objects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Rebate and Accrual Management Advanced enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d18198e63">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18198e63 ">To create a Program Rebate Type Benefit Mapping</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18198e63 ">Rebate and Accrual Management Advanced Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. Open the record of the rebate program that you want to activate, and select the Benefit Mappings related list on the Related tab. Or from App Launcher search, enter Program Rebate Type Benefit Mappings, and then select Program Rebate Type Benefit Mappings.
2. Click New.
3. Provide these details, and then save your changes.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18198e116">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18198e119">Value</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d18198e116 ">Program Rebate Type</td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d18198e119 ">Name of the rebate type for which you create a mapping. When you create benefit mappings from the Related tab of a rebate type, this value defaults to the current rebate type.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d18198e116 ">Benefit Field</td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d18198e119 ">Field on the Program Rebate Type Benefit object.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d18198e116 ">Source Field</td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d18198e119 ">
                  <p>Field on the Transaction Journal object. In the Advanced engine, map
                    directly to Transaction Journal fields that serve as the source for benefit
                    criteria matching. </p>
                  <p style="margin-bottom:0;">When benefit mappings are configured, the engine uses
                    exact matching between the benefit's mapped field value and the transaction
                    data. If no exact match is found, benefit isn't applied to the
                    transaction.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d18198e116 ">Payout Source Field</td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d18198e119 ">
                  <p>Field on the Payout Source (e.g., Product) used in Advanced Rebate
                    Management to map payout data directly to benefit criteria.</p>
                  <p style="margin-bottom:0;">Unlike
                    Classic Rebate Management (which mapped via Rebate Member Product Aggregate),
                    the Advanced engine uses the Payout Source Field on Benefit Mappings. This
                    enables direct mapping between payout source attributes (such as Product or
                    Product ID) and benefit fields.</p>
                </td>

              </tr>
            </tbody>
          </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/images/icon_note.png)

Note

- You can add up to ten benefit mappings for a rebate type.
- Ensure that benefit mapping source fields are selected in the Transaction Journal datasource node and mapped to the appropriate anchor in the Writeback to Accrual and Payout Input Ingest DLO node in your cloned Data Preparation DPE.