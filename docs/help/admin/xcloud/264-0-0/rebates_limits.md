---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4c2498a85dbe89a3abb96556626e939eb542d07b893a83cec354edf3dbcf68e9
title: Considerations and Limitations for Rebate Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/rebates_limits.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.rebates_limits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ec840785ccd7f5daa1b5d097c941c1f34fc437bbd55efadcea798b4eb995e75f
description: Review these considerations and limitations before you start working with Rebate Management.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Considerations and Limitations for Rebate Management

Review these considerations and limitations before you start working with Rebate Management.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Rebate Management enabled.</td></tr></tbody></table>

## Considerations for Rebate Management

- Rebate Management is supported only on desktop and mobile devices.
- Run data processing engine jobs sequentially when you schedule a flow with Data Processing Engine action elements. If you clone the predefined Run Rebate DPE Jobs flow, it’s automatically implemented.
- Predefined data processing engine jobs are designed to run for all active programs, payout periods, and rebate types for all active rebate program members. To run the data processing engine jobs for specific programs, periods, rebate types, or members, pass the specific records as inputs for the Run Rebate DPE Jobs flow.
- It’s recommended to not associate more than 10,000 rebate types with over 100 unique rebate type filters with a single Data Processing Engine definition. Check the [Data Processing Engine Limits](https://help.salesforce.com/s/articleView?id=ind.dpe_limits.htm&type=5&language=en_US). Either associate the rebate types to multiple definitions or modify the inputs so that only a subset of program rebate types or payout periods is processed in a single run.
- You can configure up to 100,000 benefits for a rebate type. When uploading large volumes of data using [Data Loader](https://help.salesforce.com/s/articleView?id=xcloud.data_loader_about.htm&language=en_US), it's recommended to use the [serial concurrency mode](https://developer.salesforce.com/docs/atlas.en-us.api_asynch.meta/api_asynch/asynch_api_planning_guidelines.htm) to ensure consistent results. Serial concurrency mode for Bulk API jobs ensures that batches are processed one after another, in the order they are received, rather than in parallel. Internal validation has been performed with up to 10 benefits per rebate type. Using significantly more may impact processing efficiency and make it harder to trace payout calculation logic during analysis.
- You can’t create reports on transaction journal records for Experience Cloud users.
- If multiple benefits exist for a given rebate type, sort the underlying data by rebate type before uploading it using Data Loader.
- In a multicurrency setup, set the same default currency for the Integration User and the Data Processing Engine Writeback User profiles. If you aren’t using a data processing engine writeback user, use the same default currency for the System Administrator profile assigned to the Data Pipelines Base User permission set. The Rebate Management objects use multicurrency constructs in this manner.
    - Transaction Journal: Transactions can be recorded in the desired transaction currency.
    - Rebate Member Product Aggregate: When a data processing engine job runs to compute aggregates, the currency from the Transaction Journal is converted into the Integration User profile’s currency. Then, the amounts are stored in the aggregate object in the Writeback User profile's currency.
    - Program Rebate Type Payout Source: Payout sources are created in the aggregate row's currency code after benefit computations.
    - Program Rebate Type Benefit: In the benefit setup, the maximum and minimum values provided are considered to be in the currency of the aggregate row and are evaluated accordingly.
    - When creating a Transaction Journal in an org where both Rebate Management and Channel Partner Inventory Management are enabled:
        - Specify the Journal Type for Channel Partner Inventory Management. The Journal Type determines how the Transaction Journal is used within Channel Partner Inventory Management processes. If the Journal Type is left blank during creation, the system defaults the Usage Type to Rebates.
        - Configure DPE filtering on Status for Rebates Transaction Journals. Rebates DPEs do not automatically exclude records based on the Transaction Journal Status field. If customers intend to use the Status field (for example, Approved, Rejected, or Pending) to control which records generate aggregates or payouts, they must explicitly configure filters in the Rebates DPE definitions. For example, to ensure that only eligible records are processed and to exclude any status other than Approved (such as Pending or Rejected), include filter logic such as: TransactionJournal.Status = 'Approved'.
        - Review legacy records for compatibility. If existing Rebates Transaction Journal records default to a Pending status, note that DPEs do not filter by Status by default and will process all PoS transactions. Ensure that the appropriate DPE filter logic is configured so that the correct records are processed and unintended records are not included or excluded.

## Rebate Management Limitations

- [Data Processing Engine Limits](https://help.salesforce.com/s/articleView?id=ind.dpe_limits.htm&type=5&language=en_US)
- [Troubleshoot Data Processing Engine Issues](https://help.salesforce.com/s/articleView?id=ind.dpe_troubleshoot.htm&type=5&language=en_US)
- [Things to Keep in Mind While Using Batch Management](https://help.salesforce.com/s/articleView?id=ind.concept_batch_management_limits.htm&type=5&language=en_US)
- [Flow Limits and Considerations](https://help.salesforce.com/s/articleView?id=platform.flow_considerations.htm&type=5&language=en_US)
- [Get Member Details from Transaction Journals When Loyalty Management and Rebate Management Are Enabled](https://help.salesforce.com/s/articleView?id=xcloud.member_details_loyalty_rebate_flow.htm&type=5&language=en_US)
- When syncing the RebateProgramPayoutPeriod object via a Data Manager connection, the derived fields Total Approved Amount, Total Rejected Amount, and Number of Member Payouts are computed using SOQL queries at sync time. In orgs with approximately 25,000 or more RebateProgramPayoutPeriod records, the sync job can fail with a QUERY\_TIMEOUT error. If this occurs, the Job Monitor may show the job status as In Progress even after the failure. Check the failure message in the job details to confirm the actual job status.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/images/icon_note.png)

Note Data Processing Engine isn’t available in Government Cloud or Government Cloud Plus.

## Rebate Management Guardrails

Set up and maintain a rebate program with processes that calculate rebate amounts and generate payouts for rebate program members. These processes typically handle large volumes of rebate transactions across programs, periods, and members.

- Set up and maintain a rebate program with processes that calculate rebate amounts and generate payouts for rebate program members. These processes typically handle large volumes of rebate transactions across programs, periods, and members.
- Rebate Management supports high data volumes through batch processing using [Data Processing Engine (DPE)](https://help.salesforce.com/s/articleView?id=ind.dpe_intro.htm&language=en_US) and Batch Management. The recommended data volume guardrails have been tested and designed for scenarios where rebate payouts are issued to program members based on defined rebate types and associated benefits. These guardrails support effective planning and help ensure reliable performance during implementation. They are not strict technical limits, and actual results may vary depending on data size, complexity, and configuration.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/images/icon_note.png)
    
    Note The guardrails for processing specific transaction journal volumes remain consistent across industries. When applying these guardrails in a different industry, replace the Order object and its related considerations and assumptions with the object that generates transaction journals and ledgers in that context. The guardrails may vary depending on the complexity of the customer's requirements.
    
    To view Rebate Management licensing and packaging details, see [here](https://www.salesforce.com/manufacturing/channel-revenue-management/).

## Guardrails for End-to-End Orchestration Using DPE

The following scenario outlines an internally tested orchestration flow where transaction journals are processed through a data processing engine.

- Scenario 1
    
    Org Data Summary: Active counts of various data objects
    
      
    | Object | Count | Details |
    | --- | --- | --- |
    | Rebate Program | 5,000 |   |
    | Rebate Program Member | 15,000 | 3 members per program (two-level hierarchy with a parent) |
    | Rebate Periods | 60,000 | 12 monthly periods per program |
    | Rebate Type | 30,000 | 6 rebate types per program |
    | Program Rebate Type Benefits | 180,000 | 6 benefits per rebate type |
    | Rebate Filters | 90,000 | 3 eligibility conditions per rebate type |
    | Transaction Journal | 25 million | 140 journals per member per period |
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/images/icon_note.png)
    
    Note These limits were tested internally. For higher volumes, contact your Salesforce admin.

Execution Summary

- DPE Used: Aggregate By Member
- Rebate Types Processed: 30,000
- Filters Processed: 90,000
- Recipe Size: 799.1 KB
- Unique Filters: 200

Processing Summary: The table below shows the number of rows processed in this recipe.

  
| Join Type | Total Rows (30K Rebate Type) | Node Description |
| --- | --- | --- |
| Rebate Program and Rebate Type | 30,000 | Provides active program rebate types of active rebate programs. |
| Rebate Program, Rebate Type, and Rebate Payout Period | 180,000 | Provides valid payout periods for the selected active rebate types. |
| Rebate Program Member, Rebate Payout Period, Rebate Program, and Rebate Type | 360,000 | Provides the valid program members for the selected active rebate types and payout periods. |
| Transaction Journal,Rebate Program Member, Rebate Payout Period, Rebate Program, and Rebate Type | 1,166,400,000 | Adds rebate type and payout period information to the transaction journal data. |
| Filter Data Valid Transaction Journal | 97,200,000 | Based on activity dates, these numbers of TJs are valid for further processing. Evaluation of eligibility criteria happens on this set. |
| Final Data Valid Tansaction Journal | 97,200,000 | Post evaluation of eligibility criteria - these are the number of rows that are finally aggregated. |

Calculation: 10,000 rebate types × 90 transaction journals/member × 3 members/program × 12 periods/program

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/images/icon_note.png)

Note These limits were tested internally. If your data exceeds these volumes or dimensions, clone and split the DPE jobs. For example, split 10,000 rebate types across two jobs of 5,000 each. For help, contact your Salesforce admin.

## Guardrails for Rebate Payout Calculations

Org Summary

- Aggregate Records: 18,000,000
- Payout Periods: 180,000

Execution Summary

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Process</td><td class="slds-cell-wrap" style="vertical-align:top;">Scenario 1</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Batch Size</td><td class="slds-cell-wrap" style="vertical-align:top;">2000</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Processed by</td><td class="slds-cell-wrap" style="vertical-align:top;">Aggregate Record</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Active Rebate Program</td><td class="slds-cell-wrap" style="vertical-align:top;">1</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Count of Aggregate Records</td><td class="slds-cell-wrap" style="vertical-align:top;">1,800,000</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Active Rebate Program Members</td><td class="slds-cell-wrap" style="vertical-align:top;">15,000</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Active Payout Periods</td><td class="slds-cell-wrap" style="vertical-align:top;">12</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Total Records in Rebate Member Payout</td><td class="slds-cell-wrap" style="vertical-align:top;">180,000</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/images/icon_note.png)

Note

The numbers above reflect internal testing. Actual performance may vary based on the customer's environment, configurations, and customizations. For higher volumes, contact your Salesforce admin.

The default batch size for rebate payouts is 2,000 records. You can adjust it between 200 and 2,000 based on data volume and custom logic. Reduce the size if Apex limits are hit, and adjust only after evaluating system needs. For help choosing a batch size, contact your Salesforce representative.

## Things to Consider When Choosing a Rebate Processing Method

When deciding how to process rebates, evaluate the following:

- Storage limits for involved objects. Use archiving where needed.
- Org resource usage during external API calls.
- Limits related to
    - [Flows](https://help.salesforce.com/s/articleView?id=platform.flow_considerations.htm&language=en_US)
    - [Apex](https://developer.salesforce.com/docs/atlas.en-us.salesforce_app_limits_cheatsheet.meta/salesforce_app_limits_cheatsheet/salesforce_app_limits_platform_apexgov.htm)
    - [APIs](https://developer.salesforce.com/docs/atlas.en-us.salesforce_app_limits_cheatsheet.meta/salesforce_app_limits_cheatsheet/salesforce_app_limits_platform_api.htm)
    - [Data Processing Engine](https://help.salesforce.com/s/articleView?id=ind.dpe_limits.htm&language=en_US)

## Best Practices

Use the following practices to stay within guardrails and avoid performance bottlenecks:

- Archive or purge Transaction Journal, Rebate Payout, Rebate Aggregate, and Rebate Payout Source records that you no longer require.
- Process batches using Rebate Program or Program Rebate Type filters.
- Use serial mode in Data Loader for high-volume benefit uploads.
- The default batch size for processing rebate payouts is 2,000 records. You can adjust this value between 200 and 2,000 records, depending on your customizations and data volume. If Apex governor limits are encountered due to customizations, consider reducing the batch size. Adjust the value only after assessing your data and processing requirements.