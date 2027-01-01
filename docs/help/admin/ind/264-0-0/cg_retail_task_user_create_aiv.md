---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b05bf1fa467280d56e2fb206c1925cdd2a3d372dffa1cc121c478e3c92c6fa76
title: Define Target Values for a Picklist AID
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_retail_task_user_create_aiv.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_retail_task_user_create_aiv.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c38bb2ab4d0ab9d8aceb6e6c452455e0cdd32b98f83f09ca9d5ded79485d76e6
description: Use Assessment Indicator Values (AIV) to define the targets (in Retail Store KPI) and capture the actuals (Retail Visit KPI) for an Assessment Indicator Definition (AID) of the type Picklist. Set the target value as AIV in Retail Store KPI by associating the corresponding AIDV for a Picklist AID. When you select a picklist option and provide the actual value during a visit, the system automatically associates the AIV (actual) with Retail Visit KPI.
products:
  - Consumer Goods
release: "264"
---
# Define Target Values for a Picklist AID

Use Assessment Indicator Values (AIV) to define the targets (in Retail Store KPI) and capture the actuals (Retail Visit KPI) for an Assessment Indicator Definition (AID) of the type Picklist. Set the target value as AIV in Retail Store KPI by associating the corresponding AIDV for a Picklist AID. When you select a picklist option and provide the actual value during a visit, the system automatically associates the AIV (actual) with Retail Visit KPI.

### Required Editions

- Create a Retail Store KPI with AID as a Picklist.
- Add AIV to the related list for Retail Store KPI and Retail Visit KPI.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d14532e69">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14532e69 ">To create an assessment indicator defined value:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14532e69 ">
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

1. From the App Launcher, find and select **Retail Store KPI**.
2. On the Related tab for assessment indicator value, Click **New**.
3. Select an assessment indicator defined value.
    
    The Assessment Indicator Defined Value (AIDV) picklist lists the AIDV names.
4. Save your changes.

Assessment Indicator Defined Values are associated with the chosen AID.

When you select an AID of type Picklist in RSKPI, you can define the target as an Assessment Indicator Value (AIV) in the Related List of RSKPI. Your users can select one of the picklist options as the actual value in a visit.

#### See Also

- [Create a Retail Store KPI](https://help.salesforce.com/s/articleView?id=ind.retail_task_admin_storekpi.htm&release=264.0.0&type=5 "Create Retail Store KPIs (RSKPIs) to define targets for assessment indicator definitions. Also, associate an assessment indicator definition to a store group and to a product, a promotion, a planogram, or a custom object.")
- [Customize Related Lists](https://help.salesforce.com/s/articleView?id=platform.customizing_related_lists.htm&type=5&language=en_US)
- [Assessment Indicator Value](https://developer.salesforce.com/docs/atlas.en-us.sfFieldRef.meta/sfFieldRef/salesforce_field_reference_AssessmentIndValue.htm)