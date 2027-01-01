---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e0b6a94e6e2b5ce7db2aeef506bb27736d6dc7451592abde09a3331b3917e455
title: Define Picklist Values for an Assessment Indicator Definition
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_retail_task_user_create_aidv.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_retail_task_user_create_aidv.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7d7460ef8e60387d86dc3d0cc069f2eae4bc0205f1223076bc82ae76358aa789
description: An Assessment Indicator Definition (AID) supports a single-select picklist option. With Assessment Indicator Defined Values (AIDV), you can define the picklist options for a picklist AID. As part of AIDV, you define the picklist option (in the Value field) and the sequence number that determines the order that the options appear in during a visit.
products:
  - Consumer Goods
release: "264"
---
# Define Picklist Values for an Assessment Indicator Definition

An Assessment Indicator Definition (AID) supports a single-select picklist option. With Assessment Indicator Defined Values (AIDV), you can define the picklist options for a picklist AID. As part of AIDV, you define the picklist option (in the Value field) and the sequence number that determines the order that the options appear in during a visit.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d14256e60">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14256e60 ">To create an assessment indicator defined value:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14256e60 ">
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

1. From the App Launcher, find and select **Assessment Indicator Definition**.
2. On the Related tab, click **New** on the Assessment Indicator Defined Value (AIDV) section.
3. Provide the picklist value and sequence number.
    
    The system auto-populates the Name field for AIDV.
4. Click **Save & New**.
5. Provide a second picklist option and sequence number.
6. Save your changes. If you want to add more picklist options, click **Save & New**.

Assessment Indicator Defined Values are saved and associated with the chosen AID.

When you select an AID of type Picklist in RSKPI, you can define the target as an Assessment Indicator Value (AIV) in the Related List of RSKPI. Your users can select one of the picklist options as the actual value in a visit.

#### See Also

- [Create an Assessment Indicator Definition](https://help.salesforce.com/s/articleView?id=ind.cg_retail_task_user_create_aid.htm&release=264.0.0&type=5 "To measure store performance and define targets in Retail Store KPIs (RSKPIs), define the Assessment Indicator Definitions and associate them with an assessment task.")
- [Associate an Assessment Task Definition to an Assessment Indicator Definition](https://help.salesforce.com/s/articleView?id=ind.retail_task_admin_assoc_atd_aid.htm&release=264.0.0&type=5 "You can add an assessment task definition in an action plan template after the assessment task definition is associated with an assessment indicator definition.")
- [Customize Related Lists](https://help.salesforce.com/s/articleView?id=platform.customizing_related_lists.htm&type=5&language=en_US)
- [Assessment Indicator Defined Value](https://developer.salesforce.com/docs/atlas.en-us.psc_api.meta/psc_api/sforce_api_objects_assessmentinddefinedvalue.htm)