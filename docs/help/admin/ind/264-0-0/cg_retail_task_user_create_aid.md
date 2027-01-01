---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b694a7380b041b3e42dda4d8148e4acccaa8adb6d5cc5c91b3d2b48d3c8e49af
title: Create an Assessment Indicator Definition
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_retail_task_user_create_aid.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_retail_task_user_create_aid.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e2c3d8e499f1fedcec1297c02726d09c2c8194e53886e5e580a9454cc5f69254
description: To measure store performance and define targets in Retail Store KPIs (RSKPIs), define the Assessment Indicator Definitions and associate them with an assessment task.
products:
  - Consumer Goods
release: "264"
---
# Create an Assessment Indicator Definition

To measure store performance and define targets in Retail Store KPIs (RSKPIs), define the Assessment Indicator Definitions and associate them with an assessment task.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d15901e60">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d15901e60 ">To create assessment indicator definitions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d15901e60 ">
              <p>Lightning Retail Execution Plus</p>
              <p>OR</p>
              <p>Lightning Retail Execution
                Starter</p>
              <p>OR</p>
              <p>Lightning Retail Execution Merchandiser</p>
              <p>OR</p>
              <p>Lightning Retail
                Execution Contractor PSL</p>
              <p style="margin-bottom:0;">AND</p>
              <p style="margin-bottom:0;">Industries Visit</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Assessment Indicator Definitions**, and then click **New**.
2. Enter the name and description of the indicator.
3. Select an indicator field type.
    
     The options supported are Number, Boolean, Date Time, Text, Decimal, or Picklist.
4. Save your changes.

You can associate an Assessment Indicator Definition (AID) with Assessment Task Definitions (ATD) that define the RSKPIs.

- **[Define Picklist Values for an Assessment Indicator Definition](https://help.salesforce.com/s/articleView?id=ind.cg_retail_task_user_create_aidv.htm&release=264.0.0&type=5)**  
    An Assessment Indicator Definition (AID) supports a single-select picklist option. With Assessment Indicator Defined Values (AIDV), you can define the picklist options for a picklist AID. As part of AIDV, you define the picklist option (in the Value field) and the sequence number that determines the order that the options appear in during a visit.
- **[Define Target Values for a Picklist AID](https://help.salesforce.com/s/articleView?id=ind.cg_retail_task_user_create_aiv.htm&release=264.0.0&type=5)**  
    Use Assessment Indicator Values (AIV) to define the targets (in Retail Store KPI) and capture the actuals (Retail Visit KPI) for an Assessment Indicator Definition (AID) of the type Picklist. Set the target value as AIV in Retail Store KPI by associating the corresponding AIDV for a Picklist AID. When you select a picklist option and provide the actual value during a visit, the system automatically associates the AIV (actual) with Retail Visit KPI.