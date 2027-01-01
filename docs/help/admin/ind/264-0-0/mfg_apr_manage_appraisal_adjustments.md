---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d16f9e739e4613e159a2741523620c52c3be125eb78718457d4dd77cb0509114
title: Manage Appraisal Adjustments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_apr_manage_appraisal_adjustments.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_apr_manage_appraisal_adjustments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 99c761578b7c4c62f42837be977b41b86a3c858137a3fd200c95fe2aafad81e0
description: Create adjustment records to modify the value of an appraisal or a specific appraisal item. You can apply adjustments for discounts, surcharges, or condition-based value changes.
products:
  - Manufacturing
release: "264"
---
# Manage Appraisal Adjustments

Create adjustment records to modify the value of an appraisal or a specific appraisal item. You can apply adjustments for discounts, surcharges, or condition-based value changes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d44511e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d44511e72 ">To create Appraisal Adjustment records:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d44511e72 ">Manage Appraisals and Valuations</td>

          </tr>
        </tbody>
      </table>

1. Open the Appraisal or Appraisal Item record you want to adjust.
2. Click the **Related** tab.
3. On the **Appraisal Adjustments** related list, click **New**.
4. Specify these details for the adjustment:
    
    - Enter a descriptive **Name** (for example, Seasonal Discount or Condition Surcharge).
    - Select the **Type**.
    - Enter the **Adjustment Value**. Use a negative value (for example, -500) to apply a discount.
    - Select the **Status**.
5. Save your changes.
    
    Only adjustment records with a status of **Approved** are rolled up to the Total Adjustment Value and Final Value fields.