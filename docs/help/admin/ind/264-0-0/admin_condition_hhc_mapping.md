---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 636ff77d20215b877b662e8b9f845e0014eab23ccac121b42e02f301ef703191
title: Manage Mappings Between Conditions and HCC Codes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_condition_hhc_mapping.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_condition_hhc_mapping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 911ef747b3f97a7aa45fb7add87afe8236b0e4489c72a296801eda1212e3003c
description: "Salesforce provides the most current mappings between International Classification of Diseases (ICD) and Hierarchical Condition Category (HCC) codes. These codes are used to calculate patient risk for the Analytics for Health Cloud: Risk Scoring app. You can add or edit these mappings, but doing so can affect the accuracy of your results."
products:
  - Health
release: "264"
---
# Manage Mappings Between Conditions and HCC Codes

Salesforce provides the most current mappings between International Classification of Diseases (ICD) and Hierarchical Condition Category (HCC) codes. These codes are used to calculate patient risk for the Analytics for Health Cloud: Risk Scoring app. You can add or edit these mappings, but doing so can affect the accuracy of your results.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
            </td>

          </tr>
        </tbody>
      </table>

You can also download the most current information from the Centers for Medicare & Medicaid Services website. To replace or edit a delivered mapping, you must deselect the Active field and create another record.

1. From the Health Cloud - Admin Home page, select the Condition to HCC Code Mapping tab, and click **New**.
2. Enter the following:
    
     
    | Field | Description |
    | --- | --- |
    | Mapping ID | System-generated identifier for a specific mapping relationship. |
    | Condition Code | The ICD code for a specific condition. |
    | HCC Code | The CMS HCC code. |
    | Year + Condition + HCC Code | Unique key for the record that links the Valid From field, the ICD condition code, and the HCC code. |
    | Valid From | Number field that holds the year in which the HCC code became valid. For example, 2016. |
    | Valid Through | The last year in which the HCC code was valid. For example, if a code was replaced in 2016, that’s the year that appears in the field. Codes that are being used and that are still valid don’t have a value in this field. |
    | Active | Indicates whether this condition to HCC mapping is active and available for use. |
3. Save your work.