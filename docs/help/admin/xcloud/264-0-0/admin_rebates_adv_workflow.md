---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 70917e208987905f7d01c76bd32b1e9cd956402d87301d5a9e7bfaaf541c26e1
title: Rebate and Accrual Management Advanced Workflow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/admin_rebates_adv_workflow.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_adv_workflow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e046130123d4059d2bbfd2c77871b06bfa85591994d2b550675576467ea98a33
description: Understand the end-to-end workflow, the Data 360 integration, and the key decisions involved in each step.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Rebate and Accrual Management Advanced Workflow

Understand the end-to-end workflow, the Data 360 integration, and the key decisions involved in each step.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Rebate and Accrual Management Advanced enabled.</td></tr></tbody></table>

## Prepare the Org

The Salesforce Admin enables Rebate and Accrual Management Advanced, and Data 360 in Setup. The Admin then navigates to Data Kits to deploy the Accrual and Payout Engine. This deployment is critical as it creates the Data Lake Objects (DLOs) in Data 360 required for high-volume processing. Finally, the Admin assigns the Advanced Rebate Admin and User permission sets. See [Set Up Rebate and Accrual Management Advanced](https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_adv_setup.htm&type=5&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/images/icon_note.png)

Note Rebate and Accrual Management Advanced is available in Salesforce Go. We recommend setting up features for Rebate and Accrual Management Advanced using the Salesforce Go guided setup. To learn more about Salesforce Go, see [Discover and Set Up Features With Salesforce Go](https://help.salesforce.com/s/articleView?id=xcloud.setup_salesforce_go.htm&type=5&language=en_US).

## Understand Data Lake Objects (DLOs)

The Accrual and Payout Engine uses a set of Data Lake Objects (DLOs) in Data 360 to stage, process, and transfer data between Salesforce Core and the calculation engine. Each DPE definition reads from and writes to specific DLOs during the accrual and payout calculation sequence. See [Data Lake Objects in Rebate and Accrual Management Advanced](https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_adv_dlos.htm&type=5&language=en_US).

## Configure Data Processing Engine (DPE) Templates

The advanced engine uses a coordinated sequence of DPE definitions. The same six definitions calculate accruals, payouts, or both — the output produced depends on the Calculation Basis set on each rebate type.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17603e105">DPE</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17603e108">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="DPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d17603e105 ">Advanced Rebate and Accrual Pre-Processing - Rule Configuration</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d17603e108 ">Maps your program rules, tiers, dates, and anchors into metadata that Data 360
              understands.</td>

          </tr>
          <tr class="">
            <td data-label="DPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d17603e105 ">Advanced Rebate and Accrual Pre-Processing - Data Preparation</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d17603e108 ">Ingests raw data from Transaction Journals and member records into the Data
              Lake Objects used by the engine.</td>

          </tr>
          <tr class="">
            <td data-label="DPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d17603e105 ">Accrual and Payout Engine - Delta Calculation</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d17603e108 ">Compares the current run with the previous run to identify which new or
              modified records are eligible for calculation.</td>

          </tr>
          <tr class="">
            <td data-label="DPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d17603e105 ">Accrual and Payout Engine - Rule Processing</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d17603e108 ">Executes the actual financial calculations to generate accruals and payouts for
              the qualified transactions.</td>

          </tr>
          <tr class="">
            <td data-label="DPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d17603e105 ">Advanced Rebate and Accrual Post-Processing - Source Generation</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d17603e108 ">
              <p style="margin-bottom:0;" dir="ltr">Aggregates the calculated results, including any automated adjustments,
                and writes them back from Data 360 to Salesforce Core, based on the Calculation
                Basis of each rebate type. For accrual results, it updates the Program Rebate Type
                Accrual Source, Program Rebate Type Accrual, and Rebate Program Member Accrual
                objects. For payout results, it updates the Program Rebate Type Payout Source,
                Program Rebate Type Payout, and Rebate Program Member Payout objects.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="DPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d17603e105 ">Advanced Rebate and Accrual Post-Processing - Status Update</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d17603e108 ">Closes accrual and payout periods once the period end date has passed and
              updates record status and the last calculation date. On accrual period closure,
              associated member accruals are set to Calculated; on payout period closure,
              associated member payouts are set to System Calculated.</td>

          </tr>
        </tbody>
      </table>

See [Data Processing Engine (DPE) Definitions](https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_adv_dpe_example.htm&type=5&language=en_US).

## Create Advanced Rebate Programs

Program managers design the rebate program and set the Execution Type to Advanced. They enroll partner accounts as members and define the independent accrual and payout details. See [Create an Advanced Rebate Program](https://help.salesforce.com/s/articleView?id=xcloud.user_rebates_adv_create_manage_programs.htm&type=5&language=en_US).

## Get Transaction Data for Accrual and Payout Processing

To run the Accrual and Payout engine, transaction data must be available either in the Transaction Journal object or directly in [AccrualAndPayoutInputDayIngest\_dll](https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_adv_dlos_input_layer.htm&type=5&language=en_US) Data Lake Object in Data 360.

If your transaction data exists in Salesforce objects such as orders, convert it into the Transaction Journal format using one of the following methods:

- Create a custom Data Processing Engine (DPE) to map your source object fields to the Transaction Journal.
- Use standard integration techniques such as Bulk API or Data Loader to load data from external systems.

See [Populate Transaction Data in Transaction Journals](https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_adv_populate_transaction_journals.htm&type=5&language=en_US).

Once data is in the Transaction Journal, the pre-processing DPEs transform it into the input format required by the Accrual and Payout engine.

If your data is already structured in the required format, you can populate the DLOs in Data 360 directly and run the engine without going through the Transaction Journal.

## Monitor Calculation Processes and Data

Admins and program managers track the progress and accuracy of calculations at multiple levels:

- View Accrual Sources: Review the Rebate Program Member Accrual, Program Rebate Type Accrual, and Program Rebate Type Accrual Source objects to see aggregated liability data synced back from Data 360.
- View Payout Sources: Review the Rebate Program Member Payout, Program Rebate Type Payout, and Program Rebate Type Payout Source objects to see aggregated payout amounts synced back from Data 360.
- If transactions are missing from your accruals or payouts, use the AccrualAndPayoutTierStage\_dll as the primary diagnostic tool. Check these fields:

 
| Field | What to Look For |
| --- | --- |
| NewStartDate\_\_c / NewEndDate\_\_c | If null, the engine found no qualifying transactions for that member in the period for the given tier. |
| NewFromValue\_\_c / NewToValue\_\_c | Use these to verify if the cumulative quantity is actually crossing the expected tier boundary |
| RowStatus\_\_c | Confirms whether the record was reprocessed or bypassed as Unmodified. A status of Unmodified is expected on re-runs where nothing changed — it's a problem only when you expect new or updated data. |
| CumulativeQualifierValue\_\_c | Compare against NewFromValue\_\_c / NewToValue\_\_c to confirm whether the cumulative quantity is crossing the expected tier boundary. |
| NewInputStart\_\_c / NewInputEnd\_\_c | Use these to trace the first and last input transactions the engine counted in the tier. |
| NewInputStartOffset\_\_c / NewInputEndOffset\_\_c | Use these to confirm the engine isn't double-counting or skipping input across tier boundaries. The offset accounts for the input measure value already counted in the previous tier. |

See [Data Lake Objects in Rebate and Accrual Management Advanced](https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_adv_dlos.htm&type=5&language=en_US).

## Approve Accruals and Payouts

The Program Manager can review the detailed accrual data in [Rebate Program Member Accrual](https://developer.salesforce.com/docs/atlas.en-us.channel_revenue_management_dev_guide.meta/channel_revenue_management_dev_guide/sforce_api_objects_rebateprogrammemberaccrual.htm), [Program Rebate Type Accrual](https://developer.salesforce.com/docs/atlas.en-us.channel_revenue_management_dev_guide.meta/channel_revenue_management_dev_guide/sforce_api_objects_programrebatetypeaccrual.htm), and [Program Rebate Type Accrual Source](https://developer.salesforce.com/docs/atlas.en-us.channel_revenue_management_dev_guide.meta/channel_revenue_management_dev_guide/sforce_api_objects_programrbttypeacrusource.htm) objects. To view the final accrued amount for a member, refer to the Final Accrued Amount field on the Rebate Program Member Accrual object. Similarly, the Program Manager can review payout data in the Rebate Program Member Payout, Program Rebate Type Payout, and Program Rebate Type Payout Source objects, and review the final payout amount on the Rebate Program Member Payout object. After internal approval, use integration mechanisms such as APIs or Data Loader to pull these amounts into your ERP system.