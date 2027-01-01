---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1b183791423475d4ca87b1df5ef54070c65b7d7bc95ca99b7e66807b698e4471
title: Group Rebate Payouts by Region and Aggregate by Member (Example)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/admin_rebates_group_payouts_by_region_and_aggregate_by_member.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_group_payouts_by_region_and_aggregate_by_member.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dd189e8a6496ecff083ae46e5bff02b8faa44b66e46dd8acc2f3b0fd4ae138e6
description: A company wants to group and aggregate transaction data of rebate program members by region of sale. Program managers and sales managers want to track and reward members based on region-specific sales. Also, the benefits rolled out to the members vary by region. Region-based numbers give insight into the regions where the company can promote their products and increase their footprint. This example shows how you can achieve the aggregation.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Group Rebate Payouts by Region and Aggregate by Member (Example)

A company wants to group and aggregate transaction data of rebate program members by region of sale. Program managers and sales managers want to track and reward members based on region-specific sales. Also, the benefits rolled out to the members vary by region. Region-based numbers give insight into the regions where the company can promote their products and increase their footprint. This example shows how you can achieve the aggregation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Rebate Management enabled.</td></tr></tbody></table>

## Rebate Program Rules

Create a rebate program record named Annual Rebate Program. Add members to the rebate program. Add accounts of distributors who sell in the APAC, AMER, and EMEA regions as program members. Define the payout frequency as monthly and specify the program duration as one year.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/images/icon_note.png)

Note The admin has created a Picklist-type custom field named Region to the Account object., with the picklist values APAC, AMER, and EMEA.

## Member Transactions with Territory Information

The transactions are stored in the Transaction Journal object. The admin adds the custom field Region to the object. When a transaction is submitted for a program member, the region of sale is captured.

Here are sample Transaction Journal records for January 2021.

    
| Record | Activity Date | Transaction Amount | Transaction Quantity | Region |
| --- | --- | --- | --- | --- |
| Record 1 | Jan 01, 2021 | $1000 | 5 | APAC |
| Record 2 | Jan 12, 2021 | $1200 | 10 | EMEA |
| Record 3 | Jan 16, 2021 | $800 | 7 | AMER |
| Record 4 | Jan 28, 2021 | $3000 | 12 | APAC |

## Data Processing Engine Logic

The admin clones and customizes the Aggregate by Member Data Processing Engine template to create a definition. Then, the admin adds the group and aggregate criteria for Region to the definition. The admin can apply these changes to the nodes in the definition.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50202e211">Node</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50202e214">Node Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50202e217">Action Required</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Node" class="slds-cell-wrap" style="vertical-align:top;" headers="d50202e211 ">Transaction Journal</td>

            <td data-label="Node Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d50202e214 ">Data Source</td>

            <td data-label="Action Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d50202e217 ">Add Region as a selected field.</td>

          </tr>
          <tr class="">
            <td data-label="Node" class="slds-cell-wrap" style="vertical-align:top;" headers="d50202e211 ">Rebate Member Product Aggregate</td>

            <td data-label="Node Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d50202e214 ">Data Source</td>

            <td data-label="Action Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d50202e217 ">
              <p>Add Region as a selected field.</p>
              <p style="margin-bottom:0;">The admin has created a custom field Region of type Picklist to the Rebate Member
                Product Aggregate object.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Node" class="slds-cell-wrap" style="vertical-align:top;" headers="d50202e211 ">Add Rebate Type and Payout Period to Transaction Journals</td>

            <td data-label="Node Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d50202e214 ">Join</td>

            <td data-label="Action Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d50202e217 ">Add Region as a selected field to the first join node, Filter Journals By Usage
              Type.</td>

          </tr>
          <tr class="">
            <td data-label="Node" class="slds-cell-wrap" style="vertical-align:top;" headers="d50202e211 ">Look Up Existing Aggregate Data</td>

            <td data-label="Node Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d50202e214 ">Join</td>

            <td data-label="Action Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d50202e217 ">
              <p>Add Region as a selected field to the first and second nodes:</p>
              <ul>
                <li>Total Transaction Amount and Total Quantity</li>

                <li>Rebate Member Product Aggregate</li>

              </ul>
              <p style="margin-bottom:0;">Add a map to join these fields from both the join nodes.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Node" class="slds-cell-wrap" style="vertical-align:top;" headers="d50202e211 ">Total Transaction Amount and Total Quantity</td>

            <td data-label="Node Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d50202e214 ">Group and Aggregate</td>

            <td data-label="Action Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d50202e217 ">Add Region as a selected group field.</td>

          </tr>
          <tr class="">
            <td data-label="Node" class="slds-cell-wrap" style="vertical-align:top;" headers="d50202e211 ">Upsert Total Transaction Amount and Total Quantity</td>

            <td data-label="Node Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d50202e214 ">Writeback</td>

            <td data-label="Action Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d50202e217 ">
              <p>Add a row to define these fields:</p>
              <ul>
                <li>Source field: Region in the Transaction Journal</li>

                <li>Target field: Region in the Rebate Member Product Aggregate</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

The admin activates the customized Aggregate by Member definition.

## Aggregated Information

The admin schedules to run the Rebate Orchestration flow weekly. The Aggregate by Member data processing engine definition is triggered whenever the flow runs, and the processed values update in the writeback object, Rebate Member Product Aggregate, with each run.

The sample records in the Rebate Member Product Aggregate object show the final grouped and aggregated data for Acme for January 2021. A record is created for each region.

   
| Member | Transaction Amount | Transaction Quantity | Region |
| --- | --- | --- | --- |
| Acme | $4000 | 17 | APAC |
| Acme | $1200 | 10 | EMEA |
| Acme | $800 | 7 | AMER |

#### See Also

- [Trailhead: Data Processing Engines with Rebate Management](https://trailhead.salesforce.com/en/content/learn/modules/data-processing-engine-in-rebate-management)
- [Run a Data Processing Engine Definition in Flows](https://help.salesforce.com/s/articleView?id=ind.dpe_run.htm&type=5&language=en_US)